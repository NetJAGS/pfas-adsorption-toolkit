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

test('preserves empty spreadsheet columns and reports original line numbers', () => {
  for (const line of ['\t2\t3', '2\t3\t', '2\t\t3', '2,3,', '0x10,1', '\t']) {
    assert.throws(() => parseRows('\n1,2\n' + line), /Row 3/);
  }
  assert.deepEqual(parseRows(' 1e-3\t .2 '), [{time:0.001, ct:0.2}]);
});

test('small synthetic values retain significant digits on screen', () => {
  const { formatValue } = require('../core.js');
  const [result] = calculate(0.02, 60, 30, [{time:1,ct:0.014}]);
  assert.equal(formatValue(result.qt), '0.012');
  assert.equal(formatValue(result.ct), '0.014');
  assert.equal(formatValue(result.removal), '30');
  assert.equal(Number(formatValue(-1.2345e-8)), -1.2345e-8);
});
