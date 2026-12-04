import { lazy, Suspense, useEffect, useState } from "react"
import { ArrowUpRight, CheckCircle2, CircleDot, Layers3, Monitor, Moon, PanelTop, Smartphone, Sun, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { IconButton, Mark } from "@/design-system/patterns/brand"
import { GlassSparkles } from "@/design-system/patterns/glass-sparkles"
import { colorThemes, type BackdropStyle, type ThemeId } from "@/design-system/tokens/themes"
import { WorkspaceFrame, type WorkspaceFrameProps } from "./scenarios/b2b-workspace/WorkspaceFrame"
import { initialProjects, notifications, projectTasks, type Project } from "./scenarios/b2b-workspace/fixtures"
import { scenes, type Scene } from "./scenarios/b2b-workspace/manifest"
import { scenarioKits } from "./scenarios/registry"
import { previewStates, studioNav, type PreviewState, type StudioPage } from "./studio-nav"

const DesignLab = lazy(() => import("./lab/DesignLab"))

type DeviceView = "both" | "desktop" | "ios"

const descriptions: Record<StudioPage, { title: string; text: string }> = {
  preview: { title: "跨端场景预览", text: "在同一个工作流里并排对照桌面 H5 与 iOS，检查布局、组件和交互反馈。" },
  map: { title: "页面地图", text: "从进入 App 到完成任务，把高频页面和对应的组件放在同一张地图里。" },
  tokens: { title: "基础规范", text: "对照深浅主题，检查色彩、排版、间距和圆角。" },
  components: { title: "组件库", text: "逐项检查组件的变体、边界状态和交互。" },
  motion: { title: "交互动效", text: "播放典型过渡，逐一校准时长、缓动和减少动态效果下的行为。" },
}

function readLocation(): { page: StudioPage; scene: Scene } {
  const [route, sample] = window.location.hash.slice(1).split("/")
  return {
    page: studioNav.find((item) => item.id === route)?.id ?? "preview",
    scene: scenes.find((item) => item.id === sample)?.id ?? "overview",
  }
}

export function StudioApp() {
  const [location, setLocation] = useState(readLocation)
  const { page, scene } = location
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
  const [projects, setProjects] = useState(initialProjects)
  const [projectId, setProjectId] = useState(initialProjects[0].id)
  const [person, setPerson] = useState<WorkspaceFrameProps["person"]>({ name: "林乔", email: "lin@forma.example", bio: "把复杂的事情变清楚。" })
  const [preferences, setPreferences] = useState({ email: true, push: false })
  const [unread, setUnread] = useState(notifications.slice(0, 2).map((item) => item.id))
  const [annual, setAnnual] = useState(false)
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null)
  const notify = (text: string) => setToast({ text, key: performance.now() })

  useEffect(() => {
    const onHash = () => { setLocation(readLocation()); setPreviewState("default") }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])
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

  function go(nextPage: StudioPage, nextScene = scene) {
    const hash = nextPage === "preview" ? `preview/${nextScene}` : nextPage
    if (window.location.hash !== "#" + hash) window.history.pushState(null, "", "#" + hash)
    setLocation({ page: nextPage, scene: nextScene })
    setPreviewState("default")
    if (nextPage !== page) window.scrollTo(0, 0)
  }

  const openScene = (nextScene: Scene) => go("preview", nextScene)
  const activeKit = scenarioKits[0]
  const frameProps: Omit<WorkspaceFrameProps, "platform"> = {
    scene,
    previewState,
    projects,
    selectedProject: projects.find((item) => item.id === projectId) ?? projects[0],
    navigate: openScene,
    openProject: (id) => { setProjectId(id); openScene("detail") },
    createProject: (title, description, priority) => {
      const newProject: Project = { id: crypto.randomUUID(), title, description, priority, status: "规划中", progress: 0, icon: "layers", color: "green", date: "待安排" }
      setProjects((items) => [newProject, ...items])
      openScene("projects")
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
  const selectedScene = scenes.find((item) => item.id === scene)!
  const activeNav = studioNav.find((item) => item.id === page)!
  const ActiveIcon = activeNav.icon

  return <div className="studio-shell">
    <a href="#review-main" className="skip-link" onClick={(event) => { event.preventDefault(); document.getElementById("review-main")?.focus() }}>跳到主要内容</a>
    <aside className="studio-sidebar">
      <button className="studio-brand" onClick={() => go("preview", "overview")} aria-label="Forma Studio 首页"><Mark /><span><strong>Forma<span>.</span></strong><small>DESIGN STUDIO</small></span></button>
      <nav className="studio-nav" aria-label="设计评审导航">
        <div className="studio-nav-group"><span>评审工作台</span>{studioNav.slice(0, 2).map(({ id, title, icon: Icon }) => <button key={id} onClick={() => go(id)} aria-current={page === id ? "page" : undefined} title={title}><Icon size={18} /><span>{title}</span></button>)}</div>
        <div className="studio-nav-group"><span>设计系统</span>{studioNav.slice(2).map(({ id, title, icon: Icon }) => <button key={id} onClick={() => go(id)} aria-current={page === id ? "page" : undefined} title={title}><Icon size={18} /><span>{title}</span></button>)}</div>
      </nav>
      <div className="studio-sidebar-foot"><span><Layers3 size={16} /></span><div><strong>评审草案</strong><small>Forma UI · v0.1</small></div></div>
    </aside>
    <div className="studio-content">
      <header className="studio-header"><div className="studio-crumb"><ActiveIcon size={16} /><span>Forma UI</span><i>/</i><strong>{activeNav.title}</strong></div>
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
              <div className="toolbar-field"><span className="scenario-kit-badge">{activeKit.category} · {activeKit.name}</span></div>
              <span className="toolbar-rule" aria-hidden />
              <div className="toolbar-field"><span>页面</span>
                <Select value={scene} onValueChange={(value) => openScene(value as Scene)}><SelectTrigger className="scene-selector" aria-label="选择页面"><PanelTop size={16} /><SelectValue /></SelectTrigger><SelectContent>{scenes.map((item) => <SelectItem key={item.id} value={item.id}>{item.title}</SelectItem>)}</SelectContent></Select>
              </div>
              <span className="toolbar-rule" aria-hidden />
              <div className="toolbar-field"><span>状态</span>
                <Select value={previewState} onValueChange={(value) => setPreviewState(value as PreviewState)}><SelectTrigger className="state-selector" aria-label="选择页面状态"><CircleDot size={15} /><SelectValue /></SelectTrigger><SelectContent>{previewStates.map((item) => <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>)}</SelectContent></Select>
              </div>
            </div>
            <div className="device-switch" aria-label="预览设备">{([{ id: "both", label: "双端", icon: Layers3 }, { id: "desktop", label: "桌面", icon: Monitor }, { id: "ios", label: "iOS", icon: Smartphone }] as const).map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setView(id)} aria-pressed={view === id}><Icon size={15} />{label}</button>)}</div>
          </div>
          <div className={`preview-stage view-${view}`}>
            {view !== "ios" && <WorkspaceFrame platform="desktop" {...frameProps} />}
            {view !== "desktop" && <WorkspaceFrame platform="ios" {...frameProps} />}
          </div>
          <div className="preview-footer"><div><strong>{selectedScene.title}</strong><span>{previewState === "default" ? selectedScene.description : previewStates.find((item) => item.id === previewState)?.text}</span></div><div className="tag-stack">{selectedScene.patterns.map((pattern) => <span className="neutral-tag" key={pattern}>{pattern}</span>)}</div></div>
        </>}
        {page !== "preview" && <Suspense fallback={<p role="status">正在加载评审页面…</p>}>
          <DesignLab page={page} openScene={openScene} dark={dark} palette={palette} setPalette={setPalette} notify={notify} reduced={reduceMotion} setReduced={setReduceMotion} />
        </Suspense>}
      </main>
    </div>
    {toast && <div key={toast.key} role="status" className="studio-toast glass-panel"><GlassSparkles /><CheckCircle2 size={19} /><span>{toast.text}</span><IconButton label="关闭提示" onClick={() => setToast(null)}><X size={15} /></IconButton></div>}
  </div>
}
