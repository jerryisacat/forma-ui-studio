# 组件规范与跨端差异

- **基础组件路径**：`src/components/ui/`（19 个 shadcn/ui New York + Radix UI 组件）
- **特色组合组件路径**：`src/design-system/patterns/`
- **核心样式**：`src/design-system/tokens/surfaces.css`、`src/design-system/patterns/glass-tab-bar.css`、`src/design-system/patterns/social-kit.css`、`src/design-system/patterns/flowchart.css`、`src/design-system/patterns/deck.css`、`src/design-system/patterns/charts.css`、`src/design-system/patterns/swipe-cards.css`、`src/design-system/patterns/loading-image.css`、`src/design-system/patterns/search-kit.css`

---

## 1. 胶囊毛玻璃按钮（`Button`）— 已验收

- **源码**：`src/components/ui/button.tsx` + `src/design-system/tokens/surfaces.css`
- **形状**：全胶囊弧度（`rounded-full` / `--glass-btn-radius: 9999px`），与 iOS 底部毛玻璃导航曲率一致。
- **材质**：均匀高透磨砂填充（`--glass-btn-*-bg`）+ `backdrop-filter: blur(14px) saturate(185%)` + 细高光内边与柔和投影。**不要在按钮表面叠加斜向白色渐变层**（用户已明确否定渐变洗白感）。
- **变体**：`default`（primary）、`secondary`、`outline`、`ghost`（静息透明，悬停浮现磨砂胶囊）、`destructive`、`link`。
- **状态与交互**：
  - `active`：`scale: .965` + `brightness(1.08)`（`120ms`）
  - `focus-visible`：`2px solid var(--ring)`，外偏移 `3px`
  - `disabled`：`opacity: .62`，移除投影以保持清晰可读
  - `loading`：配合旋转 `LoaderCircle` 图标并禁用重复触发（`prefers-reduced-motion` 下停止旋转）

## 2. 表单与输入组件

- **Checkbox（`src/components/ui/checkbox.tsx`）**：
  - 完整支持 `checked`（`CheckIcon`）与 `indeterminate`（`MinusIcon` + `bg-primary` 填充，使用 `group/checkbox` 兼容受控与非受控用法）。
  - 未选中态与禁用态保持足够边框对比度（`border-foreground/30`），在半透明或浅灰底上均清晰可见。
- **Slider（`src/components/ui/slider.tsx`）**：未填充轨道采用 `bg-foreground/15`（暗色 `bg-foreground/20`），避免在柔和背景上隐形。
- **Input / Textarea / Select / Switch / RadioGroup**：统一使用语义变量，表单校验错误通过 `aria-invalid` 与 `role="alert"` 呈现。

## 3. 特色组合组件（`src/design-system/patterns/`）

