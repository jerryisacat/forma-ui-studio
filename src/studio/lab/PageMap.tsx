import { ArrowUpRight, Map } from "lucide-react"
import { getScenarioKit, scenarioKits, type ScenarioKitId } from "@/studio/scenarios/registry"

export function PageMap({
  kit,
  setKit,
  openScene,
}: {
  kit: ScenarioKitId
  setKit: (kit: ScenarioKitId) => void
  openScene: (scene: string, kitId?: ScenarioKitId) => void
}) {
  const activeKit = getScenarioKit(kit)

  return <div className="lab-stack">
    <div className="map-toolbar">
      <div className="kit-switch" role="group" aria-label="切换场景套件">
        {scenarioKits.map((item) => <button key={item.id} type="button" aria-pressed={kit === item.id} onClick={() => setKit(item.id)}>
          {item.shortLabel}
        </button>)}
      </div>
      <p>{activeKit.description}</p>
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

    <section className="inventory-callout"><Map size={22} /><div><h2>按产品场景选用</h2><p>同一套潘通配色、背景质感与胶囊毛玻璃组件，分别通过 <code>data-profile="b2b"</code> 与 <code>data-profile="b2c"</code> 适配协作工作台与图文轻社区。可随时按需扩展更多产品场景套件。</p></div></section>
  </div>
}
