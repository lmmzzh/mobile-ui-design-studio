const { chromium } = require("playwright-core")
const { pathToFileURL } = require("node:url")
const assert = require("node:assert/strict")
const fixture = require("./fixtures/stress-fixtures.json")

async function run() {
  const browser = await chromium.launch({channel: "chrome", headless: true})
  try {
    const page = await browser.newPage()
    const failures = []
    page.on("pageerror", e => failures.push(e.message))
    let checked = 0
    for (const width of fixture.widths) {
      await page.setViewportSize({width, height: fixture.height})
      await page.goto(pathToFileURL("examples/field-journal.html").href)
      const cases = await page.evaluate(async f => {
        await document.fonts.ready
        const control = document.querySelector("#baseline")
        const snapshot = control.innerHTML
        const figure = document.querySelector("#variation")
        const original = records[0]
        const results = []
        const rect = node => node.getBoundingClientRect()
        const originalButton = rect(figure.querySelector(".add"))
        for (const dir of ["ltr", "rtl"]) {
          figure.dir = dir
          for (const mode of ["saved", "large"]) {
            for (const count of f.counts) {
              records[0] = [...original]
              records[0][2] = f.species
              records[0][3] = f.location
              records[0][5] = count
              render(figure, mode)
              const list = figure.querySelector(".entries")
              const button = rect(figure.querySelector(".add"))
              const rows = [...list.querySelectorAll("li")]
              const problems = []
              if (rows.length !== 5 || rows[0].querySelector(".count").textContent !== String(count))
                problems.push("wrong data")
              if (list.scrollWidth > list.clientWidth || button.y !== originalButton.y)
                problems.push("overflow or action moved")
              for (const row of rows) {
                const badge = row.querySelector(".count")
                const range = document.createRange()
                range.selectNodeContents(badge)
                const text = rect(range), box = rect(badge), bounds = rect(row)
                const label = row.querySelector(".identity")
                const name = rect(label)
                const left = box.left - text.left, right = text.right - box.right
                if (!text.width || Math.max(left, right) > f.textTolerance)
                  problems.push({value: badge.textContent, left, right})
                if (name.right > box.left && name.left < box.right) problems.push("collision")
                if (box.right > bounds.right || box.left < bounds.left || label.scrollWidth > label.clientWidth)
                  problems.push("column overflow")
              }
              list.scrollTop = list.scrollHeight
              const last = rect(rows.at(-1))
              if (last.top < rect(list).top || last.bottom > Math.min(rect(list).bottom, button.top))
                problems.push("last row unreachable")
              list.scrollTop = 0
              results.push({width: innerWidth, screen: list.clientWidth, dir, mode, count,
                font: getComputedStyle(list.querySelector(".count")).font, problems})
            }
          }
        }
        records[0] = original
        figure.removeAttribute("dir")
        render(figure, "saved")
        if (control.innerHTML !== snapshot || control.querySelector(".entries").innerText !==
            figure.querySelector(".entries").innerText) throw new Error("control or reset changed")
        return results
      }, fixture)
      checked += cases.length
      failures.push(...cases.filter(c => c.problems.length))
    }
    assert.equal(checked, 64)
    if (failures.length) {
      console.error(browser.version(), JSON.stringify(failures))
      throw new Error(failures.length + " failures in " + checked + " cases")
    }
    console.log("PASS ·", browser.version(), checked, "journal cases, both text edges, columns, last row, reset")
  } finally { await browser.close() }
}
run().catch(error => { console.error(error); process.exitCode = 1 })
