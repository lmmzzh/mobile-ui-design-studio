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
    const measure = page.locator("#measure")
    const coordinates = page.locator("#images input[type=number]")
    const delta = page.locator("#delta")
    const markers = page.locator(".marker:visible")
    const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
    async function mark(values) {
      for (const [i, value] of values.entries()) await coordinates.nth(i).fill(String(value))
    }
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
    assert.equal(await measure.isVisible(), false)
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
    await measure.click()
    assert.ok(await fits())
    await mark([90, 600, 180, 1200])
    assert.equal(await markers.count(), 2)
    assert.equal(await delta.textContent(), "Δx 0 px · Δy 0 px")
    await mark([90, 600, 205, 1170])
    assert.equal(await delta.textContent(), "Δx +12.5 px · Δy -15 px")
    await coordinates.first().fill("361")
    assert.equal(await markers.count(), 1)
    assert.equal(await delta.isVisible(), false)
    await page.setViewportSize({width: 1080, height: 900})
    for (const image of await page.locator("#images img").all()) {
      const {width, height} = await image.boundingBox()
      await image.click({position: {x: width / 2, y: height / 2}})
    }
    assert.equal(await delta.textContent(), "Δx 0 px · Δy 0 px")
    await overlay.click()
    assert.equal(await markers.count(), 0)
    assert.equal(await slider.isVisible(), true)
    await measure.click()
    assert.equal(await slider.isVisible(), false)
    assert.equal(await markers.count(), 2)
    await page.setViewportSize({width: 375, height: 800})
    await load(1, 720, 1200)
    assert.equal(await overlay.isVisible(), false)
    assert.equal(await measure.isVisible(), false)
    assert.equal(await markers.count(), 0)
    assert.ok(await fits())
    await load(1, 360, 720)
    await measure.click()
    assert.equal(await delta.isVisible(), false)
    assert.equal(await coordinates.first().inputValue(), "")
    await mark([0, 0, 10, 25])
    assert.equal(await delta.textContent(), "Δx +10 px · Δy +25 px")
    await files.nth(1).setInputFiles({name: "bad.png", mimeType: "image/png", buffer: Buffer.from("invalid")})
    await page.locator("small").nth(1).getByText(/Invalid image/).waitFor({timeout:3000})
    assert.equal(await delta.isVisible(), false)
    await page.locator("#reset").click()
    assert.equal(await page.locator("img:visible").count(), 0)
    await page.locator("#colors summary").click()
    const ratio = page.locator("#ratio")
    await page.locator("#ink").fill("#000000")
    await page.locator("#surface").fill("#ffffff")
    assert.equal(await ratio.textContent(), "21.00 ∶ 1")
    await page.locator("#ink").fill("#777777")
    assert.equal(await ratio.textContent(), "4.48 ∶ 1")
    await page.locator("#surface").fill("#777777")
    assert.equal(await ratio.textContent(), "1.00 ∶ 1")
    await page.locator("#ink").fill("#00000080")
    assert.equal(await ratio.isVisible(), false)
    assert.ok(await fits())
    assert.deepEqual(errors, [])
    assert.deepEqual(requests, [])
    console.log("PASS · load, overlay, point displacement, contrast, mobile viewport, invalid input, reset, offline")
  } finally {
    await browser.close()
  }
}
run().catch(error => {console.error(error); process.exitCode = 1})
