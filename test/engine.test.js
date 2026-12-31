// Loads the detection engine straight from index.html and checks the main behaviour.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const block = id => html.match(new RegExp(`<script type="text/plain" id="${id}">([\\s\\S]*?)</script>`))[1];
const code = html.match(/<script>(\/\* Obscura engine[\s\S]*?)<\/script>/)[1];
const mod = { exports: {} };
new Function('module', code)(mod);
const engine = mod.exports;
engine.init(block('words'), block('tlds'));

const isMasked = g => g.score >= 55;
function mask(text) {
  const plan = engine.analyze(text), book = new Map();
  engine.assign(plan, book, isMasked, g => g.type);
  return { plan, book, result: engine.apply(plan, book, isMasked) };
}

const sample = block('sample').trim();

test('sensitive values in the sample are masked', () => {
  const out = mask(sample).result.text;
  for (const v of ['narnia', 'bluebird', 'k.adel', 'Karim Adel', '10.20.4.17', 'nileretail', 'AKIAIOSFODNN7EXAMPLE', '+20 10 1234 5678'])
    assert.ok(!out.toLowerCase().includes(v.toLowerCase()), `${v} is still visible`);
});

test('hashes, CVE numbers and MITRE IDs stay readable', () => {
  const out = mask(sample).result.text;
  for (const v of ['9f2feb0f1ef425b292f2f94c0f3d5b1c7e2a4d6b8c0e1f3a5b7d9c1e3f5a7b9d', 'CVE-2021-34527', 'T1059.001'])
    assert.ok(out.includes(v), `${v} was changed`);
});

test('the same value always gets the same alias', () => {
  const { result } = mask('Host: narnia\nWe isolated narnia at 09:41.');
  assert.equal(new Set(result.reps.map(r => r.alias)).size, 1);
  assert.equal(result.reps.length, 2);
});

test('no masked value leaks into the output', () => {
  const { plan, result } = mask(sample);
  assert.deepEqual(engine.leaks(plan, result, isMasked), []);
});

test('restore turns aliases back into the original values', () => {
  const { book } = mask('Host: narnia\nIP: 10.20.4.17');
  assert.equal(engine.restore('HOST-01 used IP-INT-01', book).text, 'narnia used 10.20.4.17');
});
