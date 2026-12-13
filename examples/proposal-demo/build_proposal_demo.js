'use strict';

// Grant / Research Proposal Demo — Graph-Transformer Guided Multi-Agent Path Finding
// Uses verified quantitative benchmarks from Yu et al. (ICRA 2023, Figs. 4–5) as preliminary basis.
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const PptxGenJS = require('pptxgenjs');
const { addCoverSlide, addContentSlide } = require('../../skills/lyceum/scripts/compose.js');

const deck = new PptxGenJS();
deck.layout = 'LAYOUT_WIDE';
deck.author = 'Academic PPT (Lyceum)';
deck.title = '面向稠密非网格空间的有界次优多智能体路径规划';
deck.subject = '项目申报与开题汇报示例 · 基于 Yu et al., ICRA 2023 预研数据';
deck.lang = 'zh-CN';
deck.theme = { headFontFace: 'Noto Serif SC SemiBold', bodyFontFace: 'Noto Sans SC', lang: 'zh-CN' };

const RUN = '项目申报 / 开题汇报示例 · MAPF';
const THEME = 'academy-blue';

// 01 · Formal Proposal / Grant Cover
addCoverSlide(deck, {
  category: '科研项目申报  ·  开题汇报示范稿',
  title: '面向稠密连续空间的有界次优多智能体路径规划研究',
  subtitle: '融合图 Transformer 学习启发式与完备焦点搜索的可扩展规划方法',
  cardTitle: '申报核心要点',
  highlights: [
    { label: '拟解决关键问题', value: '稠密非网格环境下经典 CBS 冲突树呈指数爆炸，难以兼顾实时性与理论次优上界。' },
    { label: '核心技术路线', value: '以图 Transformer 预测节点排序启发式 ψ，并嵌入 w-有界 Focal Search 框架。' },
    { label: '已有预研基础', value: 'Maze 14 智能体场景下预研方法成功率达 64%，显著优于 CBS (5%) 与 ECBS (3%)。' },
  ],
  authors: '汇报示例：基于 Yu et al. (ICRA 2023) 公开基准数据编排（非虚构指标）',
  meta: '适用场景：基金项目申报 · 重点研发答辩 · 研究生开题与中期评审',
  venue: 'Reference Baseline: Yu et al., Accelerating Multi-Agent Planning Using Graph Transformers, ICRA 2023',
  notes: '项目申报示范稿，预研性能数据引自 Yu et al., ICRA 2023 Fig. 4 / Fig. 5。',
}, THEME);

// 02 · Scientific Problem Decomposition (1 Umbrella -> 3 Verifiable Sub-Questions)
addContentSlide(deck, {
  kind: 'questions',
  section: '01 · 立项依据 / 核心科学问题',
  runningHeader: RUN,
  pageNumber: '02 / 06',
  title: '如何把核心瓶颈拆解为三个可独立验证的子问题？',
  context: '在稠密连续非网格场景中，搜索类规划器受限于冲突检测开销，纯反应式方法缺乏完备保证。',
  umbrellaLabel: '总科学问题',
  umbrella: '稠密非网格多智能体规划如何在严格保持 w-有界次优性与完备性的前提下实现规模化加速？',
  items: [
    {
      code: '问题 Q1',
      title: '冲突树为何在稠密图失控？',
      detail: '剖析经典 CBS / ECBS 在非网格稠密图中的节点扩展分布与碰撞检测耗时占比，定位扩展瓶颈。',
      criterion: '验证判据：构建时间剖析与扩展节点基线',
    },
    {
      code: '问题 Q2',
      title: '学习启发式能否替代手工排序？',
      detail: '构造任务图与路径 token 表示，利用对比排序损失直接优化 Focal Search 优先扩展次序。',
      criterion: '验证判据：启发式计算开销 ≤ ECBS 的 15%',
    },
    {
      code: '问题 Q3',
      title: '小规模训练能否泛化至大规模？',
      detail: '探索仅在 2–10 智能体实例上训练的图模型，零样本迁移至 14–26 智能体未见场景的退化规律。',
      criterion: '验证判据：在 100 组未见测试实例评估成功率',
    },
  ],
  readingTag: '立项锚点',
  reading: '三个子问题构成「瓶颈剖析 → 启发式学习 → 规模泛化」递进链条，每项均绑定量化判据。',
  source: '框架示例 · 问题定义与基准设置参照 Yu et al. (ICRA 2023) §I–§IV',
}, THEME);

