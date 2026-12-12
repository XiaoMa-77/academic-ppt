// The source tables are transcribed once. Both chart workbooks and speaker notes
// are generated from these rows. See Chen et al. (ICML 2020), Tables 1, 5–7.
const pptxgen = require('pptxgenjs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const p = new pptxgen();
p.layout = 'LAYOUT_WIDE';
p.author = 'Academic PPT';
p.title = 'SimCLR 的 76.5% 是怎么得到的？';
p.subject = '论文精读与复现实验设计 · Chen et al., ICML 2020';
p.lang = 'zh-CN';
const ZH = 'Microsoft YaHei', EN = 'Segoe UI', SERIF = 'Georgia';
p.theme = { headFontFace: ZH, bodyFontFace: ZH, lang: p.lang };
const paper = 'https://proceedings.mlr.press/v119/chen20j/chen20j.pdf';
const ink = '112943', blue = '1559B5', muted = '496079', rule = 'CBD7E1',
      pale = 'EBF3FF', clay = 'A64928', white = 'FFFFFF';
const S = p.ShapeType, M = 0.69, R = 12.64;
const data = {
  color: [['1/8', 59.6, 77.0], ['1/4', 61.0, 76.7], ['1/2', 62.6, 76.5], ['1', 63.2, 75.7]],
  temperature: [[0.05, 90.5, 59.7], [0.1, 87.8, 64.4], [0.5, 68.2, 60.7], [1, 59.1, 58.0]],
  width: [['1×', 24, 69.3], ['2×', 94, 74.2], ['4×', 375, 76.5]],
  labels: [['监督基线', 48.4, 80.4], ['SimCLR   1×', 75.5, 87.8],
           ['SimCLR   2×', 83.0, 91.2], ['SimCLR   4×', 85.8, 92.6]],
};
const fixed = n => n.toFixed(1);
function runs(value, latin = EN) {
  return String(value).split(/([\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]+)/u)
    .filter(Boolean).map(text => ({ text, options: { fontFace: /[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]/u.test(text) ? ZH : latin } }));
}
function txt(s, value, x, y, w, h, size = 18, color = ink, extra = {}) {
  const { latin, ...style } = extra;
  s.addText(runs(value, latin), { x, y, w, h, fontFace: ZH, fontSize: size, color, margin: 0,
    valign: 'mid', wrap: true, paraSpaceAfter: 0, ...style });
}
function line(s,x,y,w,color = rule,width = 0.8,arrow = false) {
  s.addShape(S.line, {x,y,w,h:0,line:{color,width,...(arrow ? {endArrowType:'triangle'} : {})}});
}
function box(s,x,y,w,h,color,shape = S.rect,extra = {}) {
  s.addShape(shape,{x,y,w,h,fill:{color},line:{color:white,transparency:100},...extra});
}
function note(s, role, locator, detail, values = []) {
  s.addNotes(['Lyceum role: '+role, 'Chen, Kornblith, Norouzi & Hinton. ICML 2020. '+locator,
    paper, detail, ...values.map(row=>row.join(' | '))].join('\n'));
}
let pageIndex = 1;
function page(section,title,source) {
  const s = p.addSlide();
  const number = String(++pageIndex).padStart(2,'0');
  txt(s,section,M,.34,7,.30,13,blue,{bold:true});
  txt(s,'SimCLR     /     ICML 2020',8.65,.34,3.99,.30,13,muted,{align:'right'});
  txt(s,title,M,.80,R-M,.68,30,ink,{bold:true});
  line(s,M,1.69,R-M);
  line(s,M,6.80,R-M);
  txt(s,source,M,6.93,10.96,.29,12,muted);
  txt(s,number+' / 09',11.70,6.93,.94,.29,12,muted,{align:'right'});
  return s;
}
function label(s,t,x,y,w,color = blue) { txt(s,t,x,y,w,.36,15,color,{bold:true}); }
function stat(s,value,x,y,w) { txt(s,value,x,y,w,.96,46,blue,{latin:SERIF}); }
function table(s,rows,x,y,widths,rowH,highlight=-1) {
  const cells=rows.map((row,i)=>row.map((v,j)=>({text:runs(v),options:{
    fill:i===highlight?pale:white, color:i===highlight?blue:i===0?muted:ink,
    bold:i===0||i===highlight, align:j===0?'left':'right',
    fontSize:i===0?14:17, border:[{type:'none'},{type:'none'},
      {type:'solid',pt:i===0?1.25:.65,color:i===0?ink:rule},{type:'none'}],
  }})));
  s.addTable(cells,{x,y,w:widths.reduce((a,b)=>a+b,0),colW:widths,rowH,
    margin:[.04,.13,.04,.13],fontFace:ZH,fontSize:17,valign:'middle',autoPage:false,
    paraSpaceAfter:0,paraSpaceBefore:0});
}
function axes(x,y,w,h) {
  return {x,y,w,h,showLegend:false,showTitle:false,showValue:true,showCatName:false,
    chartArea:{fill:{color:white}},catAxisLabelFontFace:EN,catAxisLabelFontSize:14,
    valAxisLabelFontFace:EN,valAxisLabelFontSize:13,catAxisLabelColor:ink,valAxisLabelColor:muted,
    catGridLine:{style:'none'},valGridLine:{color:'D5DFEB',size:.65},
    dataLabelFontFace:EN,dataLabelFontSize:14,dataLabelFormatCode:'0.0',dataLabelColor:ink};
}

// 1. Two families of elliptical contours refer to the two views of one image.
// These are editable geometries, not an embedding plot.
let s=p.addSlide();
s.background={color:'F7F9FC'};
txt(s,'视觉表征学习     /     论文精读',M,.57,6,.41,16,blue,{bold:true});
line(s,M,1.23,5.92,blue,1.3);
for(let i=0;i<29;i++){
  const a=i/28;
  for(const flip of [0,1]){
    const w=2.50-.95*a,h=4.74-1.20*a;
    const cx=flip?10.52-.58*a:9.12+.58*a;
    const cy=flip?3.94-.42*a:3.22+.42*a;
    s.addShape(S.ellipse,{x:cx-w/2,y:cy-h/2,w,h,rotate:(flip?1:-1)*(43-28*a),
      fill:{color:white,transparency:100},line:{color:flip?'397ADA':'16385D',width:.84,transparency:8}});
  }
}
txt(s,'SimCLR',M,1.95,6.32,1.29,68,ink,{latin:SERIF});
txt(s,'76.5% 是怎么得到的？',M,3.30,6.86,.83,36,ink,{bold:true});
txt(s,'从评估协议到复现实验的选择',M,4.46,6.6,.54,21,muted);
txt(s,'Ting Chen, Simon Kornblith, Mohammad Norouzi, Geoffrey Hinton',M,6.24,11.9,.37,15,ink);
txt(s,'A Simple Framework for Contrastive Learning of Visual Representations    /    ICML 2020',M,6.71,12,.34,14,muted,{italic:true,latin:SERIF});
note(s,'cover','Table 6','文献报告，图形为双视图概念设计。本报告没有重新训练模型。');

// 2. Use a shared encoder diagram with the readout marked at h.
s=page('方法   /   对比预训练','对比损失作用在 z，线性分类器读取 h','Chen et al. (2020)   ·   Fig. 2, §2.1 & §4.2     /     按原文方法重新绘制');
for (const [i,title] of ['同一图像的两次增强','共享编码器','表征','投影头','对比空间'].entries()){
  const x=[M,4.01,6.84,8.79,11.02][i];
  label(s,title,x,2.04,[3.18,2.24,1.3,1.73,1.62][i],i===2?blue:muted);
}
for(const [i,sub] of ['₁','₂'].entries()){
  const y=2.72+i*1.36;
  box(s,M,y,2.19,1.03,i?'E0EBF8':'D8EBE9');
  box(s,M+.32+i*.56,y+.17,.30,.30,i?'3F699E':'168377',S.ellipse);
  box(s,M+.84-i*.58,y+.31,1.15,.72,i?'97AFCA':'91BDB7',S.triangle);
  line(s,3.06,y+.51,.74,muted,1.3,true);
  for(const [x,w,t] of [[4.01,1.94,'f (·)'],[6.65,1.18,'h'+sub],[8.59,1.66,'g (·)'],[11.02,1.39,'z'+sub]]){
    const focus=x===6.65;
    box(s,x,y,w,1.03,focus?blue:'F0F4F8');
    txt(s,t,x+.03,y+.10,w-.06,.78,24,focus?white:ink,{italic:true,latin:'Cambria',align:'center'});
  }
  for(const x of [6.06,7.96,10.40])line(s,x,y+.51,.45,muted,1.3,true);
}
txt(s,'预训练时，模型把同一张图的两种视图配成正样本。',M,5.53,11.9,.45,19,ink);
txt(s,'线性评估时，移除投影头，冻结编码器，只训练分类器。',M,6.05,11.9,.45,19,blue,{bold:true});
note(s,'content','Fig. 2; §2.1; §4.2','两行共享参数。视图图形仅示意裁剪与颜色变化。原文用 NT-Xent 损失对投影向量进行比较。');

// 3. Distinguish label budgets before looking at the accuracy numbers.
s=page('评估   /   指标口径','76.5% 和 85.8% 用了不同的评估协议','Chen et al. (2020)   ·   §6, Tables 6–7     /     ImageNet，ResNet-50 (4×)');
table(s,[['评估协议','可用标签','训练哪些参数','评价指标','结果'],
  ['线性评估','全部训练标签','仅线性分类器','Top-1','76.5%'],
  ['半监督微调','1% 训练标签','整个网络','Top-5','85.8%']],
  M,2.00,[2.42,2.48,3.18,2.01,1.85],.77,1);
label(s,'为什么不能直接相减？',M,4.95,7);
txt(s,'Top-1 只看排在第一位的预测，Top-5 允许正确类别出现在前五位。',M,5.48,12,.46,19);
txt(s,'两行还同时改变了标注量和可训练参数，无法据此估计增加标签的收益。',M,6.02,12,.46,19);
note(s,'content','§6, Tables 6–7','两项评估都从预训练表征出发。第一行是全标签线性评估，第二行是低标注下的端到端微调。');

// 4. A common, explicitly labelled non-zero axis for both line series.
s=page('消融   /   数据增强','四档颜色扰动下，SimCLR 的线性准确率逐档提高','Chen et al. (2020)   ·   Table 1     /     仅取四档颜色强度，未混入模糊增强或 AutoAugment');
label(s,'ImageNet Top-1（%）',M,2.02,3.65,ink);
label(s,'●  SimCLR',4.55,2.02,1.68,blue);
label(s,'●  监督训练',6.36,2.02,1.90,clay);
s.addChart(p.ChartType.line,['SimCLR','监督训练'].map((name,i)=>({name,
  labels:data.color.map(r=>r[0]),values:data.color.map(r=>r[i+1])})),{
  ...axes(.60,2.53,7.66,3.38),chartColors:[blue,clay],lineSize:2.75,lineDataSymbol:'circle',
  lineDataSymbolSize:7,dataLabelPosition:'t',valAxisMinVal:55,valAxisMaxVal:85,valAxisMajorUnit:5});
txt(s,'颜色扰动强度（相对倍数）   ·   纵轴从 55% 起',M,6.08,7.68,.39,14,muted,{align:'center'});
label(s,'强度从 1/8 增至 1',8.72,2.28,3.94);
stat(s,'+3.6',8.70,2.78,3.84);
txt(s,'个百分点',8.74,3.79,3.85,.40,16,muted);
txt(s,'SimCLR 从 59.6% 升至 63.2%。',8.74,4.53,3.86,.90,18);
txt(s,'监督训练则下降 1.3 个百分点。',8.74,5.46,3.86,.90,18);
note(s,'content','Table 1','强度 | SimCLR Top-1 (%) | 监督 Top-1 (%)。3.6 为首尾之差。四档强度逐次翻倍。',data.color);

// 5. Highlight the criterion used to select temperature, not the training proxy.
s=page('消融   /   温度参数','对比任务做得更好，线性分类未必更准','Chen et al. (2020)   ·   Table 5     /     仅比较启用 L2 归一化的四组结果');
label(s,'NT-Xent 温度与两项准确率',M,2.06,7.2,ink);
table(s,[['温度 τ','对比准确率','线性 Top-1'],...data.temperature.map(([t,a,b])=>[t,fixed(a)+'%',fixed(b)+'%'])],
  M,2.65,[1.73,2.70,2.77],.68,2);
label(s,'温度从 0.05 调到 0.10',8.44,2.07,4.13);
txt(s,'对比准确率下降',8.44,2.90,4.12,.45,18,muted);
txt(s,'90.5%  →  87.8%',8.44,3.40,4.12,.60,25,ink,{bold:true});
txt(s,'线性 Top-1 上升',8.44,4.52,4.12,.45,18,muted);
txt(s,'59.7%  →  64.4%',8.44,5.02,4.12,.60,25,blue,{bold:true});
txt(s,'这四个设置中，按下游线性评估选模型，会选择 τ = 0.10。',M,6.21,11.91,.42,17,muted);
note(s,'content','Table 5','τ | Contrastive accuracy (%) | Linear Top-1 (%). 对比准确率衡量正样本匹配，不能代替图像分类准确率。',data.temperature);

// 6. A native column chart with a zero baseline and an explicit parameter budget.
s=page('主结果   /   模型宽度','76.5% 来自四倍宽的 ResNet-50','Chen et al. (2020)   ·   §6, Table 6     /     ImageNet 线性评估，三种宽度均预训练 1,000 轮');
label(s,'线性 Top-1（%）',M,2.02,5.4,ink);
s.addChart(p.ChartType.bar,[{name:'Top-1',labels:data.width.map(r=>r[0]),values:data.width.map(r=>r[2])}],{
  ...axes(.57,2.58,7.20,3.57),barDir:'col',barGrouping:'clustered',gapSizePct:80,
  chartColors:['93AAC8','5885BF',blue],valAxisMinVal:0,valAxisMaxVal:100,valAxisMajorUnit:20,
  dataLabelPosition:'outEnd',dataLabelFontSize:16});
txt(s,'ResNet-50 宽度倍数',M,6.14,7.13,.37,14,muted,{align:'center'});
label(s,'模型规模',8.05,2.02,4.55,ink);
table(s,[['宽度','参数量（百万）'],...data.width.map(([w,n])=>[w,n])],8.05,2.58,[1.80,2.79],.62,3);
txt(s,'参数量增至约 15.6 倍，准确率提高 7.2 个百分点。',8.05,5.30,4.64,1.18,18,ink);
note(s,'content','Table 6','宽度 | 参数量（百万） | Top-1 (%)。375 ÷ 24 ≈ 15.6，76.5 − 69.3 = 7.2。参数量不能直接换算为训练时长。',data.width);

// 7. Compare only rows with matched encoder width for the quoted difference.
s=page('迁移   /   有限标签','只用 1% 标签微调时，标准宽度模型表现如何？','Chen et al. (2020)   ·   Table 7     /     ImageNet 半监督微调，所有数值均为 Top-5 准确率');
stat(s,'27.1',M,2.29,3.75);
txt(s,'个百分点',M,3.34,3.76,.45,18,muted);
txt(s,'标准宽度下，SimCLR 微调的 Top-5 为 75.5%，监督基线为 48.4%。',M,4.18,4.41,1.78,19);
label(s,'不同标注量下的 Top-5 准确率',5.73,2.03,6.8,ink);
table(s,[['ResNet-50','1% 标签','10% 标签'],...data.labels.map(([w,a,b])=>[w,fixed(a)+'%',fixed(b)+'%'])],
  5.73,2.56,[2.83,1.99,2.09],.68,2);
txt(s,'监督基线采用标准宽度，比较时取前两行。',5.73,6.18,6.98,.38,14,muted);
note(s,'content','Table 7','架构 | 1% 标签 Top-5 (%) | 10% 标签 Top-5 (%)。组间差为 75.5 − 48.4 = 27.1 个百分点，未估计置信区间。',data.labels);

// 8. A prospective design, explicitly separated from reported observations.
s=page('组会讨论   /   实验提案','先验证颜色扰动的效应能否在小批量下保留','拟议实验，尚未执行   ·   对照依据为 Chen et al. (2020) §2.2 与 Table 1');
txt(s,'研究问题',M,2.07,2.35,.47,18,blue,{bold:true});
txt(s,'批量降至 256 后，强扰动相对弱扰动的优势是否仍然存在？',3.11,2.02,9.50,.57,20,ink);
table(s,[['实验组','扰动强度','批量','预训练轮数','随机种子'],
  ['弱扰动','1/8','256','100','1, 2, 3'],['强扰动','1','256','100','1, 2, 3']],
  M,2.97,[2.50,2.21,1.95,2.48,2.80],.66);
txt(s,'固定条件',M,5.33,2.35,.43,17,blue,{bold:true});
txt(s,'同一 ImageNet 划分、标准 ResNet-50、相同学习率计划，两组均不加模糊。',3.11,5.31,9.55,.46,16,ink);
txt(s,'汇报方式',M,6.02,2.35,.43,17,blue,{bold:true});
txt(s,'逐个种子报告线性 Top-1 的配对差值及均值，同时记录每次训练的 GPU 时。',3.11,6.00,9.55,.46,16,ink);
note(s,'content','Proposed test, informed by Table 1','本页是拟议实验。三对种子只做探索，不能判断显著性。与原研究的批量不同，应报告偏差，不能宣布复现原表。');

// 9. Close with a verifiable claim, the next decision, and a full reference.
s=page('结论   /   复现边界','选择复现目标，先对齐模型宽度和评估协议','文献精读   ·   图表由原文数据重绘，未独立复现训练结果');
stat(s,'69.3%',M,2.00,4.6);
txt(s,'标准宽度 ResNet-50',M,3.12,5.40,.53,21,ink,{bold:true});
stat(s,'76.5%',6.83,2.00,4.6);
txt(s,'四倍宽度 ResNet-50',6.83,3.12,5.37,.53,21,ink,{bold:true});
txt(s,'两项都是预训练 1,000 轮后的线性 Top-1。小批量短程实验应先比较组间差值。',M,4.01,11.94,.84,19);
line(s,M,5.15,R-M);
txt(s,'T. Chen, S. Kornblith, M. Norouzi & G. Hinton. A Simple Framework for Contrastive Learning',M,5.46,12,.42,16,ink,{latin:SERIF});
txt(s,'of Visual Representations. ICML 2020, PMLR 119, pp. 1597–1607.',M,5.92,12,.40,16,ink,{latin:SERIF});
txt(s,'proceedings.mlr.press/v119/chen20j.html',M,6.39,11.8,.30,13,blue,{latin:EN});
note(s,'closing','§6, Table 6','建议先复核实验协议，计算预算确定后再决定是否复现主结果。');

const output = path.resolve(process.argv[2] || path.join(__dirname, 'group-meeting-demo.pptx'));
p.writeFile({ fileName: output }).then(() => {
  // Preserve rich CJK/Latin table runs while fixing the upstream 4.0.1 XML defect.
  // PYTHON may carry arguments (e.g. "py -3.12"), so split it before execFileSync.
  const [pythonCommand, ...pythonArgs] = (process.env.PYTHON || 'python').trim().split(/\s+/);
  execFileSync(pythonCommand, [
    ...pythonArgs,
    path.resolve(__dirname, '../../skills/lyceum/scripts/normalize_pptx.py'), output,
  ], { stdio: 'inherit' });
  console.log(`written: ${output}`);
}).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
