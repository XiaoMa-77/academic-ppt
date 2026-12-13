---
name: lyceum
description: "Create, enrich, edit or restyle editable academic PowerPoint presentations in Chinese or English. Use for 组会、答辩、开题、项目申报、进展汇报、论文精读 and conference talks, with Beamer Metropolis chrome, editorial serif/sans academic typography, and 8 native editable layouts."
license: MIT
---

# Lyceum — Academic Presentation Engine (v2.0)

Create or improve a native, editable research or grant presentation in a unified **Beamer Metropolis × Editorial Academic** visual system. When the request is to enrich or restyle an existing deck, preserve the scope of the edit and apply the same evidence review as for a new talk.

## Step 1 · Route to a scenario system

Read the matching scenario reference for the page skeleton and research argument. **Before any slide is built, resolve the visual palette** in [`references/theme-index.md`](references/theme-index.md) (19 named palettes; core presets are also embedded in `scripts/compose.js` `THEMES`). Read [page design](references/page-design.md) for layout and typography rules, and [academic blue](references/academic-blue.md) for the default Metropolis palette.

| Scenario | Trigger phrases | Typical talk | Pages | Reference |
|---|---|---|---|---|
| 组会汇报 Lab group meeting | 组会 / 周报 / lab meeting / 进展汇报(小范围) | 15–40 min | 8–20 | `references/group-meeting.md` |
| 学术会议报告 Conference talk | 会议 / conference / oral presentation / 顶会汇报 | 12–20 min | 12–18 | `references/conference.md` |
| 科研进展/基金申报 Progress & grant | 项目申请 / 基金申报 / 中期检查 / 结题 / 重点研发 | 15–30 min | 12–25 | `references/progress.md` |
| 学位论文答辩 Thesis defense | 答辩 / 毕业答辩 / defense / 学位论文 | 15–40 min | 20–40 | `references/defense.md` |
| 开题报告 Research proposal | 开题 / proposal / 研究计划 / 开题答辩 | 10–20 min | 15–25 | `references/proposal.md` |
| 文献分享 Paper reading | 文献分享 / journal club / 论文精读 / paper reading | 20–45 min | 12–25 | `references/paper-reading.md` |

Visual-style routing (apply on every create / restyle request, before generating):

| User input | Action |
|---|---|
| Names a theme (中文名 or English name in `theme-index.md`) | Use that theme's tokens for **every page**; never fall back to academic blue |
| Supplies a school template, reference image, logo or brand colors | Those win; keep the scenario skeleton and Metropolis typography hierarchy, swap tokens |
| Says 默认 / 学术蓝白 / 不用选 / 随便 | Use `academic-blue` (Beamer Metropolis default) |
| Says nothing about visuals | **Do not silently default.** Ask ONE short question offering 2–3 concrete themes for the inferred scenario (with 默认学术蓝白 as one option) |

Scenario and palette are independent: e.g., `"开题骨架 + 学院蓝配色"` or `"顶会论文 + 蓝图青配色"`. State the chosen palette and font preset in the delivery note.

## Visual Architecture & Typography Standard (v2.0)

Every new deck follows the **Beamer Metropolis Rational High-Density** chrome and **Editorial Academic Hybrid** typography (unless a user template overrides it):

- **Metropolis Frame Chrome**: Slim full-width dark `ink` header bar (`0.42"`) + crisp `2.5pt` `accent` underline carrying section breadcrumb (left) and running talk title (right); compact `23pt` serif title + `13pt` context line; framed `4.4"` main exhibit band; bottom tinted **Key Takeaway Callout Strip** with solid left accent rule; grounded academic footer with citation + slide counter (`03 / 09`).
- **Editorial Academic Font Pairing** (`FONT_PRESETS['editorial-serif']`, default):
  - **Chinese Titles / Cover / Key Takeaway**: `Noto Serif SC SemiBold` (fallback `STZhongsong` 华文中宋 via `fontPreset: 'office-classic'`)
  - **Chinese Body / Tables / Diagrams / Chrome**: `Noto Sans SC` at compact **13.5–14.5pt** (fallback `Microsoft YaHei`; **never** spindly Light fonts or bloated 20pt+ floating body paragraphs)
  - **Latin Titles / KPI Numerals / Math Variables**: `Cambria` (italic for mathematical variables $h_i, z_i, \tau, \lambda$)
  - **Table Numerals / Citations / Header & Footer**: `Times New Roman` (right-aligned numeric columns)
