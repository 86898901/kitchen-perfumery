const test = require('node:test')
const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const { existsSync, mkdtempSync, readFileSync, rmSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join } = require('node:path')

test('writes a concise, balanced 20 g formula', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'perfumery-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const dir = join(root, 'output')
  execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: dir }
  })
  const file = join(dir, 'entry.txt')
  assert.ok(existsSync(file))
  const text = readFileSync(file, 'utf8')
  assert.ok(text.length > 400 && text.length < 1800)
  for (const term of [/grams/i, /dilution/i, /maceration/i, /patch test/i, /IFRA/i]) {
    assert.match(text, term)
  }

  // Count hundredths of a gram to avoid floating-point rounding errors.
  const sections = [...text.matchAll(/^(TOP|HEART|BASE) · ([\d.]+) g\n([^\n]+(?:\n[^\n]+)*)/gm)]
  assert.deepEqual(sections.map(m => m[1]), ['TOP', 'HEART', 'BASE'])
  let total = 0
  for (const [, name, weight, rows] of sections) {
    let subtotal = 0
    for (const row of rows.split('\n')) {
      assert.match(row, /^\d+\.\d\d g\s+\S/)
      subtotal += Math.round(parseFloat(row) * 100)
    }
    assert.equal(subtotal, Math.round(Number(weight) * 100), name)
    total += subtotal
  }
  assert.equal(total, 200)
  assert.match(text, /18\.00 g perfumer's alcohol.*2\.00 g concentrate.*1:9.*10%/)
})
