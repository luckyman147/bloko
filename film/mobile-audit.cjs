// node mobile-audit.cjs [width] [outdir] : screenshots + horizontal-overflow report for the main pages on a phone viewport
const puppeteer = require('puppeteer-core')
const fs = require('fs')
const path = require('path')
const W = Number(process.argv[2] || 390)
const dir = process.argv[3] || path.join(__dirname, 'mobile')
fs.mkdirSync(dir, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const ROUTES = [
  ['home', '/'], ['lesson', '/customer-journey/3'], ['lesson-long', '/perfect-meta-campaign/4'], ['practice', '/practice'], ['exercise', '/practice/viral-k'],
  ['blueprints', '/blueprints'], ['blueprint', '/blueprints/local-shop/2'], ['cheatsheets', '/cheatsheets'], ['report', '/report'],
  ['ar-lesson', '/ar/customer-journey/3'], ['fr-home', '/fr/'],
]
;(async () => {
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] })
  const page = await browser.newPage()
  await page.setUserAgent('Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36')
  await page.setViewport({ width: W, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle0' })
  await page.evaluate(() => { localStorage.setItem('mdt:lang', 'en'); localStorage.setItem('mdt:theme', 'light') })
  for (const [name, url] of ROUTES) {
    await page.goto('http://127.0.0.1:5173' + url, { waitUntil: 'networkidle0' })
    await page.evaluate(() => document.fonts.ready)
    await sleep(1800)
    const info = await page.evaluate((w) => {
      const de = document.documentElement
      const bad = []
      for (const e of document.querySelectorAll('body *')) {
        if (e.closest('svg')) continue
        const r = e.getBoundingClientRect()
        if (r.width > 0 && (r.right > w + 2 || r.left < -2)) {
          const cs = getComputedStyle(e)
          if (cs.position === 'fixed') continue
          bad.push((e.className && String(e.className).slice(0, 30)) || e.tagName)
        }
      }
      return { sw: de.scrollWidth, cw: de.clientWidth, bad: [...new Set(bad)].slice(0, 8) }
    }, W)
    console.log(name.padEnd(12), 'scrollW', info.sw, 'clientW', info.cw, info.bad.join(' | '))
    await page.screenshot({ path: path.join(dir, name + '.png') })
    if (['lesson', 'exercise', 'home'].includes(name)) await page.screenshot({ path: path.join(dir, name + '-full.jpg'), fullPage: true, type: 'jpeg', quality: 70 })
  }
  // menu drawer and search palette
  await page.goto('http://127.0.0.1:5173/customer-journey/3', { waitUntil: 'networkidle0' })
  await sleep(1200)
  await page.click('.top .icon-btn')
  await sleep(700)
  await page.screenshot({ path: path.join(dir, 'drawer.png') })
  await page.keyboard.press('Escape')
  await sleep(400)
  await page.evaluate(() => document.querySelector('.search-btn')?.click())
  await sleep(600)
  await page.screenshot({ path: path.join(dir, 'search.png') })
  await browser.close()
})().catch((e) => { console.error(e); process.exit(1) })
