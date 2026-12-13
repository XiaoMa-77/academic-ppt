'use strict';

// Paper Presentation Demo — SimCLR (Chen et al., ICML 2020)
// Built with Lyceum v2.0 Beamer Metropolis × Editorial Academic Typography.
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const PptxGenJS = require('pptxgenjs');
const { addCoverSlide, addContentSlide } = require('../../skills/lyceum/scripts/compose.js');

const deck = new PptxGenJS();
deck.layout = 'LAYOUT_WIDE';
deck.author = 'Academic PPT (Lyceum)';
deck.title = 'SimCLR 的 76.5% 是怎么得到的？';
deck.subject = '论文精读与复现实验设计 · Chen et al., ICML 2020';
deck.lang = 'zh-CN';
deck.theme = { headFontFace: 'Noto Serif SC SemiBold', bodyFontFace: 'Noto Sans SC', lang: 'zh-CN' };

const RUN = 'SimCLR · ICML 2020';
const PAPER = 'https://proceedings.mlr.press/v119/chen20j/chen20j.pdf';

// 01 · Formal Academic Paper Cover
addCoverSlide(deck, {
  category: '视觉表征学习  ·  论文精读与复现分析',
  title: 'SimCLR 的 76.5% 是怎么得到的？',
  subtitle: '从评估协议、关键消融到小批量复现实验的设计边界',
  cardTitle: '核心报告脉络',
  highlights: [
    { label: '01 · 方法核心', value: '双视图对比损失作用在投影空间 z，线性评估仅读取编码器表征 h。' },
    { label: '02 · 关键消融', value: '强颜色扰动（+3.6 pp）与温度 τ = 0.10 决定下游分类质量。' },
    { label: '03 · 复现边界', value: '76.5% 来自 4× 宽 ResNet-50（375M 参数）；标准 1× 基准为 69.3%。' },
  ],
  authors: '原论文作者：Ting Chen, Simon Kornblith, Mohammad Norouzi, Geoffrey Hinton',
  meta: 'A Simple Framework for Contrastive Learning of Visual Representations',
  venue: 'Proceedings of ICML 2020, PMLR 119, pp. 1597–1607',
  notes: '文献精读报告，全部数值取自 Chen et al. (ICML 2020) Tables 1, 5–7。',
});

// 02 · Method Architecture (Process with Math Notation)
addContentSlide(deck, {
  kind: 'process',
  section: '01 · 方法框架 / 对比预训练',
  runningHeader: RUN,
  pageNumber: '02 / 09',
  title: '对比损失作用在投影空间 z，线性评估读取编码器表征 h',
  context: '同一输入图像经两次独立随机增强生成正样本对，双分支共享网络参数。',
  focusStep: 1,
  steps: [
    { name: '随机数据增强', notation: 'x → x̃ᵢ, x̃ⱼ', detail: '对同一原图施加随机裁剪与强颜色扰动，构建跨视图语义不变的正样本对。' },
    { name: '共享编码器', notation: 'f(·) → hᵢ', detail: '采用 ResNet-50 提取骨干表征 hᵢ。线性评估时保留并冻结此模块。' },
    { name: '非线性投影头', notation: 'g(·) → zᵢ', detail: '两层 MLP 将 h 映射到对比空间 z，吸收对颜色/位置敏感的变换信息。' },
    { name: 'NT-Xent 损失', notation: 'ℒ(zᵢ, zⱼ; τ)', detail: '在批内 2N−2 个负样本中最大化正样本余弦相似度，受温度 τ 调控。' },
  ],
  readingTag: '评估机制',
  reading: '下游线性评估时移除投影头 g(·)、冻结编码器 f(·)，仅在表征 h 上训练线性分类器。',
  source: 'Chen et al. (2020) · Fig. 2, §2.1 & §4.2 · 按原文信息流重绘',
  notes: PAPER,
});

// 03 · Protocol Comparison (Booktabs Three-Line Table + Analytical Panel)
addContentSlide(deck, {
  kind: 'table',
  section: '02 · 评估设计 / 指标口径',
  runningHeader: RUN,
  pageNumber: '03 / 09',
  title: '76.5% 与 85.8% 对应完全不同的评估协议',
  context: '两组结果均基于四倍宽 ResNet-50 (4×)，但标签预算、可训练参数与评价指标均不相同。',
  tableTitle: 'SimCLR 两类主要下游评估设置对照',
  rows: [
    ['评估协议', '可用标签', '训练参数', '指标', '结果'],
    ['线性评估', '100% 标签', '仅线性头', 'Top-1', '76.5%'],
    ['半监督微调', '1% 标签', '整个网络', 'Top-5', '85.8%'],
  ],
  widths: [1.5, 1.35, 1.45, 0.95, 1.05],
  numeric: [4],
  highlight: 1,
  kpi: { value: '不可直减', label: '协议与指标口径均不一致' },
  detail: 'Top-1 仅统计首位命中，Top-5 允许正确类落在前五位。\n\n两行同时改变标注量与微调范围，直接相减无法分离标签用量的真实收益。',
  readingTag: '口径边界',
  reading: '复现对标前必须先锁死评估协议与指标口径，避免跨表混用 Top-1 与 Top-5 数值。',
  source: 'Chen et al. (2020) · §6, Tables 6–7 · ImageNet, ResNet-50 (4×)',
  notes: PAPER,
});

