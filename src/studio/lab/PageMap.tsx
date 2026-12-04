import { ArrowUpRight, Map } from "lucide-react"
import { sceneGroups, scenes, type Scene } from "@/studio/scenarios/b2b-workspace/manifest"

export function PageMap({ openScene }: { openScene: (scene: Scene) => void }) {
  return <div className="lab-stack">
    {sceneGroups.map((group) => <section className="map-group" key={group.title}><div className="lab-section-heading"><h2>{group.title}</h2><p>{group.description}</p></div>
      <div className="map-grid" data-count={group.ids.length}>{group.ids.map((id) => {
        const scene = scenes.find((item) => item.id === id)!
        const Icon = scene.icon
        return <button className="map-card" key={id} onClick={() => openScene(id)}>
          <div className="map-card-top"><span className="lab-symbol"><Icon size={20} /></span><ArrowUpRight size={17} /></div>
          <div><h3>{scene.title}</h3><p>{scene.description}</p></div>
          <div className="tag-stack">{scene.patterns.map((pattern) => <span className="neutral-tag" key={pattern}>{pattern}</span>)}</div>
        </button>
      })}</div>
    </section>)}
    <section className="inventory-callout"><Map size={22} /><div><h2>按产品场景选用</h2><p>内容型产品可补充发布、收藏、分享和评论。交易型产品可补充购物车、订单、退款和售后。涉及系统能力时，再验收相机、定位、通知、文件和权限恢复流程。</p></div></section>
  </div>
}
