import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react"
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

/* ============================================================================
 * Shared Types & Helpers
 * ============================================================================ */

export type SwipeCardSurface = "glass" | "tinted" | "accent" | "solid"

export interface SwipeCardData {
  id: string
  eyebrow?: string
  title: string
  description?: string
  badge?: string
  metric?: string
  metricLabel?: string
  footer?: string
  surface?: SwipeCardSurface
  media?: ReactNode
}

function padTwo(value: number) {
  return String(Math.max(0, value)).padStart(2, "0")
}

function chunkItems<T>(items: readonly T[], size: number): T[][] {
  const safeSize = Math.max(1, size)
  const pages: T[][] = []
  for (let i = 0; i < items.length; i += safeSize) {
    pages.push(items.slice(i, i + safeSize))
  }
  return pages
}

function useControllableIndex(
  total: number,
  activeIndex?: number,
  defaultIndex = 0,
  onIndexChange?: (index: number) => void,
) {
  const isControlled = activeIndex !== undefined
  const [internal, setInternal] = useState(() =>
    Math.min(Math.max(0, defaultIndex), Math.max(0, total - 1)),
  )

  const current = Math.min(
    Math.max(0, isControlled ? activeIndex : internal),
    Math.max(0, total - 1),
  )

  const goTo = useCallback(
    (nextIndex: number) => {
      const clamped = Math.min(Math.max(0, nextIndex), Math.max(0, total - 1))
      if (clamped === current) return
      if (!isControlled) setInternal(clamped)
      onIndexChange?.(clamped)
    },
    [current, isControlled, onIndexChange, total],
  )

  const goPrev = useCallback(() => goTo(current - 1), [current, goTo])
  const goNext = useCallback(() => goTo(current + 1), [current, goTo])

  return { current, goTo, goPrev, goNext }
}

interface UseSwipeDragOptions {
  axis: "x" | "y"
  current: number
  total: number
  onPrev: () => void
  onNext: () => void
}

function useSwipeDrag({ axis, current, total, onPrev, onNext }: UseSwipeDragOptions) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dragOffset, setDragOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const gestureRef = useRef<{
    pointerId: number
    startCoord: number
    startTime: number
    moved: boolean
    captured: boolean
  } | null>(null)
  const suppressClickRef = useRef(false)

  const getCoord = (e: PointerEvent<HTMLDivElement>) =>
    axis === "x" ? e.clientX : e.clientY

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || total <= 1) return
    const target = e.target as HTMLElement | null
    if (target?.closest('a, input, textarea, select, [data-no-swipe="true"]')) {
      return
    }
    const interactiveBtn = target?.closest('button, [role="button"]')
    if (interactiveBtn && interactiveBtn.getAttribute("data-slot") !== "swipe-card") {
      return
    }
    suppressClickRef.current = false
    gestureRef.current = {
      pointerId: e.pointerId,
      startCoord: getCoord(e),
      startTime: performance.now(),
      moved: false,
      captured: false,
    }
    setDragging(true)
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = gestureRef.current
    if (!g || e.pointerId !== g.pointerId) return

    let delta = getCoord(e) - g.startCoord
    if (!g.moved && Math.abs(delta) > 6) {
      g.moved = true
      if (!g.captured) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId)
          g.captured = true
        } catch {
          // Ignore capture failures on synthetic events
        }
      }
    }

    if (!g.moved) return

    // Apply elastic resistance at first and last edges
    const atStart = current === 0 && delta > 0
    const atEnd = current >= total - 1 && delta < 0
    if (atStart || atEnd) {
      delta *= 0.28
    }

    setDragOffset(delta)
  }

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    const g = gestureRef.current
    if (!g || e.pointerId !== g.pointerId) return
    gestureRef.current = null

    if (g.captured) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId)
      } catch {
        // Ignore
      }
    }

    const rawDelta = getCoord(e) - g.startCoord
    const elapsed = Math.max(1, performance.now() - g.startTime)
    const velocity = Math.abs(rawDelta) / elapsed
    const rect = containerRef.current?.getBoundingClientRect()
    const size = axis === "x" ? (rect?.width ?? 320) : (rect?.height ?? 260)
    const distanceThreshold = Math.max(40, size * 0.18)

    if (g.moved) {
      suppressClickRef.current = true
      window.setTimeout(() => {
        suppressClickRef.current = false
      }, 140)

      const passed = Math.abs(rawDelta) >= distanceThreshold || (velocity > 0.35 && Math.abs(rawDelta) > 16)
      if (passed) {
        if (rawDelta < 0 && current < total - 1) {
          onNext()
        } else if (rawDelta > 0 && current > 0) {
          onPrev()
        }
      }
    }

    setDragging(false)
    setDragOffset(0)
  }

  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      e.preventDefault()
      e.stopPropagation()
      suppressClickRef.current = false
    }
  }

  return {
    containerRef,
    dragOffset,
    dragging,
    bind: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      onClickCapture,
    },
  }
}

