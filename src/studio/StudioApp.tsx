import { lazy, Suspense, useEffect, useState } from "react"
import { ArrowUpRight, CheckCircle2, CircleDot, Layers3, Monitor, Moon, PanelTop, Smartphone, Sun, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { IconButton, Mark } from "@/design-system/patterns/brand"
import { GlassSparkles } from "@/design-system/patterns/glass-sparkles"
import { colorThemes, type BackdropStyle, type ThemeId } from "@/design-system/tokens/themes"
import { WorkspaceFrame, type WorkspaceFrameProps } from "./scenarios/b2b-workspace/WorkspaceFrame"
import { initialProjects, notifications, projectTasks, type Project } from "./scenarios/b2b-workspace/fixtures"
import { scenes as b2bScenes, type Scene as B2BScene } from "./scenarios/b2b-workspace/manifest"
import { SocialFrame, type SocialFrameProps } from "./scenarios/b2c-social/SocialFrame"
import {
  currentUserId, initialActivities, initialPosts, initialThreads, initialUsers,
  type SocialPost,
} from "./scenarios/b2c-social/fixtures"
import { socialScenes, type SocialScene } from "./scenarios/b2c-social/manifest"
import type { SocialPreferences } from "./scenarios/b2c-social/types"
import { DeckFrame, type DeckFrameProps } from "./scenarios/deck-studio/DeckFrame"
import { deckScenes, type DeckScene } from "./scenarios/deck-studio/manifest"
import { SearchFrame, type SearchFrameProps } from "./scenarios/search-hub/SearchFrame"
import { searchScenes, type SearchScene } from "./scenarios/search-hub/manifest"
import { getScenarioKit, scenarioKits, type ScenarioKitId } from "./scenarios/registry"
import { previewStates, studioNav, type PreviewState, type StudioPage } from "./studio-nav"

const DesignLab = lazy(() => import("./lab/DesignLab"))

type DeviceView = "both" | "desktop" | "ios"

const descriptions: Record<StudioPage, { title: string; text: string }> = {
  preview: { title: "跨端场景预览", text: "在同一个工作流里并排对照桌面 H5 与 iOS，切换不同产品形态检查布局、组件和交互反馈。" },
  map: { title: "页面地图", text: "按产品场景查看高频页面与对应的交互模式，一键直达双端预览。" },
  tokens: { title: "基础规范", text: "对照深浅主题，检查色彩、排版、间距和圆角。" },
  components: { title: "组件库", text: "一页平铺浏览全部 12 类组件变体与交互状态，桌面端可通过顶部悬浮导航栏快速跳转。" },
  motion: { title: "交互动效", text: "播放典型过渡，逐一校准时长、缓动和减少动态效果下的行为。" },
}

function readLocation(): { page: StudioPage; kit: ScenarioKitId; scene: string } {
  const parts = window.location.hash.slice(1).split("/").filter(Boolean)
  const route = parts[0]
  const page: StudioPage = studioNav.find((item) => item.id === route)?.id ?? "tokens"
  const rawSavedKit = localStorage.getItem("forma-kit")
  const savedKit: ScenarioKitId =
    rawSavedKit === "b2c-social" || rawSavedKit === "deck-studio" || rawSavedKit === "search-hub"
      ? rawSavedKit
      : "b2b-workspace"

  if (page === "preview") {
    const second = parts[1]
    const third = parts[2]
    if (second === "b2c-social" || second === "b2b-workspace" || second === "deck-studio" || second === "search-hub") {
      const kitSpec = getScenarioKit(second)
      const validScene = kitSpec.scenes.find((s) => s.id === third)?.id ?? kitSpec.defaultScene
      return { page, kit: second, scene: validScene }
    }
    if (second && b2bScenes.some((s) => s.id === second)) {
      return { page, kit: "b2b-workspace", scene: second }
    }
    if (second && socialScenes.some((s) => s.id === second)) {
      return { page, kit: "b2c-social", scene: second }
    }
    if (second && deckScenes.some((s) => s.id === second)) {
      return { page, kit: "deck-studio", scene: second }
    }
    if (second && searchScenes.some((s) => s.id === second)) {
      return { page, kit: "search-hub", scene: second }
    }
  }

  if (page === "map") {
    const second = parts[1]
    if (second === "b2c-social" || second === "b2b-workspace" || second === "deck-studio" || second === "search-hub") {
      const kitSpec = getScenarioKit(second)
      return { page, kit: second, scene: kitSpec.defaultScene }
    }
  }

  const fallbackKit = getScenarioKit(savedKit)
  return { page, kit: fallbackKit.id, scene: fallbackKit.defaultScene }
}

export function StudioApp() {
  const [location, setLocation] = useState(readLocation)
  const { page, kit, scene } = location
  const [previewState, setPreviewState] = useState<PreviewState>("default")
  const [view, setView] = useState<DeviceView>(() => window.matchMedia("(max-width: 660px)").matches ? "ios" : "both")
  const [dark, setDark] = useState(() => localStorage.getItem("forma-theme") === "dark")
  const [palette, setPalette] = useState<ThemeId>(() => {
    const saved = localStorage.getItem("forma-palette")
    return saved === "mocha" || saved === "iris" || saved === "blue" ? saved : "blue"
  })
  const [backdrop, setBackdrop] = useState<BackdropStyle>(() => {
    const saved = localStorage.getItem("forma-backdrop")
    return saved === "solid" || saved === "gradient" || saved === "dots" ? saved : "dots"
  })
  const [reduceMotion, setReduceMotion] = useState(() => localStorage.getItem("forma-reduced") === "true")

  // To B Workspace demo state
  const [projects, setProjects] = useState(initialProjects)
  const [projectId, setProjectId] = useState(initialProjects[0].id)
  const [person, setPerson] = useState<WorkspaceFrameProps["person"]>({ name: "林乔", email: "lin@forma.example", bio: "把复杂的事情变清楚。" })
  const [preferences, setPreferences] = useState({ email: true, push: false })
  const [unread, setUnread] = useState(notifications.slice(0, 2).map((item) => item.id))
  const [annual, setAnnual] = useState(false)

  // To C Luma 轻圈 demo state
  const [socialUsers, setSocialUsers] = useState(initialUsers)
  const [socialPosts, setSocialPosts] = useState(initialPosts)
  const [selectedPostId, setSelectedPostId] = useState(initialPosts[0].id)
  const [likedIds, setLikedIds] = useState<string[]>(["coast-weekend"])
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(["pour-over-notes", "desk-refresh"])
  const [followingIds, setFollowingIds] = useState<string[]>(["luli", "baitao"])
  const [activities, setActivities] = useState(initialActivities)
  const [threads, setThreads] = useState(initialThreads)
  const [activeThreadId, setActiveThreadId] = useState(initialThreads[0].id)
  const [profileView, setProfileView] = useState<"me" | "other">("me")
  const [socialPrefs, setSocialPrefs] = useState<SocialPreferences>({
    dmPolicy: "following",
    personalized: true,
    showOnline: true,
  })

  const [toast, setToast] = useState<{ text: string; key: number } | null>(null)
  const notify = (text: string) => setToast({ text, key: performance.now() })

  useEffect(() => {
    const onHash = () => { setLocation(readLocation()); setPreviewState("default") }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])
  useEffect(() => {
    localStorage.setItem("forma-kit", kit)
  }, [kit])
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    localStorage.setItem("forma-theme", dark ? "dark" : "light")
  }, [dark])
  useEffect(() => {
    document.documentElement.dataset.palette = palette
    localStorage.setItem("forma-palette", palette)
  }, [palette])
  useEffect(() => {
    document.documentElement.dataset.backdrop = backdrop
    localStorage.setItem("forma-backdrop", backdrop)
  }, [backdrop])
  useEffect(() => {
    document.documentElement.dataset.motion = reduceMotion ? "reduced" : "full"
    localStorage.setItem("forma-reduced", String(reduceMotion))
  }, [reduceMotion])
  useEffect(() => {
    if (!toast) return
    const handle = window.setTimeout(() => setToast(null), 3400)
    return () => window.clearTimeout(handle)
  }, [toast])

  function go(nextPage: StudioPage, nextScene = scene, nextKit: ScenarioKitId = kit) {
    const kitSpec = getScenarioKit(nextKit)
    const validScene = kitSpec.scenes.some((item) => item.id === nextScene) ? nextScene : kitSpec.defaultScene
    const hash = nextPage === "preview"
      ? (nextKit === "b2b-workspace" ? `preview/${validScene}` : `preview/${nextKit}/${validScene}`)
      : nextPage === "map"
        ? (nextKit === "b2b-workspace" ? "map" : `map/${nextKit}`)
        : nextPage
    if (window.location.hash !== "#" + hash) window.history.pushState(null, "", "#" + hash)
    setLocation({ page: nextPage, kit: nextKit, scene: validScene })
    setPreviewState("default")
    if (nextPage !== page) window.scrollTo(0, 0)
  }

  const openScene = (nextScene: string, targetKit: ScenarioKitId = kit) => go("preview", nextScene, targetKit)
  const activeKit = getScenarioKit(kit)
  const activeScenes = activeKit.scenes
  const selectedScene = activeScenes.find((item) => item.id === scene) ?? activeScenes[0]
  const activeNav = studioNav.find((item) => item.id === page)!
  const ActiveIcon = activeNav.icon

  const b2bFrameProps: Omit<WorkspaceFrameProps, "platform"> = {
    scene: (b2bScenes.some((s) => s.id === scene) ? scene : "overview") as B2BScene,
    previewState,
    projects,
    selectedProject: projects.find((item) => item.id === projectId) ?? projects[0],
    navigate: (next) => openScene(next, "b2b-workspace"),
    openProject: (id) => { setProjectId(id); openScene("detail", "b2b-workspace") },
    createProject: (title, description, priority) => {
      const newProject: Project = { id: crypto.randomUUID(), title, description, priority, status: "规划中", progress: 0, icon: "layers", color: "green", date: "待安排" }
      setProjects((items) => [newProject, ...items])
      openScene("projects", "b2b-workspace")
      notify("项目已创建")
    },
    archiveProject: (id) => { setProjects((items) => items.filter((item) => item.id !== id)); notify("项目已归档") },
    setTask: (id, task, done) => setProjects((items) => items.map((project) => {
      if (project.id !== id) return project
      const completed = project.completedTasks ?? []
      const nextCompleted = done ? Array.from(new Set([...completed, task])) : completed.filter((item) => item !== task)
      const progress = Math.round((nextCompleted.length / projectTasks.length) * 100)
      const status = progress === 0 ? "规划中" : progress === 100 ? "已完成" : "进行中"
      return { ...project, completedTasks: nextCompleted, progress, status }
    })),
    clearState: () => setPreviewState("default"),
    unread,
    markRead: (id) => setUnread((list) => id ? list.filter((item) => item !== id) : []),
    person,
    savePerson: (draft) => { setPerson(draft); notify("个人资料已保存") },
    preferences,
    setPreference: (key, value) => setPreferences((current) => ({ ...current, [key]: value })),
    notify,
    dark,
    setDark,
    palette,
    setPalette,
    backdrop,
    setBackdrop,
    annual,
    setAnnual,
  }

  const b2cFrameProps: Omit<SocialFrameProps, "platform"> = {
    scene: (socialScenes.some((s) => s.id === scene) ? scene : "feed") as SocialScene,
    previewState,
    users: socialUsers,
    posts: socialPosts,
    selectedPostId,
    likedIds,
    bookmarkedIds,
    followingIds,
    activities,
    threads,
    activeThreadId,
    profileView,
    setProfileView,
    navigate: (next) => openScene(next, "b2c-social"),
    openPost: (postId) => { setSelectedPostId(postId); openScene("post", "b2c-social") },
    toggleLike: (postId) => {
      setLikedIds((prev) => prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId])
    },
    toggleBookmark: (postId) => {
      const saved = bookmarkedIds.includes(postId)
      setBookmarkedIds((prev) => saved ? prev.filter((id) => id !== postId) : [...prev, postId])
      notify(saved ? "已取消收藏" : "已加入收藏夹")
    },
    toggleFollow: (userId) => {
      const user = socialUsers.find((u) => u.id === userId)
      const following = followingIds.includes(userId)
      setFollowingIds((prev) => following ? prev.filter((id) => id !== userId) : [...prev, userId])
      if (user) notify(following ? `已取消关注 ${user.name}` : `已关注 ${user.name}`)
    },
    addComment: (postId, text) => {
      setSocialPosts((items) => items.map((post) => post.id !== postId ? post : {
        ...post,
        comments: [...post.comments, { id: crypto.randomUUID(), authorId: currentUserId, time: "刚刚", text, likes: 0 }],
      }))
      notify("评论已发送")
    },
    toggleCommentLike: (postId, commentId) => {
      setSocialPosts((items) => items.map((post) => post.id !== postId ? post : {
        ...post,
        comments: post.comments.map((comment) => comment.id !== commentId ? comment : {
          ...comment,
          liked: !comment.liked,
          likes: comment.likes + (comment.liked ? -1 : 1),
        }),
      }))
    },
    createPost: ({ text, tags, visibility, media, location }) => {
      const nextPost: SocialPost = {
        id: crypto.randomUUID(),
        authorId: currentUserId,
        time: "刚刚",
        location,
        text,
        tags,
        category: "城市光影",
        media,
        likes: 0,
        bookmarks: 0,
        shares: 0,
        visibility,
        comments: [],
      }
      setSocialPosts((items) => [nextPost, ...items])
      setSelectedPostId(nextPost.id)
      openScene("feed", "b2c-social")
      notify("动态已发布到 Luma 轻圈")
    },
    markAllActivitiesRead: () => {
      setActivities((items) => items.map((item) => ({ ...item, unread: false })))
      notify("全部互动通知已标记已读")
    },
    openThread: (threadId) => {
      setActiveThreadId(threadId)
      setThreads((items) => items.map((t) => t.id === threadId ? { ...t, unread: 0 } : t))
    },
    sendMessage: (threadId, text) => {
      setThreads((items) => items.map((thread) => thread.id !== threadId ? thread : {
        ...thread,
        unread: 0,
        messages: [...thread.messages, { id: crypto.randomUUID(), fromMe: true, text, time: "刚刚" }],
      }))
    },
    startChatWith: (userId) => {
      const existing = threads.find((t) => t.peerId === userId)
      if (existing) {
        setActiveThreadId(existing.id)
      } else {
        const created = { id: `t-${userId}`, peerId: userId, unread: 0, online: true, messages: [] }
        setThreads((items) => [created, ...items])
        setActiveThreadId(created.id)
      }
      openScene("messages", "b2c-social")
    },
    saveProfile: (draft) => {
      setSocialUsers((items) => items.map((u) => u.id === currentUserId ? { ...u, ...draft } : u))
      notify("个人主页资料已更新")
    },
    socialPrefs,
    setSocialPref: (key, value) => setSocialPrefs((prev) => ({ ...prev, [key]: value })),
    clearState: () => setPreviewState("default"),
    notify,
    dark,
    setDark,
    palette,
    setPalette,
    backdrop,
    setBackdrop,
  }

  const deckFrameProps: Omit<DeckFrameProps, "platform"> = {
    scene: (deckScenes.some((s) => s.id === scene) ? scene : "cover") as DeckScene,
    previewState,
    navigate: (next) => openScene(next, "deck-studio"),
    clearState: () => setPreviewState("default"),
    notify,
  }

  const searchFrameProps: Omit<SearchFrameProps, "platform"> = {
    scene: (searchScenes.some((s) => s.id === scene) ? scene : "home") as SearchScene,
    previewState,
    navigate: (next) => openScene(next, "search-hub"),
    clearState: () => setPreviewState("default"),
    notify,
  }

  return <div className="studio-shell">
    <a href="#review-main" className="skip-link" onClick={(event) => { event.preventDefault(); document.getElementById("review-main")?.focus() }}>跳到主要内容</a>
    <aside className="studio-sidebar">
      <button className="studio-brand" onClick={() => go("tokens")} aria-label="Forma Studio 首页"><Mark /><span><strong>Forma<span>.</span></strong><small>DESIGN STUDIO</small></span></button>
      <nav className="studio-nav" aria-label="设计评审导航">
        <div className="studio-nav-group"><span>设计系统</span>{studioNav.slice(0, 3).map(({ id, title, icon: Icon }) => <button key={id} onClick={() => go(id)} aria-current={page === id ? "page" : undefined} title={title}><Icon size={18} /><span>{title}</span></button>)}</div>
        <div className="studio-nav-group">
          <span>评审工作台</span>
          {studioNav.slice(3).map(({ id, title, icon: Icon }) => (
            <div key={id} className="studio-nav-entry">
              <button onClick={() => go(id)} aria-current={page === id ? "page" : undefined} title={title}><Icon size={18} /><span>{title}</span></button>
              {(id === "preview" || id === "map") && (
                <div className="studio-subnav" role="group" aria-label={`${title}场景列表`}>
                  {scenarioKits.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="studio-subnav-item"
                      aria-current={page === id && kit === item.id ? "page" : undefined}
                      title={item.name}
                      onClick={() => go(id, item.defaultScene, item.id)}
                    >
                      <span className="studio-subnav-dot" aria-hidden="true" />
                      <span>{item.shortLabel}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>
      <div className="studio-sidebar-foot"><span><Layers3 size={16} /></span><div><strong>评审草案</strong><small>Forma UI · v0.1</small></div></div>
    </aside>
    <div className="studio-content">
      <header className="studio-header"><div className="studio-crumb"><ActiveIcon size={16} /><span>Forma UI</span><i>/</i><strong>{activeNav.title}</strong>{(page === "preview" || page === "map") && <><i>/</i><strong>{activeKit.shortLabel}</strong></>}</div>
      <div className="studio-header-actions">
        <div className="palette-switch" role="group" aria-label="配色方案">
          {colorThemes.map((item) => <button key={item.id} type="button" aria-pressed={palette === item.id} onClick={() => setPalette(item.id)} title={item.pantoneLabel}>
            <span className="palette-dot" style={{ background: dark ? item.dotDark : item.dot }} /><span>{item.name}</span>
          </button>)}
        </div>
        <Button variant="outline" size="sm" className="theme-button" aria-label={dark ? "切换浅色主题" : "切换深色主题"} onClick={() => setDark(!dark)}>{dark ? <Sun size={16} /> : <Moon size={16} />}<span>{dark ? "浅色模式" : "深色模式"}</span></Button>
      </div></header>
      <main id="review-main" className="studio-main" tabIndex={-1}>
        <div className="studio-heading">
          <div><h1>{descriptions[page].title}</h1><p>{descriptions[page].text}</p></div>
          {page === "preview" && <Button variant="outline" className="map-link" size="sm" onClick={() => go("map")}>查看页面地图<ArrowUpRight size={15} /></Button>}
        </div>
        {page === "preview" && <>
          <div className="preview-toolbar">
            <div className="preview-selects">
              <div className="toolbar-field"><span>页面</span>
                <Select value={selectedScene.id} onValueChange={(value) => openScene(value, kit)}><SelectTrigger className="scene-selector" aria-label="选择页面"><PanelTop size={16} /><SelectValue /></SelectTrigger><SelectContent>{activeScenes.map((item) => <SelectItem key={item.id} value={item.id}>{item.title}</SelectItem>)}</SelectContent></Select>
              </div>
              <span className="toolbar-rule" aria-hidden />
              <div className="toolbar-field"><span>状态</span>
                <Select value={previewState} onValueChange={(value) => setPreviewState(value as PreviewState)}><SelectTrigger className="state-selector" aria-label="选择页面状态"><CircleDot size={15} /><SelectValue /></SelectTrigger><SelectContent>{previewStates.map((item) => <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>)}</SelectContent></Select>
              </div>
            </div>
            <div className="device-switch" aria-label="预览设备">{([{ id: "both", label: "双端", icon: Layers3 }, { id: "desktop", label: "桌面", icon: Monitor }, { id: "ios", label: "iOS", icon: Smartphone }] as const).map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setView(id)} aria-pressed={view === id}><Icon size={15} />{label}</button>)}</div>
          </div>
          <div className={`preview-stage view-${view}`}>
            {kit === "b2b-workspace" ? <>
              {view !== "ios" && <WorkspaceFrame platform="desktop" {...b2bFrameProps} />}
              {view !== "desktop" && <WorkspaceFrame platform="ios" {...b2bFrameProps} />}
            </> : kit === "b2c-social" ? <>
              {view !== "ios" && <SocialFrame platform="desktop" {...b2cFrameProps} />}
              {view !== "desktop" && <SocialFrame platform="ios" {...b2cFrameProps} />}
            </> : kit === "deck-studio" ? <>
              {view !== "ios" && <DeckFrame platform="desktop" {...deckFrameProps} />}
              {view !== "desktop" && <DeckFrame platform="ios" {...deckFrameProps} />}
            </> : <>
              {view !== "ios" && <SearchFrame platform="desktop" {...searchFrameProps} />}
              {view !== "desktop" && <SearchFrame platform="ios" {...searchFrameProps} />}
            </>}
          </div>
          <div className="preview-footer"><div><strong>{selectedScene.title}</strong><span>{previewState === "default" ? selectedScene.description : previewStates.find((item) => item.id === previewState)?.text}</span></div><div className="tag-stack">{selectedScene.patterns.map((pattern) => <span className="neutral-tag" key={pattern}>{pattern}</span>)}</div></div>
        </>}
        {page !== "preview" && <Suspense fallback={<p role="status">正在加载评审页面…</p>}>
          <DesignLab page={page} kit={kit} openScene={openScene} dark={dark} palette={palette} setPalette={setPalette} notify={notify} reduced={reduceMotion} setReduced={setReduceMotion} />
        </Suspense>}
      </main>
    </div>
    {toast && <div key={toast.key} role="status" className="studio-toast glass-panel"><GlassSparkles /><CheckCircle2 size={19} /><span>{toast.text}</span><IconButton label="关闭提示" onClick={() => setToast(null)}><X size={15} /></IconButton></div>}
  </div>
}
