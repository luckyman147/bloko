// node render.cjs stills 1.5,4,6 [outdir]      -> still frames for review
// node render.cjs full 0 1800 3 [fps=30]        -> frames/%05d.jpg using N parallel browsers
const puppeteer = require('puppeteer-core')
const fs = require('fs')
const path = require('path')
const { pathToFileURL } = require('url')
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const URL = pathToFileURL(path.join(__dirname, 'index.html')).href

async function open() {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--allow-file-access-from-files', '--force-color-profile=srgb', '--font-render-hinting=none'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 })
  await page.goto(URL, { waitUntil: 'networkidle0' })
  await page.evaluate(() => window.ready)
  return { browser, page }
}

;(async () => {
  const [mode, a, b, c, d] = process.argv.slice(2)
  if (mode === 'stills') {
    const dir = b || path.join(__dirname, 'stills')
    fs.mkdirSync(dir, { recursive: true })
    const { browser, page } = await open()
    for (const t of a.split(',').map(Number)) {
      await page.evaluate((x) => window.setTime(x), t)
      await page.screenshot({ path: path.join(dir, 't' + String(t).replace('.', '_') + '.jpg'), type: 'jpeg', quality: 90 })
    }
    await browser.close()
    return
  }
  const start = Number(a), end = Number(b), workers = Number(c || 3), fps = Number(d || 30)
  const dir = path.join(__dirname, 'frames')
  fs.mkdirSync(dir, { recursive: true })
  await Promise.all(
    Array.from({ length: workers }, async (_, w) => {
      const { browser, page } = await open()
      for (let f = start + w; f < end; f += workers) {
        const file = path.join(dir, String(f).padStart(5, '0') + '.jpg')
        if (fs.existsSync(file)) continue
        await page.evaluate((x) => window.setTime(x), f / fps)
        await page.screenshot({ path: file, type: 'jpeg', quality: 94 })
        if (f % 150 === w) console.log('frame', f)
      }
      await browser.close()
    }),
  )
})().catch((e) => { console.error(e); process.exit(1) })
