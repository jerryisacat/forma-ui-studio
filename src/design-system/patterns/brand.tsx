import type { ButtonHTMLAttributes } from "react"
import { Check, ChevronRight, Layers3, Shapes, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export type StatusLabel = "进行中" | "已完成" | "规划中"
export type ProjectIconName = "layers" | "sparkles" | "shape"
export type ProjectTone = "green" | "lilac" | "sand"

const projectIcons = { layers: Layers3, sparkles: Sparkles, shape: Shapes }

export function Mark({ small = false }: { small?: boolean }) {
  return <span className={small ? "brand-mark brand-small" : "brand-mark"}><Layers3 aria-hidden /></span>
}

export function IconButton({ label, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return <Button type="button" variant="ghost" size="icon" {...props} className={`icon-button ${props.className ?? ""}`} aria-label={label} title={label}>{children}</Button>
}

export function ProjectIcon({ icon, color }: { icon: ProjectIconName; color: ProjectTone }) {
  const Icon = projectIcons[icon]
  return <span className={`project-icon color-${color}`}><Icon size={17} /></span>
}

export function ProjectBadge({ status }: { status: StatusLabel }) {
  return <Badge className={`status-pill ${status === "进行中" ? "active-status" : status === "已完成" ? "done-status" : "planned-status"}`}><i />{status}</Badge>
}

export function Meter({ value, label }: { value: number; label: string }) {
  return <Progress value={value} aria-label={label} className="meter" />
}

export function ListArrow() {
  return <ChevronRight className="list-arrow" size={16} aria-hidden />
}

export function SuccessIcon() {
  return <span className="success-emblem"><Check size={34} strokeWidth={2.6} /></span>
}
