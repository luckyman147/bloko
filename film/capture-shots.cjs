// Captures real screenshots of the running Bloko app (dev server on 5173) for use in the film.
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
  const open = async (hash, lang = 'en') => {
    await page.goto(BASE, { waitUntil: 'networkidle0' })
    await page.evaluate((l) => { localStorage.setItem('mdt:lang', l); localStorage.setItem('mdt:theme', 'light') }, lang)
    await page.goto(BASE + hash, { waitUntil: 'networkidle0' })
    await page.reload({ waitUntil: 'networkidle0' })
    await page.evaluate(() => document.fonts.ready)
    await sleep(2600) // let the board animation settle into a lively moment
  }
  for (const lang of ['en', 'fr', 'ar']) {
    await open('#/customer-journey/3', lang)
    await page.screenshot({ path: out('lesson-' + lang) })
    console.log('lesson', lang)
  }
  await open('#/', 'en')
  await page.screenshot({ path: out('home') })
  // drawer
  await open('#/customer-journey/3', 'en')
  await page.click('.top .icon-btn')
  await sleep(900)
  await page.evaluate(() => document.querySelectorAll('.drawer details').forEach((d) => d.setAttribute('open', '')))
  await sleep(500)
  await page.screenshot({ path: out('drawer') })
  // practice: before and after the best answer
  await open('#/practice/viral-k', 'en')
  await page.screenshot({ path: out('practice-before') })
  const n = await page.$$eval('.option', (o) => o.length)
  for (let i = 0; i < n; i++) {
    await page.evaluate((k) => document.querySelectorAll('.option')[k].click(), i)
    await sleep(1800)
    const best = await page.evaluate(() => !!document.querySelector('.result.best'))
    console.log('option', i, best)
    if (best) {
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.screenshot({ path: out('practice-after') })
      const box = await page.evaluate((k) => { const r = document.querySelectorAll('.option')[k].getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } }, i)
      console.log('best box', JSON.stringify(box))
      break
    }
  }
  await open('#/blueprints', 'en')
  await page.screenshot({ path: out('blueprints') })
  await browser.close()
})().catch((e) => { console.error(e); process.exit(1) })
