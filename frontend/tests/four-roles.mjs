import { spawn } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { join } from 'node:path'
import { readdirSync } from 'node:fs'
import { setTimeout as wait } from 'node:timers/promises'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const target = process.env.AIDNEXUS_TEST_TARGET || '../backend/target'
const jar = readdirSync(target).find((name) => /^backend-.*\.jar$/.test(name))
assert(jar, 'Build the sibling Spring Boot backend first')
const password = randomUUID().slice(0, 16)
const adminPassword = randomUUID()
const admin = 'admin@example.test'
const origin = 'http://localhost:15174'
const java = process.env.JAVA_HOME ? join(process.env.JAVA_HOME, 'bin', 'java') : 'java'
const app = spawn(
  java,
  [
    '-XX:TieredStopAtLevel=1',
    '-jar',
    join(target, jar),
    '--spring.profiles.active=dev',
    '--server.port=0',
    '--server.address=127.0.0.1',
    '--spring.datasource.url=jdbc:h2:mem:integration;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1',
    '--spring.datasource.username=sa',
    '--spring.datasource.password=',
  ],
  {
    windowsHide: true,
    env: {
      ...process.env,
      ADMIN_EMAIL: admin,
      ADMIN_PASSWORD: adminPassword,
      FRONTEND_ORIGIN: origin,
      JWT_SECRET: randomUUID(),
    },
  },
)
let logs = '',
  server,
  browser
