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
    async function checkPhones(count) {
      await page.waitForFunction(n => {
        const stages = [...document.querySelectorAll('.device-stage')]
        return stages.length === n && stages.every(stage => {
          const screen = stage.firstElementChild
          const box = screen.getBoundingClientRect()
          const area = stage.getBoundingClientRect()
          return screen.offsetWidth === 402 && screen.offsetHeight === 874 &&
            Math.abs(box.width - area.width) < 0.1 && Math.abs(box.height - area.height) < 0.1
        })
      }, count)
      for (const stage of await $('.device-stage').all()) {
        const safe = await stage.evaluate(el => {
          const rect = selector => el.querySelector(selector).getBoundingClientRect()
          const screen = el.getBoundingClientRect()
          const pill = rect('.island'), home = rect('.home-bar')
          const top = rect('header, .top, .frame'), bottom = rect('#player, footer, .frame')
          return Math.abs(pill.x + pill.width / 2 - (screen.x + screen.width / 2)) < 0.1 &&
            pill.width > pill.height && pill.y > screen.y && pill.bottom < top.y &&
            bottom.bottom < home.y && home.bottom < screen.bottom &&
            rect('.clock').right < pill.left && rect('.device-ui svg').left > pill.right
        })
        assert(safe, 'Check pill, status icons and home indicator on ' + page.url())
      }
    }
    for (const width of [320, 390, 402, 768, 1280]) {
      await page.setViewportSize({width, height:850})
      const fit = async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url() + ' at ' + width)
      await page.goto(home, {timeout:25000})
      await fit()
      await checkPhones(1)
      assert(await $('h1[lang=zh-Hans]').isVisible())
      await $('#language').click()
      assert(await $('h1[lang=en]').isVisible())
      await $('.tabs button').last().click()
      await $('img').evaluateAll(images => Promise.all(images.map(i => i.decode())))
      assert.match(await $('figcaption').innerText(), /5 CSS px inside/)
      await fit()
      for (const file of ['compare.html','prototype.html','journal.html']) {
        await $('section a[href="' + file + '"]').click()
        await page.waitForURL('**/' + file, {timeout:25000})
        await fit()
        if (file === 'compare.html') {
          await $('#mode').waitFor()
          await checkPhones(2)
          await $('#mode').click()
          await checkPhones(2)
          const positions = await $('#images img').evaluateAll(images => images.map(img => img.getBoundingClientRect().toJSON()))
          assert.deepEqual(positions[0], positions[1])
          assert(await $('#opacity').isVisible())
          await $('#reset').click()
          assert(await $('#control').isHidden())
          await $('#example').click()
          await $('#measure').click()
          assert(await $('#guide').isVisible())
          await checkPhones(2)
          for (const img of await $('#images img').all()) {
            await img.evaluate(el => {
              const r = el.getBoundingClientRect()
              el.dispatchEvent(new MouseEvent('click', {clientX:r.x + r.width / 2, clientY:r.y + r.height / 2}))
            })
          }
          const coords = await $('#images input[type=number]').evaluateAll(fields => fields.map(f => f.valueAsNumber))
          assert(coords.every((v,i) => Math.abs(v - (i%2 ? 687 : 288)) <= 3))
          const png = await page.evaluate(() => {
            const canvas = document.createElement('canvas')
            canvas.width = 300
            canvas.height = 200
            return canvas.toDataURL().split(',')[1]
          })
          await $('input[type=file]').first().setInputFiles({name:'landscape.png', mimeType:'image/png', buffer:Buffer.from(png,'base64')})
          await $('#images img').first().waitFor()
          const raw = await $('#images img').first().boundingBox()
          assert(Math.abs(raw.width / raw.height - 1.5) < 0.01)
          assert.equal(await $('.island:visible').count(), 0)
        } else if (file === 'prototype.html') {
          await checkPhones(1)
          await $('#query').fill('budget')
          await $('.row').click()
          await $('nav button').last().click()
          assert.equal(await $('#title').textContent(), 'Budget review')
          await $('#options').evaluate(el => el.open = true)
          await $('#width').selectOption('Compact')
          await $('#theme').selectOption('Dark')
          await $('#data').selectOption('Long titles')
          await $('#large').check()
          await $('#rtl').check()
          await checkPhones(1)
          assert.equal(await $('#library').evaluate(el => el.offsetWidth), 320)
          await $('#details').click()
          await $('#panel').evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)))
          const save = await $('#save').boundingBox()
          assert(save.y + save.height < (await $('.home-bar').boundingBox()).y)
          assert(await $('#close').evaluate(el => {
            const range = document.createRange()
            range.selectNodeContents(el)
            return range.getClientRects().length === 1
          }))
          await page.keyboard.press('Escape')
          await $('#panel').waitFor({state:'hidden'})
        } else {
          assert(await $('#variation .notice').isVisible())
          await $('[value=recovered]').check()
          assert(await $('#variation .notice').isHidden())
          for (const state of await $('input[name=variant]').all()) {
            await state.check()
            await checkPhones(2)
          }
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
