'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const pptxgen = require('pptxgenjs');
const { addContentSlide, wrapCjk } = require('../../skills/lyceum/scripts/compose.js');

const page = {
  section: '核对', title: '两个时期采用相同的观测条件吗？',
  context: '样本来自两个时段。', reading: '两次测量的时间窗口不同。',
  source: '测试夹具', detail: '需要对齐观察时间。',
};
const chart = { ...page, kind: 'chart', type: 'column', metric: '时长（秒）',
  labels: ['春', '秋'], series: [{ name: '时长', values: [2, 4] }] };

test('preserve terms, quantities, punctuation and source text across narrow columns', () => {
  for (const term of ['Top-1', 'ResNet-50', '2.3 个百分点', '64.4%', '200 ms']) {
    const sentence = '用相同的条件核对' + term + '这一项，结果是否可靠？';
    const wrapped = wrapCjk(sentence, 2.55, 17);
    assert.equal(wrapped.replace(/\n/g, ''), sentence);
    assert.ok(wrapped.includes(term), wrapped);
    assert.doesNotMatch(wrapped, /\n[，。？！]/);
    assert.match(wrapped, /\n/);
  }
});

test('invalid evidence or overflowing text never adds a partial slide', () => {
  const deck = new pptxgen();
  for (const invalid of [
    { ...chart, source: '' },
    { ...chart, labels: ['too wide '.repeat(20), 'short'] },
    { ...page, kind: 'table', rows: [['A', 'B'], ['X', '1'], ['Y', '2']], numeric: [2] },
    { ...chart, series: [{ name: 'a', values: [NaN, 6] }] },
    { ...chart, labels: ['one', 'two', 'three'] },
    { ...chart, title: '很长的标题'.repeat(20) },
    { ...page, kind: 'table', rows: [['A', 'B'], ['X'], ['Y', 'Z']] },
    { ...page, kind: 'process', steps: [{ name: 'a', detail: 'b' }] },
  ]) assert.throws(() => addContentSlide(deck, invalid));
  assert.equal(deck._slides.length, 0);
});

test('all layouts serialize together, without changing input data', async () => {
  const d = new pptxgen();
  d.layout = 'LAYOUT_WIDE';
  const original = JSON.stringify(chart);
  for (const input of [
    chart,
    { ...chart, type: 'line', series: [...chart.series, { name: 'B', values: [1, 2] }] },
    { ...page, kind: 'table', rows: [['A', 'B'], ['X', '1'], ['Y', '2']], numeric: [1] },
    { ...page, kind: 'process', steps: ['输入', '清理', '核对'].map(name => ({ name, detail: '记录时间。' })) },
    { ...page, kind: 'reading', label: '记录', passage: '第一段。', comment: '解读' },
  ]) addContentSlide(d, input, { accent: '00675F' });
  assert.equal(d._slides.length, 5);
  assert.equal(JSON.stringify(chart), original);
  const file = await d.write({ outputType: 'nodebuffer' });
  assert.equal(file.subarray(0, 2).toString(), 'PK');
});
