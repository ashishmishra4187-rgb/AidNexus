import { createServer as smtpServer } from 'node:net'
import { createServer } from 'node:http'
import { spawn } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { join } from 'node:path'
import { readFileSync, readdirSync } from 'node:fs'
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
const origin = 'http://localhost:15173'
const java = process.env.JAVA_HOME ? join(process.env.JAVA_HOME, 'bin', 'java') : 'java'
const origins = []
const roads = createServer((req,res)=>{
  const [longitude,latitude] = req.url.split('/driving/')[1].split(';')[0].split(',').map(Number)
  origins.push([longitude,latitude])
  res.setHeader('Content-Type','application/json')
  const alternate = [longitude+0.002, latitude]
  const end = [longitude,latitude+0.0001]
  res.end(JSON.stringify({routes:[{duration:10,distance:11,geometry:{coordinates:[[longitude,latitude],[longitude,latitude+0.0001]]},
    legs:[{steps:[{distance:11,name:'',maneuver:{type:'depart',location:[longitude,latitude]}},
      {distance:0,name:'',maneuver:{type:'arrive',location:[longitude,latitude+0.0001]}}]}]},
    {duration:90,distance:400,geometry:{coordinates:[[longitude,latitude],alternate,end]},
      legs:[{steps:[{distance:200,name:'',maneuver:{type:'depart',location:[longitude,latitude]}},
        {distance:200,name:'',maneuver:{type:'turn',modifier:'left',location:alternate}},
        {distance:0,name:'',maneuver:{type:'arrive',location:end}}]}]}]}))
})
await new Promise(resolve=>roads.listen(0,'127.0.0.1',resolve))
const mail = []
const smtp = smtpServer(socket => {
  socket.setEncoding('utf8')
  socket.on('error',()=>socket.destroy())
  socket.write('220 localhost ESMTP\r\n')
  let buffer = '', data = null
  socket.on('data', chunk => {
    buffer += chunk
    while (buffer.includes('\r\n')) {
      const end = buffer.indexOf('\r\n')
      const line = buffer.slice(0,end)
      buffer = buffer.slice(end+2)
      if (data !== null) {
        if (line !== '.') { data.push(line); continue }
        mail.push(data.join('\n'))
        data = null
      } else if (line === 'DATA') {
        data = []
        socket.write('354 continue\r\n')
        continue
      } else if (line === 'QUIT') { socket.end('221 bye\r\n'); return }
      socket.write('250 OK\r\n')
    }
  })
})
await new Promise(resolve=>smtp.listen(0,'127.0.0.1',resolve))
const messages = []
const sms = createServer(async (req,res)=>{
  let body=''
  for await(const chunk of req) body+=chunk
  messages.push(JSON.parse(body))
  res.writeHead(204).end()
})
await new Promise(resolve=>sms.listen(0,'127.0.0.1',resolve))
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
      SPRING_MAIL_HOST:'127.0.0.1',
      SPRING_MAIL_PORT:String(smtp.address().port),
      SMS_URL:'http://127.0.0.1:'+sms.address().port,
      OSRM_URL:'http://127.0.0.1:'+roads.address().port,
      SMS_TOKEN:'local-test',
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
  const { token } = await call('auth/login', { email: admin, password: adminPassword })
  for (const length of [7, 17]) {
    await assert.rejects(call('auth/register', { fullName: 'Boundary Test', email: 'boundary@example.test', password: 'x'.repeat(length) }), /returned 400/)
  }
  const shortAccount = { email: 'boundary@example.test', password: password.slice(0, 8) }
  await assert.rejects(call('auth/register', shortAccount), /returned 400/)
  await assert.rejects(call('auth/register', { ...shortAccount, fullName: '   ' }), /returned 400/)
  await call('auth/register', { ...shortAccount, fullName: 'Boundary Test' })
  await call('auth/login', shortAccount)
  await call('resources', { name: 'Water', unit: 'litres', grams: 1000, reusable: false }, token)
  await assert.rejects(call('auth/register', { email: 'invalid@example.test', password, fullName: 'Test', requestedRole: 'ADMIN' }), /returned 400/)
  for (const role of ['PROVIDER', 'VOLUNTEER']) {
    const email = role.toLowerCase() + '@example.test'
    await call('auth/register', { email, password, fullName: 'Test ' + role, requestedRole: role })
    const user = (await call('users', null, token)).find((u) => u.email === email)
    assert.equal(user.application_status, 'PENDING')
    assert.equal(user.user_role, 'CITIZEN')
    const review = 'users/' + user.id + '/application?approve=true'
    await call(review, {}, token)
    await assert.rejects(call(review, {}, token), /returned 409/)
    assert.equal((await call('users', null, token)).find(u => u.id === user.id).user_role, role)
  }
  const provider = (await call('auth/login', { email: 'provider@example.test', password })).token
  const submissions = await Promise.all(['East','east','%20EAST%20','East'].map(name =>
    call('organizations?name=' + name, {}, provider)))
  const org = submissions[0]
  assert.equal(new Set(submissions).size,1)
  assert.equal((await call('organizations',null,provider)).length,1)
  console.log('Concurrent duplicate registrations returned one organization')
  await call('organizations/' + org + '/verify', {}, token)
  server = await preview({
    configFile: false,
    preview: {
      port: 15173,
      strictPort: true,
      host: 'localhost',
      proxy: { '/ws': { target: root, ws: true }, '/api': { target: root, changeOrigin: true } },
    },
  })
  browser = await chromium.launch({ channel: 'chrome', headless: true })
  const p = await browser.newPage({
    serviceWorkers:'block',
    geolocation: { latitude: 28.705, longitude: 77.205 },
    permissions: ['geolocation'],
  })
  p.setDefaultTimeout(15000)
  p.setDefaultNavigationTimeout(30000)
  const errors = []
  const routes = new Set()
  const manifest = [...readFileSync('src/routes/screens.ts', 'utf8').matchAll(/path: '([^']+)'/g)].map(
    (m) => m[1],
  )
  assert.equal(manifest.length, 48)
  p.on('framenavigated', (frame) => {
    if (frame === p.mainFrame()) routes.add(new URL(frame.url()).pathname)
  })
  async function checkLayout(path) {
      for(const language of ['hi','en']){
      await p.locator('.language-trigger').first().click()
      await p.locator('.language-options button[lang="' + language + '"]').first().click()
      await p.waitForSelector('html[lang='+language+']')
      if(language==='hi'){
        assert(!/[a-z]/i.test(await p.locator('main h1').innerText()),'Untranslated heading on '+path)
      }
      for (const width of [320, 360, 390, 768, 1440]) {
        await p.setViewportSize({ width, height: 900 })
        const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2)
        assert(!overflow, 'Horizontal overflow on ' + path + ' at ' + width+' '+language)
      }
      }
  }
  const checked = new Set()
  async function walk(role) {
    if (checked.has(role)) return
    checked.add(role)
    const links = await p
      .locator('nav[aria-label=Workspace] a')
      .evaluateAll((list) => list.map((a) => a.pathname))
    const expectedLinks = {citizen: 5, provider: 6, admin: 9, volunteer: 4}
    assert.equal(links.length, expectedLinks[role])
    if (role === 'volunteer') {
      assert.deepEqual(links, ['/my-assignments', '/my-requests', '/notifications', '/home-dashboard'])
      await link('Field requests')
      await link('Request assistance')
      await p.waitForURL(origin + '/field-request-draft')
      await link('Account')
      await link('Offline queue')
      await p.waitForURL(origin + '/offline-queue')
      for (const path of ['/pickup-checklist','/active-trip','/record-delivery']) {
        await p.goto(origin + path, {waitUntil:'domcontentloaded'})
        await p.locator('main h1').waitFor()
        assert.equal(p.url(), origin + path)
      await checkLayout(path)
      }
    }
    const first = links[0]
    const secondary = new Set()
    for (const path of links) {
      await p
        .locator('nav a[href="' + path + '"]')
        .first()
        .click()
      await p.waitForURL(origin + path)
      await p.locator('main h1').waitFor()
      for (const href of await p.locator('[data-related] a').evaluateAll(nodes => nodes.map(a=>a.pathname)))
        secondary.add(href)
      await checkLayout(path)
    }
    // These provider links depend on asynchronously loaded stock and delivery data.
    if (role === 'provider') {
      secondary.add('/receive-stock')
      secondary.add('/outgoing-deliveries')
    }
    for (const path of secondary) {
      if (routes.has(path)) continue
      await p.goto(origin + path, {waitUntil:'domcontentloaded'})
      await p.locator('main h1').waitFor()
      assert.equal(p.url(), origin + path)
      await checkLayout(path)
      for (const href of await p.locator('[data-related] a').evaluateAll(nodes => nodes.map(a=>a.pathname)))
        secondary.add(href)
    }
    await p
      .locator('nav a[href="' + first + '"]')
      .first()
      .click()
  }
  p.on('pageerror', (e) => errors.push(e.stack))
  p.on('dialog', (d) => d.accept())
  p.on('response', (r) => {
    if (r.status() >= 400) console.log(r.status(), new URL(r.url()).pathname)
  })
  await p.route('**/*', (r) =>
    r
      .request()
      .url()
      .startsWith(origin + '/')
      ? r.continue()
      : r.abort(),
  )
  const link = (name) => p.getByRole('link', { name, exact: true }).first().click()
  const button = (name) => p.getByRole('button', { name, exact: true }).first().click()
  const fill = (name, value) => p.fill('[name="' + name + '"]', value)
  const visible = (text) => p.getByText(text, { exact: true }).first().waitFor()
  const choose = async (name) => {
    const select = p.locator('select[name="' + name + '"]')
    await select.locator('option').nth(1).waitFor({ state: 'attached' })
    await select.selectOption({ index: 1 })
  }
  const location = async () => {
    await p.locator('summary').filter({ hasText: 'Enter coordinates manually' }).first().click()
    await fill('lat', '28.7')
    await fill('lon', '77.2')
  }
  const login = async (role) => {
    if (role !== 'first') await button('Sign out')
    await fill('email', (role === 'first' ? 'citizen' : role) + '@example.test')
    await fill('password', role === 'admin' ? adminPassword : password)
    await button('Sign in')
    await p.waitForSelector('nav[aria-label=Workspace]')
    if(role==='first') await p.waitForURL(origin+'/home-dashboard')
    if(role==='provider') await p.waitForURL(origin+'/provider-overview')
    if (!checked.has(role === 'first' ? 'citizen' : role)) {
      await p.reload()
      await p.waitForSelector('nav[aria-label=Workspace]')
    }
    if(role==='admin' && !checked.has(role)){
      for(const format of ['PDF','Excel']){
        const download=p.waitForEvent('download')
        await button('Download '+format)
        const file=await download
        assert.equal(await file.failure(),null)
        assert.equal(readFileSync(await file.path()).subarray(0,2).toString(),format==='PDF'?'%P':'PK')
      }
      console.log('Report exports passed')
    }
    await walk(role === 'first' ? 'citizen' : role)
  }
  for (const path of ['/welcome', '/forgot-password', '/reset-password']) {
    await p.goto(origin + path, {waitUntil:'domcontentloaded'})
    await p.locator('main').first().waitFor()
  }
  for (const role of ['VOLUNTEER','PROVIDER']) {
    await p.goto(origin + '/create-account')
    const email = 'waiting-' + role.toLowerCase() + '@example.test'
    await fill('fullName', 'Waiting Applicant')
    await p.selectOption('[name=requestedRole]', role)
    await fill('email', email)
    await fill('password', password)
    await fill('confirm', password)
    const firstCheck = p.waitForResponse(r => r.url().endsWith('/auth/approval'))
    await button('Create account')
    await visible('Waiting for admin approval')
    assert.equal((await (await firstCheck).json()).status,'PENDING')
    const pending = p.waitForResponse(r => r.url().endsWith('/auth/approval'))
    await p.reload()
    assert.equal((await (await pending).json()).status,'PENDING')
    const ticket = await p.evaluate(()=>sessionStorage.getItem('aid.approval'))
    const user = (await call('users',null,token)).find(u=>u.email===email)
    await call('users/'+user.id+'/application?approve=true',{},token)
    await p.waitForURL(origin+(role==='VOLUNTEER'?'/my-assignments':'/provider-overview'))
    await p.waitForSelector('nav[aria-label=Workspace]')
    await assert.rejects(call('auth/approval',{ticket}),/returned 401/)
    await button('Sign out')
    await p.waitForSelector('#signin-form')
    console.log(role+' approval redirect passed')
  }
  await p.goto(origin + '/create-account')
  await fill('fullName', 'Test Citizen')
  await p.selectOption('[name=requestedRole]', 'PROVIDER')
  await fill('email', 'citizen@example.test')
  await fill('password', password)
  await fill('confirm', password)
  await button('Create account')
  await visible('Waiting for admin approval')
  await p.getByText('Your provider application has been submitted.').waitFor()
  await p.getByText(/Estimated review time/).waitFor()
  await link('Sign in')
  await p.waitForSelector('#signin-form')
  await p.route(origin + '/api/me', (r) => r.fulfill({ status: 401 }), { times: 1 })
  await login('first')
  // Simulate an expired access token after reloading the signed-in tab.
  await p.route(origin + '/api/me', r => r.fulfill({ status: 401 }), { times: 1 })
  const renewed = p.waitForResponse(r => r.url() === origin + '/api/auth/refresh')
  await p.reload()
  assert.equal((await renewed).status(), 200)
  assert.match(await p.locator('.gw-user').innerText(), /Test Citizen/)
  await link('Account')
  await p.getByText(/Pending administrator review/).waitFor()
  await p.locator('.language-trigger').first().click()
  await p.locator('.language-options button[lang="' + 'hi' + '"]').first().click()
  await visible('मेरे अनुरोध')
  await p.locator('.language-trigger').first().click()
  await p.locator('.language-options button[lang="' + 'en' + '"]').first().click()
  await p.getByLabel('Theme',{exact:true}).selectOption('scheduled')
  await p.getByLabel('Dark from').fill('00:00')
  await p.getByLabel('Light from').fill('23:59')
  assert.equal(await p.locator('.gw-root').getAttribute('data-theme'),new Date().getHours()===23 && new Date().getMinutes()===59?'light':'dark')
  await p.getByLabel('Theme',{exact:true}).selectOption('light')
  await fill('fullName', 'Alex Kumar')
  await button('Save name')
  await visible('Saved')
  assert.match(await p.locator('.gw-user').innerText(), /Alex Kumar/)
  await link('My requests')
  assert.equal(await p.getByRole('button', { name: 'Adjust glass' }).count(), 0)
  await button('Toggle light and dark theme')
  assert.equal(await p.locator('.gw-root').getAttribute('data-theme'), 'dark')
  await button('Toggle light and dark theme')
  await visible('No requests yet. After you submit a request, you can track its review and delivery here.')
  await p.route(origin + '/api/requests', route => route.fulfill({ status: 503 }), { times: 1 })
  await button('Refresh')
  await visible('Refresh failed. Check your connection and try again.')
  await Promise.all([
    p.waitForResponse(response => response.url() === origin + '/api/requests' && response.ok()),
    button('Refresh'),
  ])
  await p.getByRole('button', { name: 'Refresh', exact: true, disabled: false }).waitFor()
  await link('Request assistance')
  await choose('resourceId')
  for (const width of [390, 1024, 1440]) {
    await p.setViewportSize({ width, height: 900 })
    const fieldWidth = await p.locator('[name="quantity"]').evaluate(el => el.clientWidth)
    assert(fieldWidth >= (width === 390 ? 250 : 450), 'Request field too narrow at ' + width)
  }
  await fill('quantity', '100')
  await fill('people', '50')
  await button('Choose location')
  await p.route('https://photon.komoot.io/**', route => route.fulfill({
    json: { features: [{ properties: { name: 'Training Park', city: 'Delhi' }, geometry: { coordinates: [77.2, 28.7] } }] },
  }))
  await p.getByPlaceholder('India Gate, New Delhi').fill('Training Park')
  await p.getByRole('option', { name: 'Training Park, Delhi' }).click()
  assert.equal(await p.inputValue('[name=lat]'), '28.700000')
  assert.equal(await p.inputValue('[name=lon]'), '77.200000')
  await button('Review request')
  await p.context().setOffline(true)
  await button('Submit request')
  await visible('Waiting for confirmation')
  await p.context().setOffline(false)
  await visible('All changes synced.')
  await link('My requests')
  await visible('HIGH · REQUESTED')
  await login('admin')
  for (const status of ['VERIFIED', 'CONFIRMED', 'CANCELLED', 'REJECTED']) {
    await p.getByRole('link', { name: new RegExp('^' + status + ' ') }).click()
    await visible('No matching requests.')
    await link('Show all requests')
    await visible('HIGH · REQUESTED')
    await link('Command center')
  }
  await p.getByRole('link', { name: /open pending review/ }).click()
  await p.waitForURL(origin + '/request-review')
  await visible('HIGH · REQUESTED')
  await p.getByRole('button', { name: 'Verify', exact: true }).waitFor()
  await link('Users and roles')
  await visible('Pending applications (1)')
  const badge = path=>p.locator('nav a[href="/'+path+'"] .admin-count')
  await badge('users-and-permissions').waitFor()
  assert.equal(await badge('users-and-permissions').innerText(),'1')
  await badge('review-queue').waitFor()
  await button('Reject')
  await visible('Pending applications (0)')
  await badge('users-and-permissions').waitFor({state:'detached'})
  const citizenAlert = p.locator('article').filter({hasText:'citizen@example.test'})
  await citizenAlert.locator('summary').click()
  await citizenAlert.locator('[name=emailAlerts]').check()
  await citizenAlert.locator('[name=phone]').fill('+12025550123')
  await citizenAlert.getByRole('button',{name:'Save channels'}).click()
  await citizenAlert.getByText('Saved',{exact:true}).waitFor()
  await link('Command center')
  await link('Shelters')
  await fill('name', 'Training shelter')
  await p.getByText('Enter coordinates manually', { exact: true }).first().click()
  await p.locator('input[name=lat]').first().fill('28.7')
  await p.locator('input[name=lon]').first().fill('77.2')
  await fill('freeSpaces', '30')
  await button('Add shelter')
  await visible('Saved')
  assert.equal(await p.locator('.leaflet-container').count(),1)
  await button('Find nearby shelters')
  await p.getByText('Enter coordinates manually', { exact: true }).last().click()
  await p.locator('input[name=lat]').last().fill('28.7')
  await p.locator('input[name=lon]').last().fill('77.2')
  await button('Search')
  await visible('Training shelter')
  assert.equal(await p.locator('.leaflet-container').count(),1)
  await button('Change search')
  await p.locator('input[name=km]').waitFor()
  assert.equal(await p.locator('.leaflet-container').count(),1)
  await link('Command center')
  await link('Forecast')
  await choose('resourceId')
  await button('Get forecast')
  await p.getByText(/units projected for/).waitFor()
  await link('Review requests')
  await button('Verify')
  await visible('HIGH · VERIFIED')
  console.log('Citizen registration, submission and admin review passed')
  await login('provider')
  assert.equal(await p.getByLabel('Organization name',{exact:true}).count(),0)
  await p.getByLabel('Warehouse name').fill('Depot')
  await location()
  await button('Add warehouse')
  await visible('Saved')
  await link('Inventory')
  await choose('resourceId')
  await fill('quantity', '200')
  await button('Receive stock')
  await p.getByText('200 available').waitFor()
  await link('Vehicles')
  await choose('organizationId')
  await fill('registration', 'TEST-12')
  await fill('capacityKg', '500')
  await button('Register vehicle')
  await visible('TEST-12 · 500 kg')
  console.log('Provider inventory and fleet passed')
  await login('admin')
  await link('Review requests')
  await button('Match and reserve stock')
  await visible('Allocated or confirmed · 100 / 100')
  assert.equal(await p.getByRole('button',{name:'Match and reserve stock'}).count(),0)
  await p.reload()
  await visible('Open allocations to approve the reserved stock.')
  await link('View allocations')
  await visible('Show all allocations')
  async function checkStock(available, reserved, onHand) {
    const [stock] = await call('stock', null, token)
    assert.deepEqual([stock.available, stock.reserved, stock.on_hand], [available, reserved, onHand])
  }
  await visible('RESERVED')
  await checkStock(100, 100, 200)
  await button('Cancel reservation')
  await visible('Reservation ended · No stock dispatched')
  await checkStock(200, 0, 200)
  await link('Review requests')
  await button('Match and reserve stock')
  await link('View allocations')
  await button('Approve allocation')
  await visible('APPROVED')
  await login('provider')
  await link('Allocations')
  await button('Accept allocation')
  await visible('ACCEPTED')
  await login('admin')
  const assignTasks = p.getByRole('link', { name: 'Assign Tasks', exact: true })
  await assignTasks.locator('.admin-count').filter({hasText:/^1$/}).waitFor()
  await assignTasks.click()
  await p.waitForURL(origin + '/assign-delivery')
  const busyPerson = await p.locator('[name=volunteerId] option').nth(1).getAttribute('value')
  const busyTruck = await p.locator('[name=vehicleId] option').nth(1).getAttribute('value')
  const tripsPath = origin+'/api/deliveries'
  await p.route(tripsPath, r=>r.fulfill({json:[{status:'IN_TRANSIT',volunteer_id:busyPerson,vehicle_id:busyTruck}]}))
  await button('Refresh')
  await p.getByText(/Busy volunteers and vehicles/).waitFor()
  assert(await p.locator('[name=volunteerId] option').nth(1).isDisabled())
  assert(await p.locator('[name=vehicleId] option').nth(1).isDisabled())
  assert(await p.getByRole('button',{name:'Assign delivery',exact:true}).isDisabled())
  await p.unroute(tripsPath)
  await button('Refresh')
  await p.getByText(/Busy volunteers and vehicles/).waitFor({state:'hidden'})
  await choose('volunteerId')
  await choose('vehicleId')
  await button('Assign delivery')
  await visible('No deliveries are waiting for assignment. Accepted allocations will appear here.')
  await link('Command center')
  await assignTasks.waitFor()
  assert.equal(await assignTasks.locator('.admin-count').count(), 0)
  await link('Allocations')
  await visible('ASSIGNED')
  console.log('Matching, approval, acceptance and assignment passed')
  await login('volunteer')
  await visible('Pickup checks')
  const checks = p.locator('.pickup-checks input')
  assert.equal(await checks.count(), 3)
  await p.getByText('Verify resource and quantity',{exact:true}).click()
  assert(await checks.nth(1).isChecked())
  assert(await p.locator('.pickup-checks svg').nth(1).isVisible())
  await p.route('**/api/deliveries/*/route', r => r.fulfill({json:{
    distance: 1500, duration: 240, geometry: {coordinates:[[77.2,28.7],[77.21,28.71]]},
    legs:[{steps:[
      {name:'Test Road',distance:1500,maneuver:{type:'turn',modifier:'left',location:[77.2,28.7]}},
      {name:'',distance:0,maneuver:{type:'arrive',location:[77.21,28.71]}},
    ]}],
  }}))
  const directions = new URL(await p.getByRole('link',{name:'Open in Maps'}).getAttribute('href'))
  assert.equal(directions.origin,'https://www.google.com')
  assert.equal(directions.searchParams.get('destination'),'28.7,77.2')
  assert.equal(directions.searchParams.get('dir_action'),'navigate')
  await p.route('**/api/deliveries/*/route', r => r.fulfill({json:{
    distance:0,duration:0,geometry:{coordinates:[[77.2,28.7],[77.2,28.7]]}
  }}), {times:1})
  await button('Show road route')
  await visible('Pickup and destination map to the same road point. Check both pins.')
  assert.equal(await p.locator('.trip-directions').count(),0)
  await button('Hide route')
  await p.reload()
  await button('Show road route')
  await visible('4 min · 1.5 km')
  const turn = p.getByRole('button',{name:/Turn left/})
  await turn.click()
  assert.equal(await turn.getAttribute('aria-pressed'),'true')
  await button('Full route')
  assert.equal(await turn.getAttribute('aria-pressed'),'false')
  await button('Hide route')
  assert.equal(await p.locator('.trip-directions').count(),0)
  await button('Dispatch')
  const appChoice = p.getByRole('combobox',{name:'Navigation app'})
  assert.equal(await appChoice.inputValue(),'google')
  await appChoice.selectOption('local')
  await button('Start trip')
  await checkStock(100, 0, 100)
  await p.unroute('**/api/deliveries/*/route')
  await p.context().setGeolocation({latitude:28.705,longitude:77.205})
  await button('Start navigation')
  await visible('Near destination. Check the drop-off location.').catch(async e=>{console.log(origins,await p.locator('.trip-summary').allTextContents());throw e})
  await button('Enable voice')
  await button('Mute voice')
  assert.deepEqual(origins.at(-1),[77.205,28.705])
  await p.context().setGeolocation({latitude:28.71,longitude:77.21})
  await visible('Checking route deviation…')
  await p.context().setGeolocation({latitude:28.711,longitude:77.211})
  await p.getByText('Near destination. Check the drop-off location.',{exact:true}).waitFor({timeout:25000})
  assert.deepEqual(origins.at(-1),[77.211,28.711])
  const beforeOffline = origins.length
  await p.context().setOffline(true)
  await p.context().setGeolocation({latitude:28.711,longitude:77.2128})
  await p.locator('.trip-summary').getByText(/Checking route deviation/).waitFor()
  await p.context().setGeolocation({latitude:28.711,longitude:77.213})
  await p.locator('.trip-summary').getByText(/Saved route/).waitFor()
  assert.equal(origins.length,beforeOffline)
  await p.context().setOffline(false)
  await p.getByText('Near destination. Check the drop-off location.',{exact:true}).waitFor()
  assert.deepEqual(origins.at(-1),[77.213,28.711])
  await button('Stop navigation')
  await p.context().setGeolocation({latitude:28.705,longitude:77.205})
  console.log('GPS guidance and rerouting passed')
  await button('Share current position once')
  await p.getByText(/Last position at/).waitFor()
  await fill('amount', '100')
  await p.context().setOffline(true)
  await button('Record delivery')
  await visible('Queued on this device')
  await p.context().setOffline(false)
  await p.getByText(/^Delivery #7[0-9]{11} · DELIVERED · 100 delivered$/).first().waitFor()
  await login('citizen')
  await link('Account')
  await visible('Application rejected. Your citizen access is unchanged.')
  assert.match(await p.locator('.gw-user').innerText(), /Alex Kumar/)
  await link('Deliveries')
  await button('Confirm receipt of 100')
  await visible('CONFIRMED')
  await link('My requests')
  await visible('HIGH · CONFIRMED')
  await link('Request assistance')
  await choose('resourceId')
  await p.selectOption('[name=urgency]', 'LOW')
  await fill('quantity', '4')
  await fill('people', '4')
  await button('Choose location')
  await location()
  await button('Review request')
  await button('Submit request')
  await visible('Request submitted.')
  await link('My requests')
  await button('Cancel request')
  await p.getByText('LOW · REQUESTED').waitFor({ state: 'hidden' })
  await button('Refresh')
  await p.getByRole('button', { name: 'Refresh', exact: true, disabled: false }).waitFor()
  await visible('HIGH · CONFIRMED')
  assert.equal(await p.locator('main article').count(), 1)
  await link('Request history')
  await visible('LOW · CANCELLED')
  const priorities = p.locator('main article .priority')
  assert.deepEqual(await priorities.allTextContents(), ['LOW · CANCELLED', 'HIGH · CONFIRMED'])
  const refs = (await p.locator('main article').allInnerTexts()).map(t=>t.match(/Request #(\d{12})/)?.[1])
  assert(refs.every(ref=>/^[1-3]\d{11}$/.test(ref)) && new Set(refs).size === 2)
  const sort = p.getByRole('combobox', {name:'Sort', exact:true})
  await sort.selectOption('oldest')
  assert.deepEqual(await priorities.allTextContents(), ['HIGH · CONFIRMED', 'LOW · CANCELLED'])
  await sort.selectOption('newest')
  const urgency = p.getByRole('combobox', {name:'Filter', exact:true})
  await urgency.selectOption('HIGH')
  assert.deepEqual(await priorities.allTextContents(), ['HIGH · CONFIRMED'])
  await urgency.selectOption('CRITICAL')
  await visible('No matching requests.')
  await button('Clear filter')
  assert.equal(await priorities.count(), 2)
  await link('Notifications')
  await p.locator('main article').first().waitFor()
  assert((await p.locator('main').innerText()).includes('Request #'+refs[0]))
  await button('Sign out')
  await p.waitForSelector('#signin-form')
  assert.deepEqual(errors, [])
  for (const path of ['/screens', '/demo/screens', '/demo/citizen-home']) {
    await p.goto(origin + path, {waitUntil:'domcontentloaded'})
    await p.waitForURL(origin + '/welcome')
    assert.equal(await p.locator('a[href^="/demo/"]').count(), 0)
  }
  assert.deepEqual(errors, [])
  assert.deepEqual(
    manifest.filter((path) => !routes.has(path)),
    [],
  )
  console.log('All 48 live paths visited, offline sync and layout checks passed')
  console.log('Delivery and citizen confirmation passed')
  assert(messages.some(m=>m.to==='+12025550123' && m.message.includes('AidNexus')))
  assert(mail.some(body=>body.includes('citizen@example.test') && body.includes('AidNexus')))
  console.log('SMS and SMTP email delivered to local receivers')
  if(process.env.AID_LOAD === '1'){
    const results=[]
    const started=performance.now()
    await Promise.all(Array.from({length:24},async()=>{
      for(let i=0;i<20;i++){
        const before=performance.now()
        const res=await fetch(root+'/api/dashboard',{headers:{Authorization:'Bearer '+token}})
        await res.arrayBuffer()
        results.push({status:res.status,ms:performance.now()-before})
      }
    }))
    const counts=Object.fromEntries(Object.entries(Object.groupBy(results,r=>r.status)).map(([key,v])=>[key,v.length]))
    console.log('Local dashboard load',counts,'p95 ms',Math.round(results.sort((a,b)=>a.ms-b.ms)[455].ms),'elapsed ms',Math.round(performance.now()-started))
    assert(results.some(r=>r.status===200) && results.every(r=>[200,429].includes(r.status)))
  }
} finally {
  await browser?.close()
  server?.httpServer.close()
  roads.close()
  smtp.close()
  sms.close()
  app.kill()
}
