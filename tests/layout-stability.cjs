const { chromium } = require("playwright-core")
const { pathToFileURL } = require("node:url")
const assert = require("node:assert/strict")
const fixture = require("./fixtures/stress-fixtures.json")

async function run() {
  const browser = await chromium.launch({channel: "chrome", headless: true})
  try {
    const page = await browser.newPage()
    for (const width of fixture.widths) {
      await page.setViewportSize({width, height: fixture.height})
      await page.goto(pathToFileURL("examples/field-journal.html").href)
      const states = await page.evaluate(async f => {
        await document.fonts.ready
        const figure = document.querySelector("#variation")
        records[0][2] = f.species
        records[0][3] = f.location
        // These names are unique fixture labels, not a proposed production key.
        for (let i = 0; i < f.extraRows; i++)
          records.push(["Today", "duck", "Mallard " + i, "North pond", "09:00", 1])
        return ["saved", "issue", "recovered", "large"].map(mode => {
          render(figure, mode)
          const list = figure.querySelector(".entries")
          if (mode === "saved") list.scrollTop = f.scrollTop
          const rows = [...list.querySelectorAll("li")]
          const bounds = list.getBoundingClientRect()
          const first = rows.find(row => row.getBoundingClientRect().bottom > bounds.top)
          const button = figure.querySelector(".add").getBoundingClientRect()
          const top = list.scrollTop
          const offset = first.getBoundingClientRect().top - bounds.top
          list.scrollTop = list.scrollHeight
          const last = rows.at(-1).getBoundingClientRect()
          list.scrollTop = top
          return {mode, top, offset, id: first.querySelector(".species").textContent,
            names: rows.map(row => row.innerText), button: [button.x, button.y],
            reachable: last.top >= bounds.top && last.bottom <= Math.min(button.top, bounds.bottom),
            notice: Boolean(figure.querySelector(".notice")), overflow: list.scrollWidth > list.clientWidth}
        })
      }, fixture)
      const [start] = states
      assert.equal(start.top, fixture.scrollTop)
      assert.equal(new Set(start.names).size, 5 + fixture.extraRows)
      for (const state of states) {
        const context = width + " / " + state.mode
        assert.equal(state.notice, state.mode === "issue", context)
        assert.ok(state.reachable && !state.overflow, context)
        assert.deepEqual(state.names, start.names, context)
        assert.deepEqual(state.button, start.button, context)
        if (state.mode !== "large") {
          assert.equal(state.id, start.id, context)
          assert.ok(Math.abs(state.offset - start.offset) <= fixture.anchorTolerance, context)
        }
      }
      console.log(width, states.map(s => [s.mode, s.top, s.id, s.offset]))
    }
    console.log("PASS · sync anchor and recovery, large-type reflow observed")
  } finally { await browser.close() }
}
run().catch(error => { console.error(error); process.exitCode = 1 })
