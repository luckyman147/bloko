const puppeteer = require('puppeteer-core')
const path = require('path')
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const BASE = 'http://127.0.0.1:5173/'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const out = (n) => path.join(__dirname, 'shots', n + '.png')
;(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--force-color-profile=srgb'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 1.2 })
  const open = async (hash) => {
    await page.goto(BASE, { waitUntil: 'networkidle0' })
    await page.evaluate(() => { localStorage.setItem('mdt:lang', 'en'); localStorage.setItem('mdt:theme', 'light') })
    await page.goto(BASE + hash, { waitUntil: 'networkidle0' })
    await page.reload({ waitUntil: 'networkidle0' })
    await page.evaluate(() => document.fonts.ready)
    await sleep(2600)
  }
  await page.setViewport({ width: 1600, height: 1380, deviceScaleFactor: 1.2 })
  await open('#/practice/viral-k')
  await page.screenshot({ path: out('practice-before') })
  await page.evaluate(() => document.querySelectorAll('.option')[0].click())
  await sleep(1800)
  await page.screenshot({ path: out('practice-after') })
  const box = await page.evaluate(() => { const r = document.querySelector('.result').getBoundingClientRect(); return { y: r.y + window.scrollY, h: r.height } })
  console.log('result', JSON.stringify(box))
  await browser.close()
})().catch((e) => { console.error(e); process.exit(1) })
