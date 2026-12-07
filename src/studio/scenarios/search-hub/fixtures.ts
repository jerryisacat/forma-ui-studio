export type SearchItemScope = "components" | "docs" | "media"

export interface SearchHubEntry {
  id: string
  scope: SearchItemScope
  title: string
  description: string
  category: string
  tags: string[]
  meta: string
  updated: string
  recommended?: boolean
}

export const searchHubEntries: readonly SearchHubEntry[] = [
  {
    id: "sh-1",
    scope: "components",
    title: "LoadingImage 图片读取进度组件",
    description: "支持下方进度状态栏（bar）与右侧跳百分比（percent）两种读取提示，加载完成时柔焦淡入清晰画面。",
    category: "反馈组件",
    tags: ["loading-image", "bar", "percent"],
    meta: "patterns/loading-image.tsx",
    updated: "刚刚更新",
    recommended: true,
  },
  {
    id: "sh-2",
    scope: "components",
    title: "SearchBar 胶囊毛玻璃搜索框",
    description: "支持 sm/md/lg 三档胶囊尺寸、外层单焦环、快捷键提示、清除按钮与键盘可控的联想建议浮层。",
    category: "搜索组件",
    tags: ["search-kit", "毛玻璃", "联想建议"],
    meta: "patterns/search-kit.tsx",
    updated: "今天",
    recommended: true,
  },
  {
    id: "sh-3",
    scope: "components",
    title: "SwipeCard 五态滑动卡片套件",
    description: "涵盖上下、左右、横屏、2×1 与 2×2 五类拖拽吸附滑轨卡片，与三套潘通语义色卡实时同步。",
    category: "组合组件",
    tags: ["swipe-cards", "2×2", "手势"],
    meta: "patterns/swipe-cards.tsx",
    updated: "昨天",
  },
  {
    id: "sh-4",
    scope: "docs",
    title: "三套潘通配色与三档页面背景规范",
    description: "静谧云蓝、云舞摩卡与暮光虹彩浅深色令牌说明，约定全胶囊按钮均匀高透磨砂填充、禁斜向白渐变。",
    category: "基础规范",
    tags: ["潘通", "blue", "mocha", "iris"],
    meta: "docs/themes-and-surfaces.md",
    updated: "已验收",
    recommended: true,
  },
  {
    id: "sh-5",
    scope: "docs",
    title: "组件库展台一致性与导航分层规范",
    description: "约定场景套件统一归属左侧二级子导航，组件展台严格复用 .lab-two、.control-group 与 .component-bench。",
    category: "评审规范",
    tags: ["studio", "导航", "规范"],
    meta: "docs/components.md",
    updated: "已验收",
  },
  {
    id: "sh-6",
    scope: "media",
    title: "海岸暮色高透图集封面",
    description: "展示渐进读取占位与潘通海蓝色域融合效果，可用于文章头图、社区封面与幻灯片插画块。",
    category: "视觉图库",
    tags: ["图库", "渐变", "封面"],
    meta: "1920 × 1080 · WEBP",
    updated: "2.4 MB",
  },
  {
    id: "sh-7",
    scope: "media",
    title: "工作室光影材质参考卡",
    description: "呈现云舞白与经典蓝材质下的悬浮毛玻璃叠加层次，适配暗色模式自动降低眩光。",
    category: "视觉图库",
    tags: ["图库", "毛玻璃", "深浅模式"],
    meta: "1600 × 900 · PNG",
    updated: "1.8 MB",
  },
]

export const defaultRecentSearches = ["LoadingImage", "毛玻璃", "2×2 滑动卡片", "潘通配色"]

export const hotSearchTopics = [
  { text: "LoadingImage", rank: 1, heat: "新组件" },
  { text: "毛玻璃", rank: 2, heat: "高频" },
  { text: "幻灯片", rank: 3, heat: "热门" },
  { text: "滑动卡片", rank: 4, heat: "5 形态" },
  { text: "潘通", rank: 5, heat: "3 套主题" },
]

export const emptyFallbackSuggestions = ["LoadingImage", "毛玻璃", "滑动卡片", "潘通"]
