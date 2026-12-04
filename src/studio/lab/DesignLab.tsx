import type { ThemeId } from "@/design-system/tokens/themes"
import type { Scene, StudioPage } from "@/studio/mock/fixtures"
import { ComponentsLab } from "./ComponentsLab"
import { MotionLab } from "./MotionLab"
import { PageMap } from "./PageMap"
import { TokensLab } from "./TokensLab"

export default function DesignLab({ page, openScene, dark, palette, setPalette, notify, reduced, setReduced }: {
  page: Exclude<StudioPage, "preview">
  openScene: (scene: Scene) => void
  dark: boolean
  palette: ThemeId
  setPalette: (value: ThemeId) => void
  notify: (message: string) => void
  reduced: boolean
  setReduced: (next: boolean) => void
}) {
  switch (page) {
    case "map": return <PageMap openScene={openScene} />
    case "tokens": return <TokensLab dark={dark} palette={palette} setPalette={setPalette} notify={notify} />
    case "components": return <ComponentsLab notify={notify} />
    case "motion": return <MotionLab reduced={reduced} setReduced={setReduced} />
  }
}
