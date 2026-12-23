const assert = require('node:assert/strict')
const { chromium } = require('playwright-core')
const { pathToFileURL } = require('node:url')
const path = require('node:path')
const target = process.argv[2]
assert(target, 'Pass the Pages output directory or deployed URL')
const home = target.startsWith('https://') ? target : pathToFileURL(path.join(target, 'index.html')).href

async function run() {
  const browser = await chromium.launch({channel:'chrome'})
  try {
    const page = await browser.newPage({locale:'zh-CN'})
    const errors = []
    page.on('pageerror', err => errors.push(err.message))
    page.setDefaultTimeout(6000)
    const $ = selector => page.locator(selector)
    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({width, height:850})
      const fit = async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url() + ' at ' + width)
      await page.goto(home, {timeout:25000})
      await fit()
      assert(await $('h1[lang=zh-Hans]').isVisible())
      await $('#language').click()
      assert(await $('h1[lang=en]').isVisible())
      await $('.tabs button').last().click()
      await $('img').evaluate(i=>i.decode())
      assert.match(await $('figcaption').innerText(), /5 CSS px inside/)
      await fit()
      for (const file of ['compare.html','prototype.html','journal.html']) {
        await $('section a[href="' + file + '"]').click()
        await page.waitForURL('**/' + file, {timeout:25000})
        await fit()
        if (file === 'compare.html') {
          await $('#mode').click()
          assert(await $('#opacity').isVisible())
          await $('#reset').click()
          assert(await $('#control').isHidden())
          await $('#example').click()
          await $('#measure').click()
          assert(await $('#guide').isVisible())
        } else if (file === 'prototype.html') {
          await $('#query').fill('budget')
          await $('.row').click()
          await $('nav button').last().click()
          assert.equal(await $('#title').textContent(), 'Budget review')
        } else {
          assert(await $('#variation .notice').isVisible())
          await $('[value=recovered]').check()
          assert(await $('#variation .notice').isHidden())
        }
        await fit()
        await $('a[href="./index.html"]').click()
        await $('#language').waitFor()
      }
      console.log('PASS', width, 'home, sample, prototype, journal')
    }
    assert.deepEqual(errors, [])
  } finally {await browser.close()}
}
run().catch(e => {console.error(e);process.exitCode=1})
