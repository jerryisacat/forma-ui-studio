import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  FlowCanvas, FlowNodeCard, FlowStepper,
  type FlowEdge, type FlowNode, type FlowNodeStatus, type FlowStepItem,
} from "@/design-system/patterns/flowchart"
import { LabCard } from "./LabCard"

const initialCanvasNodes: FlowNode[] = [
  { id: "trigger", kind: "trigger", title: "提交设计稿", subtitle: "评审工单触发", metric: "0 ms", status: "success", x: 18, y: 108, width: 170 },
  { id: "agent", kind: "agent", title: "AI 规范扫描", subtitle: "潘通配色与留白", metric: "140 ms", status: "success", x: 234, y: 108, width: 172 },
  { id: "condition", kind: "condition", title: "对比度校验", subtitle: "WCAG AA ≥ 4.5", metric: "32 ms", status: "running", x: 452, y: 108, width: 172 },
  { id: "publish", kind: "end", title: "发布预览包", subtitle: "双端同步上线", metric: "1.4 s", status: "idle", x: 678, y: 30, width: 172 },
  { id: "revise", kind: "action", title: "回退修订", subtitle: "生成差异清单", status: "warning", x: 678, y: 186, width: 172 },
]

const initialCanvasEdges: FlowEdge[] = [
  { id: "e1", from: "trigger", to: "agent", tone: "success" },
  { id: "e2", from: "agent", to: "condition", tone: "active", animated: true },
  { id: "e3", from: "condition", to: "publish", label: "通过", tone: "active", animated: true },
  { id: "e4", from: "condition", to: "revise", label: "需微调", tone: "warning", dashed: true },
]

const verticalNodes: FlowNode[] = [
  { id: "v1", kind: "trigger", title: "收到审批申请", subtitle: "工单 #204", status: "success", x: 96, y: 14, width: 184 },
  { id: "v2", kind: "condition", title: "预算阈值判断", subtitle: "≥ ¥50,000", status: "running", x: 96, y: 132, width: 184 },
  { id: "v3", kind: "end", title: "自动归档通过", subtitle: "快速通道", status: "success", x: 12, y: 274, width: 168 },
  { id: "v4", kind: "action", title: "转主管复核", subtitle: "人工确认", status: "warning", x: 196, y: 274, width: 168 },
]

const verticalEdges: FlowEdge[] = [
  { id: "ve1", from: "v1", to: "v2", tone: "success" },
  { id: "ve2", from: "v2", to: "v3", label: "低于阈值", tone: "active", animated: true },
  { id: "ve3", from: "v2", to: "v4", label: "需复核", tone: "muted", dashed: true },
]

const baseStepperItems = [
  { id: "s1", title: "需求提交", description: "明确产品形态与目标端侧", doneTime: "10:00" },
  { id: "s2", title: "视觉评审", description: "校验 3 套潘通配色与留白", doneTime: "11:20" },
  { id: "s3", title: "组件联调", description: "核对交互动效与键盘焦点", doneTime: "14:15" },
  { id: "s4", title: "发布归档", description: "通过构建并 Squash Merge", doneTime: "已完成" },
] as const

const statusOptions: readonly { id: FlowNodeStatus; label: string }[] = [
  { id: "idle", label: "待执行" },
  { id: "running", label: "运行中" },
  { id: "success", label: "已完成" },
  { id: "warning", label: "需复核" },
  { id: "error", label: "已中断" },
]

const galleryNodes: Omit<FlowNode, "x" | "y" | "status">[] = [
  { id: "g-trigger", kind: "trigger", title: "事件触发器", subtitle: "Webhook / 定时", metric: "0 ms" },
  { id: "g-agent", kind: "agent", title: "AI 智能体", subtitle: "语义分析与路由", metric: "240 ms" },
  { id: "g-condition", kind: "condition", title: "条件分支", subtitle: "规则表达式判断", metric: "12 ms" },
  { id: "g-action", kind: "action", title: "执行动作", subtitle: "写入状态或发通知", metric: "86 ms" },
  { id: "g-end", kind: "end", title: "完成输出", subtitle: "产出结构化结果" },
]

