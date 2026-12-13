'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const pptxgen = require('pptxgenjs');
const {
  addCoverSlide,
  addContentSlide,
  wrapCjk,
  THEMES,
  FONT_PRESETS,
} = require('../../skills/lyceum/scripts/compose.js');

const page = {
  section: '01 · 核对', title: '两个时期采用相同的观测条件吗？',
  runningHeader: 'Unit Test Deck', pageNumber: '02 / 08',
  context: '样本来自两个时段。', reading: '两次测量的时间窗口不同。',
  source: '测试夹具', detail: '需要对齐观察时间。',
};
const chart = {
  ...page, kind: 'chart', type: 'column', metric: '时长（秒）',
  labels: ['春', '秋'], series: [{ name: '时长', values: [2, 4] }],
  kpi: { value: '+2.0 s', label: '春秋均值差' },
};

test('preserve terms, quantities, math tokens, parentheses and source text across narrow columns', () => {
  for (const term of ['Top-1', 'ResNet-50', '2.3 个百分点', '64.4%', '200 ms', 'λ = 0', '(×2)']) {
    const sentence = '用相同的条件核对' + term + '这一项，结果是否可靠？';
    const wrapped = wrapCjk(sentence, 2.55, 14);
    assert.equal(wrapped.replace(/\n/g, ''), sentence);
    assert.ok(wrapped.includes(term), wrapped);
    assert.doesNotMatch(wrapped, /\n[，。？！)\]]/);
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
    { ...page, kind: 'roadmap', stages: [{ name: 's1', detail: 'd1' }] },
    { ...page, kind: 'timeline', periods: ['Q1', 'Q2'], tasks: [{ name: 't1', start: 0, span: 1 }] },
    { ...page, kind: 'questions', umbrella: '总问题', items: [{ code: 'Q1', title: '单一', detail: '不足两项' }] },
  ]) assert.throws(() => addContentSlide(deck, invalid));
  assert.equal(deck._slides.length, 0);
});

test('all 8 layouts, named themes and font presets serialize cleanly without mutating input', async () => {
  const d = new pptxgen();
  d.layout = 'LAYOUT_WIDE';
  const original = JSON.stringify(chart);

  addCoverSlide(d, {
    category: '测试封面',
    title: '学术汇报示例标题',
    subtitle: '用于验证 Beamer Metropolis 封面与右侧摘要卡序列化',
    highlights: [
      { label: '问题', value: '检验封面结构化卡片。' },
      { label: '结论', value: '输出原生可编辑对象。' },
    ],
    authors: 'Tester',
    meta: 'Test Lab · 2026',
  }, { preset: 'academy-blue', fontPreset: 'office-classic' });

  for (const input of [
    chart,
    { ...chart, type: 'line', series: [...chart.series, { name: 'B', values: [1, 2] }] },
    { ...page, kind: 'table', rows: [['A', 'B'], ['X', '1'], ['Y', '2']], numeric: [1], highlight: 1 },
    { ...page, kind: 'process', steps: ['输入', '清理', '核对'].map((name, i) => ({ name, notation: `f_${i}`, detail: '记录时间。' })) },
    { ...page, kind: 'reading', label: '记录', passage: '第一段。', comment: '解读' },
    {
      ...page, kind: 'roadmap',
      stages: [
        { step: 'S1', name: '输入', detail: '基础模块。', kind: 'baseline' },
        { step: 'S2', name: '建模', detail: '核心创新。', kind: 'proposed' },
        { step: 'S3', name: '验证', detail: '基准评估。', kind: 'baseline' },
      ],
      planB: { label: 'Plan B', detail: '备选降级方案。' },
    },
    {
      ...page, kind: 'timeline',
      periods: ['Q1', 'Q2', 'Q3', 'Q4'],
      tasks: [
        { name: '调研', start: 0, span: 1.5, kind: 'core' },
        { name: '方法', start: 1, span: 2, kind: 'innovation', deliverable: '模型' },
        { name: '验证', start: 2.5, span: 1.5, kind: 'milestone' },
      ],
      milestones: [{ col: 2, label: 'M1 中期' }],
    },
    {
      ...page, kind: 'questions',
      umbrella: '如何在保持理论保证的前提下加速求解？',
      items: [
        { code: 'Q1', title: '瓶颈定位', detail: '分析冲突树开销。', criterion: '判据：时间剖析' },
        { code: 'Q2', title: '启发式学习', detail: '排序候选节点。', criterion: '判据：开销 ≤ 15%' },
      ],
    },
  ]) addContentSlide(d, input, { preset: 'blueprint-teal', accent: '00675F' });

  assert.equal(d._slides.length, 9);
  assert.ok(THEMES['academic-blue'] && FONT_PRESETS['editorial-serif']);
  assert.equal(JSON.stringify(chart), original);
  const file = await d.write({ outputType: 'nodebuffer' });
  assert.equal(file.subarray(0, 2).toString(), 'PK');
});
