<div align="center">

# Academic PPT

**Editable academic PowerPoint decks with substantive content and explanatory figures.**

Formerly Lyceum. The `lyceum` skill name and installation path remain compatible.

[![Quality CI](https://github.com/XiaoMa-77/academic-ppt/actions/workflows/quality.yml/badge.svg)](https://github.com/XiaoMa-77/academic-ppt/actions/workflows/quality.yml)
[![Release](https://img.shields.io/github/v/release/XiaoMa-77/academic-ppt)](https://github.com/XiaoMa-77/academic-ppt/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[English](README.md) · [简体中文](README.zh-CN.md) · [Design](DESIGN.md) · [MIT](LICENSE)

</div>

[Install the skill](#install-the-skill) · [Page design](skills/lyceum/references/page-design.md) · [Native layout API](skills/lyceum/references/native-layouts.md) · [Paper Demo (.pptx)](examples/group-meeting-demo/group-meeting-demo.pptx) · [Proposal Demo (.pptx)](examples/proposal-demo/proposal-demo.pptx)

Give the skill a paper, grant proposal notes, or an existing deck, plus the audience and speaking time. **Lyceum v2.0** unifies every slide around a **Beamer Metropolis rational high-density chrome** (slim dark top navigation bar, sharp rectangular panels, LaTeX `booktabs` three-line tables, framed takeaway callout strip) paired with **editorial academic typography** (`Noto Serif SC SemiBold` titles + `Noto Sans SC` 14–15 pt body + `Cambria` / `Times New Roman` math & tabular numerals, with zero-dependency `STZhongsong` / `Microsoft YaHei` fallback).

## Native layout previews (v2.0 · Desktop PowerPoint renders)

All 8 layouts below are generated directly by [compose.js](skills/lyceum/scripts/compose.js) (`addCoverSlide` + 7 `addContentSlide` kinds) and exported by desktop Microsoft PowerPoint. Click any preview for the full 1440×810 render.

### Paper & Conference Presentation Layouts (SimCLR, ICML 2020)

| Metropolis Cover (`cover`) | Method Pipeline (`process`) |
|---|---|
| [![Metropolis Cover](docs/layouts/cover.png)](docs/layouts/cover.png) | [![Method Pipeline](docs/layouts/process.png)](docs/layouts/process.png) |
| **Chart + KPI Panel (`chart`)** | **Booktabs Three-Line Table (`table`)** |
| [![Chart and KPI Panel](docs/layouts/chart.png)](docs/layouts/chart.png) | [![Booktabs Three-Line Table](docs/layouts/table.png)](docs/layouts/table.png) |

### Grant Proposal, Opening Defense & Evidence Layouts

| Scientific Problem Matrix (`questions`) | Technical Roadmap + Plan B (`roadmap`) |
|---|---|
| [![Scientific Problem Matrix](docs/layouts/questions.png)](docs/layouts/questions.png) | [![Technical Roadmap with Plan B](docs/layouts/roadmap.png)](docs/layouts/roadmap.png) |
| **Research Plan Gantt (`timeline`)** | **Framed Evidence & Critique (`reading`)** |
| [![Research Plan Gantt](docs/layouts/timeline.png)](docs/layouts/timeline.png) | [![Framed Evidence and Critique](docs/layouts/reading.png)](docs/layouts/reading.png) |

**Try this request**　Use Academic Blue for a 15-minute lab meeting. Check the experimental conditions against my notes, retain negative results, and close with the decision the group needs to make.

## Choose two things: scenario + visual style

Every deck is defined by two **independent** choices:

- **Scenario (6)** — fixes the page skeleton, argument order, talk length and signature motif:
  组会 / 会议 / 进展 / 答辩 / 开题 / 文献分享 (table below).
- **Visual theme (19)** — fixes the paper background, card fills, cover, ink ramp, accent,
  chart colors and motif colors. Full tokens, selection rules and copy-paste prompts live in
  [**`theme-index.md`**](skills/lyceum/references/theme-index.md).

Academic blue (学术蓝白) is **one** theme, not the whole skill. It is the fallback: when a request
does not name a theme, the agent asks once which style to use instead of silently defaulting.
Any theme can be combined with any scenario skeleton (e.g. an 开题 skeleton in 藏青金 colors).

### The 19 themes

| Group | Theme names (中文 / English) |
|---|---|
| Default fallback | [学术蓝白 / Academic Blue](examples/theme-preview/theme-01.png) |
| 组会 Group meeting | [研纸墨蓝 / Ink Paper](examples/theme-preview/theme-02.png) · [暖砂陶 / Warm Sand](examples/theme-preview/theme-03.png) · [夜航实验室 / Midnight Lab (dark)](examples/theme-preview/theme-04.png) |
| 会议 Conference | [藏青金 / Navy & Gold](examples/theme-preview/theme-05.png) · [林壑墨绿 / Forest Sage](examples/theme-preview/theme-06.png) · [讲坛酒红 / Burgundy Lecture](examples/theme-preview/theme-07.png) |
| 进展 Progress | [卷宗红 / Dossier Vermilion](examples/theme-preview/theme-08.png) · [党建正红 / Crimson Dossier](examples/theme-preview/theme-09.png) · [石板青 / Slate Contract](examples/theme-preview/theme-10.png) |
| 答辩 Defense | [学院蓝 / Academy Blue](examples/theme-preview/theme-11.png) · [学院红金 / Classic Crimson](examples/theme-preview/theme-12.png) · [石板牛津 / Slate Oxford](examples/theme-preview/theme-13.png) |
| 开题 Proposal | [蓝图青 / Blueprint Teal](examples/theme-preview/theme-14.png) · [青苗计划 / Sage Plan](examples/theme-preview/theme-15.png) · [石墨工程 / Graphite](examples/theme-preview/theme-16.png) |
| 文献分享 Journal Club | [纸边笔记 / Paper Margin](examples/theme-preview/theme-17.png) · [暖页批注 / Warm Margin](examples/theme-preview/theme-18.png) · [冷阅审稿 / Cool Review](examples/theme-preview/theme-19.png) |

### Theme previews

Theme 01 shows the earlier palette. The SimCLR example above uses the current Academic Blue layout.

**Every theme name in the table above is a link to its own preview.** All 19 pages use the same
paper content (Yu et al., *Accelerating Multi-Agent Planning Using Graph Transformers with Bounded
Suboptimality*, ICRA 2023; values from Fig. 4 / Fig. 5), so only the design tokens, cards, cover
and signature motifs differ. Click any thumbnail for the 960×540 render.

|  |  |  |
|---|---|---|
| **01 Academic Blue**<br><a href="examples/theme-preview/theme-01.png"><img src="examples/theme-preview/theme-01.png" width="270" alt="01 Academic Blue"></a> | **02 Ink Paper**<br><a href="examples/theme-preview/theme-02.png"><img src="examples/theme-preview/theme-02.png" width="270" alt="02 Ink Paper"></a> | **03 Warm Sand**<br><a href="examples/theme-preview/theme-03.png"><img src="examples/theme-preview/theme-03.png" width="270" alt="03 Warm Sand"></a> |
| **04 Midnight Lab**<br><a href="examples/theme-preview/theme-04.png"><img src="examples/theme-preview/theme-04.png" width="270" alt="04 Midnight Lab"></a> | **05 Navy & Gold**<br><a href="examples/theme-preview/theme-05.png"><img src="examples/theme-preview/theme-05.png" width="270" alt="05 Navy & Gold"></a> | **06 Forest Sage**<br><a href="examples/theme-preview/theme-06.png"><img src="examples/theme-preview/theme-06.png" width="270" alt="06 Forest Sage"></a> |
| **07 Burgundy Lecture**<br><a href="examples/theme-preview/theme-07.png"><img src="examples/theme-preview/theme-07.png" width="270" alt="07 Burgundy Lecture"></a> | **08 Dossier Vermilion**<br><a href="examples/theme-preview/theme-08.png"><img src="examples/theme-preview/theme-08.png" width="270" alt="08 Dossier Vermilion"></a> | **09 Crimson Dossier**<br><a href="examples/theme-preview/theme-09.png"><img src="examples/theme-preview/theme-09.png" width="270" alt="09 Crimson Dossier"></a> |
| **10 Slate Contract**<br><a href="examples/theme-preview/theme-10.png"><img src="examples/theme-preview/theme-10.png" width="270" alt="10 Slate Contract"></a> | **11 Academy Blue**<br><a href="examples/theme-preview/theme-11.png"><img src="examples/theme-preview/theme-11.png" width="270" alt="11 Academy Blue"></a> | **12 Classic Crimson**<br><a href="examples/theme-preview/theme-12.png"><img src="examples/theme-preview/theme-12.png" width="270" alt="12 Classic Crimson"></a> |
| **13 Slate Oxford**<br><a href="examples/theme-preview/theme-13.png"><img src="examples/theme-preview/theme-13.png" width="270" alt="13 Slate Oxford"></a> | **14 Blueprint Teal**<br><a href="examples/theme-preview/theme-14.png"><img src="examples/theme-preview/theme-14.png" width="270" alt="14 Blueprint Teal"></a> | **15 Sage Plan**<br><a href="examples/theme-preview/theme-15.png"><img src="examples/theme-preview/theme-15.png" width="270" alt="15 Sage Plan"></a> |
| **16 Graphite**<br><a href="examples/theme-preview/theme-16.png"><img src="examples/theme-preview/theme-16.png" width="270" alt="16 Graphite"></a> | **17 Paper Margin**<br><a href="examples/theme-preview/theme-17.png"><img src="examples/theme-preview/theme-17.png" width="270" alt="17 Paper Margin"></a> | **18 Warm Margin**<br><a href="examples/theme-preview/theme-18.png"><img src="examples/theme-preview/theme-18.png" width="270" alt="18 Warm Margin"></a> |
| **19 Cool Review**<br><a href="examples/theme-preview/theme-19.png"><img src="examples/theme-preview/theme-19.png" width="270" alt="19 Cool Review"></a> |  |  |

[One-page contact sheet with all 19 names](examples/theme-preview/theme-overview.png) ·
[Full theme index and tokens](skills/lyceum/references/theme-index.md)

### How to actually select one

**Name the theme in the request.** A named theme wins and must be applied to every page.

```text
Use Lyceum to build an 18-page thesis defense, visual theme "学院红金" (Classic Crimson).
Keep the defense page skeleton and innovation markers; apply the theme's tokens to the cover,
cards, tables, charts and footers. Do not fall back to academic blue.
```

Priority, highest first: user's institutional template / reference image → **explicitly named
theme** → academic blue only when the user says 默认 / 不用选 / 随便, or after being asked once.
Adjectives like "make it look formal" or "use blue tones" are **not** a theme name; the agent
should ask which one. `theme-index.md` also covers cross-scenario combinations, restyling an
existing `.pptx`, school templates, and a checklist for verifying the deck did not silently default.

### How the skill enriches a page

The [page design guide](skills/lyceum/references/page-design.md) maps the research question to a composition. Lab meetings bring failed trials into view. Defenses connect each contribution to evidence. Proposals separate prior observations from planned tests. Qualitative arguments and derivations can use text.

The optional native helper balances Chinese lines, keeps common units and hyphenated terms together, and flags long passages before inserting a slide. Charts have embedded workbooks and tables retain editable cells.

## Editable nine-slide example

![Lab meeting cover](examples/group-meeting-demo/render/slide-1.png)

**How did SimCLR reach 76.5%?** This Chinese reading-group talk redraws Tables 1, 5, 6 and 7 from [Chen et al., ICML 2020](https://proceedings.mlr.press/v119/chen20j.html). Slides 4–7 cite the original experiments. Slide 8 proposes a follow-up that has yet to be run.

| Two views | Evaluation protocol | Color distortion |
|---|---|---|
| ![Two views](examples/group-meeting-demo/render/slide-2.png) | ![Evaluation protocol](examples/group-meeting-demo/render/slide-3.png) | ![Color distortion](examples/group-meeting-demo/render/slide-4.png) |
| Temperature | Model width | Label budget |
| ![Temperature](examples/group-meeting-demo/render/slide-5.png) | ![Model width](examples/group-meeting-demo/render/slide-6.png) | ![Label budget](examples/group-meeting-demo/render/slide-7.png) |

[Download PPTX](examples/group-meeting-demo/group-meeting-demo.pptx) ·
[Build script](examples/group-meeting-demo/build_demo.js) ·
[All slide previews](examples/group-meeting-demo/render/)

Text, diagram nodes, connectors, charts, and tables remain native PowerPoint objects.
Chart data is embedded in workbooks and recorded in the corresponding slide notes.

## How to get the layouts shown above

The theme sets the palette. The scenario sets the argument order. The skill chooses compositions from the evidence. Use these keywords for a specific preference.

### Additional layout options

| Composition | Best for | Prompt keywords |
|---|---|---|
| Background → research question | Deriving a gap from evidence | `背景页：左侧原文证据/案例，右侧写研究缺口` |
| Process + explanation | Question / method / output alignment | `左流程右论证，三行逐行对应` |
| Horizontal technical route | Input → data → method → validation → output | `技术路线用横向流程，下方补阶段说明` |
| Method architecture | Modules and data flow | `方法页画原生架构图，节点和连线可编辑` |
| Results and table | Main quantitative comparison | `结果页用原生柱状图 + 表格，本文行加粗高亮` |
| Curve and diagnosis | Failure analysis, diagnostic reasoning | `曲线 + 现象→已排除→当前假设→求助点` |

### What six different layouts look like

The 19 theme previews above hold **one layout constant** to compare palettes. The two grids below
hold **one real 19-page lab-meeting deck** and show six different compositions in it —
background → question, process + explanation, technical route, method architecture, results and
table, curve and diagnosis. Only the palette changes between the two grids; the six layouts are
identical.

| 01 学术蓝白 / Academic Blue | 04 夜航实验室 / Midnight Lab (dark) |
|---|---|
| <a href="examples/theme-preview/grids/grid-01.png"><img src="examples/theme-preview/grids/grid-01.png" width="420" alt="Academic Blue, six layouts"></a> | <a href="examples/theme-preview/grids/grid-04.png"><img src="examples/theme-preview/grids/grid-04.png" width="420" alt="Midnight Lab, six layouts"></a> |

[All 19 six-layout grids](examples/theme-preview/grids/) · [Single contact sheet of all 19](examples/theme-preview/grids/grids-overview.png)

### Copy-paste prompt: six different layouts + one named theme

```text
Use Lyceum to build a 12-page lab group meeting deck, visual theme "研纸墨蓝".
Follow the group-meeting page order. Each page completes one research task and carries one
substantive figure plus a one-line judgment:
- Background page: original-paper evidence on the left, resulting gap on the right
- Research logic page: left-hand process / right-hand explanation, three aligned rows
- Technical route page: horizontal flow (input -> data -> method -> validation -> output) with stage notes
- Method page: native editable architecture diagram with modules and connectors
- Main results page: native bar chart + real table, highlight our row
- Diagnosis page: curve plus 现象 -> 已排除 -> 当前假设 -> 求助点
Do not repeat one card grid on every page. Do not invent missing results.
```

### Let the scenario skeleton drive the layouts

```text
Use Lyceum to build a thesis defense deck. Use the defense skeleton to mix layouts automatically:
a three-layer research framework on the overview page, an innovation-marker list, mirrored
problem -> method -> validation pages for each study, and charts + tables on result pages.
Visual theme "学院蓝".
```

Each of the six scenario references defines its own page order — the six cells in the
"Scenario previews" grid show those skeletons with the palette held constant.

## Six academic scenarios

| Scenario | Typical talk | Playbook |
|---|---|---|
| Lab group meeting / 组会 | 15–40 min | [group-meeting.md](skills/lyceum/references/group-meeting.md) |
| Conference talk / 学术会议 | 12–20 min | [conference.md](skills/lyceum/references/conference.md) |
| Progress, mid-term, final / 科研进展 | 15–30 min | [progress.md](skills/lyceum/references/progress.md) |
| Thesis defense / 学位答辩 | 15–40 min | [defense.md](skills/lyceum/references/defense.md) |
| Research proposal / 开题 | 10–20 min | [proposal.md](skills/lyceum/references/proposal.md) |
| Paper reading / Journal Club | 20–45 min | [paper-reading.md](skills/lyceum/references/paper-reading.md) |

Read the scenario for research structure, then [`theme-index.md`](skills/lyceum/references/theme-index.md)
for the visual style, then the shared academic-blue contract for grid/density/figure rules.
The scenario does **not** force a palette: it only supplies a suggested group of three themes.
### Scenario previews (same palette, different skeletons)

These six pages all use the default academic-blue palette; only the page skeleton and argument
order change. [Six-page contact sheet](examples/theme-preview/scenario-overview.png).

|  |  |  |
|---|---|---|
| **1 Lab group meeting**<br><a href="examples/theme-preview/scenario-1.png"><img src="examples/theme-preview/scenario-1.png" width="270" alt="1 Lab group meeting"></a> | **2 Conference talk**<br><a href="examples/theme-preview/scenario-2.png"><img src="examples/theme-preview/scenario-2.png" width="270" alt="2 Conference talk"></a> | **3 Progress report**<br><a href="examples/theme-preview/scenario-3.png"><img src="examples/theme-preview/scenario-3.png" width="270" alt="3 Progress report"></a> |
| **4 Thesis defense**<br><a href="examples/theme-preview/scenario-4.png"><img src="examples/theme-preview/scenario-4.png" width="270" alt="4 Thesis defense"></a> | **5 Research proposal**<br><a href="examples/theme-preview/scenario-5.png"><img src="examples/theme-preview/scenario-5.png" width="270" alt="5 Research proposal"></a> | **6 Paper reading**<br><a href="examples/theme-preview/scenario-6.png"><img src="examples/theme-preview/scenario-6.png" width="270" alt="6 Paper reading"></a> |

## Install the skill

```bash
git clone https://github.com/XiaoMa-77/academic-ppt.git
cd academic-ppt

# Claude Code
mkdir -p ~/.claude/skills
cp -r skills/lyceum ~/.claude/skills/

# Agents supporting .agents/skills
mkdir -p ~/.agents/skills
cp -r skills/lyceum ~/.agents/skills/
```

Windows PowerShell:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE/.agents/skills" | Out-Null
Copy-Item -Recurse skills/lyceum "$env:USERPROFILE/.agents/skills/"
```

Example request (this one names a theme, so it will NOT use academic blue):

```text
Use Lyceum to build a research proposal from my materials, visual theme "蓝图青".
Keep the problem, method details, and explanatory figures together.
Use a horizontal technical route and a process/explanation layout.
Use the supplied experimental values for charts.
```

For the fallback style, say `use the default academic blue` explicitly. More prompt templates —
cross-scenario combos, school templates, restyling an existing deck — are in
[`theme-index.md`](skills/lyceum/references/theme-index.md).

## Build and check

Requires Node.js 22+ and Python 3.10+. Run from the repository root:

```bash
npm ci
python -m pip install -r requirements-qa.txt
bash scripts/verify.sh
```

`verify.sh` runs, in order: Python syntax compilation, `npm test`, `npm run build` and
`npm run qa`. The same steps can also be run individually:

```bash
npm test          # offline unittest suite in examples/qa-selftest/
npm run build     # generate the example deck
npm run qa        # programmatic QA with --academic hints
```

`build` generates the example and normalizes redundant paragraph properties from PptxGenJS
while retaining rich text and native objects. `qa` checks text geometry, placeholders, fonts,
editability, negative extents, known XML faults, and optional academic-density hints.
`test` checks the native layout helper, then discovers `examples/qa-selftest/test_*.py` and runs the offline regression suite —
core QA heuristics and threshold boundaries, CLI exit codes and JSON report shapes, plus the
original deliberately defective fixture. The native render test is opt-in on Windows with
desktop PowerPoint. See [DESIGN.md](DESIGN.md) for the full test strategy.
GitHub Actions rebuilds the deck, runs QA and tests, and uploads the generated PPTX.

For a different output path:

```bash
node examples/group-meeting-demo/build_demo.js /path/to/output.pptx
```

Set `PYTHON` to a different Python interpreter if needed, e.g.
`PYTHON="py -3.12" bash scripts/verify.sh`. The override is honoured by `verify.sh`,
`npm test`, `npm run qa` and the build script. The lockfile pins build dependencies;
an image-size override selects the patched parser version.

## Render and inspect

With desktop PowerPoint installed on Windows, verify the example in a temporary folder.
The test checks every PNG and its dimensions after changing directories. Run it after
`npm run build` to check a newly generated deck.

```powershell
$env:LYCEUM_TEST_POWERPOINT = '1'
npm test
```

To keep the rendered images, run the following from the repository root. Relative output
paths follow the current PowerShell location.

```powershell
./skills/lyceum/scripts/render_powerpoint.ps1 `
  -DeckPath examples/group-meeting-demo/group-meeting-demo.pptx `
  -OutDir examples/group-meeting-demo/render
```

The script opens the deck read-only and exports every page at 1440×810. Open/export failures
stop the script. Other platforms can render through LibreOffice and `pdftoppm`; install CJK fonts.

QA is heuristic. Inspect every rendered page for text fit, labels, arrows, punctuation,
chart readability, and factual support. `--academic` reports diagram candidates based on
shapes and lines; it does not establish scientific meaning or truth.

## Repository layout

```text
DESIGN.md                         # Architecture, interfaces, data flow, boundary cases, test strategy
skills/lyceum/
  SKILL.md                        # Routing, research content, native-object contract
  references/theme-index.md       # 19 themes, tokens, selection rules, prompt templates
  references/academic-blue.md     # Shared grid, density and figure planning (fallback palette)
  references/                    # Six scenario playbooks + their named theme tokens
  references/page-design.md        # Evidence and composition
  scripts/compose.js               # Native layout helper
  scripts/qa_check.py             # Programmatic QA and content hints
  scripts/normalize_pptx.py       # Generated DrawingML compatibility pass
  scripts/render_powerpoint.ps1   # Native Windows open and render check
examples/theme-preview/           # 19 theme + 6 scenario previews, contact sheets
examples/theme-preview/grids/     # 19 six-layout grids from a real 19-page deck
examples/group-meeting-demo/      # Nine-slide deck, builder, all page previews
examples/qa-selftest/             # Negative fixture and regressions
  test_qa.py                      # Density, native exhibits, XML compatibility
  test_qa_core.py                 # QA heuristics and threshold boundaries
  test_qa_cli.py                  # CLI exit codes and JSON report shapes
scripts/verify.sh                 # One-shot local verification
scripts/py.js                     # Cross-platform Python launcher for npm scripts
.github/workflows/quality.yml     # Build and test automation
```

For contributions, include concrete research tasks and figure plans. Rebuild, check, render,
and inspect changed examples. Keep the skill entrypoint concise and detailed rules in references.

[MIT](LICENSE) © 2026 Lyceum contributors.
