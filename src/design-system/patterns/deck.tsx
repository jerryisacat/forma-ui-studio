import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import {
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Quote,
  Sparkles,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* ============================================================================
 * 1. Slide Canvas & Chrome (画板 / 页眉 / 页脚 / 页码)
 * ============================================================================ */

export type SlideSurface = "glass" | "solid" | "tinted" | "accent"
export type SlideRatio = "16:9" | "4:3" | "auto" | "full"
export type SlidePageNumberVariant = "fraction" | "pill" | "dots" | "minimal"

export interface SlideCanvasProps {
  surface?: SlideSurface
  ratio?: SlideRatio
  padding?: "comfortable" | "compact"
  align?: "top" | "center"
  header?: ReactNode
  footer?: ReactNode
  children: ReactNode
  className?: string
}

export function SlideCanvas({
  surface = "glass",
  ratio = "16:9",
  padding = "comfortable",
  align = "top",
  header,
  footer,
  children,
  className,
}: SlideCanvasProps) {
  return (
    <article
      className={cn(
        "ds-slide-canvas",
        `is-surface-${surface}`,
        `is-ratio-${ratio.replace(":", "-")}`,
        `is-pad-${padding}`,
        `is-align-${align}`,
        className,
      )}
      data-slot="slide-canvas"
      data-surface={surface}
    >
      {header && <div className="ds-slide-slot-header">{header}</div>}
      <div className="ds-slide-slot-body">{children}</div>
      {footer && <div className="ds-slide-slot-footer">{footer}</div>}
    </article>
  )
}

export interface SlideHeaderProps {
  eyebrow?: string
  section?: string
  meta?: ReactNode
  badge?: ReactNode
  className?: string
}

export function SlideHeader({
  eyebrow,
  section,
  meta,
  badge,
  className,
}: SlideHeaderProps) {
  return (
    <header className={cn("ds-slide-header", className)} data-slot="slide-header">
      <div className="ds-slide-header-left">
        {eyebrow && <span className="ds-slide-eyebrow-pill">{eyebrow}</span>}
        {section && <span className="ds-slide-section-name">{section}</span>}
      </div>
      {(meta || badge) && (
        <div className="ds-slide-header-right">
          {meta && <span className="ds-slide-header-meta">{meta}</span>}
          {badge}
        </div>
      )}
    </header>
  )
}

export interface SlideFooterProps {
  brand?: ReactNode
  note?: ReactNode
  pageNumber?: ReactNode
  className?: string
}

export function SlideFooter({
  brand,
  note,
  pageNumber,
  className,
}: SlideFooterProps) {
  return (
    <footer className={cn("ds-slide-footer", className)} data-slot="slide-footer">
      <div className="ds-slide-footer-left">
        {brand && <span className="ds-slide-footer-brand">{brand}</span>}
        {note && <span className="ds-slide-footer-note">{note}</span>}
      </div>
      {pageNumber && <div className="ds-slide-footer-right">{pageNumber}</div>}
    </footer>
  )
}

function padTwo(value: number) {
  return String(Math.max(0, value)).padStart(2, "0")
}

export interface SlidePageNumberProps {
  current: number
  total: number
  variant?: SlidePageNumberVariant
  onSelect?: (index: number) => void
  className?: string
}

export function SlidePageNumber({
  current,
  total,
  variant = "fraction",
  onSelect,
  className,
}: SlidePageNumberProps) {
  const safeTotal = Math.max(1, total)
  const safeCurrent = Math.min(Math.max(1, current), safeTotal)

  if (variant === "dots") {
    return (
      <div
        className={cn("ds-slide-page-number is-dots", className)}
        data-slot="slide-page-number"
        aria-label={`第 ${safeCurrent} 页，共 ${safeTotal} 页`}
      >
        {Array.from({ length: safeTotal }, (_, i) => {
          const active = i + 1 === safeCurrent
          return onSelect ? (
            <button
              key={i}
              type="button"
              className="ds-slide-page-dot"
              aria-current={active ? "step" : undefined}
              aria-label={`跳到第 ${i + 1} 页`}
              onClick={() => onSelect(i)}
            />
          ) : (
            <span
              key={i}
              className="ds-slide-page-dot"
              data-active={active || undefined}
            />
          )
        })}
      </div>
    )
  }

  if (variant === "minimal") {
    return (
      <span
        className={cn("ds-slide-page-number is-minimal", className)}
        data-slot="slide-page-number"
        aria-label={`第 ${safeCurrent} 页`}
      >
        {padTwo(safeCurrent)}
      </span>
    )
  }

  return (
    <span
      className={cn("ds-slide-page-number", `is-${variant}`, className)}
      data-slot="slide-page-number"
      aria-label={`第 ${safeCurrent} 页，共 ${safeTotal} 页`}
    >
      <strong>{padTwo(safeCurrent)}</strong>
      <i aria-hidden="true">/</i>
      <span>{padTwo(safeTotal)}</span>
    </span>
  )
}

/* ============================================================================
 * 2. Typography & Editorial Blocks (标题 / 正文 / 要点列表 / 引用 / 结论 / 分隔线)
 * ============================================================================ */

export interface SlideTitleProps {
  level?: "cover" | "section" | "page"
  eyebrow?: string
  subtitle?: ReactNode
  align?: "left" | "center"
  children: ReactNode
  className?: string
}

export function SlideTitle({
  level = "page",
  eyebrow,
  subtitle,
  align = "left",
  children,
  className,
}: SlideTitleProps) {
  const Heading = level === "cover" ? "h1" : level === "section" ? "h2" : "h3"
  return (
    <div
      className={cn("ds-slide-title", `is-level-${level}`, `is-align-${align}`, className)}
      data-slot="slide-title"
    >
      {eyebrow && <span className="ds-slide-title-eyebrow">{eyebrow}</span>}
      <Heading className="ds-slide-title-heading">{children}</Heading>
      {subtitle && <p className="ds-slide-title-subtitle">{subtitle}</p>}
    </div>
  )
}

export function SlideHighlight({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <mark className={cn("ds-slide-highlight", className)} data-slot="slide-highlight">
      {children}
    </mark>
  )
}

export interface SlideBodyProps {
  tone?: "lead" | "default" | "caption"
  columns?: 1 | 2
  align?: "left" | "center"
  children: ReactNode
  className?: string
}

export function SlideBody({
  tone = "default",
  columns = 1,
  align = "left",
  children,
  className,
}: SlideBodyProps) {
  return (
    <div
      className={cn(
        "ds-slide-body",
        `is-tone-${tone}`,
        columns === 2 && "is-two-columns",
        `is-align-${align}`,
        className,
      )}
      data-slot="slide-body"
    >
      {children}
    </div>
  )
}

export interface SlideListItem {
  id?: string
  title: string
  description?: string
  badge?: string
}

export interface SlideListProps {
  items: readonly SlideListItem[]
  marker?: "bullet" | "number" | "check"
  density?: "comfortable" | "compact"
  className?: string
}

export function SlideList({
  items,
  marker = "bullet",
  density = "comfortable",
  className,
}: SlideListProps) {
  const ListTag = marker === "number" ? "ol" : "ul"
  return (
    <ListTag
      className={cn("ds-slide-list", `is-marker-${marker}`, `is-density-${density}`, className)}
      data-slot="slide-list"
    >
      {items.map((item, idx) => (
        <li key={item.id ?? `${item.title}-${idx}`} className="ds-slide-list-item">
          <span className="ds-slide-list-marker" aria-hidden="true">
            {marker === "number" ? (
              padTwo(idx + 1)
            ) : marker === "check" ? (
              <Check size={12} strokeWidth={2.5} />
            ) : (
              <i />
            )}
          </span>
          <div className="ds-slide-list-content">
            <div className="ds-slide-list-title-row">
              <strong>{item.title}</strong>
              {item.badge && <span className="ds-slide-list-badge">{item.badge}</span>}
            </div>
            {item.description && <p>{item.description}</p>}
          </div>
        </li>
      ))}
    </ListTag>
  )
}

export interface SlideQuoteProps {
  quote: ReactNode
  author?: string
  source?: string
  variant?: "bar" | "glass" | "centered"
  className?: string
}

export function SlideQuote({
  quote,
  author,
  source,
  variant = "bar",
  className,
}: SlideQuoteProps) {
  return (
    <figure
      className={cn("ds-slide-quote", `is-variant-${variant}`, className)}
      data-slot="slide-quote"
    >
      <span className="ds-slide-quote-mark" aria-hidden="true">
        <Quote size={variant === "centered" ? 20 : 16} />
      </span>
      <blockquote className="ds-slide-quote-text">{quote}</blockquote>
      {(author || source) && (
        <figcaption className="ds-slide-quote-meta">
          {author && <strong>{author}</strong>}
          {author && source && <span aria-hidden="true">·</span>}
          {source && <span>{source}</span>}
        </figcaption>
      )}
    </figure>
  )
}

export interface SlideCalloutProps {
  title?: string
  children: ReactNode
  tone?: "accent" | "neutral"
  icon?: ReactNode
  className?: string
}

export function SlideCallout({
  title,
  children,
  tone = "accent",
  icon,
  className,
}: SlideCalloutProps) {
  return (
    <aside
      className={cn("ds-slide-callout", `is-tone-${tone}`, className)}
      data-slot="slide-callout"
    >
      <span className="ds-slide-callout-icon" aria-hidden="true">
        {icon ?? <Sparkles size={15} />}
      </span>
      <div className="ds-slide-callout-body">
        {title && <strong>{title}</strong>}
        <div>{children}</div>
      </div>
    </aside>
  )
}

export interface SlideDividerProps {
  orientation?: "horizontal" | "vertical"
  label?: string
  className?: string
}

export function SlideDivider({
  orientation = "horizontal",
  label,
  className,
}: SlideDividerProps) {
  if (orientation === "vertical") {
    return (
      <span
        className={cn("ds-slide-divider is-vertical", className)}
        role="separator"
        aria-orientation="vertical"
        data-slot="slide-divider"
      />
    )
  }

  return (
    <div
      className={cn("ds-slide-divider is-horizontal", label && "has-label", className)}
      role="separator"
      aria-orientation="horizontal"
      data-slot="slide-divider"
    >
      <span className="ds-slide-divider-line" />
      {label && <span className="ds-slide-divider-label">{label}</span>}
      {label && <span className="ds-slide-divider-line" />}
    </div>
  )
}

/* ============================================================================
 * 3. Media, Data & Layout Blocks (插入图片 / 数据指标 / 分栏栅格)
 * ============================================================================ */

export interface SlideFigureProps {
  src?: string
  alt?: string
  children?: ReactNode
  aspect?: "16:9" | "4:3" | "1:1" | "auto"
  fit?: "cover" | "contain"
  frame?: "clean" | "glass" | "elevated"
  fill?: boolean
  caption?: string
  credit?: string
  className?: string
}

export function SlideFigure({
  src,
  alt = "",
  children,
  aspect = "16:9",
  fit = "cover",
  frame = "glass",
  fill = false,
  caption,
  credit,
  className,
}: SlideFigureProps) {
  return (
    <figure
      className={cn("ds-slide-figure", `is-frame-${frame}`, fill && "is-fill", className)}
      data-slot="slide-figure"
    >
      <div
        className={cn(
          "ds-slide-figure-media",
          !fill && `is-aspect-${aspect.replace(":", "-")}`,
          `is-fit-${fit}`,
        )}
      >
        {src ? <img src={src} alt={alt} loading="lazy" /> : children}
        {credit && <span className="ds-slide-figure-credit">{credit}</span>}
      </div>
      {caption && <figcaption className="ds-slide-figure-caption">{caption}</figcaption>}
    </figure>
  )
}

export interface SlideStatProps {
  value: string
  label: string
  delta?: string
  tone?: "positive" | "neutral" | "accent"
  caption?: string
  className?: string
}

export function SlideStat({
  value,
  label,
  delta,
  tone = "accent",
  caption,
  className,
}: SlideStatProps) {
  return (
    <div className={cn("ds-slide-stat", `is-tone-${tone}`, className)} data-slot="slide-stat">
      <div className="ds-slide-stat-top">
        <span className="ds-slide-stat-label">{label}</span>
        {delta && <span className="ds-slide-stat-delta">{delta}</span>}
      </div>
      <strong className="ds-slide-stat-value">{value}</strong>
      {caption && <p className="ds-slide-stat-caption">{caption}</p>}
    </div>
  )
}

export interface SlideGridProps {
  columns?: 2 | 3 | 4 | "split-left" | "split-right"
  gap?: "sm" | "md" | "lg"
  align?: "start" | "center" | "stretch"
  children: ReactNode
  className?: string
}

export function SlideGrid({
  columns = 2,
  gap = "md",
  align = "stretch",
  children,
  className,
}: SlideGridProps) {
  return (
    <div
      className={cn(
        "ds-slide-grid",
        `is-cols-${columns}`,
        `is-gap-${gap}`,
        `is-align-${align}`,
        className,
      )}
      data-slot="slide-grid"
    >
      {children}
    </div>
  )
}

/* ============================================================================
 * 4. Lightweight Deck Viewport, Controls & Thumbnails (轻量舞台 / 翻页条 / 缩略图)
 * ============================================================================ */

export interface DeckSlideItem {
  id: string
  title: string
  eyebrow?: string
  summary?: string
  content: ReactNode
}

export interface DeckControlsProps {
  current: number
  total: number
  slideTitle?: string
  onPrev: () => void
  onNext: () => void
  onSelect?: (index: number) => void
  pageNumberVariant?: SlidePageNumberVariant
  placement?: "floating" | "docked"
  overviewOpen?: boolean
  onToggleOverview?: () => void
  fullscreen?: boolean
  onToggleFullscreen?: () => void
  className?: string
}

export function DeckControls({
  current,
  total,
  slideTitle,
  onPrev,
  onNext,
  onSelect,
  pageNumberVariant = "fraction",
  placement = "docked",
  overviewOpen = false,
  onToggleOverview,
  fullscreen = false,
  onToggleFullscreen,
  className,
}: DeckControlsProps) {
  const isFirst = current <= 1
  const isLast = current >= total

  return (
    <div
      className={cn("ds-deck-controls", `is-${placement}`, className)}
      role="toolbar"
      aria-label="幻灯片控制栏"
      data-slot="deck-controls"
    >
      <button
        type="button"
        className="ds-deck-ctrl-btn"
        onClick={onPrev}
        disabled={isFirst}
        aria-label="上一页"
        title="上一页 (←)"
      >
        <ChevronLeft size={15} />
      </button>

      {onToggleOverview ? (
        <button
          type="button"
          className="ds-deck-ctrl-counter"
          onClick={onToggleOverview}
          aria-pressed={overviewOpen}
          aria-label="打开幻灯片总览"
          title="总览 (G)"
        >
          {slideTitle && <span className="ds-deck-ctrl-title">{slideTitle}</span>}
          {slideTitle && <span className="ds-deck-ctrl-dot" aria-hidden="true">·</span>}
          <SlidePageNumber current={current} total={total} variant={pageNumberVariant} />
        </button>
      ) : (
        <div className="ds-deck-ctrl-counter-static">
          {slideTitle && <span className="ds-deck-ctrl-title">{slideTitle}</span>}
          {slideTitle && <span className="ds-deck-ctrl-dot" aria-hidden="true">·</span>}
          <SlidePageNumber
            current={current}
            total={total}
            variant={pageNumberVariant}
            onSelect={onSelect}
          />
        </div>
      )}

      <button
        type="button"
        className="ds-deck-ctrl-btn"
        onClick={onNext}
        disabled={isLast}
        aria-label="下一页"
        title="下一页 (→)"
      >
        <ChevronRight size={15} />
      </button>

      {(onToggleOverview || onToggleFullscreen) && (
        <span className="ds-deck-ctrl-sep" aria-hidden="true" />
      )}

      {onToggleOverview && (
        <button
          type="button"
          className="ds-deck-ctrl-btn"
          onClick={onToggleOverview}
          aria-pressed={overviewOpen}
          aria-label={overviewOpen ? "关闭总览网格" : "切换总览网格"}
          title="总览网格 (G)"
        >
          <LayoutGrid size={14} />
        </button>
      )}

      {onToggleFullscreen && (
        <button
          type="button"
          className="ds-deck-ctrl-btn"
          onClick={onToggleFullscreen}
          aria-pressed={fullscreen}
          aria-label={fullscreen ? "退出全屏" : "全屏演示"}
          title="全屏演示 (F)"
        >
          {fullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>
      )}
    </div>
  )
}

export interface DeckThumbStripProps {
  slides: readonly DeckSlideItem[]
  activeIndex: number
  onSelect: (index: number) => void
  className?: string
}

export function DeckThumbStrip({
  slides,
  activeIndex,
  onSelect,
  className,
}: DeckThumbStripProps) {
  return (
    <div
      className={cn("ds-deck-thumbs", className)}
      role="tablist"
      aria-label="幻灯片缩略导航"
      data-slot="deck-thumbs"
    >
      {slides.map((slide, index) => {
        const active = index === activeIndex
        return (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={active}
            className="ds-deck-thumb"
            onClick={() => onSelect(index)}
          >
            <span className="ds-deck-thumb-top">
              <span className="ds-deck-thumb-num">{padTwo(index + 1)}</span>
              {slide.eyebrow && <span className="ds-deck-thumb-eyebrow">{slide.eyebrow}</span>}
            </span>
            <strong className="ds-deck-thumb-title">{slide.title}</strong>
          </button>
        )
      })}
    </div>
  )
}

export interface DeckViewportProps {
  slides: readonly DeckSlideItem[]
  activeIndex?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  ratio?: "16:9" | "4:3"
  transition?: "slide" | "fade"
  showProgress?: boolean
  showControls?: boolean
  controlsPlacement?: "floating" | "docked"
  showThumbnails?: boolean
  pageNumberVariant?: SlidePageNumberVariant
  allowFullscreen?: boolean
  className?: string
  "aria-label"?: string
}

export function DeckViewport({
  slides,
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  ratio = "16:9",
  transition = "slide",
  showProgress = true,
  showControls = true,
  controlsPlacement = "docked",
  showThumbnails = true,
  pageNumberVariant = "fraction",
  allowFullscreen = true,
  className,
  "aria-label": ariaLabel = "幻灯片展示舞台",
}: DeckViewportProps) {
  const isControlled = activeIndex !== undefined
  const [internalIndex, setInternalIndex] = useState(() =>
    Math.min(Math.max(0, defaultIndex), Math.max(0, slides.length - 1)),
  )
  const [direction, setDirection] = useState<"next" | "prev">("next")
  const [overviewOpen, setOverviewOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  const currentIndex = Math.min(
    Math.max(0, isControlled ? activeIndex : internalIndex),
    Math.max(0, slides.length - 1),
  )

  const goTo = useCallback(
    (nextIndex: number) => {
      const clamped = Math.min(Math.max(0, nextIndex), Math.max(0, slides.length - 1))
      if (clamped === currentIndex) return
      setDirection(clamped > currentIndex ? "next" : "prev")
      if (!isControlled) setInternalIndex(clamped)
      onIndexChange?.(clamped)
    },
    [currentIndex, isControlled, onIndexChange, slides.length],
  )

  const goPrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo])
  const goNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo])

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) setExpanded(false)
    }
    document.addEventListener("fullscreenchange", onFsChange)
    return () => document.removeEventListener("fullscreenchange", onFsChange)
  }, [])

  const toggleFullscreen = useCallback(() => {
    const el = rootRef.current
    if (!el) return
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
      setExpanded(false)
      return
    }
    if (expanded) {
      setExpanded(false)
      return
    }
    if (typeof el.requestFullscreen === "function") {
      el.requestFullscreen()
        .then(() => setExpanded(true))
        .catch(() => setExpanded(true))
    } else {
      setExpanded(true)
    }
  }, [expanded])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const tag = (event.target as HTMLElement | null)?.tagName
    if (tag === "INPUT" || tag === "TEXTAREA") return

    if (event.key === "ArrowRight" || event.key === "PageDown") {
      event.preventDefault()
      setOverviewOpen(false)
      goNext()
    } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault()
      setOverviewOpen(false)
      goPrev()
    } else if (event.key === "Home") {
      event.preventDefault()
      setOverviewOpen(false)
      goTo(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setOverviewOpen(false)
      goTo(slides.length - 1)
    } else if (event.key === "g" || event.key === "G") {
      event.preventDefault()
      setOverviewOpen((prev) => !prev)
    } else if ((event.key === "f" || event.key === "F") && allowFullscreen) {
      event.preventDefault()
      toggleFullscreen()
    } else if (event.key === "Escape") {
      if (overviewOpen) {
        event.preventDefault()
        setOverviewOpen(false)
      } else if (expanded) {
        event.preventDefault()
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {})
        }
        setExpanded(false)
      }
    }
  }

  const activeSlide = slides[currentIndex]
  const progressPct = slides.length > 0 ? ((currentIndex + 1) / slides.length) * 100 : 0

  return (
    <div
      ref={rootRef}
      className={cn(
        "ds-deck-viewport",
        `is-ratio-${ratio.replace(":", "-")}`,
        expanded && "is-expanded",
        className,
      )}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="幻灯片"
      aria-label={ariaLabel}
      data-slot="deck-viewport"
    >
      <div className="ds-deck-stage-shell">
        {showProgress && (
          <div className="ds-deck-progress" aria-hidden="true">
            <span style={{ width: `${progressPct}%` }} />
          </div>
        )}

        <div
          key={activeSlide?.id ?? currentIndex}
          className={cn("ds-deck-stage-frame", `is-transition-${transition}`)}
          data-dir={direction}
        >
          {activeSlide?.content}
        </div>

        {showControls && controlsPlacement === "floating" && (
          <DeckControls
            current={currentIndex + 1}
            total={slides.length}
            slideTitle={activeSlide?.title}
            onPrev={goPrev}
            onNext={goNext}
            onSelect={goTo}
            pageNumberVariant={pageNumberVariant}
            placement="floating"
            overviewOpen={overviewOpen}
            onToggleOverview={() => setOverviewOpen((prev) => !prev)}
            fullscreen={expanded}
            onToggleFullscreen={allowFullscreen ? toggleFullscreen : undefined}
          />
        )}

        {overviewOpen && (
          <div
            className="ds-deck-overview"
            role="dialog"
            aria-label="幻灯片总览"
          >
            <div className="ds-deck-overview-head">
              <div>
                <strong>全部页面总览</strong>
                <span>共 {slides.length} 页 · 点击任意页面快速跳转</span>
              </div>
              <button
                type="button"
                className="ds-deck-ctrl-btn"
                onClick={() => setOverviewOpen(false)}
                aria-label="关闭总览"
              >
                <X size={15} />
              </button>
            </div>
            <div className="ds-deck-overview-grid">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  className="ds-deck-overview-card"
                  aria-current={idx === currentIndex ? "page" : undefined}
                  onClick={() => {
                    goTo(idx)
                    setOverviewOpen(false)
                  }}
                >
                  <div className="ds-deck-overview-card-top">
                    <span className="ds-deck-thumb-num">{padTwo(idx + 1)}</span>
                    {slide.eyebrow && <span className="ds-deck-thumb-eyebrow">{slide.eyebrow}</span>}
                  </div>
                  <strong>{slide.title}</strong>
                  {slide.summary && <p>{slide.summary}</p>}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {showControls && controlsPlacement === "docked" && (
        <div className="ds-deck-dock-bar">
          <div className="ds-deck-dock-meta">
            <span className="ds-deck-dock-title">{activeSlide?.title}</span>
            <span className="ds-deck-dock-hint">方向键 ← / → 翻页 · G 总览 · F 全屏</span>
          </div>
          <DeckControls
            current={currentIndex + 1}
            total={slides.length}
            onPrev={goPrev}
            onNext={goNext}
            onSelect={goTo}
            pageNumberVariant={pageNumberVariant}
            placement="docked"
            overviewOpen={overviewOpen}
            onToggleOverview={() => setOverviewOpen((prev) => !prev)}
            fullscreen={expanded}
            onToggleFullscreen={allowFullscreen ? toggleFullscreen : undefined}
          />
        </div>
      )}

      {showThumbnails && slides.length > 1 && (
        <DeckThumbStrip
          slides={slides}
          activeIndex={currentIndex}
          onSelect={(idx) => {
            setOverviewOpen(false)
            goTo(idx)
          }}
        />
      )}
    </div>
  )
}
