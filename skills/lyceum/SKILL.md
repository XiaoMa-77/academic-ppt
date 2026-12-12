---
name: lyceum
description: "Create, enrich, edit or restyle editable academic PowerPoint presentations in Chinese or English. Use for 组会、答辩、开题、进展汇报、论文精读 and conference talks, including requests to improve slide content, typography, figures or layout."
license: MIT
---

# Lyceum — Academic Presentation Engine

Create or improve a native, editable research presentation. When the request is to enrich
or restyle a deck, preserve the scope of the edit and use the same evidence review as for a new talk.

## Step 1 · Route to a scenario system

Read the matching scenario reference for the page skeleton and research argument. **Before any
slide is built, resolve the visual style** in
[`references/theme-index.md`](references/theme-index.md) (19 named themes + full tokens).
Read [page design](references/page-design.md) for all themes, and [academic blue](references/academic-blue.md) for the fallback palette.

| Scenario | Trigger phrases | Typical talk | Pages | Reference |
|---|---|---|---|---|
| 组会汇报 Lab group meeting | 组会 / 周报 / lab meeting / 进展汇报(小范围) | 15–40 min | 8–20 | `references/group-meeting.md` |
| 学术会议报告 Conference talk | 会议 / conference / oral presentation / 报告 | 12–20 min | 12–18 | `references/conference.md` |
| 科研进展/中期/结题 Progress & final report | 中期检查 / 结题 / 进展报告 / 基金 / 课题 | 15–30 min | 12–25 | `references/progress.md` |
| 学位论文答辩 Thesis defense | 答辩 / 毕业答辩 / defense / 学位论文 | 15–40 min | 20–40 | `references/defense.md` |
| 开题报告 Research proposal | 开题 / proposal / 研究计划 / 开题答辩 | 10–20 min | 15–25 | `references/proposal.md` |
| 文献分享 Paper reading | 文献分享 / journal club / 论文精读 / paper reading | 20–45 min | 12–25 | `references/paper-reading.md` |

Visual-style routing (apply on every create / restyle request, before generating):

| User input | Action |
|---|---|
| Names a theme (中文名 or English name in `theme-index.md`) | Use that theme's tokens for **every page**; never fall back to academic blue |
| Supplies a school template, reference image, logo or brand colors | Those win; keep the scenario skeleton, swap tokens |
| Says 默认 / 学术蓝白 / 不用选 / 随便 | Use academic blue |
| Says nothing about visuals | **Do not silently default.** Ask ONE short question offering the style groups (or 2–3 concrete themes for the inferred scenario), with 默认学术蓝白 as one option |

Scenario and theme are independent: a named theme's tokens may be used with any scenario skeleton
("开题骨架 + 藏青金配色"). State the chosen theme in the delivery note so it can be checked.

Routing rules:

- Ambiguous input ("帮我做个汇报") → ask ONE short question listing the scenarios, or infer from
  context clues (mention of 导师/师兄 → group meeting; 评委/答辩委员会 → defense; 项目号/任务书 → progress).
  Resolve visual style in the same question when practical; do not ask twice.
- Mixed signals (defense that includes a progress chapter) → route by the DOMINANT genre; borrow
  the chapter skeleton from the secondary reference.
- Vague adjectives ("好看一点", "正式一点", "蓝色系") are NOT a theme name → ask which named theme.
- Custom requirements (school colors, 院系模板, logo) → keep the scenario skeleton, swap design
  tokens as instructed in `theme-index.md`.
- If the user supplies an existing .pptx to edit or restyle → preserve the current theme and layout for content-only edits. For a restyle, follow the selected theme throughout.

## Build around the evidence

A school template or an explicit user constraint
takes precedence. Scenario documents supply the audience's questions and the order of argument.
Their sample page counts, old font sizes, badge positions and card layouts are optional examples.

1. Inventory the material. Distinguish measurements, quotations, the speaker's interpretation
   and untested plans. Keep the locator for each item. On an edit, record what must survive:
   exact claims, dissenting evidence, figures, citations, slide size and speaker notes.
2. Build a working outline. For each content page record the question, the strongest available
   evidence, a comparison or mechanism, interpretation and its boundary. Select the most useful
   supported details. The audience should understand the reasoning from the slides alone.
   The outline is working material unless requested.
