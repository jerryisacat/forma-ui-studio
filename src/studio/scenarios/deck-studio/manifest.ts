import { BarChart3, BookOpenText, Image as ImageIcon, LayoutGrid, Quote, Sparkles, type LucideIcon } from "lucide-react"

export type DeckScene = "cover" | "editorial" | "quote" | "metrics" | "overview"

export interface DeckSceneInfo {
  id: DeckScene
  num: string
  title: string
  shortTitle: string
  eyebrow: string
  path: string
  icon: LucideIcon
  description: string
  patterns: string[]
}

export const deckScenes: DeckSceneInfo[] = [
  {
    id: "cover",
    num: "01",
    title: "封面与开场",
    shortTitle: "封面",
    eyebrow: "OPENING",
    path: "/deck/01-cover",
    icon: Sparkles,
    description: "主题深底画板配合封面大标题、行内关键词高亮、页眉徽标与核心摘要指标。",
    patterns: ["SlideCanvas(accent)", "SlideTitle(cover)", "SlideHighlight", "SlidePageNumber"],
  },
  {
    id: "editorial",
    num: "02",
    title: "图文分栏页",
    shortTitle: "图文",
    eyebrow: "EDITORIAL",
    path: "/deck/02-editorial",
    icon: ImageIcon,
    description: "左文右图双栏排版，演示标准正文、序号要点列表与毛玻璃插入图片框及图注。",
    patterns: ["SlideGrid", "SlideBody", "SlideList(number)", "SlideFigure(glass)"],
  },
  {
    id: "quote",
    num: "03",
    title: "引用与观点页",
    shortTitle: "引用",
    eyebrow: "INSIGHT",
    path: "/deck/03-quote",
    icon: Quote,
    description: "毛玻璃引用块与左侧竖线引用混排，辅以勾选要点与结论提示框突出核心主张。",
    patterns: ["SlideQuote(glass)", "SlideCallout", "SlideList(check)", "SlideDivider"],
  },
  {
    id: "metrics",
    num: "04",
    title: "数据指标页",
    shortTitle: "指标",
    eyebrow: "METRICS",
    path: "/deck/04-metrics",
    icon: BarChart3,
    description: "三列等宽数字指标卡结合趋势折线插图，清晰传达阶段成果与变化趋势。",
    patterns: ["SlideStat", "SlideFigure(clean)", "SlideFooter", "tabular-nums"],
  },
  {
    id: "overview",
    num: "05",
    title: "目录总览与收尾",
    shortTitle: "总览",
    eyebrow: "OVERVIEW",
    path: "/deck/05-overview",
    icon: LayoutGrid,
    description: "整套幻灯片页面网格总览与居中金句收尾，点击任意卡片一键跳转对应页面。",
    patterns: ["SlideQuote(centered)", "网格总览", "DeckControls"],
  },
]

export const deckSceneGroups = [
  {
    title: "核心内容版式",
    description: "封面、图文分栏与引用主张页，覆盖日常汇报中最高频的原子内容积木组合。",
    ids: ["cover", "editorial", "quote"] as DeckScene[],
  },
  {
    title: "数据展示与全局总览",
    description: "结构化指标卡、趋势配图与多页网格总览，方便跨端演示与快速跳页。",
    ids: ["metrics", "overview"] as DeckScene[],
  },
]

export const deckIosNav: { id: DeckScene; label: string; icon: LucideIcon }[] = [
  { id: "cover", label: "封面", icon: Sparkles },
  { id: "editorial", label: "图文", icon: BookOpenText },
  { id: "quote", label: "引用", icon: Quote },
  { id: "metrics", label: "指标", icon: BarChart3 },
]
