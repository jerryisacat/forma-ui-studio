import { CircleOff, ListFilter, Search, type LucideIcon } from "lucide-react"

export type SearchScene = "home" | "results" | "empty"

export interface SearchSceneInfo {
  id: SearchScene
  title: string
  path: string
  icon: LucideIcon
  description: string
  patterns: string[]
}

export const searchScenes: SearchSceneInfo[] = [
  {
    id: "home",
    title: "搜索入口页",
    path: "/search/home",
    icon: Search,
    description: "大号胶囊毛玻璃搜索框、即时联想下拉、范围快捷入口、最近搜索管理与热门词条榜。",
    patterns: ["SearchBar(lg)", "联想建议浮层", "SearchHistoryTags"],
  },
  {
    id: "results",
    title: "综合结果页",
    path: "/search/results",
    icon: ListFilter,
    description: "顶部搜索栏配合范围计数切换、筛选胶囊、关键词高亮分组结果与图库预览卡片。",
    patterns: ["SearchScopeTabs", "SearchHighlight", "SearchResultGroup", "LoadingImage"],
  },
  {
    id: "empty",
    title: "无结果与纠错页",
    path: "/search/empty",
    icon: CircleOff,
    description: "零匹配时呈现温和空态提示、相似替代搜索词胶囊与热门内容兜底推荐。",
    patterns: ["SearchEmptyState", "推荐替代词", "热门兜底"],
  },
]

export const searchSceneGroups = [
  {
    title: "搜索旅程",
    description: "覆盖从输入联想、分组筛选高亮到无结果引导的完整跨端搜索闭环。",
    ids: ["home", "results", "empty"] as SearchScene[],
  },
]

export const searchIosNav: { id: SearchScene; title: string; icon: LucideIcon }[] = [
  { id: "home", title: "搜索", icon: Search },
  { id: "results", title: "结果", icon: ListFilter },
  { id: "empty", title: "空态", icon: CircleOff },
]
