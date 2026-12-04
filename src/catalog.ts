import {
  Activity, Bell, BookOpen, CreditCard, DoorOpen, Folder, Folders, House, Layers3, ListTree,
  PanelTop, PencilLine, Search, Settings, Shapes, SlidersHorizontal, Sparkles, SquareChartGantt,
  UserRound, type LucideIcon,
} from "lucide-react"

export const studioNav = [
  { id: "preview", title: "场景预览", icon: PanelTop },
  { id: "map", title: "页面地图", icon: ListTree },
  { id: "tokens", title: "基础规范", icon: SlidersHorizontal },
  { id: "components", title: "组件库", icon: Shapes },
  { id: "motion", title: "交互动效", icon: Activity },
] as const

export type StudioPage = (typeof studioNav)[number]["id"]
export type Scene = "welcome" | "login" | "overview" | "projects" | "detail" | "search" | "create" | "inbox" | "settings" | "profile" | "checkout" | "result"
export type PreviewState = "default" | "loading" | "empty" | "error" | "offline" | "forbidden"
export type Platform = "desktop" | "ios"
export type Status = "进行中" | "已完成" | "规划中"

export const appNav = [
  { id: "overview", title: "概览", icon: House },
  { id: "projects", title: "项目", icon: Folder },
  { id: "inbox", title: "消息", icon: Bell },
  { id: "settings", title: "设置", icon: Settings },
] as const

export const iosNav = [
  { ...appNav[0], title: "首页" },
  appNav[1],
  appNav[2],
  { ...appNav[3], title: "我的", icon: UserRound },
]

export const desktopNav = [...appNav, { id: "checkout", title: "订阅", icon: CreditCard }] as const

export const navParents: Partial<Record<Scene, Scene>> = {
  detail: "projects",
  create: "projects",
  profile: "settings",
  result: "checkout",
}

type SceneInfo = { id: Scene; title: string; path: string; icon: LucideIcon; description: string; patterns: string[] }

export const scenes: SceneInfo[] = [
  { id: "overview", title: "工作台首页", path: "/overview", icon: House, description: "一眼看清项目进度、关键数字和最近活动。", patterns: ["仪表盘", "数据卡", "活动列表"] },
  { id: "projects", title: "项目列表", path: "/projects", icon: Folders, description: "按状态浏览、筛选，打开单个项目。", patterns: ["列表 / 表格", "筛选", "批量选择"] },
  { id: "detail", title: "项目详情", path: "/projects/polaris", icon: BookOpen, description: "查看进度、任务和活动，处理项目操作。", patterns: ["详情页", "页签", "菜单"] },
  { id: "search", title: "全局搜索", path: "/search", icon: Search, description: "输入即过滤并展示建议，可直接进入结果。", patterns: ["搜索框", "即时结果", "无结果"] },
  { id: "create", title: "新建项目", path: "/projects/new", icon: PencilLine, description: "填写字段、选择优先级并完成提交。", patterns: ["表单校验", "下拉选择", "提交反馈"] },
  { id: "inbox", title: "消息中心", path: "/inbox", icon: Bell, description: "浏览最近通知，查看未读与消息详情。", patterns: ["通知", "未读状态", "批量已读"] },
  { id: "settings", title: "偏好设置", path: "/settings", icon: Settings, description: "管理消息、外观和访问权限。", patterns: ["分组列表", "开关", "确认对话框"] },
  { id: "profile", title: "个人资料", path: "/profile", icon: UserRound, description: "预览和编辑头像、昵称及自我介绍。", patterns: ["头像", "文件上传", "编辑保存"] },
  { id: "welcome", title: "欢迎与引导", path: "/welcome", icon: Sparkles, description: "介绍价值、分步引导和开始入口。", patterns: ["引导页", "步骤指示", "跳过"] },
  { id: "login", title: "登录", path: "/login", icon: DoorOpen, description: "体验账号登录、密码显示和恢复流程。", patterns: ["登录表单", "字段错误", "找回密码"] },
  { id: "checkout", title: "订阅确认", path: "/billing/checkout", icon: CreditCard, description: "切换计费周期、核对价格、确认模拟订单。", patterns: ["单选", "价格汇总", "支付确认"] },
  { id: "result", title: "操作结果", path: "/billing/result", icon: SquareChartGantt, description: "展示提交成功并引导回到工作台。", patterns: ["成功页", "结果反馈", "下一步"] },
]

