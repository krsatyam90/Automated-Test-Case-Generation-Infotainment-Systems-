const assert = require('node:assert/strict')
const vm = require('node:vm')
const html = require('node:fs').readFileSync(__dirname + '/index.html', 'utf8')
const fields = { req: { value: html.match(/<textarea[^>]*>(.*?)<\/textarea>/s)[1] },
  run: {}, save: {}, bars: { replaceChildren() {} }, out: {} }
vm.runInNewContext(html.match(/<script>(.*?)<\/script>/s)[1], {
  document: { getElementById: id => fields[id] }
})
assert.match(fields.out.textContent, /9 draft checks · 0 incomplete/)
fields.req.value = 'Call ends -> Resume music\n\nDisconnect ->'
fields.run.onclick()
assert.match(fields.out.textContent, /4 draft checks · 1 incomplete/)
assert.match(fields.out.textContent, /R3 +Disconnect/)
assert.match(fields.out.textContent, /R1-C +Interrupt/)
fields.req.value = ''
fields.req.oninput()
assert.match(fields.out.textContent, /0 draft checks/)
console.log('Review plan checks passed')