| 组件 | 文件 | 用途与关键特性 |
| --- | --- | --- |
| `GlassTabBar` & `useTabBarScroll` | `patterns/glass-tab-bar.tsx` + `.css` | iOS 高透毛玻璃底部导航；支持点按、按住横拖跟手吸附、内容上滚 94% 缩放、键盘聚焦 |
| `GlassCombobox` | `patterns/glass-combobox.tsx` + `surfaces.css` | 可搜索下拉选单：胶囊毛玻璃触发器 + 磨砂下拉浮层，支持单选/多选胶囊回显、分组、色点、实时搜索过滤、禁用项与一键清空 |
| `social-kit`（社交模块套件） | `patterns/social-kit.tsx` + `.css` | 面向 To C 内容社区的业务中立组件：`StoryAvatar`（四档尺寸/瞬间光环/在线点）、`FollowButton`（关注/已关注/已互关）、`SegmentedPills`（胶囊分段切换）、`TopicChip`（话题与位置胶囊）、`ReactionBar` & `ReactionAction`（透明无框 `space-between` 等净间距 + 图标光学边距补偿 + `tabular-nums` 等宽数字的点赞/评论/收藏/分享栏）、`ChatBubble`（气泡消息）、`GlassComposer`（双模式悬浮毛玻璃输入条：`inline` 私信有字弹入圆形纸飞机 / `expandable` 评论点击展开多行+表情底栏，统一外层 `:focus-within` 单焦环与 45° 发送动效）、`FeedPostCard`（图片通栏贴边 Full-bleed 图文动态卡） |
| `flowchart`（流程图组件套件） | `patterns/flowchart.tsx` + `.css` | 业务中立流程图与步骤流套件：`FlowCanvas`（支持横向 `LR` / 纵向 `TB`、平滑三次贝塞尔连线与箭头、分支条件胶囊标签、流光运行虚线、自由拖拽重算连线、缩放重置与模拟运行）、`FlowNodeCard`（`trigger / agent / condition / action / end` 5 类节点 × 5 种状态，含连接锚点与 `tabular-nums` 指标）、`FlowStepper`（轻量响应式线性步骤条）；均遵循 `prefers-reduced-motion` 自动停止流光与旋转 |
| `deck`（幻灯片原子组件套件） | `patterns/deck.tsx` + `.css` | 面向跨端幻灯片展示的可组合原子积木：`SlideCanvas`（`glass / solid / tinted / accent` 四种画板底面与 `16:9 / 4:3 / auto / full` 比例，其中 `full` 用于全屏沉浸展示）、`SlideHeader` / `SlideFooter`、`SlidePageNumber`（`fraction / pill / dots / minimal` 4 种等宽数字页码）、`SlideTitle`（`cover / section / page` 三档字阶 + `SlideHighlight`）、`SlideBody`（`lead / default / caption` 与单双栏）、`SlideList`（`bullet / number / check`）、`SlideQuote`（`bar / glass / centered` 三态引用块）、`SlideCallout`、`SlideDivider`、`SlideFigure`（支持 `<img>` 与自定义插画/图表、`clean / glass / elevated` 相框、`fill` 弹性撑满剩余高度防桌面单屏溢出，以及图注角标）、`SlideStat`、`SlideGrid`（窄屏 3 列自动降级 2+1 便当盒），以及轻量播放容器 `DeckViewport` / `DeckControls`（悬浮毛玻璃胶囊，支持显示当前页标题与页码）/ `DeckThumbStrip`（键盘 `←`/`→`/`G`/`F`、网格总览、全屏演示与 `prefers-reduced-motion` 降级） |
| `charts`（多维数据图表套件） | `patterns/charts.tsx` + `.css` | 业务中立、随 3 套潘通色卡与深浅模式实时换肤的数据可视化组件：`LineAreaChart`（平滑面积折线图 + 悬停数值浮标）、`DonutPieChart`（环状/实心饼图 + 中心动态读数与可交互图例）、`DotMatrixChart`（比例点阵分布图 + 悬停类目高亮）、`BarComparisonChart`（胶囊进度柱状对比图）；全量启用 `tabular-nums` 与 `prefers-reduced-motion` 降级 |
| `swipe-cards`（滑动卡片组件套件） | `patterns/swipe-cards.tsx` + `.css` | 业务中立、支持跟手拖拽吸附与方向键/胶囊翻页控制器的多形态滑动卡片组件：`SwipeCard`（`glass / tinted / accent / solid` 四态材质与 `tabular-nums` 指标）、`VerticalSwipeCards`（上下滑动，支持 `stack` 层叠与 `reel` 平推）、`HorizontalSwipeCards`（左右滑动，支持 `peek` 邻卡露出与 `stack` 叠卡抽滑）、`LandscapeSwipeCards`（横屏宽卡，`16:9 / 21:9` 画幅配边缘避让悬浮毛玻璃箭头）、`Grid2x1SwipeCards`（`2×1` 双列分页滑动）与 `Grid2x2SwipeCards`（`2×2` 四宫格分页滑动）；不劫持页面滚轮，遵循 `prefers-reduced-motion` 关闭位移动效即时切换 |
| `LoadingImage`（图片读取与进度占位） | `patterns/loading-image.tsx` + `.css` | 提供两种明确的图片读取反馈类型：`variant="bar"`（画框居中磨砂卡显示「正在读取」+ 下方全圆角进度状态栏，支持确定进度 `0–100%` 与不确定滑动状态）与 `variant="percent"`（居中磨砂胶囊左侧显示「正在读取」、右侧实时跳动 `tabular-nums` 固定宽等宽百分比）；支持加载时柔焦底图预览到完成平滑淡入清晰画面、错误态胶囊毛玻璃重试按钮，以及 `prefers-reduced-motion` 下停止旋转与扫光 |
| `search-kit`（搜索组件套件） | `patterns/search-kit.tsx` + `.css` | 完整可复用搜索积木：`SearchBar`（`sm / md / lg` 全胶囊毛玻璃搜索框、外层 `:focus-within` 单焦环、`⌘K` 快捷键徽标、清除按钮、加载态与键盘可控联想建议浮层）、`SearchScopeTabs`（带等宽计数范围切换）、`SearchFilterBar`（轻量筛选胶囊）、`SearchTagFilter`（多选/单选标签筛选胶囊，支持色点、勾选状态、`tabular-nums` 计数、一键清空与移动端单行横滑 `layout="scroll"`）、`SearchHistoryTags`（最近搜索单删/清空 + 排名热搜榜）、`SearchHighlight`（纯 React 关键词高亮，无 HTML 注入风险）、`SearchResultGroup` / `SearchResultItem` 与 `SearchEmptyState`（含可点击替代建议词） |
| `PreviewDialog` | `patterns/preview-dialog.tsx` | 跨端自适应弹层：`platform="desktop"` 为居中磨砂对话框，`platform="ios"` 为底部弹出 Sheet（带拖拽把手），支持 `container` 局部挂载；调用方应将 `open` 状态与内容状态分离以避免退出动画闪烁 |
| `GlassSparkles` | `patterns/glass-sparkles.tsx` | 磨砂表面星光反射装饰；浅色模式自带柔和光晕（`--glass-star-glow`），减少动态效果时自动隐藏 |
| `OrbitArtwork` | `patterns/orbit-artwork.tsx` | Hero / 引导页的 Canvas 轨道线稿，通过 `MutationObserver` 自动跟随 `data-palette` 实时重绘对应潘通色系 |
| `StateSample` | `patterns/state-sample.tsx` | 统一的 `loading`（骨架屏）、`empty`、`error`、`offline`、`forbidden` 页面级反馈模块 |
| `Mark` / `IconButton` / `Meter` / `ProjectBadge` / `ProjectIcon` / `ListArrow` / `SuccessIcon` | `patterns/brand.tsx` | 品牌与列表常用小件 |