/* ============================================================================
 * 1. Shared Card Primitive & Capsule Pager
 * ============================================================================ */

export interface SwipeCardProps {
  item: SwipeCardData
  compact?: boolean
  landscape?: boolean
  onSelect?: (item: SwipeCardData) => void
  className?: string
  children?: ReactNode
}

export function SwipeCard({
  item,
  compact = false,
  landscape = false,
  onSelect,
  className,
  children,
}: SwipeCardProps) {
  const surface = item.surface ?? "glass"
  const interactive = Boolean(onSelect)

  return (
    <article
      className={cn(
        "ds-swipe-card",
        `is-surface-${surface}`,
        compact && "is-compact",
        landscape && "is-landscape",
        interactive && "is-interactive",
        className,
      )}
      data-slot="swipe-card"
      onClick={interactive ? () => onSelect?.(item) : undefined}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onSelect?.(item)
              }
            }
          : undefined
      }
    >
      {children ?? (
        <>
          {landscape && item.media && (
            <div className="ds-swipe-card-media">{item.media}</div>
          )}
          <div className="ds-swipe-card-body">
            {(item.eyebrow || item.badge) && (
              <div className="ds-swipe-card-head">
                {item.eyebrow && <span className="ds-swipe-card-eyebrow">{item.eyebrow}</span>}
                {item.badge && <span className="ds-swipe-card-badge">{item.badge}</span>}
              </div>
            )}
            <div className="ds-swipe-card-copy">
              <h3 className="ds-swipe-card-title">{item.title}</h3>
              {item.description && <p className="ds-swipe-card-desc">{item.description}</p>}
            </div>
            {!landscape && item.media && (
              <div className="ds-swipe-card-media-inline">{item.media}</div>
            )}
            {(item.metric || item.footer) && (
              <div className="ds-swipe-card-foot">
                {item.metric ? (
                  <div className="ds-swipe-card-metric">
                    <strong>{item.metric}</strong>
                    {item.metricLabel && <span>{item.metricLabel}</span>}
                  </div>
                ) : (
                  <span />
                )}
                {item.footer && <span className="ds-swipe-card-footer-note">{item.footer}</span>}
              </div>
            )}
          </div>
        </>
      )}
    </article>
  )
}

interface SwipePagerProps {
  axis?: "x" | "y"
  current: number
  total: number
  onPrev: () => void
  onNext: () => void
  onSelect: (index: number) => void
  label?: string
  className?: string
}

