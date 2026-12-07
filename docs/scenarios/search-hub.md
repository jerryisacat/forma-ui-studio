# Search 全局检索场景规范（`search-hub`）

- **套件 ID**：`search-hub`
- **产品形态**：跨产品形态全局搜索体验（共享 `data-profile="b2b"` 舒展留白基线）
- **源码目录**：`src/studio/scenarios/search-hub/`
- **复用资产**：`src/design-system/patterns/search-kit.tsx` + `search-kit.css`、`src/design-system/patterns/loading-image.tsx` + `loading-image.css`、`src/design-system/patterns/glass-tab-bar.tsx`

---

## 1. 场景页面清单（3 页）

| 页面 ID | 名称 | 核心组件组合 |
| --- | --- | --- |
| `home` | 搜索入口页 | 居中 `SearchBar(lg)`（含键盘可控联想下拉）+ 快速范围卡片 + `SearchHistoryTags`（最近单删/清空 + 热门榜） |
| `results` | 综合结果页 | 顶部 `SearchBar` + `SearchScopeTabs` + `SearchTagFilter`（范围栏正下方多选标签筛选，桌面换行/iOS 横滑）+ `SearchFilterBar` + 分组 `SearchResultGroup` / `SearchResultItem`（`SearchHighlight` 关键词高亮）+ 右侧检索统计与 `LoadingImage(percent)` 图库预览卡 |
| `empty` | 无结果与纠错页 | `SearchEmptyState`（温和空态 + 可点击推荐替代搜索词）+ 「猜你想找」推荐结果兜底 |

## 2. 交互与双端适配

- **真实输入联动**：在入口页、结果页或空态页输入关键词提交、点选联想建议或热门词条时，自动过滤虚构资产库并路由至对应页面（有命中进 `results`，零命中进 `empty`，同时自动沉淀进「最近搜索」）。
- **桌面 H5 vs iOS 端**：
  - 桌面端：顶栏切换 3 视图，结果页采用「左主结果流 + 右侧 `232px` 摘要/图库预览卡」两栏布局；
  - iOS 端：所有搜索容器均强制 `grid-template-columns: minmax(0, 1fr); min-width: 0` 与 `@container (max-width: 340px)` 紧凑适配，单栏流式结果配小号胶囊搜索框、横向防溢出范围切换与图库预览卡，底部配 3 槽高透毛玻璃 `GlassTabBar`，确保 `0px` 横向溢出或边缘裁切。
