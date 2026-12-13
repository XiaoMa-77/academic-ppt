# 生成可编辑的学术与申报演示页 · `compose.js` v2.0 API

写生成脚本时从当前技能目录加载 [`scripts/compose.js`](../scripts/compose.js)。它只使用调用方传入的 PptxGenJS 实例，输出 100% 原生可编辑的 PowerPoint 对象（Beamer Metropolis 理性极简顶栏 + 出版级衬线/无衬线混排字体）。

需要 Node.js 22+、`pptxgenjs@4.0.1` 与 Python `python-pptx==1.0.2`。

## 快速调用

```js
const path = require('node:path');
const PptxGenJS = require('pptxgenjs');

async function build(skillDir, cover, pages, output, theme = 'academic-blue') {
  const { addCoverSlide, addContentSlide } = require(path.resolve(skillDir, 'scripts/compose.js'));
  const deck = new PptxGenJS();
  deck.layout = 'LAYOUT_WIDE';
  addCoverSlide(deck, cover, theme);
  for (const page of pages) addContentSlide(deck, page, theme);
  await deck.writeFile({ fileName: output });
}
```

构建后务必执行规范化与质检：

```sh
python "$SKILL_DIR/scripts/normalize_pptx.py" "$OUTPUT"
python "$SKILL_DIR/scripts/qa_check.py" "$OUTPUT" --academic --info
```

## 主题与字体预设

`theme` 参数既可直接传主题名字符串，也可传覆盖对象 `{ preset: 'blueprint-teal', fontPreset: 'office-classic', accent: '00675F' }`：

- **内置主题 (`THEMES`)**：`academic-blue`（默认）、`navy-gold`、`academy-blue`、`classic-crimson`、`blueprint-teal`、`slate-oxford`、`dossier-vermilion`、`forest-sage`、`midnight-lab`（也可从 `theme-index.md` 传入任意 6 位十六进制色值）。
- **内置字体预设 (`FONT_PRESETS`)**：
  - `editorial-serif`（默认）：标题 `Noto Serif SC SemiBold` + `Cambria`，正文/表格 `Noto Sans SC` + `Times New Roman`。
  - `office-classic`（纯 Windows Office 零依赖）：标题 `STZhongsong`（华文中宋）+ `Cambria`，正文/表格 `Microsoft YaHei` + `Times New Roman`。
  - `modern-sans`（纯无衬线）：标题 `Noto Sans SC Medium` + `Arial`，正文/表格 `Noto Sans SC` + `Calibri`。

## 八大原生可编辑版式

### 1. 封面页：`addCoverSlide(deck, cover, theme)`

| 字段 | 必填 | 说明 |
|---|---|---|
| `title`, `subtitle` | 是 | 主标题（34 pt 衬线）与副标题（16 pt） |
| `category` | 否 | 顶部眉标（如 `科研项目申报 · 开题汇报` 或 `ICML 2020 · 论文精读`） |
| `cardTitle`, `highlights` | 否 | 右侧 3 点摘要卡：`[{ label, value }]`（最多 3 条） |
| `authors`, `meta`, `venue` | 否 | 底部结构化元信息带（汇报人/作者、单位/关键词、会议/基金信息） |

### 2. 内容页：`addContentSlide(deck, page, theme)`

公共字段：`section`（顶栏左）、`title`、`context`（前提说明）、`reading`（底部结论条）、`source`（左下出处）；可选：`runningHeader`（顶栏右短名）、`pageNumber`（右下页码如 `03 / 09`）、`readingTag`（结论条左标签，默认 `核心结论`）、`role`（如 `closing`）、`notes`。

| `kind` | 专有字段 | 适用场景与视觉特征 |
|---|---|---|
| `chart` | `type` (`column`/`line`), `metric`, `labels` (2–8), `series` (1–3 `{name, values}`), `detail`, 可选 `kpi: {value, label}`, `minVal`, `maxVal`, `format`, `detailTitle` | 消融/主实验/预研曲线与柱图；左主图 + 右侧带顶部色条的 KPI 与定量解读面板 |
| `table` | `rows` (3–7 行 × 2–6 列), 可选 `tableTitle`, `widths`, `numeric`, `highlight`, `detail`, `kpi` | LaTeX `booktabs` 规范三线表；提供 `detail`/`kpi` 时自动切换左表右分析双栏布局 |
| `process` | `steps` (3–4 个 `{name, detail, notation?}`), 可选 `focusStep` (0 起索引) | 方法步骤/系统管线；带 `01–04` 编号、斜体数学符号标注与方向箭头 |
| `reading` | `label`, `passage`, `comment`, `detail` | 文献精读、实验协议、局限剖析与讨论页；左色条证据卡 + 右描边评述卡 |
| `roadmap` | `stages` (3–5 个 `{step?, notation?, name, detail, kind?: 'baseline'\|'proposed'}`), 可选 `planB: {label, detail, afterIndex?}`, `baselineLabel`, `proposedLabel` | **项目申报 / 开题技术路线图**；实线区分已有基础，虚线赭红标注核心创新与 Plan B 降级分支 |
| `timeline` | `periods` (3–8), `tasks` (3–6 `{name, start, span, kind?: 'core'\|'innovation'\|'milestone', deliverable?}`), 可选 `milestones: [{col, label}]`, `taskColumnLabel` | **项目研究计划甘特图**；原生可拖拽阶段条 + 底部菱形关键节点轨道 |
| `questions` | `umbrella`, `items` (2–3 个 `{code, title, detail, criterion?}`), 可选 `umbrellaLabel` | **科学问题拆解 / 核心创新点矩阵**；总问题横条经箭头拆解为 2–3 张带验证判据的编号卡 |

## 辅助工具：`wrapCjk(text, widthInches, sizePt)`

按中文词界与保护正则切分混排文本，保持数字+单位（`136.8 s`、`+71.9 pp`）、公式片段（`λ = 0`、`τ = 0.10`）、括号与连字符术语不断裂，禁止标点或右括号单独落于行首，超宽则抛出 `RangeError` 而不是静默裁切。
