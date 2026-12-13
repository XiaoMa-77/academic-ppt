<div align="center">

# Academic PPT · 学术 PPT

**为研究生学术汇报生成内容充实、图示清晰、原生可编辑的 PowerPoint。**

原名 Lyceum · 吕克昂。保留 `lyceum` 技能入口，已有安装和调用方式兼容。

[![Quality CI](https://github.com/XiaoMa-77/academic-ppt/actions/workflows/quality.yml/badge.svg)](https://github.com/XiaoMa-77/academic-ppt/actions/workflows/quality.yml)
[![Release](https://img.shields.io/github/v/release/XiaoMa-77/academic-ppt)](https://github.com/XiaoMa-77/academic-ppt/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[English](README.md) · [简体中文](README.zh-CN.md) · [设计文档](DESIGN.md) · [MIT](LICENSE)

</div>

[安装技能](#安装技能) · [页面与字体规范](skills/lyceum/references/page-design.md) · [原生排版接口](skills/lyceum/references/native-layouts.md) · [论文汇报示例 (.pptx)](examples/group-meeting-demo/group-meeting-demo.pptx) · [项目申报示例 (.pptx)](examples/proposal-demo/proposal-demo.pptx)

把论文、基金申报书、实验记录或已有 PPT 交给技能，说明听众和时长。**Lyceum v2.0** 全面重构为 **Beamer Metropolis 理性高密度极简风**（极窄深色学术顶栏、硬朗细框科研面板、LaTeX `booktabs` 规范三线表、底部左竖线核心结论条）与 **出版级中英混排字体体系**（标题 `思源宋体 SemiBold` + 正文 `思源黑体` 14–15 pt + 西文/公式/表格数值 `Cambria` / `Times New Roman`，支持一键切换 `华文中宋` / `微软雅黑` 纯 Office 零依赖预设）。

## v2.0 实机 PowerPoint 排版实图（8 大原生可编辑版式）

以下 8 页全部由 [compose.js](skills/lyceum/scripts/compose.js) 直接生成，经桌面版 Microsoft PowerPoint 实机导出（点击查看大图）。支持组会、顶会 Oral、项目申报/开题、中期进展、学位答辩与文献精读。

### 论文汇报与实验分析版式（SimCLR · ICML 2020 示例）

| 学术封面（`cover`） | 方法管线与公式标注（`process`） |
|---|---|
| [![学术封面](docs/layouts/cover.png)](docs/layouts/cover.png) | [![方法管线](docs/layouts/process.png)](docs/layouts/process.png) |
| **主图 + KPI 量化解读（`chart`）** | **规范学术三线表（`table`）** |
| [![主图与KPI解读](docs/layouts/chart.png)](docs/layouts/chart.png) | [![规范学术三线表](docs/layouts/table.png)](docs/layouts/table.png) |

### 项目申报、开题答辩与深度讨论版式

| 科学问题拆解（`questions`） | 技术路线 + Plan B 标注（`roadmap`） |
|---|---|
| [![科学问题拆解](docs/layouts/questions.png)](docs/layouts/questions.png) | [![技术路线与PlanB](docs/layouts/roadmap.png)](docs/layouts/roadmap.png) |
| **研究计划甘特图与里程碑（`timeline`）** | **双栏证据与局限剖析（`reading`）** |
| [![研究计划甘特图](docs/layouts/timeline.png)](docs/layouts/timeline.png) | [![双栏证据与局限剖析](docs/layouts/reading.png)](docs/layouts/reading.png) |

**试着这样说**　用默认学术蓝白，帮我改进这份组会报告。读者是本组研究生，报告 15 分钟。结合原始记录补足每项对照的条件和局限，保留失败实验，把需要讨论的选择放在最后。

## 先选两件事：场景 + 视觉主题

一份 PPT 由两个**互相独立**的选择决定：

- **场景（6 种）**：决定页数、页面骨架、论证顺序、时长、标志性图形 —— 组会 / 会议 / 进展 / 答辩 / 开题 / 文献分享。
- **视觉主题（19 套）**：决定纸张底色、卡片、封面、主色阶梯、强调色、图表色阶 —— 完整色值、选择规则和提示词模板见 [**`theme-index.md`**](skills/lyceum/references/theme-index.md)。

**学术蓝白只是 19 套里的一套，也是兜底方案，不是全部。** 请求里没写主题时，技能应先问一次用哪套风格，而不是直接默认成学术蓝白。
主题可以跨场景组合，例如「开题骨架 + 藏青金配色」：保留 `proposal.md` 的页面结构，只取 `conference.md` 的色值。

### 19 套主题一览

| 分组 | 主题（中文 / English） |
|---|---|
| 兜底 | [学术蓝白 / Academic Blue](examples/theme-preview/theme-01.png) |
| 组会 | [研纸墨蓝 / Ink Paper](examples/theme-preview/theme-02.png) · [暖砂陶 / Warm Sand](examples/theme-preview/theme-03.png) · [夜航实验室 / Midnight Lab（深色）](examples/theme-preview/theme-04.png) |
| 会议 | [藏青金 / Navy & Gold](examples/theme-preview/theme-05.png) · [林壑墨绿 / Forest Sage](examples/theme-preview/theme-06.png) · [讲坛酒红 / Burgundy Lecture](examples/theme-preview/theme-07.png) |
| 进展 | [卷宗红 / Dossier Vermilion](examples/theme-preview/theme-08.png) · [党建正红 / Crimson Dossier](examples/theme-preview/theme-09.png) · [石板青 / Slate Contract](examples/theme-preview/theme-10.png) |
| 答辩 | [学院蓝 / Academy Blue](examples/theme-preview/theme-11.png) · [学院红金 / Classic Crimson](examples/theme-preview/theme-12.png) · [石板牛津 / Slate Oxford](examples/theme-preview/theme-13.png) |
| 开题 | [蓝图青 / Blueprint Teal](examples/theme-preview/theme-14.png) · [青苗计划 / Sage Plan](examples/theme-preview/theme-15.png) · [石墨工程 / Graphite](examples/theme-preview/theme-16.png) |
| 文献分享 | [纸边笔记 / Paper Margin](examples/theme-preview/theme-17.png) · [暖页批注 / Warm Margin](examples/theme-preview/theme-18.png) · [冷阅审稿 / Cool Review](examples/theme-preview/theme-19.png) |

### 主题预览（每套一页，点开看大图）

主题 01 的缩略图保留早期配色，当前学术蓝白排版以本页的 SimCLR 示例为准。

**上表里每个主题名都是链接，直接指向对应效果图。** 19 页使用同一篇论文内容（Yu et al.,
*Accelerating Multi-Agent Planning Using Graph Transformers with Bounded Suboptimality*, ICRA 2023；
数值取自原文 Fig. 4 / Fig. 5），只有配色、卡片、封面和标志性图形不同。

|  |  |  |
|---|---|---|
| **01 学术蓝白**<br><a href="examples/theme-preview/theme-01.png"><img src="examples/theme-preview/theme-01.png" width="270" alt="01 学术蓝白"></a> | **02 研纸墨蓝**<br><a href="examples/theme-preview/theme-02.png"><img src="examples/theme-preview/theme-02.png" width="270" alt="02 研纸墨蓝"></a> | **03 暖砂陶**<br><a href="examples/theme-preview/theme-03.png"><img src="examples/theme-preview/theme-03.png" width="270" alt="03 暖砂陶"></a> |
| **04 夜航实验室**<br><a href="examples/theme-preview/theme-04.png"><img src="examples/theme-preview/theme-04.png" width="270" alt="04 夜航实验室"></a> | **05 藏青金**<br><a href="examples/theme-preview/theme-05.png"><img src="examples/theme-preview/theme-05.png" width="270" alt="05 藏青金"></a> | **06 林壑墨绿**<br><a href="examples/theme-preview/theme-06.png"><img src="examples/theme-preview/theme-06.png" width="270" alt="06 林壑墨绿"></a> |
| **07 讲坛酒红**<br><a href="examples/theme-preview/theme-07.png"><img src="examples/theme-preview/theme-07.png" width="270" alt="07 讲坛酒红"></a> | **08 卷宗红**<br><a href="examples/theme-preview/theme-08.png"><img src="examples/theme-preview/theme-08.png" width="270" alt="08 卷宗红"></a> | **09 党建正红**<br><a href="examples/theme-preview/theme-09.png"><img src="examples/theme-preview/theme-09.png" width="270" alt="09 党建正红"></a> |
| **10 石板青**<br><a href="examples/theme-preview/theme-10.png"><img src="examples/theme-preview/theme-10.png" width="270" alt="10 石板青"></a> | **11 学院蓝**<br><a href="examples/theme-preview/theme-11.png"><img src="examples/theme-preview/theme-11.png" width="270" alt="11 学院蓝"></a> | **12 学院红金**<br><a href="examples/theme-preview/theme-12.png"><img src="examples/theme-preview/theme-12.png" width="270" alt="12 学院红金"></a> |
| **13 石板牛津**<br><a href="examples/theme-preview/theme-13.png"><img src="examples/theme-preview/theme-13.png" width="270" alt="13 石板牛津"></a> | **14 蓝图青**<br><a href="examples/theme-preview/theme-14.png"><img src="examples/theme-preview/theme-14.png" width="270" alt="14 蓝图青"></a> | **15 青苗计划**<br><a href="examples/theme-preview/theme-15.png"><img src="examples/theme-preview/theme-15.png" width="270" alt="15 青苗计划"></a> |
| **16 石墨工程**<br><a href="examples/theme-preview/theme-16.png"><img src="examples/theme-preview/theme-16.png" width="270" alt="16 石墨工程"></a> | **17 纸边笔记**<br><a href="examples/theme-preview/theme-17.png"><img src="examples/theme-preview/theme-17.png" width="270" alt="17 纸边笔记"></a> | **18 暖页批注**<br><a href="examples/theme-preview/theme-18.png"><img src="examples/theme-preview/theme-18.png" width="270" alt="18 暖页批注"></a> |
| **19 冷阅审稿**<br><a href="examples/theme-preview/theme-19.png"><img src="examples/theme-preview/theme-19.png" width="270" alt="19 冷阅审稿"></a> |  |  |

[19 套带名称的拼版总览图](examples/theme-preview/theme-overview.png) ·
[完整色值与提示词模板](skills/lyceum/references/theme-index.md)

### 到底怎么用（重点）

**在请求里写出主题名**，点名后整套生效，不得回落到学术蓝白：

```text
用 Lyceum 做一份 18 页的学位答辩 PPT，视觉主题用「学院红金」。
保留答辩场景的页面骨架和创新点方块，封面、卡片、表格、图表色阶、页脚统一用该主题配色。
不要回落到学术蓝白。问题、方法细节和解释性图示放在同一页；缺失结果保持缺失。
```

优先级从高到低：

1. 用户提供的**院校模板 / 参考图 / 校徽 / 品牌色** → 保留场景骨架，替换色值。
2. **明确点名的主题**（中文名或英文名）→ 整套 deck 统一使用，不回落。
3. 用户说「默认 / 学术蓝白 / 不用选 / 随便」→ 才用学术蓝白。
4. 以上都没有 → **不要静默默认，先问一次**：给出风格分组（或按已判定的场景给 2–3 个具体主题名），并把「默认学术蓝白」作为其中一个选项。

「做得好看一点」「正式一点」「用蓝色系」都**不算点名**，因为没有对应到具体主题名，应追问是学术蓝白、研纸墨蓝还是学院蓝。
跨场景组合、给已有 PPT 换风格、院校模板覆盖、以及「怎么确认没有偷偷回到默认」的验收清单，全部写在 `theme-index.md` 第 7、8 节。

### 如何让内容更充实

选定主题后，技能会按[证据与页面设计规则](skills/lyceum/references/page-design.md)选择构图。组会优先呈现实验条件和待排查问题，答辩把贡献对应到证据，开题区分预实验和未来计划。理论推导和定性材料可以保留文字论证。

中文排版会尽量避免标点落单、术语和数值单位拆开。表格采用原生单元格，数据图表内嵌工作簿。使用新的布局助手时，内容过长会提示调整，保留原始字号。

## 9 页可编辑示例

![组会示例封面](examples/group-meeting-demo/render/slide-1.png)

**SimCLR 的 76.5% 是怎么得到的？** 这份组会报告重新绘制了 [Chen 等人发表于 ICML 2020 的论文](https://proceedings.mlr.press/v119/chen20j.html) 中的图表。第 4–7 页分别取自表 1、5、6、7，数据和出处写入讲者备注。第 8 页是尚未执行的复现实验提案。

| 双视图与表征 | 评估协议 | 颜色扰动 |
|---|---|---|
| ![双视图与表征](examples/group-meeting-demo/render/slide-2.png) | ![评估协议](examples/group-meeting-demo/render/slide-3.png) | ![颜色扰动](examples/group-meeting-demo/render/slide-4.png) |
| 温度消融 | 模型宽度 | 有限标签 |
| ![温度消融](examples/group-meeting-demo/render/slide-5.png) | ![模型宽度](examples/group-meeting-demo/render/slide-6.png) | ![有限标签](examples/group-meeting-demo/render/slide-7.png) |

[下载完整 PPTX](examples/group-meeting-demo/group-meeting-demo.pptx) ·
[生成脚本](examples/group-meeting-demo/build_demo.js) ·
[全部页面预览](examples/group-meeting-demo/render/)

文字为文本框，示意图为形状与连线，数据图表内嵌工作簿，表格可直接修改。
原论文图表数值存放在对应页备注中。

## 怎么做出预览图里的这些版式

主题控制颜色，场景决定论证顺序。技能会从材料判断页面需要哪种构图。以下关键词可用来指定偏好。

### 可按需指定的其他构图

| 构图 | 适合表达 | 提示词关键词 |
|---|---|---|
| 背景 → 科学问题 | 从证据/案例推出研究缺口 | `背景页：左侧原文证据，右侧写缺口` |
| 左流程、右论证 | 问题 / 方法 / 产物逐行对应 | `过程 + 解释，左侧三行流程右侧逐行论证` |
| 横向技术路线 | 输入 → 数据 → 方法 → 验证 → 输出 | `技术路线用横向流程，下方补阶段说明` |
| 方法架构 | 模块划分与数据流 | `方法页画原生架构图，节点和连线可编辑` |
| 结果与表格 | 主实验定量对照 | `结果页用原生柱状图 + 表格，本文行加粗高亮` |
| 曲线与排查链 | 诊断、失败分析、下一步 | `曲线 + 现象→已排除→当前假设→求助点` |

### 6 种不同版式长什么样

上面 19 张主题预览是「**同一版式**换配色」；下面两张是「**同一份 19 页真实组会汇报**抽出 6 种不同版式」：
背景→问题、过程+解释、技术路线、方法架构、结果与表格、曲线与诊断。
两张图之间只有配色不同，6 种版式完全一致 —— 便于比较不同主题的视觉层次。

| 01 学术蓝白（默认） | 04 夜航实验室（深色） |
|---|---|
| <a href="examples/theme-preview/grids/grid-01.png"><img src="examples/theme-preview/grids/grid-01.png" width="420" alt="学术蓝白六宫格"></a> | <a href="examples/theme-preview/grids/grid-04.png"><img src="examples/theme-preview/grids/grid-04.png" width="420" alt="夜航实验室六宫格"></a> |

[19 套主题 × 6 种版式的全部六宫格](examples/theme-preview/grids/) · [一张图看全 19 套](examples/theme-preview/grids/grids-overview.png)

### 可复制提示词：一次要齐 6 种版式 + 指定主题

```text
用 Lyceum 做一份 12 页的组会汇报，视觉主题用「研纸墨蓝」。
按组会场景的页面顺序组织，每页完成一个研究任务，主体放一张能解释机制的图 + 一句判断：
- 背景页：左侧原文证据图，右侧写研究缺口
- 研究逻辑页：左流程右论证，问题/方法/产物三行逐行对应
- 技术路线页：横向流程（输入 → 数据 → 方法 → 验证 → 输出），下方补阶段说明
- 方法页：原生可编辑架构图，模块、连线、标注齐全
- 主结果页：原生柱状图 + 真实数据表，本文行加粗高亮
- 诊断页：曲线 + 现象 → 已排除 → 当前假设 → 求助点
不要每一页都用同一种卡片网格，不要重复同一版式；缺失的实验结果保持缺失，不要补造。
```

### 只给场景骨架，让 agent 自动混排版式

```text
用 Lyceum 做一份学位答辩 PPT，按答辩场景的页面骨架自动混排：
研究内容总览用三层框架图，创新点页用带标记的列表，每个研究内容用「问题→方法→验证」的镜像结构，
结果页用图表 + 表格。视觉主题用「学院蓝」。
```

6 种场景各自的页面顺序写在对应 `references/` 文件里；上面「场景骨架预览」的六宫格，
就是**同一套配色**下 6 种不同骨架的实际效果。

## 六套学术场景

| 场景 | 建议时长 | 场景参考 |
|---|---|---|
| 组会汇报 | 15–40 分钟 | [group-meeting.md](skills/lyceum/references/group-meeting.md) |
| 学术会议报告 | 12–20 分钟 | [conference.md](skills/lyceum/references/conference.md) |
| 科研进展 / 中期 / 结题 | 15–30 分钟 | [progress.md](skills/lyceum/references/progress.md) |
| 学位论文答辩 | 15–40 分钟 | [defense.md](skills/lyceum/references/defense.md) |
| 开题报告 | 10–20 分钟 | [proposal.md](skills/lyceum/references/proposal.md) |
| 文献分享 / Journal Club | 20–45 分钟 | [paper-reading.md](skills/lyceum/references/paper-reading.md) |

场景参考决定论证结构；视觉主题从 [`theme-index.md`](skills/lyceum/references/theme-index.md) 里选；`academic-blue.md` 提供所有主题共享的网格、字体与密度规范。
场景**不锁定配色**：每个场景文件附带的 3 套主题只是推荐分组，可跨场景取用。用户提供的院校模板和参考图优先。
### 场景骨架预览（配色相同，结构不同）

这 6 页全部使用默认学术蓝白配色，只换页面骨架与论证顺序。
[6 页拼版总览图](examples/theme-preview/scenario-overview.png)。

|  |  |  |
|---|---|---|
| **1 组会汇报**<br><a href="examples/theme-preview/scenario-1.png"><img src="examples/theme-preview/scenario-1.png" width="270" alt="1 组会汇报"></a> | **2 学术会议报告**<br><a href="examples/theme-preview/scenario-2.png"><img src="examples/theme-preview/scenario-2.png" width="270" alt="2 学术会议报告"></a> | **3 科研进展**<br><a href="examples/theme-preview/scenario-3.png"><img src="examples/theme-preview/scenario-3.png" width="270" alt="3 科研进展"></a> |
| **4 学位答辩**<br><a href="examples/theme-preview/scenario-4.png"><img src="examples/theme-preview/scenario-4.png" width="270" alt="4 学位答辩"></a> | **5 开题报告**<br><a href="examples/theme-preview/scenario-5.png"><img src="examples/theme-preview/scenario-5.png" width="270" alt="5 开题报告"></a> | **6 文献分享**<br><a href="examples/theme-preview/scenario-6.png"><img src="examples/theme-preview/scenario-6.png" width="270" alt="6 文献分享"></a> |

## 安装技能

```bash
git clone https://github.com/XiaoMa-77/academic-ppt.git
cd academic-ppt

# Claude Code
mkdir -p ~/.claude/skills
cp -r skills/lyceum ~/.claude/skills/

# 兼容 .agents/skills 的智能体
mkdir -p ~/.agents/skills
cp -r skills/lyceum ~/.agents/skills/
```

Windows PowerShell 可以使用：

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE/.agents/skills" | Out-Null
Copy-Item -Recurse skills/lyceum "$env:USERPROFILE/.agents/skills/"
```

对话示例（这条点名了主题，因此**不会**用学术蓝白）：

```text
用 Lyceum 做一份开题汇报，视觉主题用「蓝图青」。
每页保留研究问题、方法细节和对应图示，技术路线用横向流程，
研究内容用左流程右说明。根据我给的数据制作结果图，不要补造结果。
```

要用兜底风格，请明确写「用默认学术蓝白，不用再问风格」。更多模板（跨场景组合、院校模板、整份换风格、验收清单）见 `theme-index.md`。

## 构建与测试

需要 Node.js 22+、Python 3.10+。请在仓库根目录执行：

```bash
npm ci
python -m pip install -r requirements-qa.txt
bash scripts/verify.sh
```

`verify.sh` 依次执行：Python 语法编译 → `npm test` → `npm run build` → `npm run qa`。
也可以单独运行各步骤：

```bash
npm test          # 运行 examples/qa-selftest/ 下的离线单元测试
npm run build     # 生成示例 PPTX
npm run qa        # 程序化 QA，附带 --academic 密度与图示提示
```

- `build` 生成 9 页示例，自动规范化生成库的重复段落属性，保留中英混排与原生对象。
- `qa` 检查溢出、越界、文本重叠、占位符、字体、可编辑性和已知 XML 兼容性问题；
  `--academic` 同时输出正文量、图表/表格/图片和流程图候选提示。
- `test` 先验证原生排版助手，再自动发现 `examples/qa-selftest/test_*.py`，运行离线回归套件：QA 核心启发式与阈值边界、
  CLI 退出码与 JSON 报告结构，以及原有负向夹具。Windows 桌面版 PowerPoint 的渲染检查可按下节启用。
  完整测试策略见 [DESIGN.md](DESIGN.md)。
- GitHub Actions 在推送和 PR 时重建示例、运行 QA 与回归测试，并保存 PPTX 构建产物。

自定义输出位置：

```bash
node examples/group-meeting-demo/build_demo.js /path/to/output.pptx
```

需要换 Python 解释器时设置环境变量 `PYTHON`，例如
`PYTHON="py -3.12" bash scripts/verify.sh`。该变量对 `verify.sh`、`npm test`、
`npm run qa` 和构建脚本均生效。图像尺寸依赖固定为修复版本，安装由 `package-lock.json` 锁定。

## 渲染与视觉复核

Windows 安装桌面版 PowerPoint 后，可在 `npm run build` 后启用原生渲染测试。测试切换到临时子目录，逐页检查导出图片的数量、尺寸和文件完整性。

```powershell
$env:LYCEUM_TEST_POWERPOINT = '1'
npm test
```

要保留指定位置的预览图，可在仓库根目录运行下面的命令。相对输出路径以当前 PowerShell 目录为准。

```powershell
./skills/lyceum/scripts/render_powerpoint.ps1 `
  -DeckPath examples/group-meeting-demo/group-meeting-demo.pptx `
  -OutDir examples/group-meeting-demo/render
```

脚本以只读方式打开 PPT，逐页导出 1440×810 预览；打不开或导出失败时立即报错。
其他平台可用 LibreOffice 转 PDF，再用 `pdftoppm` 导出页面，需安装相应中文字体。

程序化检查是启发式检查。交付前仍需逐页查看字体、标签、连线、标点、数值来源和图表解读。
`--academic` 的“流程图候选”只表示检测到形状和线条，不能判断科研逻辑。

## 仓库结构

```text
DESIGN.md                         # 背景、架构、接口、数据流、边界场景、测试策略与假设
skills/lyceum/
  SKILL.md                         # 路由、内容方法、原生编辑约束
  references/theme-index.md        # 19 套主题、色值、选择规则、提示词模板、验收清单
  references/academic-blue.md      # 共享网格/字体/密度/图示规范（兜底配色）
  references/                     # 六套场景骨架 + 各场景的主题色值
  references/page-design.md        # 证据取舍与信息层级
  scripts/compose.js               # 可选的原生排版助手
  scripts/qa_check.py              # 质量检查与密度提示
  scripts/normalize_pptx.py        # 生成文件 XML 兼容处理
  scripts/render_powerpoint.ps1    # Windows 原生渲染验证
examples/theme-preview/            # 19 套主题 + 6 种场景效果图与拼版总览
examples/theme-preview/grids/      # 19 张「同主题 6 版式」真实汇报效果图
examples/group-meeting-demo/       # 9 页示例、脚本和全部预览
examples/qa-selftest/              # 缺陷样例与回归检查
  test_qa.py                       # 密度、原生图示、XML 兼容性
  test_qa_core.py                  # QA 核心启发式与阈值边界
  test_qa_cli.py                   # CLI 退出码与 JSON 报告结构
scripts/verify.sh                  # 本地一键校验
scripts/py.js                      # 跨平台 Python 启动器（npm 脚本用）
.github/workflows/quality.yml      # 自动构建与测试
```

贡献新场景时请给出真实页面任务与图示方案；修改示例后重新构建、QA、渲染并查看所有页面。
技能入口保持精简，详细规范放入 `references/`。

[MIT](LICENSE) © 2026 Lyceum 贡献者。
