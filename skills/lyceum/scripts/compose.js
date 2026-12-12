'use strict';

// Requires only the caller's PptxGenJS instance. All coordinates are in inches.
const defaults = {
  paper: 'FFFFFF', ink: '112943', accent: '1559B5', soft: 'EBF3FF',
  muted: '496079', rule: 'CBD7E1', contrast: 'A64928',
  cjk: 'Microsoft YaHei', latin: 'Segoe UI',
};
const left = 0.69, width = 11.95, bottom = 6.69;

function required(value, key) {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError(key + ' requires text');
}

// Conservative estimate only. Long content must be edited or split, never silently clipped.
function lines(value, w, pt) {
  const capacity = (w * 72 - 6) / pt;
  return value.split('\n').reduce((n, line) => n + Math.max(1, Math.ceil(units(line) / capacity)), 0);
}

// Segment protected terms before dictionary tokenization can split them.
const protectedTerm = /([a-zA-Z0-9]+(?:[-‑][a-zA-Z0-9]+)+|[+−-]?\d[\d,]*(?:\.\d+)?\s*(?:个百分点|毫秒|万|亿|倍|秒|年|月|日|%|％|[kmcµ]?m|[µm]?s|[GMk]?Hz|[GMK]?B))/gu;
const words = new Intl.Segmenter('zh', { granularity: 'word' });
const endMark = /^[，。；、：！？）》】」』”’.,!?;:%％]+$/u;
const openMark = /[（《【「『“‘(]$/u;

function units(token) {
  return [...token].reduce((n, c) => n + (/[ -~]/.test(c) ? .56 : 1), 0);
}

// Keep words and punctuation together. Minimize raggedness at the original type size.
function wrapCjk(value, w, pt) {
  const cap = (w * 72 - 6) / pt;
  return value.split('\n').map(paragraph => {
    if (!/[\u3400-\u9fff]/.test(paragraph) || units(paragraph) <= cap) return paragraph;
    const chunks = [];
    const tokens = paragraph.split(protectedTerm).flatMap((part, i) =>
      i % 2 ? [part] : Array.from(words.segment(part), word => word.segment));
    for (const segment of tokens) {
      const prev = chunks.at(-1);
      if (prev && (endMark.test(segment) || openMark.test(prev) || /^\s+$/.test(segment))) {
        chunks[chunks.length - 1] += segment;
      } else chunks.push(segment);
    }
    const best = Array(chunks.length + 1).fill(Infinity);
    const next = [];
    best[chunks.length] = 0;
    for (let i = chunks.length - 1; i >= 0; i--) {
      let used = 0;
      for (let j = i; j < chunks.length; j++) {
        used += units(chunks[j]);
        if (used > cap) break;
        const score = best[j + 1] + (cap - used) ** 2 +
          (endMark.test(chunks[j].slice(-1)) ? 0 : 3);
        if (score < best[i]) {
          best[i] = score;
          next[i] = j + 1;
        }
      }
    }
    if (!Number.isFinite(best[0])) throw new RangeError('Widen the box for an indivisible term');
    const result = [];
    for (let i = 0; i < chunks.length; i = next[i]) result.push(chunks.slice(i, next[i]).join(''));
    return result.join('\n');
  }).join('\n');
}

function runs(value, theme) {
  return value.split('\n').flatMap((paragraph, i, paragraphs) => {
    const tokens = paragraph.match(/[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]+|[^\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]+/gu) || [''];
    return tokens.map((text, j) => ({ text, options: {
      breakLine: i < paragraphs.length - 1 && j === tokens.length - 1,
      fontFace: /^[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/u.test(text) ? theme.cjk : theme.latin,
    } }));
  });
}

function checkPage(p) {
  if (p.notes != null) required(p.notes, 'notes');
  for (const key of ['title', 'section', 'source', 'context', 'reading']) required(p[key], key);
  switch (p.kind) {
    case 'chart': {
      required(p.metric, 'metric');
      required(p.detail, 'detail');
      if (!['column', 'line'].includes(p.type)) throw new Error('Use column or line');
      if (!Array.isArray(p.labels) || p.labels.length < 2 || p.labels.length > 8)
        throw new RangeError('Use 2–8 categories');
      for (const label of p.labels) {
        required(label, 'category');
        if (lines(label, 6.7 / p.labels.length, 13) > 2)
          throw new RangeError('Shorten category labels or use a wider chart');
      }
      if (!Array.isArray(p.series) || p.series.length < 1 || p.series.length > 2)
        throw new RangeError('Use one or two series');
      for (const row of p.series) {
        required(row.name, 'series.name');
        if (!Array.isArray(row.values) || row.values.length !== p.labels.length ||
            !Array.from(row.values).every(Number.isFinite)) throw new Error('Expected one finite number per category');
      }
      break;
    }
    case 'table': {
      const cols = p.rows?.[0]?.length;
      if (!Array.isArray(p.rows) || p.rows.length < 3 || p.rows.length > 6 || cols < 2 || cols > 6)
        throw new RangeError('Use 2–6 columns, a header and 2–5 rows');
      for (const row of p.rows) {
        if (!Array.isArray(row) || row.length !== cols) throw new Error('All rows must match the header');
        for (const cell of row) required(cell, 'table cell');
      }
      if (p.highlight != null && (!Number.isInteger(p.highlight) || p.highlight < 1 || p.highlight >= p.rows.length))
        throw new RangeError('Highlight must refer to a data row');
      if (p.numeric != null && (!Array.isArray(p.numeric) ||
          !p.numeric.every(v => Number.isInteger(v) && v >= 0 && v < cols)))
        throw new RangeError('Numeric columns must be zero-based column indices');
      if (p.widths != null && (!Array.isArray(p.widths) || p.widths.length !== cols ||
          !p.widths.every(v => Number.isFinite(v) && v > 0))) throw new Error('Invalid column weights');
      break;
    }
    case 'process':
      if (!Array.isArray(p.steps) || ![3, 4].includes(p.steps.length))
        throw new RangeError('Use 3 or 4 ordered steps');
      for (const step of p.steps) {
        required(step.name, 'step.name');
        required(step.detail, 'step.detail');
      }
      break;
    case 'reading':
      for (const key of ['passage', 'detail', 'label', 'comment']) required(p[key], key);
      break;
    default: throw new Error('Choose chart, table, process or reading');
  }
}

function addContentSlide(deck, page, theme = {}) {
  checkPage(page);
  const t = { ...defaults, ...theme };
  for (const key of ['paper', 'ink', 'accent', 'soft', 'muted', 'rule', 'contrast']) {
    if (!/^[a-f\d]{6}$/i.test(t[key])) throw new Error('Expected six hex digits for ' + key);
  }
  // Defer mutation until every text and table region has passed the fit checks.
  const draw = [];
  const text = (value, x, y, w, h, size, color = t.ink, more = {}) => {
    value = wrapCjk(value, w, size);
    if (lines(value, w, size) * size * 1.35 > h * 72 * 1.1)
      throw new RangeError('Shorten or split this text: ' + value.slice(0, 48));
    draw.push(s => s.addText(runs(value, t), {
      x, y, w, h, fontFace: t.cjk, fontSize: size, color, margin: 0, wrap: true,
      valign: 'mid', paraSpaceAfter: 0, paraSpaceBefore: 0, ...more,
    }));
  };
  const rule = (x, y, w, arrow = false) => draw.push(s => s.addShape(deck.ShapeType.line, {
    x, y, w, h: 0, line: arrow ? { color: t.accent, width: 1.6, endArrowType: 'triangle' }
      : { color: t.rule, width: .85 },
  }));

  const titleH = lines(page.title, width, 30) > 1 ? 1.16 : .65;
  const top = 1.59 + titleH;
  const end = bottom - .94;
  const h = end - top;
  text(page.section, left, .28, width, .30, 14, t.accent, { bold: true });
  text(page.title, left, .68, width, titleH, 30, t.ink, { bold: true });
  text(page.context, left, top - .76, width, .41, 16, t.muted);
  rule(left, top - .19, width);
  rule(left, end + .08, width);
  text(page.reading, left, end + .18, width, .76, 18, t.ink, { bold: true });
  text(page.source, left, 6.91, width, .31, 12, t.muted);

  const notes = ['Lyceum role: ' + (page.kind === 'reading' ? 'reading' : 'content'),
    'Source: ' + page.source, page.context, page.reading];
  if (page.kind === 'chart') {
    const { labels, series, metric, type } = page;
    const isLine = type === 'line';
    const values = series.flatMap(row => row.values);
    const data = series.map(row => ({ name: row.name, labels: [...labels], values: [...row.values] }));
    text(metric, left, top, 7.35, .37, 16, t.ink, { bold: true });
    draw.push(s => s.addChart(isLine ? deck.ChartType.line : deck.ChartType.bar, data, {
      x: left, y: top + .43, w: 7.48, h: h - .46, showTitle: false,
      barDir: 'col', barGrouping: 'clustered', chartColors: series.length === 1 ? [t.accent] : [t.accent, t.contrast],
      chartArea: { fill: { color: t.paper } }, plotArea: { fill: { color: t.paper } },
      showLegend: series.length > 1, legendPos: 'b', legendFontFace: t.latin,
      legendColor: t.ink, legendFontSize: 14,
      catAxisLabelFontFace: t.cjk, catAxisLabelFontSize: 13, catAxisLabelColor: t.ink,
      valAxisLabelFontFace: t.latin, valAxisLabelFontSize: 13, valAxisLabelColor: t.muted,
      valGridLine: { color: t.rule, size: .65 }, catGridLine: { style: 'none' },
      ...(Math.min(...values) >= 0 ? { valAxisMinVal: 0 } : {}),
      ...(Math.max(...values) <= 0 && Math.min(...values) < 0 ? { valAxisMaxVal: 0 } : {}),
      lineDataSymbol: 'circle', lineDataSymbolSize: 6, lineSize: 2,
      showValue: series.length === 1 && labels.length <= 6,
      dataLabelPosition: isLine ? 't' : 'outEnd', dataLabelFontFace: t.latin,
      dataLabelFontSize: 14, dataLabelColor: t.ink, dataLabelFormatCode: page.format || 'General',
    }));
    text(page.detail, 8.59, top + .12, 4.05, h - .22, 19);
    notes.push(metric, ['category', ...series.map(s => s.name)].join(' | '));
    labels.forEach((v, i) => notes.push([v, ...series.map(s => s.values[i])].join(' | ')));
  }
  if (page.kind === 'table') {
    const weights = page.widths || page.rows[0].map(() => 1);
    const total = weights.reduce((a, b) => a + b, 0);
    const colW = weights.map(w => w / total * width);
    if (colW.some(w => w < .55)) throw new RangeError('Widen narrow table columns');
    const rowH = Math.min(.82, h / page.rows.length);
    const rows = page.rows.map((row, i) => row.map((value, j) => {
      const focus = i === page.highlight;
      const size = i === 0 ? 15 : 17;
      const cell = wrapCjk(value, colW[j] - .24, size);
      if (lines(cell, colW[j] - .24, size) * 1.35 * size > (rowH - .05) * 72)
        throw new RangeError('Widen column ' + (j + 1) + ' or split row ' + (i + 1));
      return { text: runs(cell, t), options: {
        fill: focus ? t.soft : t.paper, color: focus ? t.accent : i === 0 ? t.muted : t.ink,
        bold: i === 0 || focus, fontSize: size,
        align: page.numeric?.includes(j) ? 'right' : 'left',
        border: [{ type: 'none' }, { type: 'none' },
          { type: 'solid', pt: i === 0 ? 1.2 : .6, color: i === 0 ? t.ink : t.rule }, { type: 'none' }],
      } };
    }));
    draw.push(s => s.addTable(rows, {
      x: left, y: top + (h - rowH * rows.length) / 2, w: width, rowH, colW, autoPage: false,
      margin: [.025, .12, .025, .12], fontFace: t.cjk, valign: 'middle', paraSpaceAfter: 0,
    }));
    notes.push(...page.rows.map(row => row.join(' | ')));
  }
  if (page.kind === 'process') {
    const gap = .54;
    const w = (width + gap) / page.steps.length - gap;
    page.steps.forEach(({ name, detail }, i) => {
      const x = left + i * (w + gap);
      draw.push(s => s.addText(runs(name, t), {
        x, y: top + .35, w, h: .82, shape: deck.ShapeType.rect, fill: { color: t.soft },
        margin: 0, align: 'center', valign: 'mid', fontFace: t.cjk,
        fontSize: 18, color: t.accent, bold: true, paraSpaceAfter: 0,
      }));
      if (lines(name, w - .12, 18) > 1) throw new RangeError('Shorten step name: ' + name);
      if (i < page.steps.length - 1) rule(x + w, top + .76, gap, true);
      text(detail, x, top + 1.42, w, h - 1.45, 17, t.ink, { valign: 'top' });
      notes.push(name + ' — ' + detail);
    });
  }
  if (page.kind === 'reading') {
    text(page.label, left, top + .12, 6.1, .38, 16, t.accent, { bold: true });
    text(page.comment, 7.32, top + .12, 5.32, .38, 16, t.muted, { bold: true });
    text(page.passage, left, top + .68, 6.08, h - .72, 21, t.ink, { valign: 'top' });
    text(page.detail, 7.32, top + .68, 5.32, h - .72, 18, t.ink, { valign: 'top' });
    notes.push(page.label, page.passage, page.comment, page.detail);
  }
  const slide = deck.addSlide();
  slide.background = { color: t.paper };
  for (const render of draw) render(slide);
  if (page.notes) notes.push(page.notes);
  slide.addNotes(notes.join('\n'));
  return slide;
}

module.exports = { addContentSlide, wrapCjk, defaults };