## 4. 桌面 H5 与 iOS 端侧差异约定

| 维度 | 桌面 H5 | iOS 风格 |
| --- | --- | --- |
| 主导航 | 顶部双行：第一行品牌/空间/搜索/消息/头像，第二行模块页签 | 底部悬浮高透毛玻璃 `GlassTabBar`（内容可从下方滚过） |
| 顶栏返回键 | 无全局返回键（靠页签与面包屑） | **一级 Tab 页（首页/项目/消息/我的）不显示返回箭头**；仅二级/沉浸页显示返回上级 |
| 首页指标卡 | 3 列横向卡片 | 2+1 便当盒布局（上 2 列 + 下通栏），保证字号 `>= 11px` 不挤压 |
| 弹层形态 | 居中磨砂 Dialog，支持 Esc 关闭 | 底部上滑磨砂 Sheet，顶部带 `sheet-handle` |
| 列表交互 | 支持行前 Checkbox 批量选择与进度条展示 | 省略行前 Checkbox，优先保证主标题单行清晰与充足触控高度 |

## 5. 图标光学间距与数字对齐防复发约定

1. **窄轮廓 Lucide 图标光学边距补偿**：`Bookmark`、`Smartphone`、`FileText`、`MapPin`、`Flame` 等窄竖形图标在 `24×24` viewBox 内左右留白偏大；当与文字或数字同行排布时（不含纯图标按钮），须通过 `margin-inline: -1px ~ -2px` 做光学补偿（已在 `surfaces.css`、`social-kit.css` 等处全局固化），避免同一排图标与文字/数字视觉间隔不均。
2. **多状态操作项与互动栏等净间距排布**：`ReactionBar`（点赞 / 评论 / 收藏 / 分享）四个操作项全部由同一原子组件 `ReactionAction` 渲染（首页、详情页与组件库统一复用，无静态 `<span>` 例外），静息态保持**透明无框**并通过 `display: flex; justify-content: space-between` 让相邻「数字末尾 → 下一个图标」的视觉留白严格相等，同时四项全显计数（无数据时仍显示 `0`），悬停与激活态浮现轻柔胶囊底色；`FollowButton` 与分页数字按钮固定合理 `min-width` 并居中，确保切换状态时稳定不跳动。
3. **图文卡片媒体通栏贴边（Full-bleed）**：To C 动态卡片（`FeedPostCard` / `.social-card`）内的图片/画廊须左右顶齐卡片外框边缘（不叠加多余内边距与装饰内框线），最大化可视画面宽度。
4. **动态计数统一 `tabular-nums`**：所有计数器、指标卡数字、点赞/收藏数、百分比滑块与页码必须启用 `font-variant-numeric: tabular-nums`，杜绝数字变更时的横向微抖。

