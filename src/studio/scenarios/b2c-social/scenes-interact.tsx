import { useEffect, useRef, useState } from "react"
import {
  ArrowLeft, Check, CheckCheck, Eye, Heart, ImagePlus, MapPin, MessageCircle, Sparkles, UserPlus, X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { IconButton } from "@/design-system/patterns/brand"
import { GlassComposer, type GlassComposerHandle } from "@/design-system/patterns/social-kit"
import { composeMediaPresets, currentUserId, quickReplies, type ArtVariant, type SocialPost } from "./fixtures"
import { EditorialMedia, SocialAvatar } from "./SocialArt"
import type { SocialContentProps } from "./types"

const topicSuggestions = ["#今日光影切片", "#周末咖啡图鉴", "#我的桌面美学", "#胶片日记", "#周末出逃"] as const

export function ComposeScene(props: SocialContentProps) {
  const { users, createPost } = props
  const me = users.find((u) => u.id === currentUserId) ?? users[0]
  const [text, setText] = useState("")
  const [visibility, setVisibility] = useState<SocialPost["visibility"]>("public")
  const [selectedTags, setSelectedTags] = useState<string[]>(["#今日光影切片"])
  const [selectedMedia, setSelectedMedia] = useState<{ variant: ArtVariant; caption: string }[]>([
    { variant: "sunrise", caption: "清晨云蓝天际线" },
  ])
  const [withLocation, setWithLocation] = useState(true)
  const [error, setError] = useState("")

  function toggleTag(tag: string) {
    setSelectedTags((prev) => prev.includes(tag) ? prev.filter((item) => item !== tag) : prev.length < 3 ? [...prev, tag] : prev)
  }

  function togglePreset(preset: (typeof composeMediaPresets)[number]) {
    setSelectedMedia((prev) => {
      const exists = prev.some((item) => item.variant === preset.variant)
      if (exists) return prev.filter((item) => item.variant !== preset.variant)
      if (prev.length >= 3) return prev
      return [...prev, { variant: preset.variant, caption: preset.caption }]
    })
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!text.trim()) {
      setError("写下一点此刻的感受再发布吧。")
      return
    }
    createPost({
      text: text.trim(),
      tags: selectedTags,
      visibility,
      media: selectedMedia,
      location: withLocation ? me.location : undefined,
    })
  }

  return <form className="social-card compose-card" onSubmit={handleSubmit} noValidate>
    <div className="compose-top">
      <div className="social-author">
        <SocialAvatar user={me} size="sm" />
        <span><strong>{me.name}</strong><small>{me.handle}</small></span>
      </div>
      <Select value={visibility} onValueChange={(value) => setVisibility(value as SocialPost["visibility"])}>
        <SelectTrigger className="compose-visibility" aria-label="可见范围">
          <Eye size={13} />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="public">所有人可见</SelectItem>
          <SelectItem value="friends">互关好友可见</SelectItem>
          <SelectItem value="private">仅自己可见</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <div className="compose-editor">
      <Textarea
        value={text}
        maxLength={280}
        rows={4}
        placeholder="分享此刻的光影、音乐、咖啡或灵光一现…"
        aria-label="动态正文"
        onChange={(e) => { setText(e.target.value); setError("") }}
      />
      <div className="compose-counter-row">
        {error ? <span className="compose-error">{error}</span> : <span className="compose-hint">支持搭配最多 3 张氛围图与话题标签</span>}
        <small>{text.length} / 280</small>
      </div>
    </div>

    {selectedMedia.length > 0 && <div className={`compose-preview-grid count-${selectedMedia.length}`}>
      {selectedMedia.map((item) => <div className="compose-preview-tile" key={item.variant}>
        <EditorialMedia variant={item.variant} caption={item.caption} compact hideCaption={selectedMedia.length > 1} />
        <button type="button" className="tile-remove" aria-label={`移除${item.caption}`} onClick={() => setSelectedMedia((prev) => prev.filter((m) => m.variant !== item.variant))}><X size={12} /></button>
      </div>)}
    </div>}

    <div className="compose-section">
      <div className="compose-label"><ImagePlus size={14} /><span>模拟选片（{selectedMedia.length}/3）</span></div>
      <div className="preset-strip">
        {composeMediaPresets.map((preset) => {
          const picked = selectedMedia.some((m) => m.variant === preset.variant)
          return <button key={preset.variant} type="button" className={`preset-chip ${picked ? "is-picked" : ""}`} onClick={() => togglePreset(preset)}>
            <span className={`preset-swatch art-${preset.variant}`} />
            <span>{preset.label}</span>
          </button>
        })}
      </div>
    </div>

    <div className="compose-section">
      <div className="compose-label"><Sparkles size={14} /><span>添加话题（最多 3 个）</span></div>
      <div className="social-tag-row">
        {topicSuggestions.map((tag) => <button key={tag} type="button" className={`topic-chip ${selectedTags.includes(tag) ? "is-active" : ""}`} onClick={() => toggleTag(tag)}>{tag}</button>)}
      </div>
    </div>

    <div className="compose-footer">
      <button type="button" className={`location-toggle ${withLocation ? "is-on" : ""}`} onClick={() => setWithLocation(!withLocation)}>
        <MapPin size={13} /><span>{withLocation ? me.location : "添加位置"}</span>
      </button>
      <Button type="submit" size="sm">发布动态</Button>
    </div>
  </form>
}

