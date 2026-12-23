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
write('index.html', fs.readFileSync('site/index.html'))
for (const [page, file] of Object.entries({
  'prototype.html': assets + 'prototype.html',
  'compare.html': assets + 'compare.html',
  'journal.html': 'examples/field-journal.html'
})) {
  let html = fs.readFileSync(file,'utf8')
  const mark = page === 'compare.html' ? '<header>' : '<main>'
  assert(html.includes(mark))
  html = html.replace(mark, '<a href="./index.html" style="display:block;width:fit-content;padding:10px 16px;color:#164d40;font:600 14px/1.5 system-ui">← Studio · 返回首页</a>' + mark)
  if (page === 'compare.html') {
    // Exercise the same input handlers as a manual comparison without requesting any files.
    const label = '<p id="status"'
    assert(html.includes(label))
    html = html.replace(label, '<p>Sample · 合成示例 &nbsp; 320 px / Large type / 1234 &nbsp; <button id="example">Reload sample · 重载示例</button></p>' + label)
    html += '<script>const samples = ' + JSON.stringify(samples) + ';' + `
      function samplePair() {
        inputs.forEach((input, i) => {
          const transfer = new DataTransfer()
          const bytes = Uint8Array.from(atob(samples[i]), ch => ch.charCodeAt(0))
          transfer.items.add(new File([bytes], i ? 'after.png' : 'before.png', {type:'image/png'}))
          input.files = transfer.files
          input.dispatchEvent(new Event('change'))
        })
      }
      if (typeof DataTransfer === 'function') {
        byId('example').onclick = samplePair
        samplePair()
      } else byId('example').hidden = true
    </script>`
  }
  write(page, html)
}
