# Deck 幻灯片提案场景规范（`deck-studio`）

- **套件 ID**：`deck-studio`
- **产品形态**：全屏沉浸式幻灯片演示 / 跨端提案阅读（共享 `data-profile="b2b"` 舒展留白基线）
- **源码目录**：`src/studio/scenarios/deck-studio/`
- **复用资产**：`src/design-system/patterns/deck.tsx` + `deck.css`、`src/design-system/patterns/charts.tsx` + `charts.css`

---

## 1. 核心形态约定（区别于 To B / To C 应用）

幻灯片场景采用**全屏画布优先、导航退居底部悬浮胶囊**的演示范式，严禁像 To B 后台一样增加常驻左侧大纲栏、顶栏工具条或底部多槽 TabBar：

- **全屏画布铺满视口**：无论桌面 H5 还是 iOS 端，当前幻灯片（`SlideCanvas ratio="full"`）都边缘到边缘铺满整个屏幕，最大化内容展示面积与呼吸感。
- **桌面端单屏零滚动铁律**：桌面端单页幻灯片必须在一个屏幕内完整展示全部内容（标题、正文/指标、图表/图片、图注与页脚），**禁止**画板内出现上下滚动；对于折线图、插画或大图等弹性内容，统一通过 `<SlideFigure fill />`（`flex: 1 1 0; min-height: 0`）自动适应剩余高度，确保图注与页脚永不被裁切；仅在窄屏竖屏移动端（`<= 440px`）按需保留纵向安全滚动。
- **底部悬浮毛玻璃控制胶囊**：导航统一收束为底部居中的单条悬浮毛玻璃胶囊（`DeckControls placement="floating"`），展示**上一页 / 当前页面标题 · 页码 / 下一页 / 总览网格**；画布底部预留安全留白（桌面 `72px`、iOS `74px`），确保正文与页脚不被悬浮胶囊遮挡。
- **全屏总览弹层**：点击胶囊中的当前页标题/页码或网格图标，在全屏画布之上呼出磨砂总览网格，一键跳转到任意页面。
- **顶部细进度线**：在视口最顶部贴边呈现 `2.5px` 进度细线，轻量化反馈阅读进度。

## 2. 原子积木清单

- **画板与页眉页脚**：`SlideCanvas`（`glass / solid / tinted / accent` 四种底面，`16:9 / 4:3 / auto / full` 画幅）、`SlideHeader`、`SlideFooter`、`SlidePageNumber`（分数 / 胶囊 / 圆点 / 极简 4 态等宽数字）。
- **排版内容块**：`SlideTitle`（封面 / 章节 / 内页三档字阶 + `SlideHighlight`）、`SlideBody`、`SlideList`（圆点 / 序号 / 勾选）、`SlideQuote`（竖线 / 毛玻璃 / 居中）、`SlideCallout`、`SlideDivider`。
- **媒体与数据块**：`SlideFigure`（支持 `<img>` 与矢量插画/图表、3 种相框与图注角标）、`SlideStat`、`SlideGrid`（窄屏 `<= 440px` 时 3 列指标卡自动切换为 2+1 便当盒布局）。
- **轻量翻页导航**：`DeckViewport`、`DeckControls`（支持 `slideTitle` 显示当前页名 + 页码）与 `DeckThumbStrip`。

## 3. 场景页面清单（5 页）

| 页面 ID | 名称 | 核心组件组合 |
| --- | --- | --- |
| `cover` | 封面与开场 | `SlideCanvas(accent, full)` + `SlideTitle(cover)` + `SlideHighlight` + `SlideStat` |
| `editorial` | 图文分栏页 | `SlideGrid(split-left)` + `SlideBody` + `SlideList(number)` + `SlideFigure(glass)` |
| `quote` | 引用与观点页 | `SlideQuote(glass)` + `SlideList(check)` + `SlideCallout` |
| `metrics` | 数据指标页 | `SlideStat` × 3 + 三列多维图表（`LineAreaChart` 折线图、`DonutPieChart` 环状饼图、`DotMatrixChart` 点阵图）单屏并览 |
| `overview` | 目录总览与收尾 | `SlideQuote(centered)` + 5 页快捷网格卡片 |