// 04 · Color Jitter Ablation (Line Chart + KPI Panel)
addContentSlide(deck, {
  kind: 'chart',
  type: 'line',
  section: '03 · 消融实验 / 数据增强',
  runningHeader: RUN,
  pageNumber: '04 / 09',
  title: '四档颜色扰动下，SimCLR 线性准确率单调上升',
  context: 'ImageNet 线性评估 Top-1（%），仅变化颜色抖动强度，未混入高斯模糊或 AutoAugment。',
  metric: 'ImageNet 线性评估 Top-1（%，纵轴起点 55%）',
  labels: ['1/8', '1/4', '1/2', '1'],
  series: [
    { name: 'SimCLR', values: [59.6, 61.0, 62.6, 63.2] },
    { name: '监督训练', values: [77.0, 76.7, 76.5, 75.7] },
  ],
  minVal: 55,
  maxVal: 82,
  format: '0.0',
  kpi: { value: '+3.6 pp', label: 'SimCLR 强扰动收益（1/8 → 1）' },
  detail: '颜色扰动由 1/8 增强至 1 时，SimCLR 从 59.6% 升至 63.2%；同期监督基线反降 1.3 个百分点。\n\n更强的颜色扰动阻断了色彩直方图捷径，迫使编码器学习语义结构。',
  readingTag: '设计启示',
  reading: '对比学习对强颜色扰动的响应方向与监督学习相反，不可直接沿用监督增强配方。',
  source: 'Chen et al. (2020) · Table 1 · 四档相对颜色强度',
  notes: PAPER,
});

// 05 · Temperature Ablation (Three-Line Table + KPI Delta)
addContentSlide(deck, {
  kind: 'table',
  section: '04 · 消融实验 / 温度参数',
  runningHeader: RUN,
  pageNumber: '05 / 09',
  title: '对比代理任务更准，下游线性分类未必更好',
  context: '启用 L2 归一化后，改变 NT-Xent 温度参数 τ 观察对比准确率与线性 Top-1 的背离。',
  tableTitle: 'NT-Xent 温度 τ 对两项指标的影响（%）',
  rows: [
    ['温度 τ', '对比准确率', '线性 Top-1'],
    ['0.05', '90.5%', '59.7%'],
    ['0.10', '87.8%', '64.4%'],
    ['0.50', '68.2%', '60.7%'],
    ['1.00', '59.1%', '58.0%'],
  ],
  widths: [1.3, 2.0, 2.0],
  numeric: [0, 1, 2],
  highlight: 2,
  kpi: { value: '+4.7 pp', label: 'τ = 0.05 → 0.10 线性 Top-1 增益' },
  detail: '当 τ 从 0.05 调至 0.10：\n对比准确率下降 2.7 pp（90.5% → 87.8%），而线性 Top-1 反而上升 4.7 pp（59.7% → 64.4%）。\n\n代理任务准确率不能替代下游评测。',
  readingTag: '选模准则',
  reading: '模型选择应直接锚定下游线性评估协议，在四组设置下最优温度为 τ = 0.10。',
  source: 'Chen et al. (2020) · Table 5 · L2 归一化设置',
  notes: PAPER,
});

// 06 · Width Scaling (Column Chart + KPI Panel)
addContentSlide(deck, {
  kind: 'chart',
  type: 'column',
  section: '05 · 主实验结果 / 模型规模',
  runningHeader: RUN,
  pageNumber: '06 / 09',
  title: '模型宽度增至四倍，线性准确率提高 7.2 个百分点',
  context: 'ImageNet 线性评估，三种宽度的 ResNet-50 均预训练 1,000 轮，同口径对比。',
  metric: 'ImageNet 线性 Top-1 准确率（%）',
  labels: ['1× (24M)', '2× (94M)', '4× (375M)'],
  series: [{ name: 'Top-1', values: [69.3, 74.2, 76.5] }],
  minVal: 0,
  maxVal: 90,
  format: '0.0',
  kpi: { value: '+7.2 pp', label: '参数量增至 15.6×（24M → 375M）' },
  detail: '从 1× 到 2× 提升 4.9 个百分点；再加宽至 4× 仅新增 2.3 个百分点，边际增益明显放缓。\n\n高准确率 76.5% 依赖超大模型容量与长程预训练。',
  readingTag: '复现约束',
  reading: '设定复现目标时必须同步写明宽度倍数；单写 ResNet-50 无法确定 69.3% 还是 76.5%。',
  source: 'Chen et al. (2020) · §6, Table 6 · 参数量与准确率取自原表',
  notes: '375 / 24 ≈ 15.6x; 76.5 - 69.3 = 7.2 pp. ' + PAPER,
});

