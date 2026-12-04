import type { ReactNode } from "react"
import { X } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { Dialog, DialogClose, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { IconButton } from "./brand"
import { GlassSparkles } from "./glass-sparkles"

export function PreviewDialog({ open, onClose, title, description, platform, container, children }: {
  open: boolean
  onClose: () => void
  title: string
  description: string
  platform?: "desktop" | "ios"
  container?: HTMLElement | null
  children: ReactNode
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
