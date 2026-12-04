import { useEffect, useId, useState, type FormEvent } from "react"
import { Bell, CreditCard, Grid2x2, LockKeyhole, Mail, Palette, Plus, Sparkles, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ListArrow } from "@/design-system/patterns/brand"
import { backdropStyles, colorThemes } from "@/design-system/tokens/themes"
import { notifications } from "./fixtures"
import { PageHead, PersonAvatar, type WorkspaceContentProps } from "./types"

export function ProjectForm({ createProject, navigate, projects }: WorkspaceContentProps) {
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

export function Inbox({ unread, markRead, showOverlay, closeOverlay }: WorkspaceContentProps) {
  const [target, setTarget] = useState("all")
  const list = notifications.filter((item) => target === "all" || unread.includes(item.id))
  return <>
    <PageHead title="消息中心" note={`${unread.length} 条未读消息`} action={unread.length > 0 && <Button variant="outline" size="sm" onClick={() => markRead()}>全部已读</Button>} />
    <div className="app-filter-row"><Tabs value={target} onValueChange={setTarget}><TabsList><TabsTrigger value="all">全部</TabsTrigger><TabsTrigger value="unread">未读</TabsTrigger></TabsList></Tabs></div>
    {list.length > 0 ? <div className="app-list">{list.map((item) => <button className="list-item-button" key={item.id} onClick={() => { markRead(item.id); showOverlay({ title: item.title, description: item.message, content: <Button onClick={closeOverlay}>知道了</Button> }) }}>
      <span className={`notification-avatar color-${item.color}`}>{item.initials}</span><span><strong>{item.title}</strong><small>{item.detail}</small></span>{unread.includes(item.id) && <span className="notification-unread" />}<ListArrow /></button>)}</div> : <div className="app-inline-empty"><Bell size={25} /><p>没有未读消息。</p></div>}
  </>
}

export function SettingsPage({ person, preferences, setPreference, showOverlay, closeOverlay, navigate, dark, setDark, palette, setPalette, backdrop, setBackdrop }: WorkspaceContentProps) {
  return <>
    <PageHead title="偏好设置" note="管理账户、外观与通知。" />
    <div className="app-list"><button className="list-item-button" onClick={() => navigate("profile")}><PersonAvatar person={person} /><span><strong>{person.name}</strong><small>{person.email}</small></span><ListArrow /></button></div>
    <h3 className="app-section-title">通知与外观</h3>
    <div className="app-list">
      {[{ label: "邮件通知", icon: Mail, on: preferences.email, set: (v: boolean) => setPreference("email", v) }, { label: "推送通知", icon: Bell, on: preferences.push, set: (v: boolean) => setPreference("push", v) }, { label: "深色外观", icon: Sparkles, on: dark, set: setDark }].map(({ label, icon: Icon, on, set }) => <label className="setting-row" key={label}><Icon size={17} /><span>{label}</span><Switch checked={on} onCheckedChange={set} /></label>)}
      <div className="setting-row setting-palette-row"><Palette size={17} /><span>主题配色</span><div className="setting-palette-pills" role="group" aria-label="选择主题配色">{colorThemes.map((item) => <button key={item.id} type="button" aria-pressed={palette === item.id} onClick={() => setPalette(item.id)}><span className="palette-dot" style={{ background: dark ? item.dotDark : item.dot }} />{item.shortName}</button>)}</div></div>
      <div className="setting-row setting-palette-row"><Grid2x2 size={17} /><span>背景样式</span><div className="setting-palette-pills" role="group" aria-label="选择背景样式">{backdropStyles.map((item) => <button key={item.id} type="button" aria-pressed={backdrop === item.id} onClick={() => setBackdrop(item.id)} title={item.description}><span className={`backdrop-chip chip-${item.id}`} aria-hidden="true" />{item.shortName}</button>)}</div></div>
    </div>
    <h3 className="app-section-title">账户</h3>
    <div className="app-list">
      <button className="list-item-button" onClick={() => navigate("checkout")}><CreditCard size={17} /><span><strong>订阅与账单</strong></span><ListArrow /></button>
      <button className="list-item-button danger-text" onClick={() => showOverlay({ title: "退出当前账户？", description: "退出后可以从登录页重新进入演示。", content: <div className="dialog-actions"><Button variant="outline" onClick={closeOverlay}>取消</Button><Button variant="destructive" onClick={() => navigate("login")}>确定退出</Button></div> })}><LockKeyhole size={17} /><span><strong>退出登录</strong></span><ListArrow /></button>
    </div>
  </>
}

export function Profile({ person, savePerson, navigate }: WorkspaceContentProps) {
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