export const sceneGroups: { title: string; description: string; ids: Scene[] }[] = [
  { title: "进入与账户", description: "从首次打开到管理个人偏好。", ids: ["welcome", "login", "profile", "settings"] },
  { title: "核心业务", description: "从发现内容到完成编辑和处理消息。", ids: ["overview", "projects", "detail", "search", "create", "inbox"] },
  { title: "交易与结果", description: "从核对订单到确认完成。", ids: ["checkout", "result"] },
]

export const previewStates: { id: PreviewState; name: string; text: string }[] = [
  { id: "default", name: "正常", text: "展示当前页面的完整示例。" },
  { id: "loading", name: "加载中", text: "用骨架保留内容结构和占位。" },
  { id: "empty", name: "空状态", text: "解释没有内容的原因，并给出下一步。" },
  { id: "error", name: "加载失败", text: "保留上下文并允许重试。" },
  { id: "offline", name: "离线", text: "明确网络状态并提供恢复动作。" },
  { id: "forbidden", name: "无权限", text: "说明当前访问受限，提供返回入口。" },
]

export type Project = { id: string; title: string; description: string; status: Status; progress: number; priority?: string; completedTasks?: string[]; icon: "layers" | "sparkles" | "shape"; color: "green" | "lilac" | "sand"; date: string }
export const initialProjects: Project[] = [
  { id: "polaris", title: "品牌官网改版", description: "统一品牌视觉与内容表达，完成桌面和移动端的新版体验。", status: "进行中", progress: 72, icon: "layers", color: "green", date: "12 月 12 日" },
  { id: "mobile", title: "移动端体验优化", description: "调整关键路径的导航、表单和手势反馈。", status: "进行中", progress: 46, icon: "sparkles", color: "lilac", date: "12 月 18 日" },
  { id: "system", title: "设计系统 v2.0", description: "整理基础令牌、组件变体和交互动效。", status: "已完成", progress: 100, icon: "shape", color: "sand", date: "12 月 01 日" },
  { id: "survey", title: "用户访谈计划", description: "记录研究问题、访谈节奏和招募标准。", status: "规划中", progress: 0, icon: "sparkles", color: "lilac", date: "12 月 22 日" },
]

export const notifications = [
  { id: "n1", title: "林乔更新了项目进度", detail: "品牌官网改版 · 10 分钟前", message: "林乔将「品牌官网改版」的进度更新到了 72%。", initials: "LQ", color: "green" },
  { id: "n2", title: "你收到一条新评论", detail: "移动端体验优化 · 1 小时前", message: "周一鸣在导航规范中提到了你，邀请你确认底部标签的顺序。", initials: "ZY", color: "lilac" },
  { id: "n3", title: "设计系统 v2.0 已完成", detail: "项目动态 · 昨天", message: "所有任务已完成，可以开始使用这批组件。", initials: "DS", color: "sand" },
]

export const projectIcons = { layers: Layers3, sparkles: Sparkles, shape: Shapes }

export const motions = [
  { id: "tab", name: "iOS 毛玻璃导航", duration: 320, easing: "cubic-bezier(.16,1,.3,1)", description: "点按滑动，按住横拖时跟手，松开后吸附并闪过一点星光。" },
  { id: "tab-scroll", name: "iOS 导航滚动缩放", duration: 220, easing: "cubic-bezier(.16,1,.3,1)", description: "内容向上滚时底栏轻收 6%，反向滚动时恢复。试着滚动示例内容。" },
  { id: "press", name: "按钮按压", duration: 120, easing: "cubic-bezier(.2,.7,.3,1)", description: "按下时轻微收缩，表面短暂提亮。" },
  { id: "fade", name: "内容切换", duration: 180, easing: "cubic-bezier(.2,.7,.3,1)", description: "新内容轻微淡入，从柔焦过渡到清晰。" },
  { id: "dialog", name: "桌面对话框", duration: 220, easing: "cubic-bezier(.2,.7,.3,1)", description: "磨砂面板轻微缩放进入，边缘掠过星光。" },
  { id: "sheet", name: "iOS 底部面板", duration: 280, easing: "cubic-bezier(.16,1,.3,1)", description: "磨砂面板从底部进入，边缘掠过星光。" },
  { id: "toast", name: "轻提示", duration: 220, easing: "cubic-bezier(.2,.7,.3,1)", description: "结果提示从边缘轻入，玻璃表面一闪即止。" },
  { id: "progress", name: "进度变化", duration: 420, easing: "cubic-bezier(.16,1,.3,1)", description: "在目标值变化时，进度条从当前值连续更新。" },
] as const
