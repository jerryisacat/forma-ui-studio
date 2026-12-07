import { type ReactNode } from "react"
import { CircleAlert, Image as ImageIcon, LoaderCircle, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

export type LoadingImageVariant = "bar" | "percent"
export type LoadingImageStatus = "loading" | "loaded" | "error"
export type LoadingImageAspect = "16:9" | "4:3" | "1:1" | "auto"
export type LoadingImageSurface = "glass" | "tinted" | "solid"

export interface LoadingImageProps {
  variant?: LoadingImageVariant
  status?: LoadingImageStatus
  progress?: number
  label?: string
  detail?: string
  src?: string
  alt?: string
  children?: ReactNode
  aspect?: LoadingImageAspect
  surface?: LoadingImageSurface
  onRetry?: () => void
  retryLabel?: string
  className?: string
}

export function LoadingImage({
  variant = "bar",
  status,
  progress,
  label = "正在读取",
  detail,
  src,
  alt = "",
  children,
  aspect = "16:9",
  surface = "glass",
  onRetry,
  retryLabel = "重新读取",
  className,
}: LoadingImageProps) {
  const clamped =
    progress === undefined
      ? undefined
      : Math.min(100, Math.max(0, Math.round(progress)))

  const hasMedia = Boolean(src || children)
  const resolvedStatus: LoadingImageStatus =
    status ?? (clamped !== undefined && clamped >= 100 && hasMedia ? "loaded" : "loading")

  const isLoading = resolvedStatus === "loading"
  const isLoaded = resolvedStatus === "loaded"
  const isError = resolvedStatus === "error"
  const isIndeterminate = variant === "bar" && clamped === undefined

  return (
    <figure
      className={cn(
        "ds-loading-img",
        `is-aspect-${aspect.replace(":", "-")}`,
        `is-surface-${surface}`,
        `is-status-${resolvedStatus}`,
        className,
      )}
      aria-busy={isLoading}
      data-slot="loading-image"
      data-variant={variant}
      data-status={resolvedStatus}
    >
      {/* Blurred preview underlay while loading -> crisp fade-in once loaded */}
      {hasMedia && !isError && (
        <div className={cn("ds-loading-img-media", isLoaded && "is-ready")} aria-hidden={!isLoaded}>
          {src ? <img src={src} alt={alt} loading="lazy" /> : children}
        </div>
      )}

      {/* Subtle shimmering placeholder backdrop while loading */}
      {isLoading && <div className="ds-loading-img-backdrop" aria-hidden="true" />}

      {isLoading && variant === "bar" && (
        <div
          className="ds-loading-img-card is-bar"
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clamped}
        >
          <div className="ds-loading-img-head">
            <span className="ds-loading-img-icon" aria-hidden="true">
              <ImageIcon size={15} />
            </span>
            <div className="ds-loading-img-copy">
              <strong className="ds-loading-img-label">{label}</strong>
              {detail && <span className="ds-loading-img-detail">{detail}</span>}
            </div>
          </div>
          <div className={cn("ds-loading-img-track", isIndeterminate && "is-indeterminate")}>
            <div
              className="ds-loading-img-fill"
              style={isIndeterminate ? undefined : { width: `${clamped ?? 0}%` }}
            />
          </div>
        </div>
      )}

      {isLoading && variant === "percent" && (
        <div
          className="ds-loading-img-card is-percent"
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clamped ?? 0}
        >
          <div className="ds-loading-img-percent-left">
            <span className="ds-loading-img-spinner" aria-hidden="true">
              <LoaderCircle size={15} />
            </span>
            <div className="ds-loading-img-copy">
              <strong className="ds-loading-img-label">{label}</strong>
              {detail && <span className="ds-loading-img-detail">{detail}</span>}
            </div>
          </div>
          <span className="ds-loading-img-percent-val" aria-live="polite">
            {clamped ?? 0}%
          </span>
        </div>
      )}

      {isError && (
        <div className="ds-loading-img-card is-error" role="alert">
          <span className="ds-loading-img-error-icon" aria-hidden="true">
            <CircleAlert size={18} />
          </span>
          <strong className="ds-loading-img-label">图片读取失败</strong>
          {detail && <span className="ds-loading-img-detail">{detail}</span>}
          {onRetry && (
            <button type="button" className="ds-loading-img-retry" onClick={onRetry}>
              <RotateCcw size={13} />
              <span>{retryLabel}</span>
            </button>
          )}
        </div>
      )}
    </figure>
  )
}