3. For “丰富些”, “更专业”, “不要 AI 味” or equivalent, apply the enrichment pass in
   [page design](references/page-design.md) automatically. Inspect the supplied material for
   missing steps, comparators, data, primary passages or negative cases. Choose a layout yourself.
   Do not require the user to know layout names or prescribe a rotation of templates.
4. Read the titles in order. Merge repeated claims, separate incompatible comparisons, and split
   overloaded arguments at a meaningful question. Follow a requested page count or time budget.
   Ask about missing facts only if they block a defensible claim. Otherwise narrow the claim,
   mark an open question or omit it. Keep placeholders out of final slides.
5. Build natively and run the checks below. When the content fits one of the four standard layouts and PptxGenJS is available, use the
   [editable layouts](references/native-layouts.md) and [helper](scripts/compose.js).
   These implement common layouts for data, comparisons, methods and textual evidence.
   Use custom layouts for other tasks or when a supplied template requires them.

## Editable components

- Use editable text and real tables. Group connected shapes by meaning. Use native charts with
  embedded data when values are available. Preserve an original figure when the source provides
  only an image. Never estimate points from pixels and present them as measurements.
- Keep photographs, scans and microscopy images at their true aspect ratio. Preserve relevant
  labels, legends and scale bars. Provide a readable caption and source. For a complex equation
  rendered as an image, include its LaTeX in the notes.
- Keep chart data, units, denominators, comparison criteria, source locator and any calculations
  in the slide notes. Preserve existing notes when editing. State if an uncertainty interval is
  missing instead of inventing one. Add an on-slide source for borrowed results and quotations.
- Write a new file by default. When an in-place update is expressly requested, preserve an
  untouched backup first. Keep native fields, hyperlinks and emphasis when editing runs.

## Technical execution

Use 13.33 × 7.5 inches for new decks unless specified. Preserve the existing canvas on edits.

For PptxGenJS use these conventions.

- Hex colors without `#`: `color: "1B3A6B"`. Never 8-char hex; opacity goes in
  `transparency`/`opacity` properties.
- Bullet lists: array items each with `bullet: {code:"2022", indent: 12}` + `breakLine: true`;
  never type "•" characters; use `paraSpaceAfter`, not `lineSpacing`.
- Never reuse option objects across add* calls (pptxgenjs mutates them) — use factory functions.
- Stacked bars: `dataLabelPosition` only `"ctr"/"inEnd"/"inBase"`; `outEnd` is clustered-only.
- Label units, use honest scales and show a legend only where series are ambiguous.
  For dense series annotate the decisive observations. Preserve full precision in notes.
- Diagrams: snap to a 0.1" mental grid; connectors touch shape edges; no orphan arrows.
- PptxGenJS line extents must stay nonnegative: use absolute width/height and `flipH`/`flipV`
  for reversed endpoints. Tables use `valign: "middle"`, not text-box `"mid"`.
- For PptxGenJS 4.0.1 rich-text output, run `scripts/normalize_pptx.py` on the generated file
  before QA. It removes identical duplicate paragraph properties while preserving native
  runs and figures; conflicting properties fail rather than silently change formatting.
- A changed chart workbook does not update handwritten commentary automatically. Recompute
  its differences and check the title, annotations, notes and conclusions together.

## Review and delivery

Run commands relative to the installed skill folder. Install `python-pptx==1.0.2` for QA.

1. Run `python scripts/qa_check.py deck.pptx --academic --info`. Review per-slide hints,
   including the amount of prose outside data objects. Correct errors, inspect warnings and
   repeat. Exit 0 is clean, 1 means errors, 2 warnings and 3 an unreadable input.
2. Render with `./scripts/render_powerpoint.ps1 -DeckPath deck.pptx -OutDir render` on
   Windows with PowerPoint. Alternatively export to PDF with LibreOffice and rasterize using
   `pdftoppm -png -r 150`. If rendering is unavailable, disclose the unverified visual checks.
3. Inspect the sequence at thumbnail size and then each slide at presentation size. Look for
   repeated filler, missing evidence, clipped units, line breaks, alignment and substitution.
   Check the chart's workbook against the raw source and re-render changed slides. A clean
   geometry report cannot validate a research conclusion.
4. Deliver the requested file with scenario, theme, page count and remaining evidence gaps.