function SwipePager({
  axis = "x",
  current,
  total,
  onPrev,
  onNext,
  onSelect,
  label = "卡片翻页控制",
  className,
}: SwipePagerProps) {
  const isVertical = axis === "y"
  const isFirst = current <= 0
  const isLast = current >= total - 1

  return (
    <div
      className={cn("ds-swipe-pager", isVertical && "is-vertical", className)}
      role="toolbar"
      aria-label={label}
      data-slot="swipe-pager"
    >
      <button
        type="button"
        className="ds-swipe-ctrl-btn"
        onClick={onPrev}
        disabled={isFirst}
        aria-label={isVertical ? "上一张" : "上一页"}
      >
        {isVertical ? <ChevronUp size={15} /> : <ChevronLeft size={15} />}
      </button>

      <div className={cn("ds-swipe-dots", isVertical && "is-vertical")} role="tablist" aria-label="页码圆点">
        {Array.from({ length: total }, (_, idx) => {
          const active = idx === current
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`跳到第 ${idx + 1} 项`}
              className="ds-swipe-dot"
              onClick={() => onSelect(idx)}
            />
          )
        })}
      </div>

      <span className="ds-swipe-counter" aria-label={`第 ${current + 1} 项，共 ${total} 项`}>
        <strong>{padTwo(current + 1)}</strong>
        <i aria-hidden="true">/</i>
        <span>{padTwo(total)}</span>
      </span>

      <button
        type="button"
        className="ds-swipe-ctrl-btn"
        onClick={onNext}
        disabled={isLast}
        aria-label={isVertical ? "下一张" : "下一页"}
      >
        {isVertical ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
      </button>
    </div>
  )
}

/* ============================================================================
 * 2. Common Props for Swipe Collections
 * ============================================================================ */

export interface SwipeCollectionBaseProps {
  items: readonly SwipeCardData[]
  activeIndex?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  onSelectItem?: (item: SwipeCardData, index: number) => void
  renderItem?: (item: SwipeCardData, index: number, isActive: boolean) => ReactNode
  className?: string
  "aria-label"?: string
}

/* ============================================================================
 * 3. VerticalSwipeCards (上下滑动卡片)
 * ============================================================================ */

export interface VerticalSwipeCardsProps extends SwipeCollectionBaseProps {
  variant?: "stack" | "reel"
}

