import {
  Bell, Compass, Flame, MessageCircle, PenSquare, Settings, Sparkles, UserRound,
  type LucideIcon,
} from "lucide-react"

export type SocialScene = "feed" | "post" | "explore" | "compose" | "activity" | "messages" | "profile" | "settings"

export const socialDesktopNav = [
  { id: "feed", title: "首页", icon: Sparkles },
  { id: "explore", title: "发现", icon: Compass },
  { id: "activity", title: "通知", icon: Bell },
  { id: "messages", title: "私信", icon: MessageCircle },
  { id: "profile", title: "我的", icon: UserRound },
  { id: "settings", title: "设置", icon: Settings },
] as const

export const socialIosNav = [
  { id: "feed", title: "首页", icon: Sparkles },
  { id: "explore", title: "发现", icon: Compass },
  { id: "messages", title: "私信", icon: MessageCircle },
  { id: "profile", title: "我的", icon: UserRound },
] as const

export const socialNavParents: Partial<Record<SocialScene, SocialScene>> = {
  post: "feed",
  compose: "feed",
  activity: "feed",
  settings: "profile",
}

export type SocialSceneInfo = {
  id: SocialScene
  title: string
  path: string
  icon: LucideIcon
  description: string
  patterns: string[]
}

export const socialScenes: SocialSceneInfo[] = [
  {
    id: "feed",
    title: "动态首页",
    path: "/feed",
    icon: Sparkles,
    description: "推荐/关注信息流、横向此刻瞬间与高频点赞收藏微交互。",
    patterns: ["图文信息流", "瞬间胶囊", "点赞与收藏"],
  },
  {
    id: "post",
    title: "动态详情与评论",
    path: "/post/morning-light",
    icon: Flame,
    description: "沉浸式多图切换、正文话题与底部悬浮毛玻璃实时评论。",
    patterns: ["多图画廊", "楼层评论", "毛玻璃输入条"],
  },
  {
    id: "explore",
    title: "发现广场与搜索",
    path: "/explore",
    icon: Compass,
    description: "即时搜索、分类标签、热门趋势榜、创作者推荐与双列图文探索。",
    patterns: ["趋势榜单", "双列精选流", "创作者横滑"],
  },
  {
    id: "compose",
    title: "发布动态",
    path: "/compose",
    icon: PenSquare,
    description: "轻量图文发布器，支持配图预览、话题标签与可见范围下拉选单。",
    patterns: ["轻量创作器", "多图选片", "可见范围下拉"],
  },
  {
    id: "activity",
    title: "互动通知",
    path: "/activity",
    icon: Bell,
    description: "按赞与收藏、评论与 @、新增关注聚合互动流，支持一键回关。",
    patterns: ["分类筛选", "未读角标", "一键回关"],
  },
  {
    id: "messages",
    title: "私信与聊天",
    path: "/messages",
    icon: MessageCircle,
    description: "桌面双栏会话与 iOS 气泡聊天，支持快捷短语与实时收发。",
    patterns: ["双栏会话", "气泡消息", "快捷回复"],
  },
  {
    id: "profile",
    title: "个人主页",
    path: "/u/suhe",
    icon: UserRound,
    description: "氛围封面、社交指标与作品/喜欢/收藏切换，支持本人与访客双视角。",
    patterns: ["氛围封面", "关系指标", "双视角主页"],
  },
  {
    id: "settings",
    title: "偏好与隐私设置",
    path: "/settings",
    icon: Settings,
    description: "实时切换三套潘通配色、三档背景样式与社交隐私权限。",
    patterns: ["潘通主题", "背景切换", "隐私权限"],
  },
]

export const socialSceneGroups: { title: string; description: string; ids: SocialScene[] }[] = [
  { title: "内容消费", description: "从推荐流浏览到多图沉浸阅读与趋势探索。", ids: ["feed", "post", "explore"] },
  { title: "内容创作", description: "轻量图文创作、选片与可见范围控制。", ids: ["compose"] },
  { title: "社交互动", description: "互动反馈聚合与气泡式私信沟通。", ids: ["activity", "messages"] },
  { title: "个人空间", description: "个人名片展示、内容沉淀与外观隐私偏好。", ids: ["profile", "settings"] },
]
