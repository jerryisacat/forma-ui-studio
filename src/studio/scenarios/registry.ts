export type ScenarioCategory = "To B" | "To C"
export type ScenarioProfile = "b2b" | "b2c"
export type ScenarioKitId = "b2b-workspace"

export type ScenarioKitSpec = {
  id: ScenarioKitId
  category: ScenarioCategory
  profile: ScenarioProfile
  name: string
  description: string
  platforms: readonly ("desktop" | "ios")[]
  docPath: string
}

export const scenarioKits: readonly ScenarioKitSpec[] = [
  {
    id: "b2b-workspace",
    category: "To B",
    profile: "b2b",
    name: "Forma 协作工作台",
    description: "项目与任务协作、消息中心、偏好设置与订阅流程（12 个跨端场景）。",
    platforms: ["desktop", "ios"],
    docPath: "docs/scenarios/b2b-workspace.md",
  },
] as const
