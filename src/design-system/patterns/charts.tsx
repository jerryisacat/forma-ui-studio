import { useId, useState } from "react"
import { cn } from "@/lib/utils"

export type ChartTone = "primary" | "secondary" | "soft" | "warm" | "muted"

export interface LineChartPoint {
  label: string
  value: number
}

export interface CategoryChartDatum {
  label: string
  value: number
  tone?: ChartTone
  note?: string
}

const DEFAULT_TONES: readonly ChartTone[] = ["primary", "secondary", "warm", "soft", "muted"]

function resolveTone(tone: ChartTone | undefined, index: number): ChartTone {
  return tone ?? DEFAULT_TONES[index % DEFAULT_TONES.length]
}

/* ============================================================================
 * 1. LineAreaChart (面积折线图)
 * ============================================================================ */

export interface LineAreaChartProps {
  data: readonly LineChartPoint[]
  unit?: string
  compact?: boolean
  className?: string
  "aria-label"?: string
}

export function LineAreaChart({
  data,
  unit = "",
  compact = false,
  className,
  "aria-label": ariaLabel = "趋势折线图",
}: LineAreaChartProps) {
  const gradId = useId().replace(/:/g, "")
  const [hovered, setHovered] = useState<number | null>(null)

  if (data.length === 0) return null

  const width = 440
  const height = compact ? 156 : 196
  const padX = 28
  const padTop = 24
  const padBottom = 26
  const plotW = width - padX * 2
  const plotH = height - padTop - padBottom

  const values = data.map((d) => d.value)
  const minVal = Math.min(...values)
  const maxVal = Math.max(...values)
  const range = Math.max(1, maxVal - minVal)
  const lower = Math.max(0, minVal - range * 0.25)
  const upper = maxVal + range * 0.14
  const span = Math.max(1, upper - lower)

  const coords = data.map((point, index) => {
    const x = data.length === 1 ? padX + plotW / 2 : padX + (index / (data.length - 1)) * plotW
    const y = padTop + plotH - ((point.value - lower) / span) * plotH
    return { ...point, x, y }
  })

  // Smooth cubic bezier curve through points
  const linePath = coords.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x} ${pt.y}`
    const prev = coords[idx - 1]
    const cx = (prev.x + pt.x) / 2
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`
  }, "")

  const baseY = padTop + plotH
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${baseY} L ${coords[0].x} ${baseY} Z`
  const activePoint = hovered !== null ? coords[hovered] : null

  return (
    <div className={cn("ds-chart ds-line-chart", className)} data-slot="line-area-chart">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={ariaLabel}
      >
        <defs>
          <linearGradient id={`line-grad-${gradId}`} x1="0" y1={padTop} x2="0" y2={baseY} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--chart-tone-primary)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--chart-tone-primary)" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0, 0.33, 0.66, 1].map((step) => {
          const y = padTop + plotH * step
          return (
            <line
              key={step}
              x1={padX}
              y1={y}
              x2={width - padX}
              y2={y}
              className={step === 1 ? "ds-chart-axis" : "ds-chart-grid"}
            />
          )
        })}

        <path d={areaPath} fill={`url(#line-grad-${gradId})`} />
        <path d={linePath} className="ds-line-stroke" />

        {coords.map((pt, idx) => {
          const isHot = hovered === idx
          return (
            <g
              key={pt.label}
              className="ds-chart-point-group"
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              <circle cx={pt.x} cy={pt.y} r={isHot ? 6.5 : 4.5} className={cn("ds-line-dot", isHot && "is-hot")} />
              <circle cx={pt.x} cy={pt.y} r={14} fill="transparent" />
              <text x={pt.x} y={height - 6} textAnchor="middle" className="ds-chart-label">
                {pt.label}
              </text>
            </g>
          )
        })}

        {activePoint && (
          <g className="ds-chart-tooltip" transform={`translate(${Math.min(Math.max(activePoint.x, 54), width - 54)}, ${Math.max(activePoint.y - 16, 16)})`}>
            <rect x="-36" y="-12" width="72" height="20" rx="10" className="ds-chart-tip-bg" />
            <text x="0" y="2" textAnchor="middle" className="ds-chart-tip-text">
              {activePoint.value}
              {unit}
            </text>
          </g>
        )}
      </svg>
    </div>
  )
}

