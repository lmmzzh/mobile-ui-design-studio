// Requires playwright-core and a local Chrome installation. Run from the repository root.
const { chromium } = require("playwright-core")
const { pathToFileURL } = require("node:url")
const assert = require("node:assert/strict")

async function run() {
  const browser = await chromium.launch({ channel: "chrome", headless: true })
  try {
    const page = await browser.newPage({viewport: {width: 375, height: 800}})
    const requests = [], errors = []
    page.on("request", req => { if (/^https?:/.test(req.url())) requests.push(req.url()) })
    page.on("pageerror", e => errors.push(e.message))
    await page.goto(pathToFileURL("skills/mobile-ui-design-studio/assets/compare.html").href)
    const files = page.locator("input[type=file]")
    const overlay = page.locator("#mode")
    async function load(i, width, height) {
      const png = await page.evaluate(([w, h]) => {
        const c = document.createElement("canvas")
        c.width = w
        c.height = h
        c.getContext("2d").fillRect(0, 0, w, h)
        return c.toDataURL().split(",")[1]
      }, [width, height])
      await files.nth(i).setInputFiles({name: "test.png", mimeType: "image/png", buffer: Buffer.from(png, "base64")})
      await page.waitForFunction(([i, w]) => {
        const img = document.images[i]
        return !img.hidden && img.naturalWidth === w
      }, [i, width])
    }
    await load(0, 360, 720)
    assert.equal(await overlay.isVisible(), false)
    await load(1, 360, 720)
    assert.equal(await overlay.isVisible(), true)
    await overlay.click()
    const slider = page.locator("input[type=range]")
    await slider.fill("25")
    assert.equal(await page.locator("#actual").evaluate(el => getComputedStyle(el).opacity), "0.25")
    await overlay.click()
    assert.equal(await slider.isVisible(), false)
    await load(1, 720, 1440)
    assert.equal(await overlay.isVisible(), true)
    await load(1, 720, 1200)
    assert.equal(await overlay.isVisible(), false)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await files.nth(1).setInputFiles({name: "bad.png", mimeType: "image/png", buffer: Buffer.from("invalid")})
    await page.locator("small").nth(1).getByText(/Invalid image/).waitFor({timeout:3000})
    await page.locator("#reset").click()
    assert.equal(await page.locator("img:visible").count(), 0)
    assert.deepEqual(errors, [])
    assert.deepEqual(requests, [])
    console.log("PASS · load, overlay, dimensions, mobile viewport, invalid input, reset, offline")
  } finally {
    await browser.close()
  }
}
run().catch(error => {console.error(error); process.exitCode = 1})
