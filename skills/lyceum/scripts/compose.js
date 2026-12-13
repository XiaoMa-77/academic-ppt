'use strict';

// Lyceum v2.0 — Beamer Metropolis × Editorial Academic Composition Engine.
// Requires only the caller's PptxGenJS instance. All coordinates are in inches (13.333 × 7.5).

const FONT_PRESETS = {
  'editorial-serif': {
    cjkTitle: 'Noto Serif SC SemiBold',
    cjk: 'Noto Sans SC',
    latinTitle: 'Cambria',
    latin: 'Times New Roman',
  },
  'office-classic': {
    cjkTitle: 'STZhongsong',
    cjk: 'Microsoft YaHei',
    latinTitle: 'Cambria',
    latin: 'Times New Roman',
  },
  'modern-sans': {
    cjkTitle: 'Noto Sans SC Medium',
    cjk: 'Noto Sans SC',
    latinTitle: 'Arial',
    latin: 'Calibri',
  },
};

const defaults = {
  paper: 'FFFFFF',
  panel: 'F4F7FA',
  ink: '16263A',
  onInk: 'F8FAFC',
  barMuted: 'B8C7D9',
  accent: '1A56B0',
  soft: 'EAF1FB',
  muted: '536478',
  rule: 'CFD9E3',
  contrast: 'B84A27',
  ...FONT_PRESETS['editorial-serif'],
};

// Built-in academic palettes (compatible with theme-index.md).
const THEMES = {
  'academic-blue': { ...defaults },
  'navy-gold': {
    ...defaults,
    paper: 'FAFAF7', panel: 'F2F3EE', ink: '1A2E4A', onInk: 'FAFAF7', barMuted: 'B9C6D6',
    accent: '2B4C7E', soft: 'E8EEF5', muted: '5C6470', rule: 'D6DAE0', contrast: 'B0861A',
  },
  'academy-blue': {
    ...defaults,
    paper: 'F8F9FA', panel: 'EFF3F7', ink: '233B57', onInk: 'F8FAFC', barMuted: 'BAC8D8',
    accent: '2F5D8A', soft: 'E6EFF7', muted: '5A6572', rule: 'D4DCE4', contrast: 'B3541E',
  },
  'classic-crimson': {
    ...defaults,
    paper: 'FAF8F6', panel: 'F3EEEC', ink: '5C1D22', onInk: 'FAF8F6', barMuted: 'DEC5C7',
    accent: '8B2630', soft: 'F5E8E9', muted: '6B5B5C', rule: 'DFD3D1', contrast: '9A731A',
  },
  'blueprint-teal': {
    ...defaults,
    paper: 'F7FAFA', panel: 'ECF3F3', ink: '134A4F', onInk: 'F7FAFA', barMuted: 'B2D2D4',
    accent: '176B73', soft: 'E2F0F1', muted: '54686A', rule: 'CFE0E0', contrast: 'C45D28',
  },
  'slate-oxford': {
    ...defaults,
    paper: 'F7F8F9', panel: 'EEF1F4', ink: '1F2937', onInk: 'F8FAFC', barMuted: 'BAC3CE',
    accent: '334155', soft: 'E8EDF2', muted: '5E6A78', rule: 'D5DCE2', contrast: 'B45309',
  },
  'dossier-vermilion': {
    ...defaults,
    paper: 'FAF8F4', panel: 'F3EFE9', ink: '6E2626', onInk: 'FAF8F4', barMuted: 'E0C6C2',
    accent: '8F3333', soft: 'F4E7E5', muted: '6B615A', rule: 'E0D8CE', contrast: '2B5B66',
  },
  'forest-sage': {
    ...defaults,
    paper: 'F7F9F6', panel: 'EDF2EC', ink: '1C3829', onInk: 'F7F9F6', barMuted: 'B8CEC0',
    accent: '2C5E44', soft: 'E5EFE9', muted: '56685E', rule: 'D4DFD7', contrast: 'B45309',
  },
  'midnight-lab': {
    ...defaults,
    paper: '111826', panel: '192336', ink: '0B101A', onInk: 'E6EDF5', barMuted: '8B9BB2',
    accent: '6BA3E3', soft: '1E2D44', muted: '94A3B8', rule: '2D3D55', contrast: 'E89B73',
  },
};

const CANVAS_W = 13.333;
const CANVAS_H = 7.5;
const LEFT = 0.60;
const WIDTH = 12.13;

