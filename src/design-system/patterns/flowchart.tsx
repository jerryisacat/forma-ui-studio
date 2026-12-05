import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react"
import {
  AlertTriangle, Check, CheckCircle2, CircleDot, Flag, GitBranch, LoaderCircle,
  Minus, Play, Plus, RotateCcw, Sparkles, Workflow, XCircle, Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type FlowNodeKind = "trigger" | "action" | "condition" | "agent" | "end"
export type FlowNodeStatus = "idle" | "running" | "success" | "warning" | "error"
export type FlowDirection = "LR" | "TB"

export type FlowNode = {
  id: string
  kind: FlowNodeKind
  title: string
  subtitle?: string
  badge?: string
  metric?: string
  status?: FlowNodeStatus
  x: number
  y: number
  width?: number
  height?: number
}

export type FlowEdge = {
  id: string
  from: string
  to: string
  label?: string
  tone?: "default" | "active" | "success" | "warning" | "muted"
  dashed?: boolean
  animated?: boolean
}

export type FlowStepItem = {
  id: string
  title: string
  description: string
  meta?: string
}

const DEFAULT_NODE_WIDTH = 176
const DEFAULT_NODE_HEIGHT = 82

const kindMeta: Record<FlowNodeKind, { label: string; icon: typeof Zap }> = {
  trigger: { label: "触发起点", icon: Zap },
  action: { label: "执行节点", icon: Workflow },
  condition: { label: "条件分支", icon: GitBranch },
  agent: { label: "智能处理", icon: Sparkles },
  end: { label: "流程终点", icon: Flag },
}

const statusMeta: Record<FlowNodeStatus, { label: string }> = {
  idle: { label: "待执行" },
  running: { label: "运行中" },
  success: { label: "已完成" },
  warning: { label: "需复核" },
  error: { label: "已中断" },
}

function StatusGlyph({ status }: { status: FlowNodeStatus }) {
  switch (status) {
    case "running": return <LoaderCircle size={12} className="spinner" />
    case "success": return <CheckCircle2 size={12} />
    case "warning": return <AlertTriangle size={12} />
    case "error": return <XCircle size={12} />
    default: return <CircleDot size={11} />
  }
}

export function FlowNodeCard({
  node,
  selected = false,
  draggable = false,
  direction = "LR",
  showPorts = true,
  onSelect,
  onPointerDown,
  style,
  className,
}: {
  node: FlowNode
  selected?: boolean
  draggable?: boolean
  direction?: FlowDirection
  showPorts?: boolean
  onSelect?: (node: FlowNode) => void
  onPointerDown?: (event: ReactPointerEvent<HTMLDivElement>) => void
  style?: CSSProperties
  className?: string
}) {
  const status = node.status ?? "idle"
  const KindIcon = kindMeta[node.kind].icon
  const hasIn = node.kind !== "trigger"
  const hasOut = node.kind !== "end"

  return <div
    role="button"
    tabIndex={0}
    aria-pressed={selected}
    data-kind={node.kind}
    data-status={status}
    style={style}
    onPointerDown={onPointerDown}
    onClick={() => onSelect?.(node)}
    onKeyDown={(event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault()
        onSelect?.(node)
      }
    }}
    className={cn(
      "ds-flow-node",
      selected && "is-selected",
      draggable && "is-draggable",
      className,
    )}
  >
    {showPorts && hasIn && <span className={cn("ds-flow-port", direction === "LR" ? "port-left" : "port-top")} aria-hidden="true" />}
    {showPorts && hasOut && <span className={cn("ds-flow-port", direction === "LR" ? "port-right" : "port-bottom")} aria-hidden="true" />}

    <div className="ds-flow-node-top">
      <span className={cn("ds-flow-kind-icon", `kind-${node.kind}`)}>
        <KindIcon size={13} />
      </span>
      <span className="ds-flow-kind-label">{node.badge ?? kindMeta[node.kind].label}</span>
      <span className={cn("ds-flow-status", `status-${status}`)} title={statusMeta[status].label}>
        <StatusGlyph status={status} />
        <span>{statusMeta[status].label}</span>
      </span>
    </div>

    <div className="ds-flow-node-body">
      <strong>{node.title}</strong>
      {(node.subtitle || node.metric) && <div className="ds-flow-node-meta">
        {node.subtitle && <span>{node.subtitle}</span>}
        {node.metric && <code>{node.metric}</code>}
      </div>}
    </div>
  </div>
}

