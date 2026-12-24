// Renders the REAL Bloko diagram engine frame by frame on a virtual clock (deterministic, no dropped frames).
// usage: node capture-boards.cjs <name> <hash> <seconds> [fps]
const puppeteer = require('puppeteer-core')
const fs = require('fs')
const path = require('path')
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const [name, hash, secs, fpsArg] = process.argv.slice(2)
const FPS = Number(fpsArg || 30)
const N = Math.round(Number(secs) * FPS)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const FAKE_CLOCK = `
(() => {
  let now = 0
  let id = 1
  const rafs = []
  const timers = []
  const realNow = Date.now()
  performance.now = () => now
  Date.now = () => realNow + now
  window.requestAnimationFrame = (cb) => { rafs.push(cb); return id++ }
  window.cancelAnimationFrame = () => {}
  const st = window.setTimeout.bind(window)
  window.setTimeout = (cb, ms = 0, ...a) => { const t = { id: id++, at: now + (ms || 0), cb, a }; timers.push(t); return t.id }
  window.clearTimeout = (i) => { const k = timers.findIndex((t) => t.id === i); if (k >= 0) timers.splice(k, 1) }
  window.__step = (ms) => {
    now += ms
    for (let guard = 0; guard < 50; guard++) {
      const due = timers.filter((t) => t.at <= now).sort((x, y) => x.at - y.at)
      if (!due.length) break
      for (const t of due) { timers.splice(timers.indexOf(t), 1); try { t.cb(...t.a) } catch (e) {} }
    }
    const q = rafs.splice(0, rafs.length)
    for (const cb of q) { try { cb(now) } catch (e) {} }
  }
})()
`

;(async () => {
  const dir = path.join(__dirname, 'boards', name)
  fs.mkdirSync(dir, { recursive: true })
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--force-color-profile=srgb'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 2.2 })
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle0' })
  await page.evaluate(() => { localStorage.setItem('mdt:lang', 'en'); localStorage.setItem('mdt:theme', 'light') })
  await page.evaluateOnNewDocument(FAKE_CLOCK)
  await page.goto('http://127.0.0.1:5173/' + hash, { waitUntil: 'networkidle0' })
  await page.reload({ waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  await sleep(1200)
  await page.addStyleTag({ content: '.eraser{display:none!important} *{cursor:none!important}' })
  await page.evaluate(() => window.__step(1))
  await sleep(400)
  await page.waitForSelector('.stage svg', { timeout: 20000 })
  const el = await page.$('.stage svg')
  for (let f = 0; f < N; f++) {
    await page.evaluate((ms) => window.__step(ms), 1000 / FPS)
    await sleep(15)
    await el.screenshot({ path: path.join(dir, String(f).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92 })
    if (f % 60 === 0) console.log(name, f, '/', N)
  }
  await browser.close()
})().catch((e) => { console.error(e); process.exit(1) })
