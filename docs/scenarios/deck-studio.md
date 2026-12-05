# Deck 幻灯片提案场景规范（`deck-studio`）

- **套件 ID**：`deck-studio`
- **产品形态**：内容演示 / 跨端幻灯片阅读（共享 `data-profile="b2b"` 舒展留白基线）
- **源码目录**：`src/studio/scenarios/deck-studio/`
- **复用资产**：`src/design-system/patterns/deck.tsx` + `deck.css`、`src/design-system/patterns/glass-tab-bar.tsx`

---

## 1. 设计目标与积木拆分

本场景围绕**原子化幻灯片内容组件**构建，聚焦日常演示与提案阅读中最常组合的积木（不引入演讲者备注、计时器等重型放映器负担）：

- **画板与页眉页脚**：`SlideCanvas`、`SlideHeader`、`SlideFooter`、`SlidePageNumber`（分数 / 胶囊 / 圆点 / 极简 4 态等宽数字）。
- **排版内容块**：`SlideTitle`（封面 / 章节 / 内页三档字阶 + `SlideHighlight`）、`SlideBody`、`SlideList`（圆点 / 序号 / 勾选）、`SlideQuote`（竖线 / 毛玻璃 / 居中）、`SlideCallout`、`SlideDivider`。
- **媒体与数据块**：`SlideFigure`（支持 `<img>` 与矢量插画/图表、3 种相框与图注角标）、`SlideStat`、`SlideGrid`。
- **轻量翻页导航**：`DeckViewport`、`DeckControls`（全胶囊毛玻璃控制栏，无表面斜向渐变）与 `DeckThumbStrip`。

## 2. 场景页面清单（5 页）

| 页面 ID | 名称 | 核心组件组合 |
| --- | --- | --- |
| `cover` | 封面与开场 | `SlideCanvas(accent)` + `SlideTitle(cover)` + `SlideHighlight` + `SlideStat` |
| `editorial` | 图文分栏页 | `SlideGrid(split-left)` + `SlideBody` + `SlideList(number)` + `SlideFigure(glass)` |
| `quote` | 引用与观点页 | `SlideQuote(glass)` + `SlideList(check)` + `SlideCallout` |
| `metrics` | 数据指标页 | `SlideStat` × 3 + `SlideFigure(clean)` |
| `overview` | 目录总览与收尾 | `SlideQuote(centered)` + 5 页快捷网格卡片 |

## 3. 桌面 H5 与 iOS 端侧适配

- **桌面 H5**：左侧 `164px` 幻灯片大纲栏 + 顶栏板面/页码样式切换 + `16:9` 主舞台画板 + 底部胶囊 `DeckControls`。
- **iOS 端**：顶部展示 Deck 标题与毛玻璃页码胶囊 + 总览快捷按钮，画板自动切换为 `ratio="auto"` 纵向舒展阅读（避免窄屏等比缩小时字号过小或水平裁切），下方配上一页/圆点/下一页操作条与 4 槽 `GlassTabBar`。
