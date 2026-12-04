import { Activity, ListTree, PanelTop, Shapes, SlidersHorizontal } from "lucide-react"

export const studioNav = [
  { id: "preview", title: "场景预览", icon: PanelTop },
  { id: "map", title: "页面地图", icon: ListTree },
  { id: "tokens", title: "基础规范", icon: SlidersHorizontal },
  { id: "components", title: "组件库", icon: Shapes },
  { id: "motion", title: "交互动效", icon: Activity },
] as const

export type StudioPage = (typeof studioNav)[number]["id"]
export type PreviewState = "default" | "loading" | "empty" | "error" | "offline" | "forbidden"
export type Platform = "desktop" | "ios"

export const previewStates: { id: PreviewState; name: string; text: string }[] = [
  { id: "default", name: "正常", text: "展示当前页面的完整示例。" },
  { id: "loading", name: "加载中", text: "用骨架保留内容结构和占位。" },
  { id: "empty", name: "空状态", text: "解释没有内容的原因，并给出下一步。" },
  { id: "error", name: "加载失败", text: "保留上下文并允许重试。" },
  { id: "offline", name: "离线", text: "明确网络状态并提供恢复动作。" },
  { id: "forbidden", name: "无权限", text: "说明当前访问受限，提供返回入口。" },
]