// 07 · Low-Label Semi-Supervised Transfer (Three-Line Table + KPI)
addContentSlide(deck, {
  kind: 'table',
  section: '06 · 迁移能力 / 有限标注',
  runningHeader: RUN,
  pageNumber: '07 / 09',
  title: '仅用 1% 标签微调时，标准宽度 SimCLR 领先 27.1 pp',
  context: 'ImageNet 半监督微调 Top-5 准确率（%）；同宽度比较须严格对齐标准 1× 编码器。',
  tableTitle: '不同标注比例下的半监督微调 Top-5（%）',
  rows: [
    ['主干架构', '1% 标签', '10% 标签'],
    ['监督基线 (1×)', '48.4%', '80.4%'],
    ['SimCLR (1×)', '75.5%', '87.8%'],
    ['SimCLR (2×)', '83.0%', '91.2%'],
    ['SimCLR (4×)', '85.8%', '92.6%'],
  ],
  widths: [2.4, 1.5, 1.5],
  numeric: [1, 2],
  highlight: 2,
  kpi: { value: '+27.1 pp', label: '同宽度 1× · 1% 标签 Top-5 净增' },
  detail: '在标准 1× 宽度下，SimCLR 将 1% 标签 Top-5 从 48.4% 推升至 75.5%（10% 标签提升 7.4 pp）。\n\n注：原表未报告多次重复的置信区间。',
  readingTag: '应用价值',
  reading: '在低标注场景下自监督预训练收益最大；跨方法比较须固定同等编码器容量。',
  source: 'Chen et al. (2020) · Table 7 · ImageNet 半监督微调',
  notes: '75.5 - 48.4 = 27.1 pp (matched 1x width). ' + PAPER,
});

// 08 · Prospective Experiment Design (Framed Reading / Evidence Split)
addContentSlide(deck, {
  kind: 'reading',
  section: '07 · 组会提案 / 拟议复现实验',
  runningHeader: RUN,
  pageNumber: '08 / 09',
  title: '拟议验证：颜色扰动收益在小批量 256 下能否保留？',
  context: '本页为尚未执行的组内验证提案，对照依据为 Chen et al. (2020) §2.2 与 Table 1。',
  label: '拟议对照协议（尚未执行）',
  passage: '对照组（弱扰动 1/8）vs 实验组（强扰动 1）：\n• 固定批量 256、预训练 100 轮、标准 1× ResNet-50\n• 同一 ImageNet 划分与学习率计划，两组均不加模糊\n• 每组运行 3 个随机种子（seed = 1, 2, 3）',
  comment: '判定口径与报告边界',
  detail: '逐个种子报告线性 Top-1 配对差值、均值及单次 GPU 耗时。\n\n边界声明：三对种子仅作方向性探索，不做显著性检验；因批量显著小于原文，若出现偏差应如实报告而非宣称复现原表。',
  readingTag: '待决事项',
  reading: '先以低预算 100 轮验证强扰动增益方向，再决定是否投入长程预训练算力。',
  source: '拟议实验设计 · 参照 Chen et al. (2020) Table 1 · 尚未运行',
  notes: 'Proposed small-batch ablation before committing large GPU budget.',
});

// 09 · Summary & Reference Anchors (Questions/Summary Cards)
addContentSlide(deck, {
  kind: 'questions',
  role: 'closing',
  section: '08 · 总结与文献引用',
  runningHeader: RUN,
  pageNumber: '09 / 09',
  title: '复现 SimCLR 的三条硬边界与下一步决策',
  context: '本报告全部图表基于原文公开数据重绘，未独立重训大模型；以下作为组内复现基线。',
  umbrellaLabel: '核心文献',
  umbrella: 'T. Chen, S. Kornblith, M. Norouzi & G. Hinton. SimCLR (ICML 2020, PMLR 119, pp. 1597–1607).',
  items: [
    {
      code: '基准 1×',
      title: '标准宽度基准为 69.3%',
      detail: 'ResNet-50 (1×, 24M) 预训练 1,000 轮线性 Top-1 为 69.3%；低算力复现应以此为参照。',
      criterion: '对标：1× 宽度 · 100% 线性评估',
    },
    {
      code: '峰值 4×',
      title: '76.5% 来自 4× 宽模型',
      detail: '参数量达 375M（15.6×），较 1× 增幅 7.2 pp；半监督 85.8% 系 1% 标签 Top-5 口径。',
      criterion: '对标：4× 宽度 · 严禁跨口径混比',
    },
    {
      code: '下一步',
      title: '小批量先测配对差值',
      detail: '优先在批量 256 / 100 轮下验证颜色扰动（1/8 vs 1）的增益方向并记录 GPU 成本。',
      criterion: '决策：通过探索后再定长程预算',
    },
  ],
  readingTag: '会议结论',
  reading: '先对齐编码器宽度、评估协议与批量预算，再启动正式复现实验。',
  source: 'proceedings.mlr.press/v119/chen20j.html · 数据均来自原文 Tables 1, 5–7',
  notes: PAPER,
});

const output = path.resolve(process.argv[2] || path.join(__dirname, 'group-meeting-demo.pptx'));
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
