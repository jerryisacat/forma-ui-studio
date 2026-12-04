import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react"
import {
  Archive, ArrowLeft, Bell, CalendarDays, Check, ChevronDown, CircleCheck, ClipboardList, CreditCard,
  Ellipsis, Eye, EyeOff, Folder, FolderOpen, LockKeyhole, Mail, Plus, Search,
  SlidersHorizontal, Sparkles, TrendingUp, Upload,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { desktopNav, iosNav, navParents, notifications, scenes, type Platform, type PreviewState, type Project, type Scene } from "./catalog"
import { GlassTabBar, useTabBarScroll } from "./glass-tab-bar"
import { IconButton, ListArrow, Mark, Meter, OrbitArtwork, PreviewDialog, ProjectBadge, ProjectIcon, StateSample, StatusBar, SuccessIcon } from "./ui"

type Person = { name: string; email: string; bio: string; image?: string }
export type FrameProps = {
  platform: Platform
  scene: Scene
  previewState: PreviewState
  projects: Project[]
  selectedProject?: Project
  openProject: (id: string) => void
  createProject: (title: string, description: string, priority: string) => void
  archiveProject: (id: string) => void
  setTask: (projectId: string, task: string, done: boolean) => void
  navigate: (scene: Scene) => void
  clearState: () => void
  unread: string[]
  markRead: (id?: string) => void
  person: Person
  savePerson: (person: Person) => void
  preferences: { email: boolean; push: boolean }
  setPreference: (key: "email" | "push", value: boolean) => void
  notify: (message: string) => void
  dark: boolean
  setDark: (value: boolean) => void
  annual: boolean
  setAnnual: (value: boolean) => void
}

type Overlay = { title: string; description: string; content?: ReactNode }

export function AppFrame(props: FrameProps) {
  const { platform, scene, previewState, person, unread, navigate } = props
  const ios = platform === "ios"
  const signedOut = scene === "welcome" || scene === "login"
  const [container, attach] = useState<HTMLDivElement | null>(null)
  const [overlay, setOverlay] = useState<Overlay | null>(null)
  const scrollArea = useRef<HTMLDivElement>(null)
  const { compact, onScroll, reset } = useTabBarScroll()
  useEffect(() => {
    scrollArea.current?.scrollTo(0, 0)
    reset()
    setOverlay(null)
  }, [scene, previewState, reset])
  const closeOverlay = () => setOverlay(null)
  const go = (next: Scene) => { closeOverlay(); navigate(next) }
  const activeSection = navParents[scene] ?? scene
  const mobileSection = activeSection === "checkout" ? "settings" : activeSection
  const activeTab = iosNav.find((item) => item.id === mobileSection)?.id
  const info = scenes.find((item) => item.id === scene)!

  return <section className={`frame-unit ${ios ? "ios-unit" : "h5-unit"}`} aria-label={ios ? "iOS App 预览" : "桌面 H5 预览"}>
    <div className="device-caption"><span className="device-icon">{ios ? <span className="mini-phone" /> : <span className="mini-desktop" />}</span><strong>{ios ? "iOS App" : "桌面 H5"}</strong><span>{ios ? "iPhone 模拟" : "Browser 模拟"}</span></div>
    <div className={`device-frame ${ios ? "phone-frame" : "desktop-frame"}`}>
      {!ios && <div className="browser-chrome"><span className="chrome-dots"><i /><i /><i /></span><span className="address"><LockKeyhole size={10} /> forma.local{info.path}</span><span className="chrome-spacer" /></div>}
      <div className={`app-viewport ${ios ? "app-ios" : "app-desktop"} ${signedOut ? "signed-out" : ""}`} ref={attach}>
        {ios && <StatusBar />}
        {!ios && !signedOut && <header className="product-header">
          <div className="app-topbar">
            <button className="wordmark" onClick={() => go("overview")}><Mark small />forma<span>.</span></button>
            <span className="topbar-divider" />
            <button className="app-space" onClick={() => setOverlay({ title: "切换工作空间", description: "选择你想查看的空间。", content: <Button onClick={closeOverlay}><Check size={15} />设计工作室</Button> })}>设计工作室 <ChevronDown size={12} /></button>
            <div className="app-top-right">
              <button className="app-search" onClick={() => go("search")}><Search size={14} />搜索项目</button>
              <IconButton label="消息中心" onClick={() => go("inbox")}><Bell size={17} />{unread.length > 0 && <i className="unread-dot" />}</IconButton>
              <button className="avatar-button" onClick={() => go("profile")} aria-label="个人资料"><PersonAvatar person={person} /></button>
            </div>
          </div>
          <nav className="product-topnav" aria-label="桌面 H5 主导航">
            {desktopNav.map(({ id, title, icon: Icon }) =>
              <button type="button" key={id} onClick={() => go(id)} aria-current={activeSection === id ? "page" : undefined}>
                <Icon size={15} />{title}{id === "inbox" && unread.length > 0 && <small>{unread.length}</small>}
              </button>)}
          </nav>
        </header>}
        <div className="app-main" ref={scrollArea} onScroll={ios && !signedOut ? onScroll : undefined}>
          {ios && !signedOut && <div className="mobile-topbar">
            {scene === "overview" ? <button className="wordmark" onClick={() => go("overview")}><Mark small />forma<span>.</span></button> : <IconButton label="返回" onClick={() => go(scene === "detail" || scene === "create" ? "projects" : "overview")}><ArrowLeft size={20} /></IconButton>}
            <div><IconButton label="全局搜索" onClick={() => go("search")}><Search size={18} /></IconButton>
            <button className="avatar-button" aria-label="个人资料" onClick={() => go("profile")}><PersonAvatar person={person} /></button></div>
          </div>}
          <div key={`${scene}-${previewState}`} className="scene-body">
            {previewState === "default" ? <SceneContent {...props} navigate={go} showOverlay={setOverlay} closeOverlay={closeOverlay} /> :
              <StateSample state={previewState} onAction={() => {
                props.clearState()
                if (previewState === "empty") go("create")
                if (previewState === "forbidden") go("overview")
              }} />}
          </div>
        </div>
        {ios && !signedOut && <GlassTabBar items={iosNav} activeId={activeTab} onSelect={go} compact={compact} unreadId={unread.length > 0 ? "inbox" : undefined} />}
        {ios && <div className="home-indicator" aria-hidden />}
        <PreviewDialog open={!!overlay} onClose={closeOverlay} title={overlay?.title ?? ""} description={overlay?.description ?? ""} platform={platform} container={container}>{overlay?.content ?? <Button onClick={closeOverlay}>完成</Button>}</PreviewDialog>
      </div>
    </div>
  </section>
}

function PersonAvatar({ person }: { person: Person }) {
  return <Avatar className="user-avatar">{person.image && <AvatarImage src={person.image} alt="" />}<AvatarFallback>{person.name.slice(0, 1) || "F"}</AvatarFallback></Avatar>
}

type ContentProps = FrameProps & { showOverlay: (overlay: Overlay) => void; closeOverlay: () => void }
function SceneContent(props: ContentProps) {
  switch (props.scene) {
    case "overview": return <Overview {...props} />
    case "projects": return <Projects {...props} />
    case "detail": return <Detail {...props} />
    case "search": return <SearchPage {...props} />
    case "create": return <ProjectForm {...props} />
    case "inbox": return <Inbox {...props} />
    case "settings": return <SettingsPage {...props} />
    case "profile": return <Profile {...props} />
    case "welcome": return <Welcome {...props} />
    case "login": return <Login {...props} />
    case "checkout": return <Checkout {...props} />
    case "result": return <Result {...props} />
  }
}

function PageHead({ title, note, action }: { title: string; note?: string; action?: ReactNode }) {
  return <div className="app-page-head"><div><h2>{title}</h2>{note && <p>{note}</p>}</div>{action}</div>
}

const chartBars = [30, 48, 38, 58, 47, 66, 56, 63, 49, 75, 63, 84, 72, 95]
function Overview({ platform, projects, person, navigate, openProject }: ContentProps) {
  return <>
    <PageHead title={`你好，${person.name}`} note="这是今天的工作空间概览。" action={platform === "desktop" && <Button size="sm" onClick={() => navigate("create")}><Plus size={15} />新建项目</Button>} />
    <div className="dashboard-hero">
      <OrbitArtwork />
      <div className="hero-copy"><div className="hero-kicker"><span /> 项目进展</div><div className="hero-title">十二月设计冲刺<span>。</span></div><p>下一次评审 · 12 月 12 日</p>
      <Button className="hero-button" onClick={() => navigate("projects")}>查看项目</Button></div>
    </div>
    <div className="summary-grid">
      {[{ label: "进行中项目", value: String(projects.filter((item) => item.status === "进行中").length).padStart(2, "0"), hint: "当前工作空间", icon: Folder },
        { label: "本周任务", value: "24", hint: "较上周 +4", icon: ClipboardList },
        { label: "平均完成率", value: projects.length ? Math.round(projects.reduce((sum, item) => sum + item.progress, 0) / projects.length) + "%" : "0%", hint: "全部项目", icon: TrendingUp }
      ].map(({ label, value, hint, icon: Icon }) => <div className="metric" key={label}><div><span>{label}</span><Icon size={14} /></div><strong>{value}</strong><small>{hint}</small></div>)}
    </div>
    <div className="dashboard-bottom">
      <div className="activity-card"><div className="card-heading"><h3>任务完成趋势</h3><span>最近 14 天</span></div>
      <div className="chart" aria-label="过去 14 天的任务完成量呈上升趋势" role="img">{chartBars.map((height, index) => <i key={index} style={{ height: height + "%" }} />)}</div>
      <div className="chart-dates"><span>11/21</span><span>11/27</span><span>12/04</span></div></div>
      <div className="recent-card"><div className="card-heading"><h3>最近项目</h3><button onClick={() => navigate("projects")}>查看全部</button></div>
      {projects.slice(0, 3).map((project) => <button className="recent-row" key={project.id} onClick={() => openProject(project.id)}><ProjectIcon project={project} /><span>{project.title}<small>{project.status}</small></span><ListArrow /></button>)}
      </div>
    </div>
  </>
}

function Projects({ projects, openProject, navigate, platform, showOverlay, closeOverlay, archiveProject }: ContentProps) {
  const [tab, setTab] = useState("全部")
  const [checked, setChecked] = useState<string[]>([])
  const [sort, setSort] = useState("default")
  const visible = projects.filter((project) => tab === "全部" || project.status === tab)
  if (sort === "progress") visible.sort((a, b) => b.progress - a.progress)
  return <>
    <PageHead title="项目" note={`共 ${projects.length} 个项目`} action={<Button size="sm" onClick={() => navigate("create")}><Plus size={15} />新建</Button>} />
    <div className="app-filter-row">
      <Tabs value={tab} onValueChange={setTab}><TabsList aria-label="筛选项目">
        {(platform === "ios" ? ["全部", "进行中", "已完成"] : ["全部", "进行中", "已完成", "规划中"]).map((item) => <TabsTrigger key={item} value={item}>{item}</TabsTrigger>)}
      </TabsList></Tabs>
      <IconButton label="排序与筛选" onClick={() => showOverlay({ title: "排序与筛选", description: "更改当前项目的展示方式。", content: <div className="dialog-actions"><Button variant="outline" onClick={() => { setTab("规划中"); closeOverlay() }}>规划中</Button><Button onClick={() => { setSort(sort === "default" ? "progress" : "default"); closeOverlay() }}>{sort === "default" ? "按进度排列" : "恢复默认排序"}</Button></div> })}><SlidersHorizontal size={16} /></IconButton>
    </div>
    {checked.length > 0 && <div className="bulk-tools"><span>已选择 {checked.length} 项</span><Button size="sm" variant="outline" onClick={() => showOverlay({ title: "归档选中的项目？", description: `已选择 ${checked.length} 个项目。`, content: <Button variant="destructive" onClick={() => { checked.forEach(archiveProject); setChecked([]); closeOverlay() }}>确认归档</Button> })}>归档</Button></div>}
    {visible.length ? <div className="app-list">
      {visible.map((project) => <div className="project-row" key={project.id}>
        {platform === "desktop" && <Checkbox aria-label={`选择${project.title}`} checked={checked.includes(project.id)} onCheckedChange={(next) => setChecked((items) => next ? [...items, project.id] : items.filter((id) => id !== project.id))} />}
        <button className="list-item-button" onClick={() => openProject(project.id)}><ProjectIcon project={project} /><span><strong>{project.title}</strong><small>{project.date}</small></span>{platform === "desktop" && <div className="list-meter"><Meter value={project.progress} label="项目进度" /></div>}<ProjectBadge status={project.status} /><ListArrow /></button>
      </div>)}
    </div> : <div className="app-inline-empty"><FolderOpen size={27} /><p>当前筛选下没有项目。</p><Button variant="outline" onClick={() => setTab("全部")}>查看全部</Button></div>}
  </>
}

function Detail({ selectedProject: project, showOverlay, closeOverlay, archiveProject, navigate, setTask }: ContentProps) {
  if (!project) return <StateSample state="empty" onAction={() => navigate("create")} />
  return <>
    <PageHead title={project.title} note={project.description} action={<IconButton label="项目操作" onClick={() => showOverlay({ title: "项目操作", description: project.title, content: <div className="dialog-actions"><Button variant="outline" onClick={closeOverlay}>取消</Button><Button variant="destructive" onClick={() => { archiveProject(project.id); navigate("projects") }}><Archive size={15} />归档项目</Button></div> })}><Ellipsis size={20} /></IconButton>} />
    <div className="detail-banner"><ProjectIcon project={project} /><div><ProjectBadge status={project.status} /><p><CalendarDays size={13} /> 截止日期 {project.date}{project.priority && " · " + project.priority + "优先级"}</p></div><strong>{project.progress}%</strong><Meter value={project.progress} label="项目进度" /></div>
    <Tabs defaultValue="tasks" className="detail-tabs">
      <TabsList><TabsTrigger value="tasks">项目任务</TabsTrigger><TabsTrigger value="activity">活动记录</TabsTrigger></TabsList>
      <TabsContent value="tasks"><div className="app-list">
        {["统一页面信息架构", "完成首页视觉验收", "检查移动端关键流程"].map((task) => <label className="task-row" key={task}><Checkbox checked={(project.completedTasks ?? []).includes(task)} onCheckedChange={(next) => setTask(project.id, task, next === true)} /><span>{task}</span></label>)}
      </div></TabsContent>
      <TabsContent value="activity"><div className="app-list"><div className="task-row"><CircleCheck size={17} /><span>今天 10:20 · 更新项目进度</span></div><div className="task-row"><Plus size={17} /><span>11 月 20 日 · 创建项目</span></div></div></TabsContent>
    </Tabs>
  </>
}

function SearchPage({ projects, openProject }: ContentProps) {
  const [query, setQuery] = useState("")
  const result = projects.filter((item) => `${item.title} ${item.description}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
  return <>
    <PageHead title="搜索" note="按项目名称或说明查找。" />
    <div className="input-with-icon"><Search size={17} /><Input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="搜索项目名称" placeholder="搜索项目名称…" />{query && <Button variant="ghost" size="sm" onClick={() => setQuery("")}>清除</Button>}</div>
    <h3 className="app-section-title">{query ? `搜索结果 · ${result.length}` : "最近项目"}</h3>
    {result.length ? <div className="app-list">{result.map((project) => <button key={project.id} className="list-item-button" onClick={() => openProject(project.id)}><ProjectIcon project={project} /><span><strong>{project.title}</strong><small>{project.status}</small></span><ListArrow /></button>)}</div> :
    <div className="app-inline-empty"><Search size={27} /><p>没有找到「{query}」。</p><Button variant="outline" onClick={() => setQuery("")}>清除搜索</Button></div>}
  </>
}

function ProjectForm({ createProject, navigate, projects }: ContentProps) {
  const id = useId()
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [error, setError] = useState("")
  const [priority, setPriority] = useState("普通")
  function submit(event: FormEvent) {
    event.preventDefault()
    if (!name.trim()) return setError("请输入项目名称。")
    if (projects.some((project) => project.title === name.trim())) return setError("当前空间已有同名项目。")
    createProject(name.trim(), description.trim(), priority)
  }
  return <>
    <PageHead title="新建项目" note="填写项目名称、计划与优先级。" />
    <form className="app-form" onSubmit={submit} noValidate>
      <div className="field"><Label htmlFor={id + "-name"}>项目名称 <span>*</span></Label><Input id={id + "-name"} value={name} maxLength={48} placeholder="例如，产品体验优化" onChange={(event) => { setName(event.target.value); setError("") }} aria-invalid={!!error} aria-describedby={error ? id + "-error" : undefined} />{error && <p className="field-error" id={id + "-error"} role="alert">{error}</p>}</div>
      <div className="field"><Label htmlFor={id + "-description"}>项目说明</Label><Textarea id={id + "-description"} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="描述计划和预期结果" maxLength={200} /><small>{description.length} / 200</small></div>
      <div className="field"><Label htmlFor={id + "-priority"}>优先级</Label><Select value={priority} onValueChange={setPriority}><SelectTrigger id={id + "-priority"}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="高">高</SelectItem><SelectItem value="普通">普通</SelectItem><SelectItem value="低">低</SelectItem></SelectContent></Select></div>
      <div className="app-form-actions"><Button type="button" variant="outline" onClick={() => navigate("projects")}>取消</Button><Button type="submit"><Plus size={15} />创建项目</Button></div>
    </form>
  </>
}

function Inbox({ unread, markRead, showOverlay, closeOverlay }: ContentProps) {
  const [target, setTarget] = useState("all")
  const list = notifications.filter((item) => target === "all" || unread.includes(item.id))
  return <>
    <PageHead title="消息中心" note={`${unread.length} 条未读消息`} action={unread.length > 0 && <Button variant="outline" size="sm" onClick={() => markRead()}>全部已读</Button>} />
    <div className="app-filter-row"><Tabs value={target} onValueChange={setTarget}><TabsList><TabsTrigger value="all">全部</TabsTrigger><TabsTrigger value="unread">未读</TabsTrigger></TabsList></Tabs></div>
    {list.length > 0 ? <div className="app-list">{list.map((item) => <button className="list-item-button" key={item.id} onClick={() => { markRead(item.id); showOverlay({ title: item.title, description: item.message, content: <Button onClick={closeOverlay}>知道了</Button> }) }}>
      <span className={`notification-avatar color-${item.color}`}>{item.initials}</span><span><strong>{item.title}</strong><small>{item.detail}</small></span>{unread.includes(item.id) && <span className="notification-unread" />}<ListArrow /></button>)}</div> : <div className="app-inline-empty"><Bell size={25} /><p>没有未读消息。</p></div>}
  </>
}

function SettingsPage({ person, preferences, setPreference, showOverlay, closeOverlay, navigate, dark, setDark }: ContentProps) {
  return <>
    <PageHead title="偏好设置" note="管理账户、外观与通知。" />
    <div className="app-list"><button className="list-item-button" onClick={() => navigate("profile")}><PersonAvatar person={person} /><span><strong>{person.name}</strong><small>{person.email}</small></span><ListArrow /></button></div>
    <h3 className="app-section-title">通知与外观</h3>
    <div className="app-list">
      {[{ label: "邮件通知", icon: Mail, on: preferences.email, set: (v: boolean) => setPreference("email", v) }, { label: "推送通知", icon: Bell, on: preferences.push, set: (v: boolean) => setPreference("push", v) }, { label: "深色外观", icon: Sparkles, on: dark, set: setDark }].map(({ label, icon: Icon, on, set }) => <label className="setting-row" key={label}><Icon size={17} /><span>{label}</span><Switch checked={on} onCheckedChange={set} /></label>)}
    </div>
    <h3 className="app-section-title">账户</h3>
    <div className="app-list">
      <button className="list-item-button" onClick={() => navigate("checkout")}><CreditCard size={17} /><span><strong>订阅与账单</strong></span><ListArrow /></button>
      <button className="list-item-button danger-text" onClick={() => showOverlay({ title: "退出当前账户？", description: "退出后可以从登录页重新进入演示。", content: <div className="dialog-actions"><Button variant="outline" onClick={closeOverlay}>取消</Button><Button variant="destructive" onClick={() => navigate("login")}>确定退出</Button></div> })}><LockKeyhole size={17} /><span><strong>退出登录</strong></span><ListArrow /></button>
    </div>
  </>
}

function Profile({ person, savePerson, navigate }: ContentProps) {
  const id = useId()
  const [draft, setDraft] = useState(person)
  const [error, setError] = useState("")
  useEffect(() => setDraft(person), [person])
  return <>
    <PageHead title="个人资料" note="更新团队成员看到的信息。" />
    <form className="app-form" onSubmit={(event) => { event.preventDefault(); savePerson({ ...draft, name: draft.name.trim() }) }}>
      <div className="profile-upload"><PersonAvatar person={draft} /><label htmlFor={id + "-image"} className="upload-label"><Upload size={14} />上传头像</label><input id={id + "-image"} type="file" accept="image/*" className="sr-only" onChange={(event) => {
        const file = event.currentTarget.files?.[0]
        if (!file) return
        if (!file.type.startsWith("image/") || file.size > 5_000_000) return setError("请选择小于 5 MB 的图片。")
        setError("")
        const reader = new FileReader()
        reader.onload = () => setDraft((old) => ({ ...old, image: String(reader.result) }))
        reader.onerror = () => setError("图片读取失败，请重试。")
        reader.readAsDataURL(file)
      }} /></div>
      {error && <p className="field-error" role="alert">{error}</p>}
      <div className="field"><Label htmlFor={id + "-nickname"}>昵称</Label><Input id={id + "-nickname"} required pattern={String.raw`.*\S.*`} maxLength={16} value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} /></div>
      <div className="field"><Label htmlFor={id + "-email"}>邮箱</Label><Input id={id + "-email"} type="email" required value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} /></div>
      <div className="field"><Label htmlFor={id + "-bio"}>自我介绍</Label><Textarea id={id + "-bio"} value={draft.bio} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} /></div>
      <div className="app-form-actions"><Button variant="outline" type="button" onClick={() => navigate("settings")}>返回</Button><Button type="submit">保存资料</Button></div>
    </form>
  </>
}

const onboarding = [
  { title: "把工作变得清晰。", text: "在同一个空间规划项目、跟进进度、记录反馈。" },
  { title: "让团队保持同步。", text: "在消息中心查阅更新和提及，随时找到相关讨论。" },
  { title: "从你的第一个项目开始。", text: "写下目标、分配任务，并在首页查看进展。" },
]
function Welcome({ navigate }: ContentProps) {
  const [step, setStep] = useState(0)
  return <div className="welcome-screen"><div className="welcome-art"><OrbitArtwork /><Mark /></div><div className="welcome-copy" key={step}><h2>{onboarding[step].title}</h2><p>{onboarding[step].text}</p></div>
    <div className="step-controls" aria-label="引导步骤">{onboarding.map((_, index) => <button key={index} aria-label={`第 ${index + 1} 步`} aria-current={index === step ? "step" : undefined} onClick={() => setStep(index)} />)}</div>
    <div className="welcome-actions"><Button variant="outline" onClick={() => navigate("login")}>跳过</Button><Button onClick={() => step < 2 ? setStep(step + 1) : navigate("login")}>{step < 2 ? "下一步" : "开始使用"}</Button></div>
  </div>
}

function Login({ navigate, showOverlay, closeOverlay, notify }: ContentProps) {
  const id = useId()
  const [showPassword, setShowPassword] = useState(false)
  return <div className="auth-screen">
    <Mark /><PageHead title="登录 Forma" note="登录后查看你的工作空间。" />
    <form className="app-form" onSubmit={(event) => { event.preventDefault(); navigate("overview"); notify("已进入演示工作空间") }}>
      <div className="field"><Label htmlFor={id + "-email"}>邮箱</Label><Input type="email" id={id + "-email"} required placeholder="you@example.com" autoComplete="username" /></div>
      <div className="field"><Label htmlFor={id + "-password"}>密码</Label><div className="password-field"><Input id={id + "-password"} required minLength={6} type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="至少 6 位" /><IconButton label={showPassword ? "隐藏密码" : "显示密码"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</IconButton></div></div>
      <Button type="submit">登录</Button>
      <Button type="button" variant="ghost" onClick={() => showOverlay({ title: "重置密码", description: "输入邮箱以预览密码恢复流程。", content: <form className="reset-form" onSubmit={(event) => { event.preventDefault(); closeOverlay(); notify("已模拟寄出重置链接") }}><Input required type="email" aria-label="恢复邮箱" placeholder="you@example.com" /><Button type="submit">发送重置链接</Button></form> })}>忘记密码？</Button>
    </form>
  </div>
}

function Checkout({ annual, setAnnual, navigate, showOverlay, closeOverlay }: ContentProps) {
  const id = useId()
  const price = annual ? "490" : "49"
  return <>
    <PageHead title="确认订阅" note="Forma Pro · 单人席位" />
    <RadioGroup className="app-list plan-list" value={annual ? "annual" : "monthly"} onValueChange={(value) => setAnnual(value === "annual")}>
      <label className="setting-row" htmlFor={id + "-monthly"}><RadioGroupItem id={id + "-monthly"} value="monthly" /><span>按月计费</span><strong>¥49 / 月</strong></label>
      <label className="setting-row" htmlFor={id + "-annual"}><RadioGroupItem id={id + "-annual"} value="annual" /><span>按年计费</span><strong>¥490 / 年</strong></label>
    </RadioGroup>
    <div className="order-total"><span>应付金额</span><strong>¥{price}</strong></div>
    <Button onClick={() => showOverlay({ title: "确认模拟支付？", description: `本次演示金额为 ¥${price}，不会产生扣款。`, content: <div className="dialog-actions"><Button variant="outline" onClick={closeOverlay}>取消</Button><Button onClick={() => navigate("result")}>确认支付</Button></div> })}><CreditCard size={16} />确认订单</Button>
  </>
}

function Result({ navigate, annual }: ContentProps) {
  return <div className="result-screen"><SuccessIcon /><h2>订阅确认成功</h2><p>¥{annual ? "490" : "49"} · Forma Pro 订阅演示</p><Button onClick={() => navigate("overview")}>返回工作台</Button></div>
}
