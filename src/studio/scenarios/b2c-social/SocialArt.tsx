import { Sparkles } from "lucide-react"
import type { ArtVariant, SocialUser } from "./fixtures"

const artMeta: Record<ArtVariant, { title: string; badge: string }> = {
  sunrise: { title: "MORNING LIGHT", badge: "07:45 · 35mm" },
  coffee: { title: "POUR OVER", badge: "90°C · 1:15" },
  gallery: { title: "ATELIER SPACE", badge: "EXHIBITION" },
  coast: { title: "BLUE HOUR", badge: "18:20 · COAST" },
  vinyl: { title: "LATE JAZZ", badge: "33 RPM · SIDE A" },
  forest: { title: "MIST VALLEY", badge: "WEEKEND" },
  rooftop: { title: "DUSK SKY", badge: "19:05 · ROOF" },
  studio: { title: "QUIET DESK", badge: "WORKSPACE" },
}

export function LumaMark({ small }: { small?: boolean }) {
  return <span className={`luma-mark ${small ? "is-small" : ""}`} aria-hidden="true">
    <Sparkles size={small ? 13 : 15} strokeWidth={2.3} />
  </span>
}

export function SocialAvatar({ user, size = "md", ring }: { user: SocialUser; size?: "xs" | "sm" | "md" | "lg"; ring?: boolean }) {
  return <span className={`social-avatar size-${size} tone-${user.tone} ${ring ? "has-ring" : ""}`} aria-hidden="true">
    <span>{user.name.slice(0, 1)}</span>
  </span>
}

export function EditorialMedia({
  variant,
  caption,
  compact,
  hideCaption,
}: {
  variant: ArtVariant
  caption?: string
  compact?: boolean
  hideCaption?: boolean
}) {
  const meta = artMeta[variant]
  return <div className={`editorial-media art-${variant} ${compact ? "is-compact" : ""}`}>
    <span className="editorial-orb orb-a" aria-hidden="true" />
    <span className="editorial-orb orb-b" aria-hidden="true" />
    <span className="editorial-grid" aria-hidden="true" />
    <span className="editorial-frame-line" aria-hidden="true" />
    <div className="editorial-overlay">
      <span className="editorial-badge">{meta.badge}</span>
      {!hideCaption && <div className="editorial-meta">
        <strong>{meta.title}</strong>
        {caption && <small>{caption}</small>}
      </div>}
    </div>
  </div>
}