function resolveTheme(theme = {}) {
  let base = defaults;
  if (typeof theme === 'string') {
    if (!THEMES[theme]) throw new Error('Unknown theme name: ' + theme);
    base = THEMES[theme];
    theme = {};
  } else if (theme && typeof theme.preset === 'string') {
    if (!THEMES[theme.preset]) throw new Error('Unknown theme preset: ' + theme.preset);
    base = THEMES[theme.preset];
  }
  const fontOverride = theme && theme.fontPreset && FONT_PRESETS[theme.fontPreset]
    ? FONT_PRESETS[theme.fontPreset]
    : {};
  const merged = { ...base, ...fontOverride, ...theme };
  // Legacy callers passing only cjk/latin still customize both headings and body coherently.
  if (theme && theme.cjk && !theme.cjkTitle) merged.cjkTitle = theme.cjk;
  if (theme && theme.latin && !theme.latinTitle) merged.latinTitle = theme.latin;
  // Midnight / dark themes keep light text readable on dark paper.
  merged.text = merged.text || (isDarkHex(merged.paper) ? 'E6EDF5' : merged.ink);
  for (const key of ['paper', 'panel', 'ink', 'onInk', 'barMuted', 'accent', 'soft', 'muted', 'rule', 'contrast', 'text']) {
    if (!/^[a-f\d]{6}$/i.test(merged[key])) throw new Error('Expected six hex digits for ' + key);
  }
  return merged;
}

function isDarkHex(hex) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) < 110;
}

function required(value, key) {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError(key + ' requires text');
}

// Conservative width estimate so long content is edited or split, never silently clipped.
function lines(value, w, pt) {
  const capacity = Math.max(1, (w * 72 - 6) / pt);
  return String(value).split('\n').reduce((n, line) => n + Math.max(1, Math.ceil(units(line) / capacity)), 0);
}

