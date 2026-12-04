import {
  Bell, BookOpen, CreditCard, DoorOpen, Folder, Folders, House, PencilLine, Search, Settings,
  Sparkles, SquareChartGantt, UserRound, type LucideIcon,
} from "lucide-react"

export type Scene = "welcome" | "login" | "overview" | "projects" | "detail" | "search" | "create" | "inbox" | "settings" | "profile" | "checkout" | "result"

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

export type SceneInfo = { id: Scene; title: string; path: string; icon: LucideIcon; description: string; patterns: string[] }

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
