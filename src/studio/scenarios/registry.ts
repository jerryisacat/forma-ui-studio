import type { LucideIcon } from "lucide-react"
import { sceneGroups as b2bGroups, scenes as b2bScenes } from "./b2b-workspace/manifest"
import { socialSceneGroups as b2cGroups, socialScenes as b2cScenes } from "./b2c-social/manifest"
import { deckSceneGroups, deckScenes } from "./deck-studio/manifest"

export type ScenarioCategory = "To B" | "To C" | "演示"
export type ScenarioProfile = "b2b" | "b2c"
export type ScenarioKitId = "b2b-workspace" | "b2c-social" | "deck-studio"

export type GenericSceneInfo = {
  id: string
  title: string
  path: string
  icon: LucideIcon
  description: string
  patterns: string[]
}

export type GenericSceneGroup = {
  title: string
  description: string
  ids: string[]
}

export type ScenarioKitSpec = {
  id: ScenarioKitId
  category: ScenarioCategory
  profile: ScenarioProfile
  name: string
  shortLabel: string
  defaultScene: string
  description: string
  platforms: readonly ("desktop" | "ios")[]
  docPath: string
  scenes: GenericSceneInfo[]
  groups: GenericSceneGroup[]
}

export const scenarioKits: readonly ScenarioKitSpec[] = [
  {
    id: "b2b-workspace",
    category: "To B",
    profile: "b2b",
    name: "Forma 协作工作台",
    shortLabel: "To B · Forma",
    defaultScene: "overview",
    description: "项目与任务协作、消息中心、偏好设置与订阅流程（12 个跨端场景）。",
    platforms: ["desktop", "ios"],
    docPath: "docs/scenarios/b2b-workspace.md",
    scenes: b2bScenes,
    groups: b2bGroups,
  },
  {
    id: "b2c-social",
    category: "To C",
    profile: "b2c",
    name: "Luma 轻圈",
    shortLabel: "To C · Luma 轻圈",
    defaultScene: "feed",
    description: "图文轻社区信息流、多图评论详情、发现广场、轻发布、互动通知、私信聊天与个人主页（8 个跨端场景）。",
    platforms: ["desktop", "ios"],
    docPath: "docs/scenarios/b2c-social.md",
    scenes: b2cScenes,
    groups: b2cGroups,
  },
  {
    id: "deck-studio",
    category: "演示",
    profile: "b2b",
    name: "Deck 幻灯片提案",
    shortLabel: "Deck · 幻灯片",
    defaultScene: "cover",
    description: "基于页码、标题、正文、列表、引用块、插入图片与数据指标块拼装的跨端幻灯片展示场景（5 个页面）。",
    platforms: ["desktop", "ios"],
    docPath: "docs/scenarios/deck-studio.md",
    scenes: deckScenes,
    groups: deckSceneGroups,
  },
] as const

export function getScenarioKit(kitId: ScenarioKitId): ScenarioKitSpec {
  return scenarioKits.find((item) => item.id === kitId) ?? scenarioKits[0]
}