const protectedTerm = /([a-zA-Z0-9]+(?:[-‑/][a-zA-Z0-9]+)+|[a-zA-Zλτβrνk]\s*[=≤≥<>]\s*[+−-]?\d[\d.,]*|(?:\([×x]\d+\))|[+−-]?\d[\d,]*(?:\.\d+)?\s*(?:个百分点|毫秒|万|亿|倍|秒|年|月|日|%|％|pp|[kmcµ]?m|[µm]?s|[GMk]?Hz|[GMK]?B))/gu;
const words = new Intl.Segmenter('zh', { granularity: 'word' });
const endMark = /^[，。；、：！？）》】」』”’.,!?;:%％)\]/]+$/u;
const openMark = /[（《【「『“‘(\[]$/u;

function units(token) {
  return [...String(token)].reduce((n, c) => n + (/[ -~]/.test(c) ? 0.56 : 1), 0);
}

function wrapCjk(value, w, pt) {
  const cap = (w * 72 - 6) / pt;
  return String(value).split('\n').map(paragraph => {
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

function runs(value, theme, isTitle = false) {
  const cjkFont = isTitle ? theme.cjkTitle : theme.cjk;
  const latinFont = isTitle ? theme.latinTitle : theme.latin;
  return String(value).split('\n').flatMap((paragraph, i, paragraphs) => {
    const tokens = paragraph.match(/[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]+|[^\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]+/gu) || [''];
    return tokens.map((text, j) => ({
      text,
      options: {
        breakLine: i < paragraphs.length - 1 && j === tokens.length - 1,
        fontFace: /^[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/u.test(text) ? cjkFont : latinFont,
      },
    }));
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
        if (lines(label, 6.8 / p.labels.length, 12.5) > 2)
          throw new RangeError('Shorten category labels or use a wider chart');
      }
      if (!Array.isArray(p.series) || p.series.length < 1 || p.series.length > 3)
        throw new RangeError('Use one to three series');
      for (const row of p.series) {
        required(row.name, 'series.name');
        if (!Array.isArray(row.values) || row.values.length !== p.labels.length ||
            !Array.from(row.values).every(Number.isFinite))
          throw new Error('Expected one finite number per category');
      }
      break;
    }
    case 'table': {
      const cols = p.rows?.[0]?.length;
      if (!Array.isArray(p.rows) || p.rows.length < 3 || p.rows.length > 7 || cols < 2 || cols > 6)
        throw new RangeError('Use 2–6 columns, a header and 2–6 rows');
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
          !p.widths.every(v => Number.isFinite(v) && v > 0)))
        throw new Error('Invalid column weights');
      break;
    }
    case 'process': {
      if (!Array.isArray(p.steps) || ![3, 4].includes(p.steps.length))
        throw new RangeError('Use 3 or 4 ordered steps');
      for (const step of p.steps) {
        required(step.name, 'step.name');
        required(step.detail, 'step.detail');
      }
      break;
    }
    case 'reading': {
      for (const key of ['passage', 'detail', 'label', 'comment']) required(p[key], key);
      break;
    }
    case 'roadmap': {
      if (!Array.isArray(p.stages) || p.stages.length < 3 || p.stages.length > 5)
        throw new RangeError('Use 3–5 ordered roadmap stages');
      for (const st of p.stages) {
        required(st.name, 'stage.name');
        required(st.detail, 'stage.detail');
      }
      if (p.planB) {
        required(p.planB.label, 'planB.label');
        required(p.planB.detail, 'planB.detail');
      }
      break;
    }
    case 'timeline': {
      if (!Array.isArray(p.periods) || p.periods.length < 3 || p.periods.length > 8)
        throw new RangeError('Use 3–8 timeline periods');
      if (!Array.isArray(p.tasks) || p.tasks.length < 3 || p.tasks.length > 6)
        throw new RangeError('Use 3–6 timeline tasks');
      for (const task of p.tasks) {
        required(task.name, 'task.name');
        if (!Number.isFinite(task.start) || !Number.isFinite(task.span) || task.start < 0 || task.span <= 0 ||
            task.start + task.span > p.periods.length + 0.01) {
          throw new RangeError('Task start/span must stay inside periods');
        }
      }
      break;
    }
    case 'questions': {
      required(p.umbrella, 'umbrella');
      if (!Array.isArray(p.items) || p.items.length < 2 || p.items.length > 3)
        throw new RangeError('Use 2 or 3 structured questions/innovations');
      for (const item of p.items) {
        required(item.code, 'item.code');
        required(item.title, 'item.title');
        required(item.detail, 'item.detail');
      }
      break;
    }
    default:
      throw new Error('Choose chart, table, process, reading, roadmap, timeline or questions');
  }
}

function addCoverSlide(deck, cover, theme = {}) {
  required(cover.title, 'cover.title');
  required(cover.subtitle, 'cover.subtitle');
  const t = resolveTheme(theme);
  const draw = [];
  const S = deck.ShapeType;

  const rect = (x, y, w, h, fill, line) => draw.push(s => s.addShape(S.rect, {
    x, y, w, h,
    fill: fill ? { color: fill } : { color: t.paper, transparency: 100 },
    line: line || { color: t.paper, transparency: 100 },
  }));
  const text = (value, x, y, w, h, size, color = t.text, more = {}, isTitle = false) => {
    const wrapped = wrapCjk(value, w, size);
    if (lines(wrapped, w, size) * size * 1.35 > h * 72 * 1.15)
      throw new RangeError('Cover text overflow: ' + value.slice(0, 48));
    draw.push(s => s.addText(runs(wrapped, t, isTitle), {
      x, y, w, h, fontFace: isTitle ? t.cjkTitle : t.cjk, fontSize: size, color,
      margin: 0, wrap: true, valign: 'mid', paraSpaceAfter: 0, paraSpaceBefore: 0, ...more,
    }));
  };

  // Left vertical Metropolis institutional pillar + slim top bar
  rect(0, 0, 0.24, CANVAS_H, t.ink);
  rect(0.24, 0, CANVAS_W - 0.24, 0.09, t.accent);

  const hasRightCard = Array.isArray(cover.highlights) && cover.highlights.length > 0;
  const mainW = hasRightCard ? 7.35 : 11.70;

  if (cover.category) {
    text(cover.category, 0.78, 0.62, mainW, 0.36, 13.5, t.accent, { bold: true });
  }
  text(cover.title, 0.78, 1.24, mainW, 1.72, 34, t.text, { bold: true, valign: 'top' }, true);
  rect(0.78, 3.16, 2.15, 0.045, t.accent);
  text(cover.subtitle, 0.78, 3.40, mainW, 1.05, 16, t.muted, { valign: 'top' });

  // Structured right-hand overview card (replaces generic decorative graphics)
  if (hasRightCard) {
    const cx = 8.46, cy = 1.08, cw = 4.28, ch = 4.35;
    rect(cx, cy, cw, ch, t.panel, { color: t.rule, width: 0.75 });
    rect(cx, cy, cw, 0.055, t.ink);
    text(cover.cardTitle || '汇报摘要 / Overview', cx + 0.24, cy + 0.20, cw - 0.48, 0.36, 13.5, t.accent, { bold: true });
    const count = Math.min(3, cover.highlights.length);
    const slotH = (ch - 0.80) / count;
    for (let i = 0; i < count; i++) {
      const item = cover.highlights[i];
      const iy = cy + 0.68 + i * slotH;
      if (i > 0) rect(cx + 0.24, iy - 0.06, cw - 0.48, 0.012, t.rule);
      text(item.label, cx + 0.24, iy + 0.04, cw - 0.48, 0.30, 12.5, t.muted, { bold: true });
      text(item.value, cx + 0.24, iy + 0.36, cw - 0.48, slotH - 0.44, 14, t.text, { valign: 'top' });
    }
  }

  // Grounded bottom institutional metadata band
  rect(0.24, 5.76, CANVAS_W - 0.24, 1.74, t.panel);
  rect(0.24, 5.76, CANVAS_W - 0.24, 0.02, t.ink);
  if (cover.authors) {
    text(cover.authors, 0.78, 6.00, 11.8, 0.38, 15, t.text, { bold: true });
  }
  if (cover.meta) {
    text(cover.meta, 0.78, 6.46, 11.8, 0.38, 13, t.muted);
  }
  if (cover.venue) {
    text(cover.venue, 0.78, 6.90, 11.8, 0.32, 12, t.accent, { italic: true }, true);
  }

  const slide = deck.addSlide();
  slide.background = { color: t.paper };
  for (const render of draw) render(slide);
  slide.addNotes(['Lyceum role: cover', cover.title, cover.subtitle, cover.notes || ''].filter(Boolean).join('\n'));
  return slide;
}

function addContentSlide(deck, page, theme = {}) {
  checkPage(page);
  const t = resolveTheme(theme);
  const S = deck.ShapeType;
  // Defer slide mutation until every text and table region passes fit checks.
  const draw = [];

  const rect = (x, y, w, h, fill, line) => draw.push(s => s.addShape(S.rect, {
    x, y, w, h,
    fill: fill ? { color: fill } : { color: t.paper, transparency: 100 },
    line: line || { color: t.paper, transparency: 100 },
  }));
  const rule = (x, y, w, arrow = false, color = t.rule, widthPt = 0.75, dashType) => draw.push(s => s.addShape(S.line, {
    x, y, w, h: 0,
    line: {
      color: arrow ? t.accent : color,
      width: arrow ? 1.5 : widthPt,
      ...(dashType ? { dashType } : {}),
      ...(arrow ? { endArrowType: 'triangle' } : {}),
    },
  }));
  const vrule = (x, y, h, arrow = false, color = t.accent, widthPt = 1.35, dashType) => draw.push(s => s.addShape(S.line, {
    x, y, w: 0, h,
    line: {
      color,
      width: widthPt,
      ...(dashType ? { dashType } : {}),
      ...(arrow ? { endArrowType: 'triangle' } : {}),
    },
  }));
  const text = (value, x, y, w, h, size, color = t.text, more = {}, isTitle = false) => {
    const wrapped = wrapCjk(value, w, size);
    if (lines(wrapped, w, size) * size * 1.35 > h * 72 * 1.12)
      throw new RangeError('Shorten or split this text: ' + value.slice(0, 48));
    draw.push(s => s.addText(runs(wrapped, t, isTitle), {
      x, y, w, h, fontFace: isTitle ? t.cjkTitle : t.cjk, fontSize: size, color, margin: 0, wrap: true,
      valign: 'mid', paraSpaceAfter: 0, paraSpaceBefore: 0, ...more,
    }));
  };

  // --- 1. Beamer Metropolis Slim Dark Top Bar ---
  rect(0, 0, CANVAS_W, 0.42, t.ink);
  rect(0, 0.42, CANVAS_W, 0.032, t.accent);
  text(page.section, LEFT, 0.05, 7.2, 0.32, 12, t.onInk, { bold: true });
  if (page.runningHeader) {
    text(page.runningHeader, 7.9, 0.05, LEFT + WIDTH - 7.9, 0.32, 12, t.barMuted, { align: 'right' });
  }

  // --- 2. Compact Editorial Header ---
  const titleLines = lines(page.title, WIDTH, 23);
  const titleH = titleLines > 1 ? 0.84 : 0.46;
  const ctxY = 0.54 + titleH + 0.04;
  const top = ctxY + 0.46;
  const takeawayY = 5.96;
  const takeawayH = 0.68;
  const bodyEnd = takeawayY - 0.14;
  const h = bodyEnd - top;

  text(page.title, LEFT, 0.54, WIDTH, titleH, 23, t.text, { bold: true }, true);
  text(page.context, LEFT, ctxY, WIDTH, 0.34, 13, t.muted);
  rule(LEFT, top - 0.08, WIDTH, false, t.rule, 0.65);

  // --- 3. Bottom Framed Key Takeaway Strip + Academic Footer ---
  rect(LEFT, takeawayY, WIDTH, takeawayH, t.soft, { color: t.rule, width: 0.6 });
  rect(LEFT, takeawayY, 0.075, takeawayH, t.accent);
  const tagText = page.readingTag || '核心结论';
  text(tagText, LEFT + 0.20, takeawayY + 0.12, 1.05, takeawayH - 0.24, 12.5, t.accent, { bold: true });
  rect(LEFT + 1.32, takeawayY + 0.17, 0.015, takeawayH - 0.34, t.rule);
  text(page.reading, LEFT + 1.48, takeawayY + 0.07, WIDTH - 1.66, takeawayH - 0.14, 14, t.text, { bold: true }, true);

  rule(LEFT, 6.80, WIDTH, false, t.rule, 0.6);
  const pageNumW = page.pageNumber ? 1.15 : 0;
  text(page.source, LEFT, 6.88, WIDTH - pageNumW - 0.1, 0.34, 12, t.muted);
  if (page.pageNumber) {
    text(page.pageNumber, LEFT + WIDTH - pageNumW, 6.88, pageNumW, 0.34, 12, t.muted, { align: 'right', bold: true });
  }

  const notes = [
    'Lyceum role: ' + (page.role || (page.kind === 'reading' ? 'reading' : 'content')),
    'Source: ' + page.source,
    page.context,
    page.reading,
  ];

  // --- 4. Main Content Stage (7 Native Editable Layouts) ---
  if (page.kind === 'chart') {
    const { labels, series, metric, type } = page;
    const isLine = type === 'line';
    const values = series.flatMap(row => row.values);
    const data = series.map(row => ({ name: row.name, labels: [...labels], values: [...row.values] }));
    const chartW = 7.62;
    const panelX = LEFT + chartW + 0.32;
    const panelW = WIDTH - chartW - 0.32;

    text(metric, LEFT, top, chartW, 0.34, 14, t.text, { bold: true });
    const palette = series.length === 1 ? [t.accent] : series.length === 2 ? [t.accent, t.contrast] : [t.ink, t.accent, t.contrast];
    draw.push(s => s.addChart(isLine ? deck.ChartType.line : deck.ChartType.bar, data, {
      x: LEFT - 0.06, y: top + 0.36, w: chartW + 0.06, h: h - 0.38, showTitle: false,
      barDir: 'col', barGrouping: 'clustered', gapSizePct: 75,
      chartColors: palette,
      chartArea: { fill: { color: t.paper } }, plotArea: { fill: { color: t.paper } },
      showLegend: series.length > 1, legendPos: 't', legendFontFace: t.cjk,
      legendColor: t.text, legendFontSize: 12,
      catAxisLabelFontFace: t.cjk, catAxisLabelFontSize: 12.5, catAxisLabelColor: t.text,
      valAxisLabelFontFace: t.latin, valAxisLabelFontSize: 12, valAxisLabelColor: t.muted,
      valGridLine: { color: t.rule, size: 0.6 }, catGridLine: { style: 'none' },
      ...(page.minVal != null ? { valAxisMinVal: page.minVal } : Math.min(...values) >= 0 ? { valAxisMinVal: 0 } : {}),
      ...(page.maxVal != null ? { valAxisMaxVal: page.maxVal } : Math.max(...values) <= 0 && Math.min(...values) < 0 ? { valAxisMaxVal: 0 } : {}),
      lineDataSymbol: 'circle', lineDataSymbolSize: 6, lineSize: 2,
      showValue: series.length === 1 && labels.length <= 6,
      dataLabelPosition: isLine ? 't' : 'outEnd', dataLabelFontFace: t.latin,
      dataLabelFontSize: 13, dataLabelColor: t.text, dataLabelFormatCode: page.format || 'General',
    }));

    // Right analytical panel with optional KPI block
    rect(panelX, top + 0.06, panelW, h - 0.10, t.panel, { color: t.rule, width: 0.75 });
    rect(panelX, top + 0.06, panelW, 0.045, t.accent);
    let bodyY = top + 0.24;
    if (page.kpi && page.kpi.value) {
      text(page.kpi.value, panelX + 0.22, bodyY, panelW - 0.44, 0.58, 30, t.accent, { bold: true }, true);
      if (page.kpi.label) {
        text(page.kpi.label, panelX + 0.22, bodyY + 0.60, panelW - 0.44, 0.52, 12.5, t.muted, { bold: true, valign: 'top' });
      }
      rect(panelX + 0.22, bodyY + 1.18, panelW - 0.44, 0.015, t.rule);
      bodyY += 1.32;
    } else {
      text(page.detailTitle || '定量解读', panelX + 0.22, bodyY, panelW - 0.44, 0.32, 13.5, t.accent, { bold: true });
      bodyY += 0.42;
    }
    text(page.detail, panelX + 0.22, bodyY, panelW - 0.44, (top + h - 0.16) - bodyY, 14.5, t.text, { valign: 'top' });

    notes.push(metric, ['category', ...series.map(s => s.name)].join(' | '));
    labels.forEach((v, i) => notes.push([v, ...series.map(s => s.values[i])].join(' | ')));
  }

  if (page.kind === 'table') {
    const hasSide = Boolean(page.detail || page.kpi);
    const tableW = hasSide ? 7.65 : WIDTH;
    const weights = page.widths || page.rows[0].map(() => 1);
    const total = weights.reduce((a, b) => a + b, 0);
    const colW = weights.map(w => (w / total) * tableW);
    if (colW.some(w => w < 0.55)) throw new RangeError('Widen narrow table columns');
    const maxRowH = page.rows.length <= 4 ? 0.66 : 0.56;
    const rowH = Math.min(maxRowH, (h - 0.38) / page.rows.length);
    const tableH = rowH * page.rows.length;
    const tableY = top + Math.max(0.32, (h - tableH) / 2);

    if (page.tableTitle) {
      text(page.tableTitle, LEFT, Math.max(top, tableY - 0.38), tableW, 0.32, 13.5, t.text, { bold: true });
    }

    // Authentic booktabs three-line academic table (三线表): 1.5pt top & bottom, 0.9pt midrule, no vertical lines.
    const lastIdx = page.rows.length - 1;
    const rows = page.rows.map((row, i) => row.map((value, j) => {
      const isHeader = i === 0;
      const focus = i === page.highlight;
      const size = 14;
      const cell = wrapCjk(value, colW[j] - 0.20, size);
      if (lines(cell, colW[j] - 0.20, size) * 1.35 * size > (rowH - 0.04) * 72)
        throw new RangeError('Widen column ' + (j + 1) + ' or split row ' + (i + 1));
      const topBorder = isHeader ? { type: 'solid', pt: 1.5, color: t.ink } : { type: 'none' };
      const bottomBorder = isHeader
        ? { type: 'solid', pt: 0.9, color: t.ink }
        : i === lastIdx
          ? { type: 'solid', pt: 1.5, color: t.ink }
          : { type: 'solid', pt: 0.45, color: t.rule };
      return {
        text: runs(cell, t),
        options: {
          fill: focus ? t.soft : isHeader ? t.panel : t.paper,
          color: focus ? t.accent : t.text,
          bold: isHeader || focus,
          fontSize: size,
          align: page.numeric?.includes(j) ? 'right' : 'left',
          border: [topBorder, { type: 'none' }, bottomBorder, { type: 'none' }],
        },
      };
    }));

    draw.push(s => s.addTable(rows, {
      x: LEFT, y: tableY, w: tableW, rowH, colW, autoPage: false,
      margin: [0.03, 0.10, 0.03, 0.10], fontFace: t.cjk, valign: 'middle', paraSpaceAfter: 0,
    }));

    if (hasSide) {
      const panelX = LEFT + tableW + 0.32;
      const panelW = WIDTH - tableW - 0.32;
      rect(panelX, top + 0.08, panelW, h - 0.14, t.panel, { color: t.rule, width: 0.75 });
      rect(panelX, top + 0.08, panelW, 0.045, t.ink);
      let py = top + 0.26;
      if (page.kpi && page.kpi.value) {
        text(page.kpi.value, panelX + 0.22, py, panelW - 0.44, 0.58, 28, t.accent, { bold: true }, true);
        if (page.kpi.label) text(page.kpi.label, panelX + 0.22, py + 0.60, panelW - 0.44, 0.32, 12.5, t.muted, { bold: true });
        rect(panelX + 0.22, py + 1.00, panelW - 0.44, 0.015, t.rule);
        py += 1.16;
      } else {
        text(page.detailTitle || '对比要点', panelX + 0.22, py, panelW - 0.44, 0.32, 13.5, t.accent, { bold: true });
        py += 0.42;
      }
      if (page.detail) {
        text(page.detail, panelX + 0.22, py, panelW - 0.44, (top + h - 0.16) - py, 14, t.text, { valign: 'top' });
      }
    }
    notes.push(...page.rows.map(row => row.join(' | ')));
  }

  if (page.kind === 'process') {
    const gap = 0.42;
    const w = (WIDTH + gap) / page.steps.length - gap;
    const cardY = top + 0.18;
    const cardH = h - 0.32;
    page.steps.forEach(({ name, detail, notation }, i) => {
      const x = LEFT + i * (w + gap);
      const isFocus = page.focusStep === i;
      rect(x, cardY, w, cardH, t.panel, { color: isFocus ? t.accent : t.rule, width: isFocus ? 1.25 : 0.75 });
      rect(x, cardY, w, 0.055, isFocus ? t.accent : t.ink);

      const num = String(i + 1).padStart(2, '0');
      text(num, x + 0.18, cardY + 0.18, 0.55, 0.34, 15, isFocus ? t.accent : t.muted, { bold: true }, true);
      if (notation) {
        text(notation, x + 0.72, cardY + 0.18, w - 0.90, 0.34, 13, t.accent, { italic: true, align: 'right' }, true);
      }
      if (lines(name, w - 0.36, 16) > 2) throw new RangeError('Shorten step name: ' + name);
      text(name, x + 0.18, cardY + 0.56, w - 0.36, 0.52, 16, t.text, { bold: true }, true);
      rect(x + 0.18, cardY + 1.14, w - 0.36, 0.015, t.rule);
      text(detail, x + 0.18, cardY + 1.28, w - 0.36, cardH - 1.44, 14, t.text, { valign: 'top' });

      if (i < page.steps.length - 1) {
        rule(x + w + 0.04, cardY + 0.82, gap - 0.08, true, t.accent, 1.6);
      }
      notes.push(`${num} ${name} — ${detail}`);
    });
  }

  if (page.kind === 'reading') {
    const leftW = 5.92;
    const gap = 0.34;
    const rightX = LEFT + leftW + gap;
    const rightW = WIDTH - leftW - gap;
    const cardY = top + 0.12;
    const cardH = h - 0.24;

    // Left: primary source / observation card with bold left accent stripe
    rect(LEFT, cardY, leftW, cardH, t.panel, { color: t.rule, width: 0.75 });
    rect(LEFT, cardY, 0.075, cardH, t.accent);
    text(page.label, LEFT + 0.24, cardY + 0.20, leftW - 0.44, 0.36, 14, t.accent, { bold: true });
    rect(LEFT + 0.24, cardY + 0.62, leftW - 0.44, 0.015, t.rule);
    text(page.passage, LEFT + 0.24, cardY + 0.78, leftW - 0.44, cardH - 0.96, 15.5, t.text, { valign: 'top' });

    // Right: analytical critique / limitation card
    rect(rightX, cardY, rightW, cardH, t.paper, { color: t.rule, width: 0.75 });
    rect(rightX, cardY, rightW, 0.05, t.ink);
    text(page.comment, rightX + 0.24, cardY + 0.20, rightW - 0.44, 0.36, 14, t.text, { bold: true });
    rect(rightX + 0.24, cardY + 0.62, rightW - 0.44, 0.015, t.rule);
    text(page.detail, rightX + 0.24, cardY + 0.78, rightW - 0.44, cardH - 0.96, 14.5, t.text, { valign: 'top' });

    notes.push(page.label, page.passage, page.comment, page.detail);
  }

  if (page.kind === 'roadmap') {
    const hasPlanB = Boolean(page.planB);
    const legendY = top + 0.02;
    const stageY = top + 0.44;
    const stageH = hasPlanB ? h - 1.72 : h - 0.60;
    const gap = 0.34;
    const n = page.stages.length;
    const w = (WIDTH + gap) / n - gap;

    // Compact legend showing established baseline (solid) vs proposed innovation (dashed contrast)
    rect(LEFT, legendY + 0.07, 0.28, 0.16, t.panel, { color: t.ink, width: 1.2 });
    text(page.baselineLabel || '已有基础 / 复用模块', LEFT + 0.36, legendY, 2.3, 0.30, 12, t.muted);
    rect(LEFT + 2.78, legendY + 0.07, 0.28, 0.16, t.soft, { color: t.contrast, width: 1.4, dashType: 'dash' });
    text(page.proposedLabel || '拟提出核心创新（高风险）', LEFT + 3.14, legendY, 2.9, 0.30, 12, t.contrast, { bold: true });

    let proposedIdx = -1;
    page.stages.forEach((st, i) => {
      const x = LEFT + i * (w + gap);
      const isProp = st.kind === 'proposed';
      if (isProp && proposedIdx === -1) proposedIdx = i;
      rect(x, stageY, w, stageH, isProp ? t.soft : t.panel, {
        color: isProp ? t.contrast : t.ink,
        width: isProp ? 1.5 : 1.0,
        ...(isProp ? { dashType: 'dash' } : {}),
      });
      rect(x, stageY, w, 0.36, isProp ? t.contrast : t.ink);
      const tag = st.step || `0${i + 1}`;
      text(tag + (st.notation ? '  ·  ' + st.notation : ''), x + 0.12, stageY + 0.03, w - 0.24, 0.30, 12, t.onInk, { bold: true });
      text(st.name, x + 0.14, stageY + 0.48, w - 0.28, 0.46, 15, t.text, { bold: true }, true);
      text(st.detail, x + 0.14, stageY + 0.98, w - 0.28, stageH - 1.12, 13.5, t.text, { valign: 'top' });
      if (i < n - 1) {
        rule(x + w + 0.03, stageY + stageH * 0.48, gap - 0.06, true, t.ink, 1.5);
      }
      notes.push(`${tag} ${st.name} (${st.kind || 'baseline'}): ${st.detail}`);
    });

    if (hasPlanB) {
      const anchorI = page.planB.afterIndex != null ? page.planB.afterIndex : Math.max(0, proposedIdx);
      const bx = LEFT + Math.min(anchorI, Math.max(0, n - 3)) * (w + gap);
      const bw = LEFT + WIDTH - bx;
      const by = stageY + stageH + 0.30;
      const bh = Math.max(0.86, (top + h) - by - 0.04);
      vrule(LEFT + anchorI * (w + gap) + w / 2, stageY + stageH + 0.02, 0.26, true, t.contrast, 1.4, 'dash');
      rect(bx, by, bw, bh, t.paper, { color: t.contrast, width: 1.35, dashType: 'dash' });
      const lblW = Math.min(2.15, Math.max(1.55, (units(page.planB.label) * 13 + 18) / 72));
      text(page.planB.label, bx + 0.16, by + 0.08, lblW, bh - 0.16, 13, t.contrast, { bold: true });
      rect(bx + 0.16 + lblW + 0.10, by + 0.16, 0.015, bh - 0.32, t.rule);
      text(page.planB.detail, bx + 0.16 + lblW + 0.24, by + 0.06, bw - lblW - 0.56, bh - 0.12, 13, t.text);
      notes.push('Plan B: ' + page.planB.label + ' — ' + page.planB.detail);
    }
  }

  if (page.kind === 'timeline') {
    const labelW = 3.25;
    const trackX = LEFT + labelW + 0.18;
    const trackW = WIDTH - labelW - 0.18;
    const colW = trackW / page.periods.length;
    const headerY = top + 0.06;
    const rowsTop = headerY + 0.56;
    const hasMilestones = Array.isArray(page.milestones) && page.milestones.length > 0;
    const rowsBottom = hasMilestones ? (top + h - 0.72) : (top + h - 0.12);
    const rowH = (rowsBottom - rowsTop) / page.tasks.length;

    // Header band & vertical period grid
    rect(LEFT, headerY, WIDTH, 0.42, t.panel, { color: t.rule, width: 0.65 });
    text(page.taskColumnLabel || '研究阶段 / 任务内容', LEFT + 0.14, headerY + 0.05, labelW - 0.2, 0.32, 12.5, t.muted, { bold: true });
    page.periods.forEach((pLabel, i) => {
      const cx = trackX + i * colW;
      vrule(cx, rowsTop - 0.06, rowsBottom - rowsTop + 0.12, false, t.rule, 0.55);
      text(pLabel, cx, headerY + 0.05, colW, 0.32, 12.5, t.text, { bold: true, align: 'center' });
    });
    vrule(trackX + trackW, rowsTop - 0.06, rowsBottom - rowsTop + 0.12, false, t.rule, 0.55);

    page.tasks.forEach((task, i) => {
      const ry = rowsTop + i * rowH;
      if (i % 2 === 1) rect(LEFT, ry, WIDTH, rowH, t.panel);
      rule(LEFT, ry + rowH, WIDTH, false, t.rule, 0.45);
      text(task.name, LEFT + 0.12, ry + 0.04, labelW - 0.16, rowH - 0.08, 13.5, t.text, { bold: task.kind === 'innovation' });
      const bx = trackX + task.start * colW + 0.05;
      const bw = Math.max(0.25, task.span * colW - 0.10);
      const barH = Math.min(0.36, rowH * 0.54);
      const by = ry + (rowH - barH) / 2;
      const barColor = task.kind === 'innovation' ? t.accent : task.kind === 'milestone' ? t.contrast : t.ink;
      rect(bx, by, bw, barH, barColor);
      if (task.deliverable && bw > 1.35) {
        text(task.deliverable, bx + 0.10, by + 0.02, bw - 0.20, barH - 0.04, 12, t.onInk, { bold: true, align: 'center' });
      }
      notes.push(`${task.name}: ${page.periods[Math.floor(task.start)] || ''} (span ${task.span})`);
    });

    // Bottom milestone progress rail with directional arrow
    const railY = rowsBottom + 0.30;
    rule(trackX, railY, trackW, true, t.ink, 1.5);
    if (hasMilestones) {
      text('关键节点', LEFT + 0.12, railY - 0.16, labelW - 0.2, 0.34, 12.5, t.contrast, { bold: true });
      for (const m of page.milestones) {
        const mx = trackX + m.col * colW;
        draw.push(s => s.addShape(S.diamond, {
          x: mx - 0.11, y: railY - 0.11, w: 0.22, h: 0.22,
          fill: { color: t.contrast }, line: { color: t.paper, width: 1.0 },
        }));
        const lx = Math.max(trackX, Math.min(trackX + trackW - 1.85, mx - 0.92));
        text(m.label, lx, railY + 0.14, 1.85, 0.28, 12, t.contrast, { bold: true, align: 'center' });
        notes.push('Milestone: ' + m.label);
      }
    }
  }

  if (page.kind === 'questions') {
    const umbY = top + 0.06;
    const umbH = 0.80;
    rect(LEFT, umbY, WIDTH, umbH, t.panel, { color: t.ink, width: 1.0 });
    rect(LEFT, umbY, 0.085, umbH, t.ink);
    text(page.umbrellaLabel || '总科学问题', LEFT + 0.22, umbY + 0.14, 1.45, umbH - 0.28, 13, t.accent, { bold: true });
    text(page.umbrella, LEFT + 1.72, umbY + 0.10, WIDTH - 1.92, umbH - 0.20, 15.5, t.text, { bold: true }, true);

    const cardY = umbY + umbH + 0.42;
    const cardH = (top + h) - cardY - 0.08;
    const n = page.items.length;
    const gap = 0.32;
    const cw = (WIDTH + gap) / n - gap;

    page.items.forEach((item, i) => {
      const x = LEFT + i * (cw + gap);
      vrule(x + cw / 2, umbY + umbH + 0.02, 0.36, true, t.accent, 1.4);
      rect(x, cardY, cw, cardH, t.paper, { color: t.rule, width: 0.85 });
      rect(x, cardY, cw, 0.055, i === n - 1 ? t.contrast : t.accent);

      const badgeW = Math.max(0.76, Math.min(1.42, (units(item.code) * 13 + 22) / 72));
      rect(x + 0.18, cardY + 0.20, badgeW, 0.36, i === n - 1 ? t.contrast : t.ink);
      text(item.code, x + 0.18, cardY + 0.20, badgeW, 0.36, 13, t.onInk, { bold: true, align: 'center' }, true);
      text(item.title, x + 0.18 + badgeW + 0.12, cardY + 0.14, cw - 0.36 - badgeW - 0.12, 0.58, 14.5, t.text, { bold: true }, true);

      rect(x + 0.18, cardY + 0.82, cw - 0.36, 0.015, t.rule);
      const critH = item.criterion ? 0.68 : 0;
      text(item.detail, x + 0.18, cardY + 0.96, cw - 0.36, cardH - 1.12 - critH, 13.5, t.text, { valign: 'top' });
      if (item.criterion) {
        const cy = cardY + cardH - critH;
        rect(x + 0.14, cy, cw - 0.28, critH - 0.12, t.panel);
        text(item.criterion, x + 0.24, cy + 0.04, cw - 0.48, critH - 0.20, 12.5, t.accent, { bold: true });
      }
      notes.push(`${item.code} ${item.title}: ${item.detail} ${item.criterion || ''}`);
    });
  }

  const slide = deck.addSlide();
  slide.background = { color: t.paper };
  for (const render of draw) render(slide);
  if (page.notes) notes.push(page.notes);
  slide.addNotes(notes.join('\n'));
  return slide;
}

module.exports = {
  addCoverSlide,
  addContentSlide,
  wrapCjk,
  resolveTheme,
  defaults,
  THEMES,
  FONT_PRESETS,
};