export function VerticalSwipeCards({
  items,
  variant = "stack",
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  onSelectItem,
  renderItem,
  className,
  "aria-label": ariaLabel = "上下滑动卡片组",
}: VerticalSwipeCardsProps) {
  const total = items.length
  const { current, goTo, goPrev, goNext } = useControllableIndex(
    total,
    activeIndex,
    defaultIndex,
    onIndexChange,
  )
  const { containerRef, dragOffset, dragging, bind } = useSwipeDrag({
    axis: "y",
    current,
    total,
    onPrev: goPrev,
    onNext: goNext,
  })

  if (total === 0) return null

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      goNext()
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      goPrev()
    } else if (e.key === "Home") {
      e.preventDefault()
      goTo(0)
    } else if (e.key === "End") {
      e.preventDefault()
      goTo(total - 1)
    }
  }

  return (
    <div
      className={cn("ds-swipe-deck is-vertical-layout", className)}
      role="region"
      aria-roledescription="上下滑动卡片"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      data-slot="vertical-swipe-cards"
    >
      <div
        ref={containerRef}
        className={cn(
          "ds-swipe-stage is-axis-y",
          `is-variant-${variant}`,
          dragging && "is-dragging",
        )}
        {...bind}
      >
        {variant === "reel" ? (
          <div
            className="ds-swipe-reel-track"
            style={
              {
                "--swipe-index": current,
                "--swipe-drag": `${dragOffset}px`,
              } as CSSProperties
            }
          >
            {items.map((item, idx) => (
              <div key={item.id} className="ds-swipe-reel-slide">
                {renderItem ? (
                  renderItem(item, idx, idx === current)
                ) : (
                  <SwipeCard
                    item={item}
                    onSelect={onSelectItem ? (it) => onSelectItem(it, idx) : undefined}
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="ds-swipe-stack-stage is-vertical">
            {items.map((item, idx) => {
              const offset = idx - current
              const isActive = offset === 0
              if (offset < -1 || offset > 2) return null

              let style: CSSProperties
              if (offset < 0) {
                style = {
                  transform: "translate3d(0, -108%, 0) scale(0.96)",
                  opacity: 0,
                  zIndex: 4,
                  pointerEvents: "none",
                }
              } else if (isActive) {
                style = {
                  transform: `translate3d(0, ${dragOffset}px, 0) scale(1)`,
                  opacity: 1,
                  zIndex: 3,
                }
              } else {
                const pull = Math.min(1, Math.max(0, -dragOffset / 160))
                const translateY = offset * 14 - pull * 14
                const scale = 1 - offset * 0.045 + pull * 0.045
                style = {
                  transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                  opacity: offset === 1 ? 0.92 : 0.72,
                  zIndex: 3 - offset,
                  pointerEvents: "none",
                }
              }

              return (
                <div
                  key={item.id}
                  className={cn("ds-swipe-stack-item", isActive && "is-active")}
                  style={style}
                  aria-hidden={!isActive}
                >
                  {renderItem ? (
                    renderItem(item, idx, isActive)
                  ) : (
                    <SwipeCard
                      item={item}
                      onSelect={onSelectItem && isActive ? (it) => onSelectItem(it, idx) : undefined}
                    />
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      <SwipePager
        axis="y"
        current={current}
        total={total}
        onPrev={goPrev}
        onNext={goNext}
        onSelect={goTo}
        label="上下翻页控制"
      />
    </div>
  )
}

/* ============================================================================
 * 4. HorizontalSwipeCards (左右滑动卡片)
 * ============================================================================ */

export interface HorizontalSwipeCardsProps extends SwipeCollectionBaseProps {
  variant?: "peek" | "stack"
}

export function HorizontalSwipeCards({
  items,
  variant = "peek",
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  onSelectItem,
  renderItem,
  className,
  "aria-label": ariaLabel = "左右滑动卡片组",
}: HorizontalSwipeCardsProps) {
  const total = items.length
  const { current, goTo, goPrev, goNext } = useControllableIndex(
    total,
    activeIndex,
    defaultIndex,
    onIndexChange,
  )
  const { containerRef, dragOffset, dragging, bind } = useSwipeDrag({
    axis: "x",
    current,
    total,
    onPrev: goPrev,
    onNext: goNext,
  })

  if (total === 0) return null

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      goNext()
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      goPrev()
    } else if (e.key === "Home") {
      e.preventDefault()
      goTo(0)
    } else if (e.key === "End") {
      e.preventDefault()
      goTo(total - 1)
    }
  }

  return (
    <div
      className={cn("ds-swipe-deck", className)}
      role="region"
      aria-roledescription="左右滑动卡片"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      data-slot="horizontal-swipe-cards"
    >
      <div
        ref={containerRef}
        className={cn(
          "ds-swipe-stage is-axis-x",
          `is-variant-${variant}`,
          dragging && "is-dragging",
        )}
        {...bind}
      >
        {variant === "peek" ? (
          <div
            className="ds-swipe-peek-track"
            data-last={total > 1 && current === total - 1 ? "true" : undefined}
            style={
              {
                "--swipe-index": current,
                "--swipe-drag": `${dragOffset}px`,
              } as CSSProperties
            }
          >
            {items.map((item, idx) => {
              const isActive = idx === current
              return (
                <div
                  key={item.id}
                  className={cn("ds-swipe-peek-slide", isActive && "is-active")}
                >
                  {renderItem ? (
                    renderItem(item, idx, isActive)
                  ) : (
                    <SwipeCard
                      item={item}
                      onSelect={onSelectItem ? (it) => onSelectItem(it, idx) : undefined}
                    />
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <div className="ds-swipe-stack-stage is-horizontal">
            {items.map((item, idx) => {
              const offset = idx - current
              const isActive = offset === 0
              if (offset < -1 || offset > 2) return null

              let style: CSSProperties
              if (offset < 0) {
                style = {
                  transform: "translate3d(-108%, 0, 0) rotate(-4deg) scale(0.95)",
                  opacity: 0,
                  zIndex: 4,
                  pointerEvents: "none",
                }
              } else if (isActive) {
                const tilt = Math.max(-5, Math.min(5, dragOffset * 0.025))
                style = {
                  transform: `translate3d(${dragOffset}px, 0, 0) rotate(${tilt}deg) scale(1)`,
                  opacity: 1,
                  zIndex: 3,
                }
              } else {
                const pull = Math.min(1, Math.max(0, -dragOffset / 160))
                const translateX = offset * 14 - pull * 14
                const scale = 1 - offset * 0.045 + pull * 0.045
                style = {
                  transform: `translate3d(${translateX}px, 0, 0) scale(${scale})`,
                  opacity: offset === 1 ? 0.92 : 0.72,
                  zIndex: 3 - offset,
                  pointerEvents: "none",
                }
              }

              return (
                <div
                  key={item.id}
                  className={cn("ds-swipe-stack-item", isActive && "is-active")}
                  style={style}
                  aria-hidden={!isActive}
                >
                  {renderItem ? (
                    renderItem(item, idx, isActive)
                  ) : (
                    <SwipeCard
                      item={item}
                      onSelect={onSelectItem && isActive ? (it) => onSelectItem(it, idx) : undefined}
                    />
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      <SwipePager
        axis="x"
        current={current}
        total={total}
        onPrev={goPrev}
        onNext={goNext}
        onSelect={goTo}
        label="左右翻页控制"
      />
    </div>
  )
}

/* ============================================================================
 * 5. LandscapeSwipeCards (横屏滑动卡片)
 * ============================================================================ */

export interface LandscapeSwipeCardsProps extends SwipeCollectionBaseProps {
  aspect?: "16:9" | "21:9"
}

export function LandscapeSwipeCards({
  items,
  aspect = "16:9",
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  onSelectItem,
  renderItem,
  className,
  "aria-label": ariaLabel = "横屏滑动卡片组",
}: LandscapeSwipeCardsProps) {
  const total = items.length
  const { current, goTo, goPrev, goNext } = useControllableIndex(
    total,
    activeIndex,
    defaultIndex,
    onIndexChange,
  )
  const { containerRef, dragOffset, dragging, bind } = useSwipeDrag({
    axis: "x",
    current,
    total,
    onPrev: goPrev,
    onNext: goNext,
  })

  if (total === 0) return null

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      goNext()
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      goPrev()
    } else if (e.key === "Home") {
      e.preventDefault()
      goTo(0)
    } else if (e.key === "End") {
      e.preventDefault()
      goTo(total - 1)
    }
  }

  return (
    <div
      className={cn("ds-swipe-deck is-landscape-deck", className)}
      role="region"
      aria-roledescription="横屏滑动卡片"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      data-slot="landscape-swipe-cards"
    >
      <div
        ref={containerRef}
        className={cn(
          "ds-swipe-stage is-axis-x is-landscape-stage",
          `is-aspect-${aspect.replace(":", "-")}`,
          dragging && "is-dragging",
        )}
        {...bind}
      >
        <div
          className="ds-swipe-page-track"
          style={
            {
              "--swipe-index": current,
              "--swipe-drag": `${dragOffset}px`,
            } as CSSProperties
          }
        >
          {items.map((item, idx) => (
            <div key={item.id} className="ds-swipe-full-slide">
              {renderItem ? (
                renderItem(item, idx, idx === current)
              ) : (
                <SwipeCard
                  item={item}
                  landscape
                  onSelect={onSelectItem ? (it) => onSelectItem(it, idx) : undefined}
                />
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          className="ds-swipe-float-arrow is-prev"
          onClick={goPrev}
          disabled={current <= 0}
          aria-label="上一张横屏卡片"
        >
          <ChevronLeft size={17} />
        </button>
        <button
          type="button"
          className="ds-swipe-float-arrow is-next"
          onClick={goNext}
          disabled={current >= total - 1}
          aria-label="下一张横屏卡片"
        >
          <ChevronRight size={17} />
        </button>
      </div>

      <SwipePager
        axis="x"
        current={current}
        total={total}
        onPrev={goPrev}
        onNext={goNext}
        onSelect={goTo}
        label="横屏卡片翻页控制"
      />
    </div>
  )
}

/* ============================================================================
 * 6. Shared Paged Grid Engine for 2x1 & 2x2 Swipe Cards
 * ============================================================================ */

interface PagedGridSwipeCardsProps extends SwipeCollectionBaseProps {
  layout: "2x1" | "2x2"
  slotName: string
}

function PagedGridSwipeCards({
  items,
  layout,
  slotName,
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  onSelectItem,
  renderItem,
  className,
  "aria-label": ariaLabel,
}: PagedGridSwipeCardsProps) {
  const perPage = layout === "2x2" ? 4 : 2
  const pages = chunkItems(items, perPage)
  const totalPages = pages.length

  const { current, goTo, goPrev, goNext } = useControllableIndex(
    totalPages,
    activeIndex,
    defaultIndex,
    onIndexChange,
  )
  const { containerRef, dragOffset, dragging, bind } = useSwipeDrag({
    axis: "x",
    current,
    total: totalPages,
    onPrev: goPrev,
    onNext: goNext,
  })

  if (totalPages === 0) return null

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      goNext()
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      goPrev()
    } else if (e.key === "Home") {
      e.preventDefault()
      goTo(0)
    } else if (e.key === "End") {
      e.preventDefault()
      goTo(totalPages - 1)
    }
  }

  return (
    <div
      className={cn("ds-swipe-deck", `is-grid-${layout}`, className)}
      role="region"
      aria-roledescription={`${layout} 滑动卡片`}
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      data-slot={slotName}
    >
      <div
        ref={containerRef}
        className={cn("ds-swipe-stage is-axis-x is-grid-stage", dragging && "is-dragging")}
        {...bind}
      >
        <div
          className="ds-swipe-page-track"
          style={
            {
              "--swipe-index": current,
              "--swipe-drag": `${dragOffset}px`,
            } as CSSProperties
          }
        >
          {pages.map((pageItems, pageIdx) => {
            const isPageActive = pageIdx === current
            return (
              <div
                key={`page-${pageIdx}`}
                className={cn("ds-swipe-grid-page", `is-layout-${layout}`)}
                aria-hidden={!isPageActive}
              >
                {pageItems.map((item, inPageIdx) => {
                  const globalIdx = pageIdx * perPage + inPageIdx
                  return renderItem ? (
                    <div key={item.id} className="ds-swipe-grid-cell">
                      {renderItem(item, globalIdx, isPageActive)}
                    </div>
                  ) : (
                    <SwipeCard
                      key={item.id}
                      item={item}
                      compact
                      onSelect={onSelectItem ? (it) => onSelectItem(it, globalIdx) : undefined}
                    />
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>

      <SwipePager
        axis="x"
        current={current}
        total={totalPages}
        onPrev={goPrev}
        onNext={goNext}
        onSelect={goTo}
        label={`${layout} 卡片翻页控制`}
      />
    </div>
  )
}

/* ============================================================================
 * 7. Grid2x1SwipeCards & Grid2x2SwipeCards Exports
 * ============================================================================ */

export type Grid2x1SwipeCardsProps = SwipeCollectionBaseProps
export type Grid2x2SwipeCardsProps = SwipeCollectionBaseProps

export function Grid2x1SwipeCards(props: Grid2x1SwipeCardsProps) {
  return (
    <PagedGridSwipeCards
      {...props}
      layout="2x1"
      slotName="grid-2x1-swipe-cards"
      aria-label={props["aria-label"] ?? "2×1 滑动卡片组"}
    />
  )
}

export function Grid2x2SwipeCards(props: Grid2x2SwipeCardsProps) {
  return (
    <PagedGridSwipeCards
      {...props}
      layout="2x2"
      slotName="grid-2x2-swipe-cards"
      aria-label={props["aria-label"] ?? "2×2 滑动卡片组"}
    />
  )
}
