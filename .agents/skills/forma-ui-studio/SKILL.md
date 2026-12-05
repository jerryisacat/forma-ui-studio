---
name: forma-ui-studio
description: >-
  Apply the user's Forma UI design system, Pantone palettes, capsule frosted-glass surfaces,
  cross-platform patterns, and repository governance workflow. Use this skill whenever building
  or styling a React/Tailwind UI following the user's visual preferences, reusing assets from
  frontend-ui-sets / forma-ui-studio, or maintaining and adding scenarios in this repository.
---

# Forma UI Studio Skill

本技能固化了用户的跨端前端审美偏好、可复用设计系统源码资产与仓库协作规范，供 AI Agent 在**其他业务项目复用设计资产**或**在本仓库持续迭代**时直接遵循。

## 一、核心审美与已验收基线（优先遵守）

复用前请先核对 [docs/STATUS.md](../../../docs/STATUS.md) 确认最新验收状态。当前已验收的核心偏好包括：

1. **三套潘通标准配色并存（均含深浅模式）**：
   - `blue`（默认，静谧云蓝）：`PANTONE 19-4052 经典蓝` + `16-4019 石板蓝`
   - `mocha`（云舞摩卡）：`PANTONE 11-4201 云舞白` + `17-1230 摩卡慕斯` + `19-1012 法式烘焙` + `13-1023 柔和桃`
   - `iris`（暮光虹彩）：`PANTONE 19-3936 未来黄昏` + `17-3938 长春花蓝` + `13-3820 薰衣草雾`
   - 通过根节点 `data-palette="blue|mocha|iris"` 与 `.dark` 切换。
2. **三档页面背景样式**：
   - 通过根节点 `data-backdrop="dots|solid|gradient"` 切换：`dots`（波点渐变，默认）、`solid`（纯白/纯净深底）、`gradient`（柔和环境渐变）。
   - 搭配半透明磨砂表面（`--glass-surface` + `backdrop-filter`）。
3. **胶囊毛玻璃按钮（无表面斜向渐变）**：
   - 按钮与 iOS 底部导航统一采用全胶囊弧度（`--glass-btn-radius: 9999px`）与均匀高透磨砂填充。
   - **禁止**在按钮表面叠加斜向白色渐变层。
4. **舒展克制的排版留白**：
   - 拒绝为塞入单屏而压缩卡片内边距或使用 `8–10px` 极小字号；桌面卡片建议 `16–20px` 内边距、列表行高 `>= 50px`；iOS 端指标卡优先 2+1 便当盒布局，一级 Tab 页不显示左上角返回箭头。

## 二、按需查阅路径（渐进式读取，节约上下文）

- 确认哪些偏好已定稿：[docs/STATUS.md](../../../docs/STATUS.md)
- 查看配色、背景与材质规范：[docs/themes-and-surfaces.md](../../../docs/themes-and-surfaces.md)
- 查看基础组件与特色组合件（`GlassTabBar` / `GlassCombobox` / `flowchart` / `deck` / `charts` / `PreviewDialog`）：[docs/components.md](../../../docs/components.md)
- 查看动效参数与手势降级：[docs/motion-and-gestures.md](../../../docs/motion-and-gestures.md)
- 查看按场景摘取源码的配方：[docs/reuse-guide.md](../../../docs/reuse-guide.md)
- 查看 To B / To C / Deck 多场景规范差异：[docs/scenarios/README.md](../../../docs/scenarios/README.md) 与 [docs/scenarios/deck-studio.md](../../../docs/scenarios/deck-studio.md)
- 查看本仓库分支、Worktree 与 PR 治理：[docs/governance.md](../../../docs/governance.md)

## 三、跨项目复用步骤

1. **界定目标产品形态**：先确认目标项目属于 To B 效率工具还是 To C 消费/内容产品，选取对应 `data-profile="b2b"` 或 `data-profile="b2c"` 及配色/背景组合。
2. **只拷贝资产层，不拷贝评审台**：
   - 可直接复用：`src/design-system/`、`src/components/ui/`、`src/lib/utils.ts`
   - 严禁整包拷入业务项目：`src/studio/`（仅用于本地评审与演示）
3. **按配方引入依赖与样式**：按 [docs/reuse-guide.md](../../../docs/reuse-guide.md) 安装依赖并在入口引入 `@/design-system/index.css`（或按需摘取单个样式模块）。
4. **验证验收标准**：
   - 运行类型检查与生产构建（`npm run build`）。
   - 检查浅色/深色模式、目标潘通配色、桌面与移动端视口无水平裁切、浮层关闭无内容闪烁、`prefers-reduced-motion` 下动效平滑降级。

