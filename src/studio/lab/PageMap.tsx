import { ArrowUpRight, Map } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getScenarioKit, type ScenarioKitId } from "@/studio/scenarios/registry"

export function PageMap({
  kit,
  openScene,
}: {
  kit: ScenarioKitId
  openScene: (scene: string, kitId?: ScenarioKitId) => void
}) {
  const activeKit = getScenarioKit(kit)

  return <div className="lab-stack">
    <div className="map-toolbar">
      <div className="map-kit-meta">
        <span className="map-kit-badge">{activeKit.category}</span>
        <strong>{activeKit.name}</strong>
        <p>{activeKit.description}</p>
      </div>
      <Button variant="outline" size="sm" onClick={() => openScene(activeKit.defaultScene, kit)}>
        进入场景预览<ArrowUpRight size={15} />
      </Button>
    </div>

    {activeKit.groups.map((group) => <section className="map-group" key={`${kit}-${group.title}`}><div className="lab-section-heading"><h2>{group.title}</h2><p>{group.description}</p></div>
      <div className="map-grid" data-count={group.ids.length}>{group.ids.map((id) => {
        const scene = activeKit.scenes.find((item) => item.id === id)!
        const Icon = scene.icon
        return <button className="map-card" key={id} onClick={() => openScene(id, kit)}>
          <div className="map-card-top"><span className="lab-symbol"><Icon size={20} /></span><ArrowUpRight size={17} /></div>
          <div><h3>{scene.title}</h3><p>{scene.description}</p></div>
          <div className="tag-stack">{scene.patterns.map((pattern) => <span className="neutral-tag" key={pattern}>{pattern}</span>)}</div>
        </button>
      })}</div>
    </section>)}

    <section className="inventory-callout"><Map size={22} /><div><h2>按产品场景选用</h2><p>同一套潘通配色、背景质感与胶囊毛玻璃组件，分别通过 <code>data-profile="b2b"</code> 与 <code>data-profile="b2c"</code> 适配协作工作台、图文轻社区与幻灯片 Deck 展示。可在左侧「页面地图」下方随时切换其他场景。</p></div></section>
  </div>
}