app.stdout.on('data', (s) => (logs += s))
app.stderr.on('data', (s) => (logs += s))
try {
  for (let i = 0; i < 150 && !logs.includes('Started ') && app.exitCode === null; i++) await wait(400)
  const port = logs.match(/Tomcat started on port (\d+)/)?.[1]
  assert(
    port && app.exitCode === null,
    'Could not start test backend. Check JAVA_HOME and the backend JAR. ' + logs.slice(-500),
  )
  const root = 'http://127.0.0.1:' + port
  async function call(path, body, token) {
    const r = await fetch(root + '/api/' + path, {
      method: body ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    })
    assert(r.ok, path + ' returned ' + r.status)
    const s = await r.text()
    return s ? JSON.parse(s) : null
  }
  // Spring's ApplicationRunner creates the admin after the server starts listening.
  for (let i = 0; i < 80; i++) {
    const status = await fetch(root + '/actuator/health/readiness')
    if (status.ok && (await status.json()).status === 'UP') break
    await wait(200)
  }
  await call('auth/login', { email: admin, password: adminPassword })
  server = await preview({
    configFile: false,
    preview: {
      port: 15174,
      strictPort: true,
      host: 'localhost',
      proxy: { '/ws': { target: root, ws: true }, '/api': { target: root, changeOrigin: true } },
    },
  })
  browser = await chromium.launch({channel:'chrome',headless:false,args:['--start-maximized']})
  const context = await browser.newContext({viewport:null})
  context.setDefaultTimeout(9000)
  await context.route('**/*', r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
  const tabs = {}
  let p
  const show = async role => {
    p=tabs[role]
    await p.bringToFront()
    console.log(role,p.url())
  }
  for(const role of ['admin','citizen','provider','volunteer']){
    const page=tabs[role]=await context.newPage()
    page.on('dialog',d=>d.accept())
    await page.goto(origin+'/sign-in')
    await page.waitForSelector('#signin-form')
  }
  console.log('Four login tabs ready')
  try {
  const link = (name) => p.getByRole('link', { name, exact: true }).first().click()
  const button = (name) => p.getByRole('button', { name, exact: true }).first().click()
  const fill = (name, value) => p.fill('[name="' + name + '"]', value)
  const visible = (text) => p.getByText(text, { exact: true }).first().waitFor()
  const choose = async (name) => {
    const select = p.locator('select[name="' + name + '"]')
    await select.locator('option').nth(1).waitFor({ state: 'attached' })
    if(name==='resourceId') await select.selectOption(await select.locator('option').filter({hasText:'Drinking water'}).first().getAttribute('value')); else await select.selectOption({index:1})
  }
  const location=async(lat,lon)=>{
    await p.locator('summary').filter({hasText:'Enter coordinates manually'}).first().click()
    await fill('lat',lat)
    await fill('lon',lon)
  }
  const login=async role=>{
    await show(role)
    await fill('email',role+'@example.test')
    await fill('password',role==='admin'?adminPassword:password)
    await button('Sign in')
    await p.waitForSelector('nav[aria-label=Workspace]')
  }
  for(const role of ['citizen','provider','volunteer']){
    await show(role)
    await p.goto(origin+'/create-account')
    await fill('fullName','Test '+role)
    await p.selectOption('[name=requestedRole]',role.toUpperCase())
    await fill('email',role+'@example.test')
    await fill('password',password)
    await fill('confirm',password)
    await button('Create account')
    if(role!=='citizen'){
      await visible('Waiting for admin approval')
      await link('Sign in')
    }
    await p.waitForSelector('#signin-form')
  }
  await login('admin')
  await link('Users and roles')
  for(const count of [2,1]){
    await visible('Pending applications ('+count+')')
    await button('Approve')
  }
  await visible('Pending applications (0)')
  await login('provider')
  await login('volunteer')
  await login('citizen')
  await link('Request assistance')
  await choose('resourceId')
  await fill('quantity','19')
  await fill('people','20')
  await button('Choose location')
  await location('28.666814','77.229055')
  await button('Review request')
  await button('Submit request')
  await visible('HIGH · REQUESTED')
  await show('admin')
  await link('Review requests')
  await button('Verify')
  await visible('HIGH · VERIFIED')
  await button('Match and reserve stock')
  await p.getByText(/0 warehouse matches · Shortage 19/).waitFor()
  console.log('Verified shortage 19')
  await show('provider')
  await fill('name','Delhi Relief Foundation')
  await button('Register organization')
  await visible('Awaiting verification')
  assert.equal(await p.getByLabel('Organization name',{exact:true}).count(),0)
  await show('admin')
  await link('Verify organizations')
  await button('Verify organization')
  await visible('Verified')
  await show('provider')
  await button('Refresh')
  await p.getByLabel('Warehouse name').fill('Central Delhi Warehouse')
  await location('28.6562','77.2410')
  await button('Add warehouse')
  await visible('Saved')
  await link('Inventory')
  await choose('resourceId')
  await fill('quantity', '500')
  await button('Receive stock')
  await p.getByText('500 available').waitFor()
  await link('Vehicles')
  await choose('organizationId')
  await fill('registration', 'TEST-12')
  await fill('capacityKg', '1000')
  await button('Register vehicle')
  await visible('TEST-12 · 1000 kg')
  console.log('Provider inventory and fleet passed')
  await show('admin')
  await link('Review requests')
  await button('Match and reserve stock')
  await p.getByText(/1 warehouse matches · Shortage 0/).waitFor()
  await link('View allocations')
  await button('Approve allocation')
  await visible('APPROVED')
  await show('provider')
  await link('Allocations')
  await button('Accept allocation')
  await visible('ACCEPTED')
  await show('admin')
  await button('Refresh')
  await choose('volunteerId')
  await choose('vehicleId')
  await button('Assign delivery')
  await visible('ASSIGNED')
  console.log('Matching, approval, acceptance and assignment passed')
  await show('volunteer')
  await button('Refresh')
  await button('Dispatch')
  await button('Start trip')
  await fill('amount','19')
  await button('Record delivery')
  await visible('DELIVERED · 19 delivered')
  await show('citizen')
  await link('Deliveries')
  await button('Confirm receipt of 19')
  await visible('CONFIRMED')
  await link('My requests')
  await visible('HIGH · CONFIRMED')
  await show('provider')
  await link('Inventory')
  await button('Refresh')
  await p.getByText('481 available').waitFor()
  await show('admin')
  await link('Command center')
  await button('Refresh')
  await wait(800)
  for(const role of Object.keys(tabs)){
    await show(role)
    await p.screenshot({path:'tests/'+role+'-result.png',fullPage:true})
  }
  await show('citizen')
  console.log('PASS: 19 delivered and confirmed, 481 remaining')
  } catch(error){
    console.error(p.url(),(await p.locator('body').innerText()).slice(-850))
    throw error
  }
  await new Promise(resolve=>browser.once('disconnected',resolve))
} finally {
  await browser?.close()
  server?.httpServer.close()
  app.kill()
}