// 03 · Technical Roadmap with Solid Baseline, Dashed Innovation & Plan B
addContentSlide(deck, {
  kind: 'roadmap',
  section: '02 · 技术路线 / 方法架构与风控',
  runningHeader: RUN,
  pageNumber: '03 / 06',
  title: '区分复用模块与核心创新，显式给出高风险模块备选方案',
  context: '实线框表示成熟复用组件，虚线框标注拟突破创新模块，并在下方显式给出 Plan B 降级路径。',
  stages: [
    { step: 'S1', notation: 'G = (V, E)', name: '非网格地图构建', detail: '采用随机几何图表达连续障碍环境，生成起终点与单机初始路径。', kind: 'baseline' },
    { step: 'S2', notation: 'GT(G, P)', name: '图 Transformer 编码', detail: '联合编码拓扑图与智能体轨迹 token，输出搜索节点优先级启发式 ψ。', kind: 'proposed' },
    { step: 'S3', notation: 'c ≤ w·LB', name: '有界焦点搜索', detail: '仅在满足次优上界约束的 Focal 集合内按 ψ 优先扩展，保持完备保证。', kind: 'proposed' },
    { step: 'S4', notation: 'Eval', name: '多规模基准验证', detail: '在 Maze / Box 各 100 组未见实例上统计成功率、计算耗时与 flowtime。', kind: 'baseline' },
  ],
  planB: {
    afterIndex: 1,
    label: 'Plan B · 备选降级路线',
    detail: '若大规模场景下学习启发式推理延迟超预算，回退至轻量局部特征排序 + 分阶段放宽次优系数 w，确保完备性不失效。',
  },
  readingTag: '可行性说明',
  reading: '将学习模块严格限定在 Focal 排序层内，既获取神经网络的搜索加速，又不破坏搜索树的理论下界。',
  source: '技术路线设计 · 架构逻辑与约束边界参照 Yu et al. (ICRA 2023)',
}, THEME);

// 04 · Preliminary Results Chart + KPI
addContentSlide(deck, {
  kind: 'chart',
  type: 'column',
  section: '03 · 预研基础 / 稠密场景成功率',
  runningHeader: RUN,
  pageNumber: '04 / 06',
  title: 'Maze 14 智能体稠密场景下，预研方法成功率达 64%',
  context: '300 秒运行上限、100 组未见测试实例（训练仅使用 2–10 智能体）；柱图从 0% 起算。',
  metric: '规划成功率（%，Maze 14 agents / 300 s）',
  labels: ['本文预研', 'CBS', 'ECBS', 'ORCA'],
  series: [{ name: '成功率 (%)', values: [64, 5, 3, 1] }],
  minVal: 0,
  maxVal: 80,
  format: '0',
  kpi: { value: '64%', label: '14 智能体成功率（vs CBS 5%）' },
  detail: '相比最优基线 CBS (5%) 提升 59 个百分点；ORCA 在狭窄迷宫中因局部死锁几乎完全失效（1%）。\n\nGPU 启发式推理开销约为 ECBS 总耗时的 15%，具备小样本向大规模泛化的初步证据。',
  readingTag: '预研结论',
  reading: '预实验表明学习排序启发式在高冲突密度下具备数量级求解优势，支撑后续规模化扩展研究。',
  source: 'Yu et al. (ICRA 2023) · Fig. 4 / Fig. 5 · 12 核 i7-8700 + 4×GTX 1080Ti',
}, THEME);