## 6. 组件库评审展台一致性规范（Studio Catalog）

组件库本身（`src/studio/lab/ComponentsLab.tsx` 及各子展台）必须保持统一的版式栅格、间距与控件视觉，严禁不同分组各自另起一套类名或出现无间距堆叠：

1. **统一分组与卡片栅格**：每个组件分组外层使用 `<section id="comp-*" className="comp-section lab-stack">`（纵向间距 `15px`）；双列卡片组统一使用 `.lab-two`（`repeat(2, minmax(0, 1fr))`、`gap: 15px`），确保所有分组的卡片宽度、圆角（`16px`）、内边距（`20px`）与行列间距严格一致。
2. **统一展台画板与状态切换控件**：卡片内展示区统一使用 `.component-bench`（需呈现毛玻璃与背景叠加效果时叠加 `.glass-bench`），状态/变体切换按钮组统一复用 `.control-group`，内联按钮组统一复用 `.compact`，禁止私自编造未注册的布局或按钮类名。
3. **分类快捷跳转栏响应式定位**：新增组件分组时必须同步登记到 `componentGroups`（按 `01`、`02`… 顺序编号），自动接入毛玻璃跳转栏（`.components-dock`）与 Scroll-Spy 高亮；桌面端固定吸顶（`top: 14px`），移动端（`<= 660px`）自动落回底部拇指区（`bottom: 14px`）。
4. **场景切换统一归属左侧导航，主内容区工具栏保持精简**：各产品场景入口（`To B · Forma`、`To C · Luma 轻圈`、`Deck · 幻灯片` 等）统一挂载在左侧主导航「场景预览」与「页面地图」下方的二级子导航（`.studio-subnav`），不再在主内容区顶部重复堆叠横向场景胶囊；预览区顶部 `.preview-toolbar` 仅保留当前场景的「页面」「状态」选择器和右侧「双端 / 桌面 / iOS」设备切换，页面地图顶部 `.map-toolbar` 仅展示当前场景摘要与直达预览按钮，保证多场景扩展时界面始终整洁不拥挤。
