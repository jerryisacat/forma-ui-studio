import { useState } from "react"
import {
  Bookmark, Check, Eye, Grid2x2, Heart, MapPin, MessageCircle, Moon, Palette, PencilLine, Settings, Shield, Sparkles, Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { backdropStyles, colorThemes } from "@/design-system/tokens/themes"
import { currentUserId } from "./fixtures"
import { EditorialMedia, SocialAvatar } from "./SocialArt"
import type { SocialContentProps, SocialPreferences } from "./types"

function formatStat(num: number) {
  return num >= 10000 ? `${(num / 10000).toFixed(1)}w` : num.toLocaleString("zh-CN")
}

export function ProfileScene(props: SocialContentProps) {
  const { users, posts, likedIds, bookmarkedIds, followingIds, profileView, setProfileView, toggleFollow, startChatWith, openPost, navigate, showOverlay, closeOverlay, saveProfile } = props
  const [tab, setTab] = useState<"posts" | "likes" | "saved">("posts")

  const target = profileView === "me"
    ? (users.find((u) => u.id === currentUserId) ?? users[0])
    : (users.find((u) => u.id === "luli") ?? users[1])

  const isMe = target.id === currentUserId
  const following = followingIds.includes(target.id)

  const list = tab === "posts"
    ? posts.filter((p) => p.authorId === target.id)
    : tab === "likes"
      ? posts.filter((p) => likedIds.includes(p.id))
      : posts.filter((p) => bookmarkedIds.includes(p.id))

  function openEditDialog() {
    let draftName = target.name
    let draftBio = target.bio
    let draftLocation = target.location
    showOverlay({
      title: "编辑个人主页",
      description: "修改昵称、常驻城市与简介，立即同步到社区名片。",
      content: <form className="social-edit-form" onSubmit={(e) => {
        e.preventDefault()
        if (!draftName.trim()) return
        saveProfile({ name: draftName.trim(), bio: draftBio.trim(), location: draftLocation.trim() })
        closeOverlay()
      }}>
        <div className="field"><Label htmlFor="luma-name">昵称</Label><Input id="luma-name" defaultValue={target.name} onChange={(e) => { draftName = e.target.value }} /></div>
        <div className="field"><Label htmlFor="luma-city">城市</Label><Input id="luma-city" defaultValue={target.location} onChange={(e) => { draftLocation = e.target.value }} /></div>
        <div className="field"><Label htmlFor="luma-bio">个人简介</Label><Textarea id="luma-bio" rows={3} defaultValue={target.bio} onChange={(e) => { draftBio = e.target.value }} /></div>
        <Button type="submit">保存资料</Button>
      </form>,
    })
  }

  return <div className="social-profile-stack">
    <div className="profile-perspective-bar">
      <span>视角预览</span>
      <div className="social-segmented" role="tablist" aria-label="主页视角切换">
        <button type="button" role="tab" aria-selected={profileView === "me"} onClick={() => { setProfileView("me"); setTab("posts") }}>我的主页</button>
        <button type="button" role="tab" aria-selected={profileView === "other"} onClick={() => { setProfileView("other"); setTab("posts") }}>他人主页</button>
      </div>
    </div>

    <section className="social-card profile-hero-card">
      <div className="profile-cover">
        <EditorialMedia variant={target.cover} hideCaption compact />
      </div>
      <div className="profile-identity">
        <div className="profile-avatar-row">
          <div className="profile-avatar-overlap">
            <SocialAvatar user={target} size="lg" />
          </div>
          <div className="profile-actions">
            {isMe ? <>
              <Button variant="outline" size="sm" onClick={openEditDialog}><PencilLine size={13} />编辑资料</Button>
              <Button variant="outline" size="sm" onClick={() => navigate("settings")} aria-label="偏好设置"><Settings size={14} /></Button>
            </> : <>
              <Button size="sm" variant={following ? "outline" : "default"} onClick={() => toggleFollow(target.id)}>
                {following ? <><Check size={13} />已关注</> : "+ 关注"}
              </Button>
              <Button variant="outline" size="sm" onClick={() => startChatWith(target.id)}><MessageCircle size={13} />发私信</Button>
            </>}
          </div>
        </div>

        <div className="profile-name-block">
          <h2>{target.name}</h2>
          <small>{target.handle}</small>
        </div>
        <p className="profile-bio">{target.bio}</p>
        <div className="profile-meta-chips">
          <span className="location-chip"><MapPin size={12} />{target.location}</span>
          <span className="topic-chip">{target.tag}</span>
        </div>

        <div className="profile-stats">
          <div><strong>{formatStat(target.following + (isMe ? followingIds.length - 2 : 0))}</strong><small>关注</small></div>
          <div><strong>{formatStat(target.followers + (!isMe && following ? 1 : 0))}</strong><small>粉丝</small></div>
          <div><strong>{formatStat(target.likes)}</strong><small>获赞</small></div>
        </div>
      </div>
    </section>

    <div className="profile-tabs" role="tablist" aria-label="主页内容分类">
      <button type="button" role="tab" aria-selected={tab === "posts"} onClick={() => setTab("posts")}><Grid2x2 size={14} />动态</button>
      <button type="button" role="tab" aria-selected={tab === "likes"} onClick={() => setTab("likes")}><Heart size={14} />喜欢</button>
      <button type="button" role="tab" aria-selected={tab === "saved"} onClick={() => setTab("saved")}><Bookmark size={14} />收藏</button>
    </div>

    <div className="profile-grid">
      {list.map((post) => <button key={post.id} type="button" className="explore-card" onClick={() => openPost(post.id)}>
        <EditorialMedia variant={post.media[0]?.variant ?? "sunrise"} compact hideCaption />
        <div className="explore-card-body">
          <p>{post.text}</p>
          <div className="explore-card-foot">
            <span>{post.time}</span>
            <span className="explore-likes"><Heart size={11} />{post.likes + (likedIds.includes(post.id) ? 1 : 0)}</span>
          </div>
        </div>
      </button>)}
    </div>

    {list.length === 0 && <div className="social-empty-inline">
      <strong>这里暂时还是空的</strong>
      <p>{tab === "posts" ? "发布你的第一条图文动态吧。" : "在首页点亮喜欢或收藏后，内容会沉淀在这里。"}</p>
    </div>}
  </div>
}

export function SocialSettingsScene(props: SocialContentProps) {
  const { dark, setDark, palette, setPalette, backdrop, setBackdrop, socialPrefs, setSocialPref, showOverlay, closeOverlay, notify } = props

  return <div className="social-settings-stack">
    <div className="social-settings-heading">
      <h2>偏好与隐私</h2>
      <p>实时调整 Luma 轻圈的潘通主题、背景质感与社交隐私。</p>
    </div>

    <div className="social-settings-section">
      <h3 className="social-settings-group-title">外观与氛围</h3>
      <div className="app-list social-settings-card">
        <div className="setting-row setting-palette-row">
          <Palette size={15} />
          <span>主题配色</span>
          <div className="setting-palette-pills" role="group" aria-label="选择主题配色">
            {colorThemes.map((item) => <button key={item.id} type="button" aria-pressed={palette === item.id} onClick={() => { setPalette(item.id); notify(`已切换至${item.name}配色`) }}>
              <span className="palette-dot" style={{ background: dark ? item.dotDark : item.dot }} /><span>{item.shortName}</span>
            </button>)}
          </div>
        </div>
        <div className="setting-row setting-palette-row">
          <Sparkles size={15} />
          <span>背景样式</span>
          <div className="setting-palette-pills" role="group" aria-label="选择背景样式">
            {backdropStyles.map((item) => <button key={item.id} type="button" aria-pressed={backdrop === item.id} onClick={() => { setBackdrop(item.id); notify(`已切换至${item.name}背景`) }}>
              <span className={`backdrop-chip chip-${item.id}`} /><span>{item.shortName}</span>
            </button>)}
          </div>
        </div>
        <div className="setting-row"><Moon size={15} /><label className="social-setting-label" htmlFor="luma-dark">深色模式</label><Switch id="luma-dark" checked={dark} onCheckedChange={setDark} /></div>
      </div>
    </div>

    <div className="social-settings-section">
      <h3 className="social-settings-group-title">社交与隐私</h3>
      <div className="app-list social-settings-card">
        <div className="setting-row social-select-row">
          <Shield size={15} />
          <span>谁可以私信我</span>
          <Select value={socialPrefs.dmPolicy} onValueChange={(value) => { setSocialPref("dmPolicy", value as SocialPreferences["dmPolicy"]); notify("私信权限已更新") }}>
            <SelectTrigger className="social-setting-select" aria-label="私信权限">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="everyone">所有人</SelectItem>
              <SelectItem value="following">我关注的人</SelectItem>
              <SelectItem value="mutual">仅互相关注</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="setting-row"><Sparkles size={15} /><label className="social-setting-label" htmlFor="luma-rec">个性化内容推荐</label><Switch id="luma-rec" checked={socialPrefs.personalized} onCheckedChange={(value) => setSocialPref("personalized", value)} /></div>
        <div className="setting-row"><Eye size={15} /><label className="social-setting-label" htmlFor="luma-online">展示在线状态</label><Switch id="luma-online" checked={socialPrefs.showOnline} onCheckedChange={(value) => setSocialPref("showOnline", value)} /></div>
        <button type="button" className="setting-row social-cache-row" onClick={() => showOverlay({
          title: "清理本地缓存",
          description: "清理已缓存的图片预览与草稿，不会影响你的云端动态与收藏。",
          content: <div className="dialog-actions">
            <Button variant="outline" onClick={closeOverlay}>取消</Button>
            <Button onClick={() => { closeOverlay(); notify("已释放 42.6 MB 缓存空间") }}>确认清理</Button>
          </div>,
        })}>
          <Trash2 size={15} />
          <span>清理图片与草稿缓存</span>
          <small className="cache-size">42.6 MB</small>
        </button>
      </div>
    </div>
  </div>
}