// 05 · Method Comparison Three-Line Table
addContentSlide(deck, {
  kind: 'table',
  section: '04 · 文献对比 / 现有方法差距',
  runningHeader: RUN,
  pageNumber: '05 / 06',
  title: '四类规划范式在求解能力与理论保证上的结构对比',
  context: '按完备性、次优上界、稠密场景成功率与计算开销四维对比，显式定位研究空白（Gap）。',
  tableTitle: '代表性多智能体路径规划基线特性对照',
  rows: [
    ['规划方法', '理论完备性', '次优界保证', 'Maze-14 成功率', '主要局限'],
    ['CBS', '完备', '最优 (w=1)', '5%', '稠密冲突树指数爆炸'],
    ['ECBS (w=1.1)', '完备', 'w-有界次优', '3%', '手工启发式开销偏高'],
    ['ORCA', '不完备', '无上界', '1%', '狭窄通道易局部死锁'],
    ['本文预研 (GT)', '完备', 'w-有界次优', '64%', '待验证超大规模泛化'],
  ],
  widths: [1.85, 1.35, 1.55, 1.65, 2.6],
  numeric: [3],
  highlight: 4,
  readingTag: '创新定位',
  reading: '现有方法在「严格理论保证」与「稠密可扩展性」之间存在断裂；本方案定位于补齐该交叉空白。',
  source: 'Yu et al. (ICRA 2023) · §II & Fig. 4 · 成功率对应 14 agents / 300 s',
}, THEME);

// 06 · Research Plan Gantt & Milestones
addContentSlide(deck, {
  kind: 'timeline',
  section: '05 · 研究计划 / 进度安排与里程碑',
  runningHeader: RUN,
  pageNumber: '06 / 06',
  title: '分六阶段推进研发与验证，末期预留一季度缓冲与投稿窗口',
  context: '任务条与里程碑均为原生可编辑形状；计划节点留有风险缓冲期，不按周过度细化。',
  taskColumnLabel: '研究内容与阶段任务',
  periods: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6'],
  tasks: [
    { name: '① 文献综述与非网格基线复现', start: 0, span: 1.8, kind: 'core', deliverable: '基准套件' },
    { name: '② 图 Transformer 启发式与对比训练', start: 1.4, span: 2.2, kind: 'innovation', deliverable: '核心模型' },
    { name: '③ 有界 Focal Search 集成与消融', start: 2.8, span: 1.8, kind: 'innovation', deliverable: '规划器引擎' },
    { name: '④ 26+ 智能体泛化与 Plan B 压力测试', start: 4.0, span: 1.2, kind: 'core', deliverable: '泛化报告' },
    { name: '⑤ 论文撰写、开源整理与结题验收', start: 4.8, span: 1.2, kind: 'milestone', deliverable: '论文 / 代码' },
  ],
  milestones: [
    { col: 1.5, label: 'M1 开题审查' },
    { col: 3.5, label: 'M2 中期考核' },
    { col: 5.5, label: 'M3 结题 / 投稿' },
  ],
  readingTag: '预期成果',
  reading: '预期产出高水平学术论文 1–2 篇（力争顶会/顶刊）、可复现开源规划基准代码 1 套及学位论文。',
  source: '研究进度与保守成果规划示例 · 实际时间按项目任务书调整',
}, THEME);

const output = path.resolve(process.argv[2] || path.join(__dirname, 'proposal-demo.pptx'));
deck.writeFile({ fileName: output }).then(() => {
  const [pyCmd, ...pyArgs] = (process.env.PYTHON || 'python').trim().split(/\s+/);
  execFileSync(pyCmd, [
    ...pyArgs,
    path.resolve(__dirname, '../../skills/lyceum/scripts/normalize_pptx.py'),
    output,
  ], { stdio: 'inherit' });
  console.log(`written: ${output}`);
}).catch(err => {
  console.error(err);
  process.exitCode = 1;
});
