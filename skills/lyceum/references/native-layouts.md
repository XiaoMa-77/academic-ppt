# 生成可编辑的学术内容页

写生成脚本时从当前技能目录加载 [compose.js](../scripts/compose.js)。它只使用调用方传入的 PptxGenJS 实例。需要 Node.js 22+、生成项目中的 `pptxgenjs@4.0.1` 和 Python 的 `python-pptx==1.0.2`。这些依赖无需装进技能目录。

## 调用

以下代码放入构建脚本。`skillDir` 指向已安装的 `lyceum` 目录。`pages` 是从材料整理出的页面对象数组，按论证顺序穿插在封面、章节页、复杂图示和结论之间。

```js
const path = require('node:path');
const PptxGenJS = require('pptxgenjs');

async function build(skillDir, pages, output, theme) {
  const { addContentSlide } = require(path.resolve(skillDir, 'scripts/compose.js'));
  const deck = new PptxGenJS();
  deck.layout = 'LAYOUT_WIDE';
  for (const page of pages) addContentSlide(deck, page, theme);
  await deck.writeFile({ fileName: output });
}
```

构建完成后执行以下命令。`normalize_pptx.py` 用于本次新生成的文件，处理 PptxGenJS 4.0.1 的重复段落属性。用绝对路径替换示意路径。

```sh
python "$SKILL_DIR/scripts/normalize_pptx.py" "$OUTPUT"
python "$SKILL_DIR/scripts/qa_check.py" "$OUTPUT" --academic --info
```

## 根据材料选择页面对象

每页提供 `kind`、章节短名 `section`、研究判断或问题 `title`、一句前提 `context`、证据的含义或限制 `reading` 和可核对的短引 `source`。额外的 `notes` 保存计算、长引文定位、条件和不确定性。各字段使用真实材料。只有在确实存在这些信息、画布是宽屏且模板允许时才调用对应布局。

| kind | 额外字段 | 数据和取舍 |
|---|---|---|
| `chart` | `type` 为 `column` 或 `line`，`metric` 含单位，`labels` 字符串数组，`series` 为 `{name, values}` 数组，`detail` 为图旁解释，可选 `format` 数值格式 | 原生图表与嵌入工作簿，2–8 个短类别和 1–2 个系列。数值须有限且逐项匹配，保留原始数值到备注。等距时间或类别才适合折线。已有百分数用 `0.0` 加标题单位，比例值可用 `0.0%`。 |
| `table` | `rows` 为等长字符串数组的数组。可选 `numeric` 为从 0 起的数字列索引数组，`widths` 为各列相对宽度，`highlight` 为从 1 起的数据行号 | 原生表格，2–6 列，表头加 2–5 行。列头写单位，数值右对齐。超长时保留核心比较，把完整表放到备份页。 |
| `process` | `steps` 为 3 或 4 个 `{name, detail}` 对象 | 描述有方向的步骤。标题栏用短动词或对象，下面解释操作与约束。并行、回路、复杂结构应另画专用图。 |
| `reading` | `label` 和 `passage` 放原始材料或准确转述，`comment` 和 `detail` 放解释 | 可编辑的双栏文本，适合史料、访谈、理论比较和论文细读。转述不得冒充直接引语。 |

主题参数接受 `paper/ink/accent/soft/muted/rule/contrast` 六位十六进制色值与 `cjk/latin` 字体名。默认学术蓝白。`accent` 对应主强调色（学术蓝白的 `P_MID`），`contrast` 对应比较色（学术蓝白的 `ACCENT`）。切换主题时从主题索引和所选场景的配色表传入完整参数，包括深色主题的正文、浅色文字和图表对比色。

`wrapCjk(text, widthInches, sizePt)` 也可单独用于自定义页面。它按词切分中英文混排，尽量保留连字符术语、数字及常用单位。遇到过长文本，优先缩短、分栏或拆页。禁止静默裁切。未覆盖的专业单位和字体替换仍须在实际渲染中核对。

## 质检提示

`--academic --info` 分开计量表格内外文字，提醒检查图表的解释、备注和过小的单元格字体。`interpretation` 与 `chart-notes` 是复核提示，不会阻止导出。原文细读和推导页可在备注写 `Lyceum role: reading` 或 `Lyceum role: derivation`，保留内容密度检查并免去强行加图的建议。仍须检查证据本身。

对现有文件只改内容时保留原生对象，避免为了使用此助手重建整份稿件。图表工作簿被手工编辑后，标题、旁注和讲者备注需重新核对。
