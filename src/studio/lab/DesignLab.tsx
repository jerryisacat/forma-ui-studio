import type { ThemeId } from "@/design-system/tokens/themes"
import type { ScenarioKitId } from "@/studio/scenarios/registry"
import type { StudioPage } from "@/studio/studio-nav"
import { ComponentsLab } from "./ComponentsLab"
import { MotionLab } from "./MotionLab"
import { PageMap } from "./PageMap"
import { TokensLab } from "./TokensLab"

export default function DesignLab({ page, kit, setKit, openScene, dark, palette, setPalette, notify, reduced, setReduced }: {
  page: Exclude<StudioPage, "preview">
  kit: ScenarioKitId
  setKit: (kit: ScenarioKitId) => void
  openScene: (scene: string, kitId?: ScenarioKitId) => void
  dark: boolean
  palette: ThemeId
  setPalette: (value: ThemeId) => void
  notify: (message: string) => void
  reduced: boolean
  setReduced: (next: boolean) => void
}) {
  switch (page) {
    case "map": return <PageMap kit={kit} setKit={setKit} openScene={openScene} />
    case "tokens": return <TokensLab dark={dark} palette={palette} setPalette={setPalette} notify={notify} />
    case "components": return <ComponentsLab notify={notify} />
    case "motion": return <MotionLab reduced={reduced} setReduced={setReduced} />
  }
}
