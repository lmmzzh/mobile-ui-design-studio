const { chromium } = require("playwright-core")
const { pathToFileURL } = require("node:url")
const assert = require("node:assert/strict")

async function run() {
  const browser = await chromium.launch({channel: "chrome", headless: true})
  try {
    const page = await browser.newPage({viewport: {width: 1100, height: 880}})
    const errors = []
    const $ = selector => page.locator(selector)
    const text = selector => $(selector).textContent()
    const row = id => $('.row[data-id="' + id + '"]')
    const mode = name => $("nav").getByRole("button", {name}).click()
    const select = (selector, label) => $(selector).selectOption({label})
    const response = value => select("#response", value)
    const replay = () => $("#replay").click()
    const focus = () => page.evaluate(() => document.activeElement.id)
    page.setDefaultTimeout(4000)
    page.on("request", req => { if (!req.url().startsWith("file:")) errors.push(req.url()) })
    page.on("pageerror", err => errors.push(err.message))
    page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()) })
    await page.clock.install({time: new Date("2026-01-01T00:00:00Z")})
    await page.clock.pauseAt(new Date("2026-01-01T00:00:05Z"))
    await page.goto(pathToFileURL(process.argv[2] || "skills/mobile-ui-design-studio/assets/prototype.html").href)
    const advance = ms => page.clock.runFor(ms)

    // Each composition must support the same three tasks.
    const titles = await $(".copy b").allTextContents()
    assert.equal(new Set(titles).size, 5)
    for (const name of ["Find", "Resume", "Recall"]) {
      await mode(name)
      await replay()
      assert.deepEqual(await $(".copy b").allTextContents(), titles)
      assert.equal(await $(".quote").count(), name === "Recall" ? 5 : 0)
      assert.equal(await $("#feature").count(), name === "Resume" ? 1 : 0)
      await $("#query").fill("budget")
      assert.equal(await $(".row").count(), 1)
      await row("03").click()
      assert.equal(await text("#title"), "Budget review")
      assert.equal(await text("#elapsed"), "02:15")
      await $("#query").fill("")
      await $(name === "Resume" ? "#heroPlay" : "#play").click()
      await advance(2000)
      await $("#play").click()
      assert.equal(await text("#elapsed"), "02:17")
      await $("#query").fill("first ferry")
      await row("01").click()
      await $("#details").click()
      assert.equal(await text("#panelTitle"), "Field notes")
      assert.match(await text("#description"), /first ferry/)
      await page.keyboard.press("Escape")
      assert.equal(await focus(), "details")
    }

    await $("#query").fill("budget")
    await row("03").click()
    await $("#play").click()
    for (const name of ["Find", "Resume", "Recall"]) await mode(name)
    await advance(1000)
    assert.equal(await $("#query").inputValue(), "budget")
    assert.equal(await text("#title"), "Budget review")
    assert.equal(await text("#elapsed"), "02:18")
    await select("#data", "No excerpts")
    assert.equal(await $(".quote").count(), 0)
    assert.equal(await text("#elapsed"), "02:18")
    await select("#data", "Empty")
    assert.ok(await $("#player").isHidden())
    assert.match(await text(".empty"), /No recordings/)
    await select("#data", "Normal")
    assert.equal(await text("#elapsed"), "05:24")
    await $("#query").fill("missing")
    await $("#clear").click()
    assert.equal(await focus(), "query")
    assert.equal(await $(".row").count(), 5)

    // Force C → A → B and A2 → A1 → B in the page's real handlers.
    for (const last of ["03", "01"]) {
      await response("Fail")
      await row("01").click()
      await advance(150)
      await response("Slow")
      await row("02").click()
      await response("Instant")
      await row(last).click()
      await $("#play").click()
      await advance(1800)
      assert.equal(await text("#title"), titles[Number(last) - 1])
      assert.equal(await $(".row[aria-pressed=true]").getAttribute("data-id"), last)
      assert.equal(await text("#elapsed"), last === "03" ? "02:16" : "05:25")
      assert.equal(await text("#play"), "Pause")
      await replay()
    }
    await response("Fail")
    await row("02").click()
    await replay()
    await advance(2000)
    assert.equal(await text("#play"), "Play")
    assert.equal(await text("#title"), "Field notes")
    assert.equal(await $("nav [aria-pressed=true]").textContent(), "Recall")
    await $("#record").click()
    await $("#save").evaluate(button => { button.click(); button.click(); button.click() })
    assert.match(await text("#attempts"), /Saving.*1$/)
    await advance(1800)
    assert.match(await text("#attempts"), /failed.*1$/)
    await response("Instant")
    await $("#save").click()
    assert.match(await text("#attempts"), /Saved.*2$/)
    await $("#close").click()
    await $("#reset").click()
    assert.equal(await $("nav [aria-pressed=true]").textContent(), "Find")
    assert.equal(await $("#response").inputValue(), "Instant")

    await page.setViewportSize({width: 320, height: 760})
    await select("#theme", "Dark")
    await select("#width", "Compact")
    await select("#data", "Long titles")
    await $("#large").check()
    await $("#rtl").check()
    for (const name of ["Find", "Resume", "Recall"]) {
      await mode(name)
      await row("05").focus()
      await page.keyboard.press("Enter")
      assert.match(await text("#title"), /^April/)
      assert.ok(await page.evaluate(() =>
        document.documentElement.scrollWidth <= innerWidth &&
        [...document.querySelectorAll("#phone, #entries, .row, #player, #feature")].every(n => n.scrollWidth <= n.clientWidth)))
      await $("#details").focus()
      await page.keyboard.press("Enter")
      assert.equal(await focus(), "close")
      await page.keyboard.press("Escape")
      assert.equal(await focus(), "details")
    }
    // Seek a real browser animation to two intermediate positions. Reverse
    // within the same frame so the sampling itself adds no elapsed time.
    await page.emulateMedia({reducedMotion: "no-preference"})
    await $("#reset").click()
    for (const part of [0.3, 0.7]) {
      const trace = await page.evaluate(fraction => {
        const panel = document.getElementById("panel")
        const y = () => panel.getBoundingClientRect().top
        const open = () => document.getElementById("details").click()
        const close = () => document.getElementById("close").click()
        open()
        const slide = panel.getAnimations()[0]
        const duration = slide.effect.getTiming().duration
        slide.currentTime = duration * fraction
        const before = y()
        close()
        const reversing = y()
        const closing = slide.playbackRate < 0
        slide.currentTime = duration * fraction / 2
        const halfway = y()
        open()
        return {before, reversing, closing, halfway, reopened: y(), opening: slide.playbackRate > 0}
      }, part)
      assert.ok(trace.closing && trace.opening && trace.halfway > trace.before, JSON.stringify(trace))
      assert.ok(Math.abs(trace.before - trace.reversing) < 0.5, JSON.stringify(trace))
      assert.ok(Math.abs(trace.halfway - trace.reopened) < 0.5, JSON.stringify(trace))
      await $("#close").click()
      await $("#panel").waitFor({state: "hidden"})
      assert.equal(await focus(), "details")
    }

    // Also run at normal speed, ending the burst with the panel open.
    await $("#details").click()
    await $("#panel").evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)))
    await page.evaluate(() => {
      for (const id of ["close", "details", "close", "details"]) document.getElementById(id).click()
    })
    assert.equal(await focus(), "close")
    await page.keyboard.press("Escape")
    await $("#panel").waitFor({state: "hidden"})
    assert.ok(await $("#shade").isHidden())
    assert.equal(await focus(), "details")
    assert.equal(await $("#library").evaluate(el => el.inert), false)

    for (const source of ["system", "setting"]) {
      if (source === "system") await page.emulateMedia({reducedMotion: "reduce"})
      else {
        await page.emulateMedia({reducedMotion: "no-preference"})
        await $("#reduce").check()
      }
      await $("#details").click()
      assert.equal(await $("#panel").evaluate(el => el.getAnimations().length), 0)
      assert.equal(await focus(), "close")
      await page.keyboard.press("Escape")
      assert.ok(await $("#panel").isHidden())
      assert.ok(await $("#shade").isHidden())
      assert.equal(await focus(), "details")
    }
    assert.deepEqual(errors, [])
    console.log("PASS · offline prototype, 9 task paths, retained state, race order, guarded save, reset, keyboard, RTL, interruption and reduced motion")
  } finally { await browser.close() }
}
run().catch(error => { console.error(error); process.exitCode = 1 })