function computeEdgeGeometry(from: FlowNode, to: FlowNode, direction: FlowDirection) {
  const fw = from.width ?? DEFAULT_NODE_WIDTH
  const fh = from.height ?? DEFAULT_NODE_HEIGHT
  const tw = to.width ?? DEFAULT_NODE_WIDTH
  const th = to.height ?? DEFAULT_NODE_HEIGHT

  if (direction === "TB") {
    const x1 = from.x + fw / 2
    const y1 = from.y + fh
    const x2 = to.x + tw / 2
    const y2 = to.y
    const dy = Math.max(Math.abs(y2 - y1) * 0.5, 32)
    return {
      path: `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`,
      mx: (x1 + x2) / 2,
      my: (y1 + y2) / 2,
    }
  }

  const x1 = from.x + fw
  const y1 = from.y + fh / 2
  const x2 = to.x
  const y2 = to.y + th / 2
  const dx = Math.max(Math.abs(x2 - x1) * 0.48, 36)
  return {
    path: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
    mx: (x1 + x2) / 2,
    my: (y1 + y2) / 2,
  }
}

export function FlowCanvas({
  nodes,
  edges,
  direction = "LR",
  width = 860,
  height = 300,
  selectedId,
  onSelectNode,
  onMoveNode,
  onResetLayout,
  onSimulateRun,
  simulating = false,
  showControls = true,
  className,
}: {
  nodes: FlowNode[]
  edges: FlowEdge[]
  direction?: FlowDirection
  width?: number
  height?: number
  selectedId?: string | null
  onSelectNode?: (node: FlowNode) => void
  onMoveNode?: (id: string, x: number, y: number) => void
  onResetLayout?: () => void
  onSimulateRun?: () => void
  simulating?: boolean
  showControls?: boolean
  className?: string
}) {
  const [zoom, setZoom] = useState(1)
  const dragRef = useRef<{ id: string; startX: number; startY: number; origX: number; origY: number } | null>(null)
  const markerBase = useRef(`flow-${Math.random().toString(36).slice(2, 8)}`).current
  const nodeMap = new Map(nodes.map((item) => [item.id, item]))

  function beginDrag(node: FlowNode, event: ReactPointerEvent<HTMLDivElement>) {
    if (!onMoveNode || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = { id: node.id, startX: event.clientX, startY: event.clientY, origX: node.x, origY: node.y }
  }

  function moveDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (!drag || !onMoveNode) return
    const dx = (event.clientX - drag.startX) / zoom
    const dy = (event.clientY - drag.startY) / zoom
    const node = nodeMap.get(drag.id)
    const nw = node?.width ?? DEFAULT_NODE_WIDTH
    const nh = node?.height ?? DEFAULT_NODE_HEIGHT
    const nextX = Math.max(12, Math.min(width - nw - 12, Math.round(drag.origX + dx)))
    const nextY = Math.max(12, Math.min(height - nh - 12, Math.round(drag.origY + dy)))
    onMoveNode(drag.id, nextX, nextY)
  }

  function endDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragRef.current && event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    dragRef.current = null
  }

  return <div className={cn("ds-flow-canvas", className)}>
    {showControls && <div className="ds-flow-toolbar glass-panel" role="toolbar" aria-label="流程图画布工具栏">
      {onSimulateRun && <Button type="button" size="sm" variant={simulating ? "secondary" : "default"} onClick={onSimulateRun} disabled={simulating}>
        {simulating ? <LoaderCircle size={13} className="spinner" /> : <Play size={13} />}
        <span>{simulating ? "运行中…" : "模拟运行"}</span>
      </Button>}
      <div className="ds-flow-zoom-group" role="group" aria-label="缩放控制">
        <button type="button" aria-label="缩小画布" onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}><Minus size={13} /></button>
        <span className="tabular-nums">{Math.round(zoom * 100)}%</span>
        <button type="button" aria-label="放大画布" onClick={() => setZoom((z) => Math.min(1.2, +(z + 0.1).toFixed(2)))}><Plus size={13} /></button>
      </div>
      {onResetLayout && <button type="button" className="ds-flow-reset-btn" onClick={() => { setZoom(1); onResetLayout() }} title="恢复默认位置与缩放">
        <RotateCcw size={13} />
        <span>重置布局</span>
      </button>}
    </div>}

    <div className="ds-flow-viewport">
      <div
        className="ds-flow-stage"
        style={{ width: width * zoom, height: height * zoom }}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="ds-flow-world" style={{ width, height, transform: `scale(${zoom})` }}>
          <svg className="ds-flow-svg" width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
            <defs>
              {(["default", "active", "success", "warning", "muted"] as const).map((tone) => (
                <marker
                  key={tone}
                  id={`${markerBase}-${tone}`}
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 1.5 L 8.8 5 L 1 8.5 z" className={`ds-flow-arrow tone-${tone}`} />
                </marker>
              ))}
            </defs>

            {edges.map((edge) => {
              const fromNode = nodeMap.get(edge.from)
              const toNode = nodeMap.get(edge.to)
              if (!fromNode || !toNode) return null
              const { path } = computeEdgeGeometry(fromNode, toNode, direction)
              const tone = edge.tone ?? "default"
              return <g key={edge.id}>
                <path
                  d={path}
                  className={cn(
                    "ds-flow-edge",
                    `tone-${tone}`,
                    edge.dashed && "is-dashed",
                    edge.animated && "is-animated",
                  )}
                  markerEnd={`url(#${markerBase}-${tone})`}
                />
              </g>
            })}
          </svg>

          {edges.map((edge) => {
            if (!edge.label) return null
            const fromNode = nodeMap.get(edge.from)
            const toNode = nodeMap.get(edge.to)
            if (!fromNode || !toNode) return null
            const { mx, my } = computeEdgeGeometry(fromNode, toNode, direction)
            return <span
              key={`label-${edge.id}`}
              className={cn("ds-flow-edge-label", `tone-${edge.tone ?? "default"}`)}
              style={{ left: mx, top: my }}
            >
              {edge.label}
            </span>
          })}

          {nodes.map((node) => <FlowNodeCard
            key={node.id}
            node={node}
            direction={direction}
            selected={selectedId === node.id}
            draggable={!!onMoveNode}
            onSelect={onSelectNode}
            onPointerDown={(event) => beginDrag(node, event)}
            style={{
              position: "absolute",
              left: node.x,
              top: node.y,
              width: node.width ?? DEFAULT_NODE_WIDTH,
              minHeight: node.height ?? DEFAULT_NODE_HEIGHT,
            }}
          />)}
        </div>
      </div>
    </div>
  </div>
}

export function FlowStepper({
  steps,
  currentIndex,
  onSelect,
  className,
}: {
  steps: readonly FlowStepItem[]
  currentIndex: number
  onSelect?: (index: number) => void
  className?: string
}) {
  return <ol className={cn("ds-flow-stepper", className)}>
    {steps.map((step, index) => {
      const state = index < currentIndex ? "done" : index === currentIndex ? "active" : "pending"
      return <li key={step.id} className={cn("ds-flow-step", `is-${state}`)}>
        <button
          type="button"
          className="ds-flow-step-btn"
          aria-current={state === "active" ? "step" : undefined}
          onClick={() => onSelect?.(index)}
        >
          <span className="ds-flow-step-dot">
            {state === "done" ? <Check size={13} strokeWidth={2.6} /> : <span className="tabular-nums">{index + 1}</span>}
          </span>
          <span className="ds-flow-step-copy">
            <strong>{step.title}{step.meta && <small>{step.meta}</small>}</strong>
            <span>{step.description}</span>
          </span>
        </button>
      </li>
    })}
  </ol>
}