/* ============================================================================
 * 2. DonutPieChart (环状饼图 / 实心饼图)
 * ============================================================================ */

export interface DonutPieChartProps {
  data: readonly CategoryChartDatum[]
  variant?: "donut" | "pie"
  centerValue?: string
  centerLabel?: string
  unit?: string
  compact?: boolean
  className?: string
  "aria-label"?: string
}

export function DonutPieChart({
  data,
  variant = "donut",
  centerValue,
  centerLabel,
  unit = "%",
  compact = false,
  className,
  "aria-label": ariaLabel = "占比饼图",
}: DonutPieChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const total = data.reduce((sum, item) => sum + Math.max(0, item.value), 0)
  if (total <= 0) return null

  const size = compact ? 124 : 148
  const cx = size / 2
  const cy = size / 2
  const radius = variant === "donut" ? size * 0.36 : size * 0.22
  const strokeWidth = variant === "donut" ? size * 0.16 : size * 0.44
  const circumference = 2 * Math.PI * radius

  let offsetAcc = 0
  const slices = data.map((item, idx) => {
    const ratio = Math.max(0, item.value) / total
    const pct = Math.round(ratio * 100)
    const length = ratio * circumference
    const dashOffset = -offsetAcc
    offsetAcc += length
    return {
      ...item,
      tone: resolveTone(item.tone, idx),
      pct,
      length,
      dashOffset,
    }
  })

  const focused = activeIndex !== null ? slices[activeIndex] : null
  const displayValue = focused ? `${focused.pct}${unit}` : (centerValue ?? `${total}${unit}`)
  const displayLabel = focused ? focused.label : (centerLabel ?? "总计")

  return (
    <div className={cn("ds-chart ds-pie-chart", compact && "is-compact", className)} data-slot="donut-pie-chart">
      <div className="ds-pie-stage">
        <div className="ds-pie-visual">
          <svg viewBox={`0 0 ${size} ${size}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={ariaLabel}>
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="var(--muted)"
              strokeWidth={strokeWidth}
            />
            <g transform={`rotate(-90 ${cx} ${cy})`}>
              {slices.map((slice, idx) => {
                const isDimmed = activeIndex !== null && activeIndex !== idx
                const isHot = activeIndex === idx
                return (
                  <circle
                    key={slice.label}
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill="none"
                    strokeWidth={isHot ? strokeWidth + 3 : strokeWidth}
                    strokeDasharray={`${Math.max(0, slice.length - (variant === "donut" ? 2.2 : 0))} ${circumference}`}
                    strokeDashoffset={slice.dashOffset}
                    className={cn("ds-pie-slice", `is-tone-${slice.tone}`, isDimmed && "is-dimmed")}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onMouseLeave={() => setActiveIndex(null)}
                    onClick={() => setActiveIndex((prev) => (prev === idx ? null : idx))}
                  />
                )
              })}
            </g>
          </svg>
          {variant === "donut" && (
            <div className="ds-pie-center" aria-live="polite">
              <strong>{displayValue}</strong>
              <span>{displayLabel}</span>
            </div>
          )}
        </div>
      </div>

      <ul className={cn("ds-chart-legend", compact && "is-inline")} aria-label="图例">
        {slices.map((slice, idx) => (
          <li key={slice.label}>
            <button
              type="button"
              className={cn("ds-chart-legend-item", activeIndex === idx && "is-active")}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onClick={() => setActiveIndex((prev) => (prev === idx ? null : idx))}
            >
              <i className={cn("ds-chart-swatch", `is-tone-${slice.tone}`)} />
              <span className="ds-chart-legend-label">{slice.label}</span>
              <strong className="ds-chart-legend-val">{slice.pct}%</strong>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ============================================================================
 * 3. DotMatrixChart (点阵图 / Waffle Dot Matrix)
 * ============================================================================ */

export interface DotMatrixChartProps {
  data: readonly CategoryChartDatum[]
  columns?: number
  rows?: number
  compact?: boolean
  className?: string
  "aria-label"?: string
}

export function DotMatrixChart({
  data,
  columns = 10,
  rows = 6,
  compact = false,
  className,
  "aria-label": ariaLabel = "点阵分布图",
}: DotMatrixChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const totalDots = Math.max(1, columns * rows)
  const sum = data.reduce((acc, item) => acc + Math.max(0, item.value), 0)
  if (sum <= 0) return null

  const normalized = data.map((item, idx) => ({
    ...item,
    tone: resolveTone(item.tone, idx),
    pct: Math.round((Math.max(0, item.value) / sum) * 100),
    exact: (Math.max(0, item.value) / sum) * totalDots,
  }))

  // Largest-remainder rounding so dot count sums cleanly to totalDots
  const baseCounts = normalized.map((item) => Math.floor(item.exact))
  let remainder = totalDots - baseCounts.reduce((acc, n) => acc + n, 0)
  const order = normalized
    .map((item, idx) => ({ idx, frac: item.exact - Math.floor(item.exact) }))
    .sort((a, b) => b.frac - a.frac)
  for (let i = 0; i < order.length && remainder > 0; i += 1) {
    baseCounts[order[i].idx] += 1
    remainder -= 1
  }

  const cells: { groupIndex: number; tone: ChartTone; label: string }[] = []
  normalized.forEach((item, groupIndex) => {
    for (let k = 0; k < baseCounts[groupIndex]; k += 1) {
      cells.push({ groupIndex, tone: item.tone, label: item.label })
    }
  })

  const step = 20
  const dotR = 7.4
  const pad = 4
  const svgW = columns * step + pad * 2
  const svgH = rows * step + pad * 2

  return (
    <div className={cn("ds-chart ds-dot-matrix", compact && "is-compact", className)} data-slot="dot-matrix-chart">
      <div className="ds-dot-stage">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={ariaLabel}
        >
          {cells.map((cell, i) => {
            const col = i % columns
            const row = Math.floor(i / columns)
            const cx = pad + col * step + step / 2
            const cy = pad + row * step + step / 2
            const isDimmed = activeIndex !== null && activeIndex !== cell.groupIndex
            const isHot = activeIndex === cell.groupIndex
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={isHot ? dotR + 0.9 : dotR}
                className={cn(
                  "ds-dot-cell",
                  `is-tone-${cell.tone}`,
                  isDimmed && "is-dimmed",
                  isHot && "is-hot",
                )}
                onMouseEnter={() => setActiveIndex(cell.groupIndex)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <title>{cell.label}</title>
              </circle>
            )
          })}
        </svg>
      </div>

      <ul className="ds-chart-legend is-inline" aria-label="点阵图例">
        {normalized.map((item, idx) => (
          <li key={item.label}>
            <button
              type="button"
              className={cn("ds-chart-legend-item", activeIndex === idx && "is-active")}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onClick={() => setActiveIndex((prev) => (prev === idx ? null : idx))}
            >
              <i className={cn("ds-chart-swatch", `is-tone-${item.tone}`)} />
              <span className="ds-chart-legend-label">{item.label}</span>
              <strong className="ds-chart-legend-val">{item.pct}%</strong>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ============================================================================
 * 4. BarComparisonChart (胶囊柱状对比图)
 * ============================================================================ */

export interface BarComparisonChartProps {
  data: readonly CategoryChartDatum[]
  unit?: string
  max?: number
  className?: string
  "aria-label"?: string
}

export function BarComparisonChart({
  data,
  unit = "",
  max,
  className,
  "aria-label": ariaLabel = "柱状对比图",
}: BarComparisonChartProps) {
  if (data.length === 0) return null
  const ceiling = max ?? Math.max(1, ...data.map((d) => d.value))

  return (
    <div className={cn("ds-chart ds-bar-chart", className)} role="img" aria-label={ariaLabel} data-slot="bar-comparison-chart">
      {data.map((item, idx) => {
        const tone = resolveTone(item.tone, idx)
        const pct = Math.min(100, Math.max(4, (item.value / ceiling) * 100))
        return (
          <div key={item.label} className="ds-bar-row">
            <div className="ds-bar-head">
              <span>{item.label}</span>
              <strong>
                {item.value}
                {unit}
              </strong>
            </div>
            <div className="ds-bar-track">
              <i className={cn("ds-bar-fill", `is-tone-${tone}`)} style={{ width: `${pct}%` }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
