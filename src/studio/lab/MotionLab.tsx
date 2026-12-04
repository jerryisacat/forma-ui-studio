import { useEffect, useRef, useState, type CSSProperties } from "react"
import { Check, FolderOpen, Hand, Play, Plus, Send, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { GlassSparkles } from "@/design-system/patterns/glass-sparkles"
import { GlassTabBar, useTabBarScroll } from "@/design-system/patterns/glass-tab-bar"
import { motions, type MotionSpec } from "@/design-system/tokens/motion"
import { iosNav } from "@/studio/scenarios/b2b-workspace/manifest"
import { LabCard } from "./LabCard"

export function MotionLab({ reduced, setReduced }: { reduced: boolean; setReduced: (next: boolean) => void }) {
  const [selected, setSelected] = useState<MotionSpec>(motions[0])
  const [replay, setReplay] = useState(0)
  const [sampleTab, setSampleTab] = useState<(typeof iosNav)[number]["id"]>("overview")
  const sampleScroll = useRef<HTMLDivElement>(null)
  const { compact, onScroll, reset } = useTabBarScroll()
  const [slow, setSlow] = useState(false)
  const [systemReduced, setSystemReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = (event: MediaQueryListEvent) => setSystemReduced(event.matches)
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  const isReduced = reduced || systemReduced
  const duration = isReduced ? 0 : selected.duration * (slow ? 3 : 1)
  const navigationDemo = selected.id === "tab" || selected.id === "tab-scroll"
  const previewMotion = {
    "--replay-time": selected.id === "tab-scroll" ? undefined : duration + "ms",
    "--replay-ease": selected.easing,
    "--tab-slide-time": selected.id === "tab" ? duration + "ms" : undefined,
    "--tabbar-resize-time": selected.id === "tab-scroll" ? duration + "ms" : undefined,
  } as CSSProperties

  function play() {
    if (selected.id === "tab-scroll") {
      const content = sampleScroll.current
      content?.scrollTo({ top: compact ? 0 : content.scrollHeight, behavior: isReduced ? "auto" : "smooth" })
    } else if (selected.id === "tab") {
      const nextIndex = (iosNav.findIndex((item) => item.id === sampleTab) + 1) % iosNav.length
      setSampleTab(iosNav[nextIndex].id)
    } else {
      setReplay((count) => count + 1)
    }
  }

  return <div className="motion-grid">
    <div className="motion-list" aria-label="动效列表">{motions.map((motion) => <button key={motion.id} aria-pressed={selected.id === motion.id} onClick={() => {
      if (selected.id !== motion.id) {
        sampleScroll.current?.scrollTo(0, 0)
        reset()
      }
      setSelected(motion)
      setReplay(replay + 1)
    }}><span className="lab-symbol"><Sparkles size={17} /></span><span><strong>{motion.name}</strong><small>{motion.description}</small></span><code>{motion.duration} ms</code></button>)}</div>
    <LabCard title={selected.name} note={selected.description}>
      <div className="motion-stage" style={previewMotion}>
        {navigationDemo ? <div className="motion-phone-preview">
          <div className="motion-phone-scroll" ref={sampleScroll} onScroll={onScroll} role="region" aria-label="滚动内容示例" tabIndex={0}>
            <div aria-hidden="true" className="motion-phone-backdrop">
              <strong>{iosNav.find((item) => item.id === sampleTab)?.title}</strong><i /><i /><i /><i /><i />
            </div>
          </div>
          <GlassTabBar items={iosNav} activeId={sampleTab} onSelect={setSampleTab} compact={compact} unreadId="inbox" label="iOS 毛玻璃导航示例" />
        </div> : <div className={`motion-example example-${selected.id}`} key={selected.id + replay}>
          {selected.id === "press" ? <Button onClick={play}><Plus size={17} />新建项目</Button> :
            selected.id === "progress" ? <div className="motion-demo-progress"><div><span>项目进度</span><strong>72%</strong></div><div><i /></div></div> :
            selected.id === "toast" ? <div className="mock-toast glass-panel"><GlassSparkles /><Check size={20} /> 操作已完成</div> :
            selected.id === "send" ? <div className="motion-demo-send">
              <div className="motion-send-bubble">周末去美术馆拍光影！</div>
              <div className="motion-send-bar glass-panel">
                <span>给 白桃 发消息…</span>
                <button type="button" className="ds-send-circle is-visible" onClick={play} aria-label="重播发送动效">
                  <GlassSparkles />
                  <Send size={13} className="is-flying" />
                </button>
              </div>
            </div> :
            selected.id === "fade" ? <div className="motion-tile"><FolderOpen size={24} /><strong>最近项目</strong></div> :
            <div className="motion-tile glass-panel"><GlassSparkles /><strong>{selected.id === "dialog" ? "确认操作" : "排序与筛选"}</strong><p>查看浮层进入过渡。</p><div className="compact"><Button variant="outline" size="sm" onClick={play}>重播</Button><Button size="sm" onClick={play}>确定</Button></div></div>}
        </div>}
      </div>
      {selected.id === "tab" && <p className="motion-gesture-hint"><Hand size={14} />支持直接点按切换，也可按住选中胶囊左右拖动体验跟手吸附</p>}
      {selected.id === "tab-scroll" && <p className="motion-gesture-hint"><Hand size={14} />在上方手机示例区上下滚动，观察底部导航的 94% 缩放过渡</p>}
      {selected.id === "send" && <p className="motion-gesture-hint"><Hand size={14} />点击纸飞机或「重播动效」，开启「慢速预览」可细看 45° 起飞与气泡弹入节奏</p>}
      <div className="motion-actions"><Button onClick={play}><Play size={15} />重播动效</Button><label><Switch checked={slow} onCheckedChange={setSlow} />慢速预览</label><label><Switch checked={isReduced} disabled={systemReduced} onCheckedChange={setReduced} />减少动态效果</label></div>
      <div className="motion-spec"><code>{duration} ms</code><code>{selected.easing}</code></div>
    </LabCard>
  </div>
}
