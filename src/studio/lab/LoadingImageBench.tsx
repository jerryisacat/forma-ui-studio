import { useEffect, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { LoadingImage, type LoadingImageStatus } from "@/design-system/patterns/loading-image"
import { LabCard } from "./LabCard"

type DemoMode = "auto" | "complete" | "manual" | "error"

function SamplePhotoArtwork({ variant }: { variant: "coast" | "studio" }) {
  if (variant === "studio") {
    return (
      <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="极简工作室桌面光影插画">
        <defs>
          <linearGradient id="li-studio-bg" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="56%" stopColor="var(--muted)" />
            <stop offset="100%" stopColor="var(--card)" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#li-studio-bg)" />
        <circle cx="512" cy="86" r="88" fill="var(--primary)" fillOpacity="0.14" />
        <rect x="64" y="54" width="320" height="198" rx="22" fill="var(--card)" stroke="var(--border)" strokeWidth="1.5" />
        <rect x="92" y="84" width="144" height="14" rx="7" fill="var(--primary)" fillOpacity="0.82" />
        <rect x="92" y="112" width="246" height="9" rx="4.5" fill="var(--muted-foreground)" fillOpacity="0.3" />
        <rect x="92" y="130" width="198" height="9" rx="4.5" fill="var(--muted-foreground)" fillOpacity="0.22" />
        <rect x="92" y="164" width="108" height="44" rx="14" fill="var(--accent)" />
        <rect x="214" y="164" width="124" height="44" rx="14" fill="var(--primary)" fillOpacity="0.16" />
        <rect x="336" y="152" width="240" height="154" rx="22" fill="var(--primary)" fillOpacity="0.88" />
        <circle cx="386" cy="202" r="22" fill="#ffffff" fillOpacity="0.26" />
        <rect x="364" y="246" width="156" height="10" rx="5" fill="#ffffff" fillOpacity="0.88" />
        <rect x="364" y="266" width="108" height="8" rx="4" fill="#ffffff" fillOpacity="0.56" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="海岸暮色渐变风景插画">
      <defs>
        <linearGradient id="li-coast-sky" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.92" />
          <stop offset="55%" stopColor="var(--chart-2)" stopOpacity="0.78" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#li-coast-sky)" />
      <circle cx="468" cy="108" r="64" fill="#ffffff" fillOpacity="0.24" />
      <circle cx="468" cy="108" r="38" fill="#ffffff" fillOpacity="0.38" />
      <path d="M0 248 Q160 198 320 236 T640 218 L640 360 L0 360 Z" fill="var(--brand-deep)" fillOpacity="0.42" />
      <path d="M0 284 Q180 246 360 278 T640 264 L640 360 L0 360 Z" fill="var(--brand-deep)" fillOpacity="0.68" />
    </svg>
  )
}

function isMotionReduced() {
  return (
    document.documentElement.dataset.motion === "reduced" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function LoadingImageBench({ notify }: { notify: (message: string) => void }) {
  const [mode, setMode] = useState<DemoMode>("auto")
  const [autoProgress, setAutoProgress] = useState(() => (isMotionReduced() ? 68 : 24))
  const [manualProgress, setManualProgress] = useState(64)

  useEffect(() => {
    if (mode === "manual" || mode === "error") return

    if (mode === "auto" && isMotionReduced()) {
      setAutoProgress(68)
      return
    }

    let holdTimeout: number | undefined
    const steps = mode === "complete" ? [14, 38, 66, 89, 100] : [12, 34, 58, 82, 100]
    let stepIndex = 0
    setAutoProgress(steps[0])

    const intervalId = window.setInterval(() => {
      stepIndex += 1
      if (stepIndex < steps.length) {
        setAutoProgress(steps[stepIndex])
      } else if (mode === "auto") {
        if (holdTimeout !== undefined) return
        holdTimeout = window.setTimeout(() => {
          holdTimeout = undefined
          stepIndex = 0
          setAutoProgress(steps[0])
        }, 1600)
      }
    }, 620)

    return () => {
      window.clearInterval(intervalId)
      if (holdTimeout !== undefined) window.clearTimeout(holdTimeout)
    }
  }, [mode])

  const activeProgress = mode === "manual" ? manualProgress : autoProgress
  const activeStatus: LoadingImageStatus =
    mode === "error"
      ? "error"
      : activeProgress >= 100
        ? "loaded"
        : "loading"

  return (
    <LabCard
      title="图片加载状态与读取进度 LoadingImage"
      note="源码位于 src/design-system/patterns/loading-image.tsx；提供「下方状态栏」与「右侧跳百分比」两种读取反馈，加载完成时渐进淡入清晰画面。"
    >
      <div className="lab-stack">
        <div className="control-group" role="group" aria-label="图片加载演示模式" style={{ marginBottom: 0 }}>
          {([
            ["auto", "自动循环演示"],
            ["complete", "读完展示原图"],
            ["manual", "手动拖进度"],
            ["error", "加载失败"],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === "manual" && (
          <div className="component-bench glass-bench column-bench">
            <div className="compact" style={{ justifyContent: "space-between", width: "100%" }}>
              <span className="lab-control-caption">拖动调整读取进度</span>
              <strong className="tabular-nums" style={{ fontSize: 13 }}>
                {manualProgress}%（{manualProgress >= 100 ? "已加载原图" : "正在读取"}）
              </strong>
            </div>
            <Slider
              aria-label="调整图片读取进度"
              value={[manualProgress]}
              max={100}
              onValueChange={([value]) => setManualProgress(value)}
            />
          </div>
        )}

        <div className="lab-two">
          <div className="component-bench glass-bench column-bench">
            <span className="lab-control-caption">类型 1 · 显示「正在读取」，下方走状态栏</span>
            <LoadingImage
              variant="bar"
              status={activeStatus}
              progress={activeProgress}
              label="正在读取"
              detail="1920 × 1080 · WEBP"
              onRetry={() => {
                setMode("auto")
                notify("已重新开始读取图片（状态栏型）")
              }}
            >
              <SamplePhotoArtwork variant="coast" />
            </LoadingImage>
          </div>

          <div className="component-bench glass-bench column-bench">
            <span className="lab-control-caption">类型 2 · 显示「正在读取」，右侧跳百分比</span>
            <LoadingImage
              variant="percent"
              status={activeStatus}
              progress={activeProgress}
              label="正在读取"
              detail="HDR 原图缓存"
              surface="tinted"
              onRetry={() => {
                setMode("auto")
                notify("已重新开始读取图片（百分比型）")
              }}
            >
              <SamplePhotoArtwork variant="studio" />
            </LoadingImage>
          </div>
        </div>
      </div>
    </LabCard>
  )
}
