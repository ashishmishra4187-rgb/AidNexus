import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'
const server = await preview({ configFile:false, preview:{port:15982,strictPort:true} })
const browser = await chromium.launch({channel:'chrome',headless:true})
try {
  const p = await browser.newPage({viewport:{width:360,height:740},hasTouch:true,isMobile:true})
  p.setDefaultTimeout(10000)
  await p.goto('http://localhost:15982/', {waitUntil:'domcontentloaded'})
  await p.waitForFunction(()=>navigator.serviceWorker.controller)
  await p.context().setOffline(true)
  await p.reload({waitUntil:'domcontentloaded'})
  await p.locator('.leaflet-image-layer').waitFor()
  await p.waitForFunction(()=>document.querySelector('.leaflet-image-layer')?.naturalWidth>0)
  await p.locator('.leaflet-container').tap()
  assert.match(await p.locator('output').innerText(),/28\.\d+, 77\.\d+/)
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
  await p.context().setOffline(false)
  await p.getByText('Retry connection').click()
  await p.locator('.landing').waitFor()
  console.log('Offline reload, map, coordinates and reconnection passed')
} finally {await browser.close(); server.httpServer.close()}
