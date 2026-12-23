// Replay immutable public examples. No network, source edits or default screenshot writes.
const { chromium } = require('playwright-core')
const { execFileSync } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const fixture = require('./fixtures/stress-fixtures.json')
const revisions = {before: '3335531e2085051569215d0e852eaabcfe82cec7', after: '5b5f6cefee358976f349a7e196808db0c3a90201'}

async function run() {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    console.log('Chrome', browser.version(), process.platform)
    const page = await browser.newPage({ deviceScaleFactor: 2 })
    for (const [name, ref] of Object.entries(revisions)) {
      const html = execFileSync('git', ['show', ref + ':examples/field-journal.html'], {encoding: 'utf8'})
      let total = 0, listFailures = 0, badgeFailures = 0
      for (const width of fixture.widths) {
        await page.setViewportSize({ width, height: fixture.height })
        await page.goto('about:blank')
        await page.setContent(html)
        for (const dir of ['ltr', 'rtl']) for (const mode of ['saved', 'large']) for (const count of fixture.counts) {
          const result = await page.evaluate(async ({dir, mode, count, fixture}) => {
            await document.fonts.ready
            const figure = document.querySelector('#variation')
            figure.dir = dir
            records[0][2] = fixture.species
            records[0][3] = fixture.location
            records[0][5] = count
            render(figure, mode)
            const list = figure.querySelector('.entries')
            const badge = list.querySelector('.count')
            const range = document.createRange()
            range.selectNodeContents(badge)
            const box = badge.getBoundingClientRect(), text = range.getBoundingClientRect()
            return {value: badge.textContent, listOverflow: list.scrollWidth - list.clientWidth,
              left: text.left - box.left, right: box.right - text.right}
          }, {dir, mode, count, fixture})
          assert.equal(result.value, String(count))
          total++
          if (result.listOverflow > 0) listFailures++
          if (Math.min(result.left, result.right) < -fixture.textTolerance) badgeFailures++
          if (width === 320 && dir === 'ltr' && mode === 'large' && count === 1234) {
            console.log(name, result)
            if (process.argv.includes('--capture')) {
              const file = path.join('examples/badge-review', name + '.png')
              await page.locator('#variation .screen').screenshot({path: file})
            }
          }
        }
      }
      console.log(name, {total, listFailures, badgeFailures})
      assert.equal(total, 64)
      if (name === 'before') assert(badgeFailures > listFailures, 'No hidden overflow reproduced. Check font and browser.')
      else assert.equal(badgeFailures + listFailures, 0)
    }
  } finally { await browser.close() }
}
run().catch(e => {console.error(e); process.exitCode = 1})
