import { useState, type ReactNode } from "react"
import { Bookmark, Check, Heart, MapPin, MessageCircle, Send, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export type AvatarTone = "blue" | "mocha" | "iris" | "amber" | "sage"

export function StoryAvatar({
  label,
  tone = "blue",
  size = "md",
  ring = false,
  online = false,
  className,
}: {
  label: string
  tone?: AvatarTone
  size?: "xs" | "sm" | "md" | "lg"
  ring?: boolean
  online?: boolean
  className?: string
}) {
  return <span className={cn("ds-avatar-wrap", className)}>
    <span className={cn("ds-story-avatar", `ds-size-${size}`, `ds-tone-${tone}`, ring && "ds-has-ring")} aria-hidden="true">
      <span>{label.slice(0, 1)}</span>
    </span>
    {online && <i className="ds-online-dot" aria-label="在线" />}
  </span>
}

export function FollowButton({
  state,
  onToggle,
  size = "md",
  className,
}: {
  state: "none" | "following" | "mutual"
  onToggle: () => void
  size?: "sm" | "md"
  className?: string
}) {
  const active = state !== "none"
  const text = state === "mutual" ? "已互关" : state === "following" ? "已关注" : "+ 关注"
  return <button
    type="button"
    aria-pressed={active}
    onClick={onToggle}
    className={cn("ds-follow-pill", `ds-follow-${size}`, active && "is-following", className)}
  >
    {active && <Check size={size === "sm" ? 11 : 12} />}
    <span>{text}</span>
  </button>
}

export function SegmentedPills<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  className,
}: {
  items: readonly { id: T; label: string }[]
  value: T
  onChange: (next: T) => void
  ariaLabel: string
  className?: string
}) {
  return <div className={cn("ds-segmented-pills", className)} role="tablist" aria-label={ariaLabel}>
    {items.map((item) => <button
      key={item.id}
      type="button"
      role="tab"
      aria-selected={value === item.id}
      onClick={() => onChange(item.id)}
    >
      {item.label}
    </button>)}
  </div>
}

export function TopicChip({
  label,
  variant = "topic",
  active = false,
  onClick,
  className,
}: {
  label: string
  variant?: "topic" | "location"
  active?: boolean
  onClick?: () => void
  className?: string
}) {
  const cls = cn("ds-topic-chip", variant === "location" && "is-location", active && "is-active", className)
  if (!onClick) {
    return <span className={cls}>
      {variant === "location" && <MapPin size={12} />}
      <span>{label}</span>
    </span>
  }
  return <button type="button" aria-pressed={active} onClick={onClick} className={cls}>
    {variant === "location" && <MapPin size={12} />}
    <span>{label}</span>
  </button>
}

export function ReactionBar({
  likes,
  liked,
  comments,
  bookmarks,
  bookmarked,
  shares = 0,
  onLike,
  onComment,
  onBookmark,
  onShare,
  bordered = false,
  className,
}: {
  likes: number
  liked: boolean
  comments: number
  bookmarks: number
  bookmarked: boolean
  shares?: number
  onLike: () => void
  onComment?: () => void
  onBookmark: () => void
  onShare?: () => void
  bordered?: boolean
  className?: string
}) {
  const formatCount = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n))
  return <div className={cn("ds-reaction-bar", bordered && "is-bordered", className)}>
    <button type="button" className={cn("ds-reaction-btn", liked && "is-liked")} aria-pressed={liked} onClick={onLike}>
      <Heart size={15} fill={liked ? "currentColor" : "none"} />
      <span>{formatCount(likes)}</span>
    </button>
    <button type="button" className="ds-reaction-btn" onClick={onComment}>
      <MessageCircle size={15} />
      <span>{formatCount(comments)}</span>
    </button>
    <button type="button" className={cn("ds-reaction-btn", bookmarked && "is-saved")} aria-pressed={bookmarked} onClick={onBookmark}>
      <Bookmark size={15} fill={bookmarked ? "currentColor" : "none"} />
      <span>{formatCount(bookmarks)}</span>
    </button>
    {onShare && <button type="button" className="ds-reaction-btn" onClick={onShare} aria-label="分享">
      <Share2 size={15} />
      <span>{formatCount(shares)}</span>
    </button>}
  </div>
}

export function ChatBubble({
  from,
  text,
  time,
  className,
}: {
  from: "peer" | "me"
  text: string
  time?: string
  className?: string
}) {
  return <div className={cn("ds-chat-bubble-row", from === "me" ? "is-me" : "is-peer", className)}>
    <div className="ds-chat-bubble">{text}</div>
    {time && <small>{time}</small>}
  </div>
}

export function GlassComposer({
  placeholder = "写下你的想法…",
  buttonLabel = "发送",
  iconOnly = false,
  onSend,
  className,
}: {
  placeholder?: string
  buttonLabel?: string
  iconOnly?: boolean
  onSend: (text: string) => void
  className?: string
}) {
  const [value, setValue] = useState("")
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!value.trim()) return
    onSend(value.trim())
    setValue("")
  }
  return <form className={cn("ds-glass-composer glass-panel", className)} onSubmit={handleSubmit}>
    <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
    <Button type="submit" size="sm" disabled={!value.trim()} aria-label={buttonLabel}>
      <Send size={13} />
      {!iconOnly && <span>{buttonLabel}</span>}
    </Button>
  </form>
}

export function FeedPostCard({
  author,
  meta,
  avatarTone = "blue",
  followState,
  onToggleFollow,
  content,
  tags,
  media,
  footer,
  className,
}: {
  author: string
  meta: string
  avatarTone?: AvatarTone
  followState?: "none" | "following" | "mutual"
  onToggleFollow?: () => void
  content: string
  tags?: string[]
  media?: ReactNode
  footer?: ReactNode
  className?: string
}) {
  return <article className={cn("ds-feed-card", className)}>
    <header className="ds-feed-head">
      <div className="ds-feed-author">
        <StoryAvatar label={author} tone={avatarTone} size="sm" />
        <span><strong>{author}</strong><small>{meta}</small></span>
      </div>
      {followState && onToggleFollow && <FollowButton state={followState} onToggle={onToggleFollow} />}
    </header>
    <p className="ds-feed-copy">{content}</p>
    {tags && tags.length > 0 && <div className="ds-feed-tags">
      {tags.map((tag) => <TopicChip key={tag} label={tag} />)}
    </div>}
    {media && <div className="ds-feed-media">{media}</div>}
    {footer}
  </article>
}