## 四、Deck 幻灯片组件库使用指南

在业务项目或展示站中构建幻灯片（Deck / Slide）页面时，直接复用本仓库沉淀的原子化 Deck 套件，而不是手写零散页面样式：

1. **最小复用文件清单**：
   - 必选：`src/design-system/patterns/deck.tsx` + `deck.css`（依赖 `src/design-system/index.css` 中的潘通配色、背景与毛玻璃 Token，以及 `src/lib/utils.ts`）。
   - 若幻灯片包含数据图表：一并复用 `src/design-system/patterns/charts.tsx` + `charts.css`（`LineAreaChart` 折线图、`DonutPieChart` 环状/实心饼图、`DotMatrixChart` 点阵图、`BarComparisonChart` 柱状对比图）。
   - 切勿整包拷贝 `src/studio/scenarios/deck-studio/`（仅作为本地参考示例）。
2. **用原子积木拼装每一页（而非僵硬模板）**：
   - **画板与页眉页脚**：`SlideCanvas`（`surface="glass | solid | tinted | accent"`、`ratio="16:9 | 4:3 | auto | full"`）、`SlideHeader`、`SlideFooter`、`SlidePageNumber`（`fraction | pill | dots | minimal`，等宽数字 `tabular-nums`）。
   - **排版内容块**：`SlideTitle`（`cover | section | page` 三档字阶）+ `SlideHighlight`、`SlideBody`（`lead | default | caption` 与单双栏）、`SlideList`（`bullet | number | check`）、`SlideQuote`（`bar | glass | centered`）、`SlideCallout`、`SlideDivider`。
   - **媒体与数据块**：`SlideFigure`（支持 `<img>` 与自定义插画/图表、`frame="clean | glass | elevated"`、`fill` 弹性适配剩余高度，以及图注与来源角标）、`SlideStat`、`SlideGrid`。
   - **轻量播放容器**：嵌页展示用 `DeckViewport`（含键盘 `←`/`→`/`G`/`F`、网格总览、缩略图条与全屏），全屏沉浸演示直接配合 `DeckControls placement="floating" slideTitle={...}`。
3. **Deck 幻灯片必守体验铁律**：
   - **全屏画布 + 底部悬浮毛玻璃胶囊**：整页演示场景使用 `SlideCanvas ratio="full"` 铺满视口，导航收束为底部居中的单条悬浮磨砂胶囊（显示当前页面标题、页码与总览网格入口），**禁止**像 To B 后台一样堆砌常驻左侧大纲栏、顶栏工具条或底部多槽 TabBar；画布底部须留出安全内边距避免正文或页脚被胶囊遮挡。
   - **桌面端单屏零滚动**：桌面端单页幻灯片必须在一屏内完整呈现，**禁止**画板内上下滚动；图表、插画等大块视觉内容通过 `<SlideFigure fill />` 或弹性栅格自动吃满剩余高度，确保标题、指标、图表、图注与页脚完整可见；仅窄屏竖屏手机（`<= 440px`）自动降级为纵向阅读与 2+1 便当盒布局。
   - **聚焦展示本身**：默认保持轻量化阅读与放映体验，不擅自加入演讲者备注、计时器等重型演示器负担。

## 五、在本仓库内开发时的必守纪律

- 严格遵守 [AGENTS.md](../../../AGENTS.md) 与 [docs/governance.md](../../../docs/governance.md)：
  - **组件库优先原则**：本仓库核心是组件库，收到任何样式、排版或交互反馈时优先从组件层、Token 层与共享模式根治问题，禁止针对单一页面打临时补丁。
  - **公开仓库保密红线**：绝不写入或提交任何密钥、Token、私有地址或真实隐私数据。
  - **全仓规则改动须先确认**：修改 `AGENTS.md`、`docs/STATUS.md`、`docs/governance.md`、PR 模板或本 `SKILL.md` 前须先向用户说明并获确认。
  - **Worktree 工作流**：新开发对话从最新 `origin/main` 检出 `.worktrees/<branch-slug>`（同一对话共享同一个 worktree），每轮开发验证后执行 `commit & push` 到特性分支；由用户指令开启 PR，默认 **Squash and Merge** 合并。
