import type { ProjectIconName, ProjectTone, StatusLabel } from "@/design-system/patterns/brand"

export const projectTasks = [
  "统一页面信息架构",
  "完成首页视觉验收",
  "检查移动端关键流程",
  "确认深浅色与动效规范",
] as const

export type Project = {
  id: string
  title: string
  description: string
  status: StatusLabel
  progress: number
  priority?: string
  completedTasks?: string[]
  icon: ProjectIconName
  color: ProjectTone
  date: string
}

export const initialProjects: Project[] = [
  { id: "polaris", title: "品牌官网改版", description: "统一品牌视觉与内容表达，完成桌面和移动端的新版体验。", status: "进行中", progress: 75, completedTasks: projectTasks.slice(0, 3), icon: "layers", color: "green", date: "12 月 12 日" },
  { id: "mobile", title: "移动端体验优化", description: "调整关键路径的导航、表单和手势反馈。", status: "进行中", progress: 50, completedTasks: projectTasks.slice(0, 2), icon: "sparkles", color: "lilac", date: "12 月 18 日" },
  { id: "system", title: "设计系统 v2.0", description: "整理基础令牌、组件变体和交互动效。", status: "已完成", progress: 100, completedTasks: [...projectTasks], icon: "shape", color: "sand", date: "12 月 01 日" },
  { id: "survey", title: "用户访谈计划", description: "记录研究问题、访谈节奏和招募标准。", status: "规划中", progress: 0, completedTasks: [], icon: "sparkles", color: "lilac", date: "12 月 22 日" },
]

export const notifications = [
  { id: "n1", title: "林乔更新了项目进度", detail: "品牌官网改版 · 10 分钟前", message: "林乔将「品牌官网改版」的进度更新到了 75%。", initials: "LQ", color: "green" },
  { id: "n2", title: "你收到一条新评论", detail: "移动端体验优化 · 1 小时前", message: "周一鸣在导航规范中提到了你，邀请你确认底部标签的顺序。", initials: "ZY", color: "lilac" },
  { id: "n3", title: "设计系统 v2.0 已完成", detail: "项目动态 · 昨天", message: "所有任务已完成，可以开始使用这批组件。", initials: "DS", color: "sand" },
]
