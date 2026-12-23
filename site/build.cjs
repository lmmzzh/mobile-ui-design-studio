// Build an allowlisted Pages tree. The offline Skill stays independent of the website.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const out = process.argv[2]
assert(out, 'Usage: node site/build.cjs OUTPUT_DIRECTORY')
fs.mkdirSync(out, {recursive:true})
const write = (name, data) => fs.writeFileSync(path.join(out, name), data)
const assets = 'skills/mobile-ui-design-studio/assets/'
const samples = ['before','after'].map(name => {
  const data = fs.readFileSync('examples/badge-review/' + name + '.png')
  write(name + '.png', data)
  return data.toString('base64')
})
write('.nojekyll','')
// Share the same inert status bar across live views and the sample viewer.
const chrome = fs.readFileSync('site/device.html', 'utf8').trim()
const css = fs.readFileSync('site/device.css', 'utf8')
const fit = `<script>
  const fitDevices = new ResizeObserver(entries => {
    for (const {target, contentRect} of entries) {
      if (contentRect.width) target.style.setProperty('--fit', contentRect.width / 402)
    }
  })
  document.querySelectorAll('.device-stage').forEach(stage => fitDevices.observe(stage))
</script>`
function withDevices(html) {
  assert(html.includes('class="device-stage"') && html.includes('</html>'), 'Missing device mount or page footer')
  return html.replace('</style>', css + '</style>').replace('</html>', fit + '\n</html>')
}
function capture(frame) {
  return `<div class="device-stage"><div class="capture">${chrome}${frame}</div></div>`
}
const home = fs.readFileSync('site/index.html','utf8')
write('index.html', withDevices(home.replace('<!-- device -->', capture(
  '<div class="frame"><img src="before.png" alt="Field Journal · 1234"></div>'
))))
for (const [page, file] of Object.entries({
  'prototype.html': assets + 'prototype.html',
  'compare.html': assets + 'compare.html',
  'journal.html': 'examples/field-journal.html'
})) {
  let html = fs.readFileSync(file,'utf8')
  const mark = page === 'compare.html' ? '<header>' : '<main>'
  assert(html.includes(mark))
  html = html.replace(mark, '<a href="./index.html" style="display:block;width:fit-content;padding:10px 16px;color:#164d40;font:600 14px/1.5 system-ui">← Studio · 返回首页</a>' + mark)
  if (page === 'prototype.html') {
    // A transformed element reports viewport pixels, but scrollTop uses layout pixels.
    html = html
      .replace('<section id="phone"', '<div class="device-stage"><section id="phone"')
      .replace('<div id="library">', chrome + '<div id="library">')
      .replace('</main>', '</div></main>')
      .replace('Width<select', 'Content width<select')
      .replace('entries.scrollTop += target.getBoundingClientRect().top - top',
        'entries.scrollTop += (target.getBoundingClientRect().top - top) * phone.offsetWidth / phone.getBoundingClientRect().width')
  }
  if (page === 'journal.html') {
    // Keep the observed stage when the journal replaces its screen on a state change.
    html = html
      .replaceAll('</figcaption>', '</figcaption><div class="device-stage"></div>')
      .replace('<div class="screen">', '<div class="screen">' + chrome)
      .replace('figure.append(screen)', 'figure.querySelector(".device-stage").append(screen)')
  }
  if (page === 'compare.html') {
    html = html.replace(/<div class="frame">.*?<\/div>/g, frame => capture(frame))
    // Exercise the same input handlers as a manual comparison without requesting any files.
    const label = '<p id="status"'
    assert(html.includes(label))
    html = html.replace(label, '<p>Sample · 合成示例 &nbsp; 320 px test · 402 × 874 preview &nbsp; &nbsp; <button id="example">Reload sample · 重载示例</button></p>' + label)
    const preload = '<script>const samples = ' + JSON.stringify(samples) + ';' + `
      const unframe = () => images.classList.remove('samples')
      inputs.forEach(input => input.addEventListener('change', unframe))
      byId('reset').addEventListener('click', unframe)
      function samplePair() {
        inputs.forEach((input, i) => {
          const transfer = new DataTransfer()
          const bytes = Uint8Array.from(atob(samples[i]), ch => ch.charCodeAt(0))
          transfer.items.add(new File([bytes], i ? 'after.png' : 'before.png', {type:'image/png'}))
          input.files = transfer.files
          input.dispatchEvent(new Event('change'))
        })
        images.classList.add('samples')
      }
      if (typeof DataTransfer === 'function') {
        byId('example').onclick = samplePair
        samplePair()
      } else byId('example').hidden = true
    </script>`
    html = html.replace('</html>', preload + '\n</html>')
  }
  write(page, withDevices(html))
}