export function ActivityScene(props: SocialContentProps) {
  const { platform, users, activities, followingIds, toggleFollow, openPost, markAllActivitiesRead } = props
  const [filter, setFilter] = useState<"all" | "like" | "comment" | "follow">("all")
  const byId = (id: string) => users.find((u) => u.id === id) ?? users[0]

  const counts = {
    like: activities.filter((a) => a.kind === "like").length,
    comment: activities.filter((a) => a.kind === "comment").length,
    follow: activities.filter((a) => a.kind === "follow").length,
  }
  const unreadCount = activities.filter((a) => a.unread).length
  const visible = activities.filter((item) => filter === "all" || item.kind === filter)

  return <div className="social-activity-stack">
    <div className="social-feed-header activity-header-bar">
      <div className="activity-heading">
        {platform === "desktop" && <h2>互动通知</h2>}
        <span className="unread-pill">{unreadCount > 0 ? `${unreadCount} 条未读` : "全部已读"}</span>
      </div>
      {unreadCount > 0 && <Button variant="outline" size="sm" onClick={markAllActivitiesRead}><CheckCheck size={14} />全部已读</Button>}
    </div>

    <div className="activity-summary-grid">
      <button type="button" className={`activity-tile ${filter === "like" ? "is-active" : ""}`} onClick={() => setFilter(filter === "like" ? "all" : "like")}>
        <span className="tile-icon tone-rose"><Heart size={15} /></span>
        <strong>{counts.like}</strong>
        <small>赞与收藏</small>
      </button>
      <button type="button" className={`activity-tile ${filter === "comment" ? "is-active" : ""}`} onClick={() => setFilter(filter === "comment" ? "all" : "comment")}>
        <span className="tile-icon tone-blue"><MessageCircle size={15} /></span>
        <strong>{counts.comment}</strong>
        <small>评论与 @</small>
      </button>
      <button type="button" className={`activity-tile ${filter === "follow" ? "is-active" : ""}`} onClick={() => setFilter(filter === "follow" ? "all" : "follow")}>
        <span className="tile-icon tone-iris"><UserPlus size={15} /></span>
        <strong>{counts.follow}</strong>
        <small>新增关注</small>
      </button>
    </div>

    <div className="social-panel-card activity-list">
      {visible.map((item) => {
        const actor = byId(item.actorId)
        const following = followingIds.includes(actor.id)
        return <div key={item.id} className={`activity-row ${item.unread ? "is-unread" : ""}`}>
          <SocialAvatar user={actor} size="sm" />
          <button type="button" className="activity-copy" onClick={() => item.postId && openPost(item.postId)}>
            <div><strong>{actor.name}</strong> <span>{item.summary}</span></div>
            {item.excerpt && <p>{item.excerpt}</p>}
            <small>{item.time}</small>
          </button>
          {item.kind === "follow"
            ? <button type="button" className={`follow-pill ${following ? "is-following" : ""}`} onClick={() => toggleFollow(actor.id)}>
                {following ? <><Check size={12} />已互关</> : "回关"}
              </button>
            : item.unread && <span className="activity-dot" aria-label="未读" />}
        </div>
      })}
    </div>
  </div>
}