- **Visual Discipline**: Sharp rectangular engineering panels (`0.75pt` hairline border, subtle `panel` tint `#F4F7FA`) and authentic LaTeX `booktabs` three-line tables (**三线表**). Never use puffy pill-shaped Canva cards, drop shadows, floating unanchored text walls, or meaningless decorative swirls on covers.

## Build around the evidence

1. **Inventory the material.** Distinguish measurements, quotations, equations, interpretation, and untested plans. Preserve exact numbers, confidence intervals, denominators, and source locators (Table/Fig/Section).
2. **Build a working outline.** For each content page record the question, strongest exhibit, comparator/mechanism, quantitative interpretation, and limitation boundary.
3. **Select from the 8 native editable layouts** in [`references/native-layouts.md`](references/native-layouts.md) and [`scripts/compose.js`](scripts/compose.js):
   - `addCoverSlide` (`cover`) — Metropolis vertical pillar cover with right-hand 3-point overview card & grounded institutional footer
   - `chart` — Native column/line chart + right framed KPI & analytical commentary panel
   - `table` — Authentic `booktabs` three-line academic table (full-width or paired with KPI/analysis panel)
   - `process` — 3–4 numbered architectural pipeline cards with italic math notation tags & arrows
   - `reading` — Framed two-column primary evidence & methodology critique / limitation split
   - `roadmap` — 3–5 stage technical roadmap distinguishing solid baseline modules, dashed proposed innovations, and dashed Plan B fallback
   - `timeline` — Native editable research-plan Gantt chart with phase bars and milestone diamonds
   - `questions` — Umbrella scientific problem banner decomposing into 2–3 numbered sub-question / innovation cards with verification criteria
4. **Never fabricate missing evidence.** Keep placeholders out of final slides; mark prospective experiments explicitly as untested.

## Technical execution

Use `13.333 × 7.5` inches (`LAYOUT_WIDE`) for new decks unless specified.

- Hex colors without `#`: `color: "16263A"`. Never 8-char hex; use `transparency` for opacity.
- Never reuse option objects across `add*` calls (PptxGenJS mutates them).
- PptxGenJS chart integer schema: `lineDataSymbolSize` and `lineSize` MUST be **integers** (e.g., `6` and `2`) — floats like `6.5` fail OOXML validation in desktop Microsoft PowerPoint.
- Line extents must stay nonnegative; table cells use `valign: "middle"` (not `"mid"`) and explicit font size ≥ `14pt`; all other text runs ≥ `12pt`.
- Always run `scripts/normalize_pptx.py` on newly generated PptxGenJS 4.0.1 files before QA.

## Review and delivery

Run commands relative to the installed skill folder (`python-pptx==1.0.2` required for QA):

1. Run `python scripts/qa_check.py deck.pptx --academic --info`. Fix all errors and inspect warnings (`0` clean, `1` errors, `2` warnings, `3` unreadable).
2. Render with `./scripts/render_powerpoint.ps1 -DeckPath deck.pptx -OutDir render` on Windows with desktop PowerPoint (or LibreOffice + `pdftoppm -png -r 150` on Linux/macOS).
3. Visually inspect every rendered PNG for line breaks, punctuation orphans, chart legibility, table alignment, and font rendering.
4. Deliver the `.pptx` with scenario, palette, font preset, slide count, and any remaining evidence gaps.
