const test = require('node:test');
const assert = require('node:assert/strict');
const { calculate, parseRows } = require('../core.js');

test('capacity unit conversion and percent removal', () => {
  const result = calculate(100, 60, 30, [{time:48,ct:50}])[0];
  assert.equal(result.qt, 100);
  assert.equal(result.removal, 50);
});
test('initial concentration yields zero capacity', () => {
  assert.equal(calculate(100, 60, 6, [{time:0,ct:100}])[0].qt, 0);
});
test('preserves negative values for Ct above C0', () => {
  assert.equal(calculate(100, 60, 30, [{time:1,ct:105}])[0].qt, -10);
});
test('validates invalid concentration and mass', () => {
  assert.throws(()=> calculate(0,60,30,[{time:0,ct:0}]));
  assert.throws(()=> calculate(100,60,0,[{time:0,ct:80}]));
  assert.throws(()=> calculate(100,60,30,[{time:0,ct:-1}]));
});
test('parses tab-separated and comma-separated rows; sorts by time',()=>{
  const out=calculate(100,60,30,parseRows("time,Ct\n24,50\n0\t100"));
  assert.deepEqual(out.map(p=>p.time),[0,24]);
  assert.throws(()=>parseRows("0,"));
});

test('rejects invalid observations and empty tables', () => {
  assert.throws(() => parseRows('1,abc'));
  assert.throws(() => calculate(100,60,30,parseRows('time,Ct')));
});
test('rejects overflow before export', () => {
  assert.throws(() => calculate(100,1e308,1,[{time:1,ct:0}]), /numeric limits/);
});
