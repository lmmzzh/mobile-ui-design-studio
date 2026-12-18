// Requires playwright-core and local Chrome. Run from the repository root.
const { chromium } = require("playwright-core")
const { pathToFileURL } = require("node:url")
const assert = require("node:assert/strict")

async function inspect(screen) {
  return screen.evaluate(el => {
    const origin = el.getBoundingClientRect()
    function box(node) {
      const r = node.getBoundingClientRect()
      return [r.x - origin.x, r.y - origin.y, r.width, r.height]
    }
    const entries = el.querySelector(".entries")
    const rows = [...entries.querySelectorAll("li")]
    const add = el.querySelector(".add")
    const last = rows.at(-1)
    const geometry = rows.map(box)
    const clipped = rows.some(row => {
      const text = row.querySelector(".identity").getBoundingClientRect()
      const count = row.querySelector(".count").getBoundingClientRect()
      return text.right > count.left || count.right > row.getBoundingClientRect().right
    })
    const start = entries.scrollTop
    entries.scrollTop = entries.scrollHeight
    const reachable = !last || (last.getBoundingClientRect().bottom <= add.getBoundingClientRect().top &&
      last.getBoundingClientRect().top >= entries.getBoundingClientRect().top)
    entries.scrollTop = start
    return {
      action: box(add), color: getComputedStyle(add).backgroundColor,
      records: rows.map(row => row.innerText), geometry, clipped, reachable,
      room: entries.clientHeight, overflow: entries.scrollWidth > entries.clientWidth,
      query: el.querySelector(".search").innerText, notice: !!el.querySelector(".notice"),
      empty: !!el.querySelector(".empty")
    }
  })
}

async function run() {
  const browser = await chromium.launch({channel: "chrome", headless: true})
  try {
    const page = await browser.newPage()
    const errors = []
    page.on("request", req => { if (/^https?:/.test(req.url())) errors.push(req.url()) })
    page.on("pageerror", error => errors.push(error.message))
    const a = page.locator("#baseline .screen"), b = page.locator("#variation .screen")
    for (const width of [320, 375, 768, 1160]) {
      await page.setViewportSize({width, height: 820})
      await page.goto(pathToFileURL("examples/field-journal.html").href)
      const saved = await inspect(a)
      assert.equal(saved.records.length, 5)
      assert.ok(saved.reachable && !saved.clipped && !saved.overflow)
      for (const variant of ["issue", "recovered", "none", "first", "large", "clay"]) {
        await page.locator('input[value="' + variant + '"]').check()
        const next = await inspect(b)
        const scenario = width + " / " + variant
        assert.deepEqual(next.action, saved.action, scenario)
        assert.ok(next.reachable && !next.clipped && !next.overflow, scenario)
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), scenario)
        assert.equal(next.notice, variant === "issue")
        if (next.notice) assert.ok(next.room < saved.room)
        if (variant === "none" || variant === "first") {
          assert.ok(next.empty && !next.records.length)
          assert.equal(next.query === saved.query, variant === "first")
        } else {
          assert.deepEqual(next.records, saved.records, scenario)
          if (variant === "large") assert.ok(next.geometry.some((box, i) => box[3] > saved.geometry[i][3]))
          if (variant === "clay") {
            assert.notEqual(next.color, saved.color)
            assert.deepEqual(next.geometry, saved.geometry, scenario)
          }
        }
      }
      assert.deepEqual(await inspect(a), saved)
    }
    assert.deepEqual(errors, [])
    if (process.argv.includes("--preview")) {
      await page.locator('input[value="issue"]').check()
      await page.setViewportSize({width: 1160, height: 802})
      await page.screenshot({path: "examples/field-journal.png", fullPage: true})
    }
    console.log("PASS · field journal, six variations, action position, list reachability, palette, offline")
  } finally {
    await browser.close()
  }
}
run().catch(error => {console.error(error); process.exitCode = 1})
