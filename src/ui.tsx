import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from "react"
import { BatteryFull, Check, ChevronRight, CircleAlert, FolderOpen, Layers3, LockKeyhole, Signal, Wifi, WifiOff, X } from "lucide-react"
import { Dialog, DialogClose, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Dialog as DialogPrimitive } from "radix-ui"
import type { Platform, PreviewState, Project } from "./catalog"
import { projectIcons } from "./catalog"

export function Mark({ small = false }: { small?: boolean }) {
  return <span className={small ? "brand-mark brand-small" : "brand-mark"}><Layers3 aria-hidden /></span>
}

export function IconButton({ label, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return <Button type="button" variant="ghost" size="icon" {...props} className={`icon-button ${props.className ?? ""}`} aria-label={label} title={label}>{children}</Button>
}

export function ProjectIcon({ project }: { project: Project }) {
  const Icon = projectIcons[project.icon]
  return <span className={`project-icon color-${project.color}`}><Icon size={17} /></span>
}

export function ProjectBadge({ status }: { status: Project["status"] }) {
  return <Badge className={`status-pill ${status === "进行中" ? "active-status" : status === "已完成" ? "done-status" : "planned-status"}`}><i />{status}</Badge>
}

export function Meter({ value, label }: { value: number; label: string }) {
  return <Progress value={value} aria-label={label} className="meter" />
}

export function StatusBar() {
  return <div className="phone-status" aria-hidden="true"><strong>9:41</strong><span className="camera-island" /><span className="status-icons"><Signal size={12} fill="currentColor" /><Wifi size={13} /><BatteryFull size={16} /></span></div>
}

export function GlassSparkles() {
  return <span className="glass-sparkles" aria-hidden="true"><i /><i /><i /></span>
}

export function PreviewDialog({ open, onClose, title, description, platform, container, children }: {
  open: boolean; onClose: () => void; title: string; description: string; platform?: Platform; container?: HTMLElement | null; children: ReactNode
}) {
  return <Dialog open={open} onOpenChange={(next) => { if (!next) onClose() }}>
    <DialogPrimitive.Portal container={container}>
      <DialogPrimitive.Overlay className={`preview-overlay ${container ? "local-overlay" : ""}`} />
      <DialogPrimitive.Content className={`preview-dialog glass-panel ${container ? "local-dialog" : ""} ${platform === "ios" ? "sheet-dialog" : ""}`}>
        <GlassSparkles />
        {platform === "ios" && <span className="sheet-handle" aria-hidden />}
        <div className="dialog-heading">
          <DialogTitle>{title}</DialogTitle>
          <DialogClose asChild><IconButton label="关闭"><X size={17} /></IconButton></DialogClose>
        </div>
        <DialogDescription>{description}</DialogDescription>
        <div className="dialog-body">{children}</div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  </Dialog>
}

const errorCopies = {
  empty: { icon: FolderOpen, title: "这里还没有内容", text: "新建一个项目后，就能在这里看到进度。", action: "新建项目" },
  error: { icon: CircleAlert, title: "内容加载失败", text: "暂时无法获取数据，请稍后重试。", action: "重新加载" },
  offline: { icon: WifiOff, title: "当前处于离线状态", text: "联网后即可恢复同步并继续操作。", action: "重试连接" },
  forbidden: { icon: LockKeyhole, title: "你没有访问权限", text: "请联系空间管理员获取权限。", action: "返回首页" },
}

export function StateSample({ state, onAction }: { state: Exclude<PreviewState, "default">; onAction: () => void }) {
  if (state === "loading") return <div className="skeleton-sample" role="status" aria-label="正在加载">
    <Skeleton className="skeleton-title" /><Skeleton className="skeleton-subtitle" /><Skeleton className="skeleton-hero" />
    {["one", "two", "three"].map((key) => <div className="skeleton-row" key={key}><Skeleton /><Skeleton /></div>)}
  </div>
  const copy = errorCopies[state]
  const Icon = copy.icon
  return <div className="empty-sample">
    <span className={`empty-icon state-${state}`}><Icon size={26} /></span>
    <h2>{copy.title}</h2><p>{copy.text}</p><Button onClick={onAction}>{copy.action}</Button>
  </div>
}

export function ListArrow() {
  return <ChevronRight className="list-arrow" size={16} aria-hidden />
}

export function SuccessIcon() {
  return <span className="success-emblem"><Check size={34} strokeWidth={2.6} /></span>
}

export function OrbitArtwork() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext("2d")
    if (!ctx) return
    const width = 480
    const height = 245
    const scale = Math.min(window.devicePixelRatio || 1, 2)
    el.width = width * scale
    el.height = height * scale
    ctx.scale(scale, scale)
    const bloom = ctx.createRadialGradient(335, 109, 6, 335, 109, 164)
    bloom.addColorStop(0, "rgba(179,237,85,.21)")
    bloom.addColorStop(.47, "rgba(115,174,59,.12)")
    bloom.addColorStop(1, "rgba(115,174,59,0)")
    ctx.fillStyle = bloom
    ctx.fillRect(0, 0, width, height)
    const rings = 53
    const fragments = 96
    const point = (t: number, angle: number) => {
      const theta = Math.PI * 2 * t
      const centerX = 317 + 101 * Math.cos(theta) + 22 * Math.sin(theta * 2)
      const centerY = 126 + 62 * Math.sin(theta) - 19 * Math.cos(theta)
      const radius = 32 + 10 * Math.sin(theta + 0.5) + 4 * Math.cos(3 * theta)
      const rotation = theta - .6
      const x = radius * Math.cos(angle)
      const y = radius * Math.sin(angle) * .58
      return [centerX + x * Math.cos(rotation) - y * Math.sin(rotation), centerY + x * Math.sin(rotation) + y * Math.cos(rotation)]
    }
    for (let ring = 0; ring < rings; ring++) {
      const t = ring / rings
      const light = (Math.cos(t * Math.PI * 2 + .73) + 1) / 2
      ctx.beginPath()
      for (let segment = 0; segment <= fragments; segment++) {
        const [x, y] = point(t, segment / fragments * Math.PI * 2)
        if (segment === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.lineWidth = 0.55 + light * 0.23
      ctx.strokeStyle = `rgba(${148 + Math.round(59 * light)}, ${193 + Math.round(51 * light)}, ${76 + Math.round(62 * light)}, ${.24 + light * .44})`
      ctx.stroke()
    }
    for (let strand = 0; strand < 11; strand++) {
      ctx.beginPath()
      for (let step = 0; step <= 128; step++) {
        const t = step / 128
        const [x, y] = point(t, strand / 11 * Math.PI * 2 + t * Math.PI * 2)
        if (step === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = "rgba(193,235,118,.26)"
      ctx.lineWidth = .61
      ctx.stroke()
    }
    const stars = [[192, 68], [254, 29], [457, 64], [434, 187], [226, 178], [368, 212], [164, 121]]
    for (const [x, y] of stars) {
      ctx.fillStyle = "rgba(220,246,154,.62)"
      ctx.fillRect(x, y, 1.5, 1.5)
    }
  }, [])
  return <canvas className="orbit-artwork" ref={canvas} aria-hidden />
}