export function FlowchartBench({ notify }: { notify: (message: string) => void }) {
  const [nodes, setNodes] = useState<FlowNode[]>(initialCanvasNodes)
  const [edges, setEdges] = useState<FlowEdge[]>(initialCanvasEdges)
  const [selectedId, setSelectedId] = useState<string>("condition")
  const [simulating, setSimulating] = useState(false)
  const [galleryStatus, setGalleryStatus] = useState<FlowNodeStatus>("running")
  const [stepIndex, setStepIndex] = useState(2)
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t))
    timersRef.current = []
  }

  useEffect(() => clearTimers, [])

  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[0]
  const stepperItems: FlowStepItem[] = baseStepperItems.map((item, idx) => ({
    id: item.id,
    title: item.title,
    description: item.description,
    meta: idx < stepIndex ? item.doneTime : idx === stepIndex ? "进行中" : "待完成",
  }))

  function moveNode(id: string, x: number, y: number) {
    setNodes((prev) => prev.map((item) => (item.id === id ? { ...item, x, y } : item)))
  }

  function resetLayout() {
    clearTimers()
    setSimulating(false)
    setNodes(initialCanvasNodes)
    setEdges(initialCanvasEdges)
    setSelectedId("condition")
    notify("流程图布局已恢复默认")
  }

  function updateSelectedStatus(status: FlowNodeStatus) {
    setNodes((prev) => prev.map((item) => (item.id === selectedNode.id ? { ...item, status } : item)))
  }

  function simulateRun() {
    clearTimers()
    setSimulating(true)
    const sequence = ["trigger", "agent", "condition", "publish"] as const

    const setStep = (activeIdx: number) => {
      const activeId = sequence[activeIdx]
      setSelectedId(activeId)
      setNodes((prev) => prev.map((node) => {
        const idx = sequence.indexOf(node.id as (typeof sequence)[number])
        if (idx === -1) return { ...node, status: "idle" }
        if (idx < activeIdx) return { ...node, status: "success" }
        if (idx === activeIdx) return { ...node, status: "running" }
        return { ...node, status: "idle" }
      }))
      setEdges([
        { id: "e1", from: "trigger", to: "agent", tone: activeIdx >= 1 ? (activeIdx === 1 ? "active" : "success") : "muted", animated: activeIdx === 1 },
        { id: "e2", from: "agent", to: "condition", tone: activeIdx >= 2 ? (activeIdx === 2 ? "active" : "success") : "muted", animated: activeIdx === 2 },
        { id: "e3", from: "condition", to: "publish", label: "通过", tone: activeIdx >= 3 ? "active" : "muted", animated: activeIdx === 3 },
        { id: "e4", from: "condition", to: "revise", label: "需微调", tone: "muted", dashed: true },
      ])
    }

    sequence.forEach((_, idx) => {
      const id = window.setTimeout(() => setStep(idx), idx * 620)
      timersRef.current.push(id)
    })

    const finishId = window.setTimeout(() => {
      setNodes((prev) => prev.map((node) => (sequence.includes(node.id as (typeof sequence)[number]) ? { ...node, status: "success" } : { ...node, status: "idle" })))
      setEdges([
        { id: "e1", from: "trigger", to: "agent", tone: "success" },
        { id: "e2", from: "agent", to: "condition", tone: "success" },
        { id: "e3", from: "condition", to: "publish", label: "通过", tone: "success" },
        { id: "e4", from: "condition", to: "revise", label: "需微调", tone: "muted", dashed: true },
      ])
      setSimulating(false)
      notify("流水线模拟运行完成")
    }, sequence.length * 620)
    timersRef.current.push(finishId)
  }

  return <div className="lab-stack">
    <LabCard
      title="交互式分支流程图画布 FlowCanvas"
      note="源码位于 src/design-system/patterns/flowchart.tsx；支持自由拖拽节点实时重算贝塞尔连线、缩放、分支胶囊标签与「模拟运行」步骤演示。"
    >
      <FlowCanvas
        nodes={nodes}
        edges={edges}
        width={868}
        height={292}
        selectedId={selectedId}
        onSelectNode={(node) => setSelectedId(node.id)}
        onMoveNode={moveNode}
        onResetLayout={resetLayout}
        onSimulateRun={simulateRun}
        simulating={simulating}
      />
      <div className="flow-inspector-bar">
        <div className="flow-inspector-info">
          <strong>当前选中：{selectedNode.title}</strong>
          <code className="tabular-nums">x: {selectedNode.x} · y: {selectedNode.y}</code>
        </div>
        <div className="control-group flow-status-group" role="group" aria-label="切换选中节点状态">
          {statusOptions.map((item) => <button
            key={item.id}
            type="button"
            aria-pressed={(selectedNode.status ?? "idle") === item.id}
            onClick={() => updateSelectedStatus(item.id)}
          >
            {item.label}
          </button>)}
        </div>
      </div>
    </LabCard>

    <div className="lab-two">
      <LabCard title="节点类型与状态图谱 FlowNodeCard" note="5 类标准节点（触发起点 / 智能处理 / 条件分支 / 执行动作 / 流程终点）× 5 种执行状态，自动响应 3 套潘通主题。">
        <div className="control-group" role="group" aria-label="预览节点状态">
          {statusOptions.map((item) => <button
            key={item.id}
            type="button"
            aria-pressed={galleryStatus === item.id}
            onClick={() => setGalleryStatus(item.id)}
          >
            {item.label}
          </button>)}
        </div>
        <div className="component-bench glass-bench flow-node-gallery">
          {galleryNodes.map((item) => <FlowNodeCard
            key={item.id}
            node={{ ...item, x: 0, y: 0, status: galleryStatus }}
            onSelect={(node) => notify(`已选中「${node.title}」节点`)}
          />)}
        </div>
      </LabCard>

      <LabCard title="纵向分支与连线语义 FlowCanvas (TB)" note="支持自上而下（TB）纵向排布，区分已完成实线、运行流光虚线、条件标签胶囊与弱化次路径。">
        <FlowCanvas
          nodes={verticalNodes}
          edges={verticalEdges}
          direction="TB"
          width={376}
          height={374}
          showControls={false}
          onSelectNode={(node) => notify(`查看纵向节点：${node.title}`)}
        />
      </LabCard>
    </div>

    <LabCard title="轻量线性步骤流 FlowStepper" note="适合表单、审批或发布进度的响应式线性步骤条，支持点按任意节点预览完成 / 进行中 / 待完成态。">
      <div className="component-bench glass-bench column-bench">
        <FlowStepper steps={stepperItems} currentIndex={stepIndex} onSelect={setStepIndex} />
        <div className="compact">
          <Button variant="outline" size="sm" disabled={stepIndex <= 0} onClick={() => setStepIndex((i) => Math.max(0, i - 1))}><ArrowLeft size={14} />上一步</Button>
          <Button size="sm" disabled={stepIndex >= stepperItems.length} onClick={() => setStepIndex((i) => Math.min(stepperItems.length, i + 1))}>
            {stepIndex >= stepperItems.length - 1 ? "完成全部" : "下一步"}<ArrowRight size={14} />
          </Button>
        </div>
      </div>
    </LabCard>
  </div>
}
