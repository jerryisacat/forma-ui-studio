import { useCallback, useRef, useState, type CSSProperties, type PointerEvent, type UIEvent } from "react"
import type { LucideIcon } from "lucide-react"
import { GlassSparkles } from "./glass-sparkles"

export type TabItem<T> = { id: T; title: string; icon: LucideIcon }
type Gesture = {
  pointerId: number
  startX: number
  startIndex: number
  tabWidth: number
  dragging: boolean
}

const SCROLL_THRESHOLD = 10

export function useTabBarScroll() {
  const [compact, setCompact] = useState(false)
  const scroll = useRef({ top: 0, travel: 0 })

  const reset = useCallback(() => {
    scroll.current = { top: 0, travel: 0 }
    setCompact(false)
  }, [])

  function onScroll(event: UIEvent<HTMLDivElement>) {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget
    // Clamp iOS overscroll so rubber-band bounce does not reverse the animation.
    const top = Math.max(0, Math.min(scrollTop, scrollHeight - clientHeight))
    const current = scroll.current
    const delta = top - current.top
    current.top = top

    if (top <= 1) {
      current.travel = 0
      if (compact) setCompact(false)
      return
    }
    if (delta === 0) return

    if (Math.sign(current.travel) !== Math.sign(delta)) current.travel = 0
    current.travel += delta
    if (Math.abs(current.travel) >= SCROLL_THRESHOLD) {
      const nextCompact = current.travel > 0
      current.travel = 0
      if (nextCompact !== compact) setCompact(nextCompact)
    }
  }

  return { compact, onScroll, reset }
}

export function GlassTabBar<T extends string>({ items, activeId, onSelect, unreadId, compact = false, label = "App 标签栏" }: {
  items: readonly TabItem<T>[]
  activeId?: T
  onSelect: (id: T) => void
  unreadId?: T
  compact?: boolean
  label?: string
}) {
  const track = useRef<HTMLDivElement>(null)
  const gesture = useRef<Gesture | null>(null)
  const skipPointerClick = useRef(false)
  const [press, setPress] = useState<{ position: number; dragging: boolean } | null>(null)
  const selected = items.findIndex((item) => item.id === activeId)
  const position = press?.position ?? selected
  const previewIndex = Math.round(position)

  function start(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (!event.isPrimary || event.button !== 0 || !track.current) return
    skipPointerClick.current = false
    gesture.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startIndex: index,
      tabWidth: track.current.getBoundingClientRect().width / items.length,
      dragging: false,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setPress({ position: selected >= 0 ? selected : index, dragging: false })
  }

  function getPosition(current: Gesture, clientX: number) {
    const offset = (clientX - current.startX) / current.tabWidth
    return Math.max(0, Math.min(items.length - 1, current.startIndex + offset))
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const current = gesture.current
    if (!current || current.pointerId !== event.pointerId) return
    if (!current.dragging && Math.abs(event.clientX - current.startX) < 6) return
    current.dragging = true
    setPress({ position: getPosition(current, event.clientX), dragging: true })
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    const current = gesture.current
    if (!current || current.pointerId !== event.pointerId) return
    gesture.current = null
    setPress(null)
    if (!current.dragging) return

    // Pointer capture can dispatch a click to the original button after a drag.
    skipPointerClick.current = true
    onSelect(items[Math.round(getPosition(current, event.clientX))].id)
  }

  function cancel(event: PointerEvent<HTMLDivElement>) {
    if (gesture.current?.pointerId !== event.pointerId) return
    gesture.current = null
    setPress(null)
  }

  return <nav className="product-tabbar" aria-label={label} data-compact={compact}>
    <div ref={track} className="glass-tab-track"
      style={{ "--tab-count": items.length, "--tab-position": Math.max(0, position) } as CSSProperties}
      data-gesture={press?.dragging ? "dragging" : press ? "pressing" : "rest"}
      onPointerMove={move} onPointerUp={finish} onPointerCancel={cancel} onLostPointerCapture={cancel}>
      <span className="glass-tab-lens" data-visible={position >= 0} aria-hidden="true">
        <span className="glass-tab-reflection"><GlassSparkles key={activeId} /></span>
      </span>
      {items.map(({ id, title, icon: Icon }, index) =>
        <button key={id} type="button" aria-current={activeId === id ? "page" : undefined}
          data-highlighted={index === previewIndex} onPointerDown={(event) => start(event, index)}
          onClick={(event) => {
            if (event.detail > 0 && skipPointerClick.current) {
              skipPointerClick.current = false
              return
            }
            onSelect(id)
          }}>
          <span><Icon size={18} />{unreadId === id && <i className="unread-dot" />}</span>{title}
        </button>)}
    </div>
  </nav>
}