export function MessagesScene(props: SocialContentProps) {
  const { platform, users, threads, activeThreadId, openThread, sendMessage } = props
  const ios = platform === "ios"
  const [iosInChat, setIosInChat] = useState(false)
  const messagesRef = useRef<HTMLDivElement>(null)
  const composerRef = useRef<GlassComposerHandle>(null)
  const byId = (id: string) => users.find((u) => u.id === id) ?? users[0]

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? threads[0]
  const activePeer = byId(activeThread.peerId)

  useEffect(() => {
    const el = messagesRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [activeThread.id, activeThread.messages.length, iosInChat])

  function handleSend(textToSend: string, triggerFly = false) {
    if (!textToSend.trim()) return
    sendMessage(activeThread.id, textToSend.trim())
    if (triggerFly) composerRef.current?.triggerSendMotion()
  }

  const threadList = <aside className="chat-sidebar" aria-label="私信会话列表">
    <div className="chat-sidebar-head"><strong>私信</strong><small>{threads.length} 段对话</small></div>
    <div className="chat-thread-list">
      {threads.map((thread) => {
        const peer = byId(thread.peerId)
        const last = thread.messages[thread.messages.length - 1]
        const selected = thread.id === activeThread.id
        return <button
          key={thread.id}
          type="button"
          className={`chat-thread-row ${selected && !ios ? "is-selected" : ""}`}
          onClick={() => { openThread(thread.id); if (ios) setIosInChat(true) }}
        >
          <span className="avatar-online-wrap">
            <SocialAvatar user={peer} size="sm" />
            {thread.online && <i className="online-dot" />}
          </span>
          <span className="chat-thread-copy">
            <strong>{peer.name}<small>{last?.time}</small></strong>
            <span>{last?.text}</span>
          </span>
          {thread.unread > 0 && <em className="thread-unread">{thread.unread}</em>}
        </button>
      })}
    </div>
  </aside>

  const chatPane = <section className="chat-pane" aria-label="对话窗口">
    <header className="chat-pane-head">
      {ios && <IconButton label="返回会话列表" onClick={() => setIosInChat(false)}><ArrowLeft size={18} /></IconButton>}
      <SocialAvatar user={activePeer} size="xs" />
      <div className="chat-peer-meta">
        <strong>{activePeer.name}</strong>
        <small>{activeThread.online ? "在线 · 刚看过你的动态" : `${activePeer.handle}`}</small>
      </div>
    </header>

    <div className="chat-messages" ref={messagesRef}>
      <div className="chat-date-chip">今天</div>
      {activeThread.messages.map((msg) => <div key={msg.id} className={`chat-bubble-row ${msg.fromMe ? "is-me" : "is-peer"}`}>
        <div className="chat-bubble">{msg.text}</div>
        <small>{msg.time}</small>
      </div>)}
    </div>

    <div className="chat-quick-row">
      {quickReplies.map((reply) => <button key={reply} type="button" onClick={() => handleSend(reply, true)}>{reply}</button>)}
    </div>

    <GlassComposer
      ref={composerRef}
      variant="inline"
      className="chat-pane-composer"
      placeholder={`给 ${activePeer.name} 发消息…`}
      onSend={(text) => handleSend(text)}
    />
  </section>

  if (ios) {
    return <div className="social-chat-ios">{iosInChat ? chatPane : threadList}</div>
  }

  return <div className="social-chat-split">{threadList}{chatPane}</div>
}
