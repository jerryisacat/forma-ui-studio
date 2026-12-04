import { useState } from "react"
import {
  Archive, CalendarDays, CircleCheck, ClipboardList, Ellipsis, Folder, FolderOpen,
  Plus, Search, SlidersHorizontal, TrendingUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IconButton, ListArrow, Meter, ProjectBadge, ProjectIcon } from "@/design-system/patterns/brand"
import { OrbitArtwork } from "@/design-system/patterns/orbit-artwork"
import { StateSample } from "@/design-system/patterns/state-sample"
import { projectTasks } from "./fixtures"
import { PageHead, type WorkspaceContentProps } from "./types"

const chartBars = [30, 48, 38, 58, 47, 66, 56, 63, 49, 75, 63, 84, 72, 95]

export function Overview({ platform, projects, person, navigate, openProject }: WorkspaceContentProps) {
  return <>
    <PageHead title={`你好，${person.name}`} note="这是今天的工作空间概览。" action={<Button size="sm" onClick={() => navigate("create")}><Plus size={15} />{platform === "desktop" ? "新建项目" : "新建"}</Button>} />
    <div className="dashboard-hero">
      <OrbitArtwork />
      <div className="hero-copy"><div className="hero-kicker"><span /> 项目进展</div><div className="hero-title">十二月设计冲刺<span>。</span></div><p>下一次评审 · 12 月 12 日</p>
      <Button className="hero-button" onClick={() => navigate("projects")}>查看项目</Button></div>
    </div>
    <div className="summary-grid">
      {[{ label: "进行中项目", value: String(projects.filter((item) => item.status === "进行中").length).padStart(2, "0"), hint: "当前工作空间", icon: Folder },
        { label: "本周任务", value: "24", hint: "较上周 +4", icon: ClipboardList },
        { label: "平均完成率", value: projects.length ? Math.round(projects.reduce((sum, item) => sum + item.progress, 0) / projects.length) + "%" : "0%", hint: "全部项目", icon: TrendingUp },
      ].map(({ label, value, hint, icon: Icon }) => <div className="metric" key={label}><div><span>{label}</span><Icon size={14} /></div><strong>{value}</strong><small>{hint}</small></div>)}
    </div>
    <div className="dashboard-bottom">
      <div className="activity-card"><div className="card-heading"><h3>任务完成趋势</h3><span>最近 14 天</span></div>
      <div className="chart" aria-label="过去 14 天的任务完成量呈上升趋势" role="img">{chartBars.map((height, index) => <i key={index} style={{ height: height + "%" }} />)}</div>
      <div className="chart-dates"><span>11/21</span><span>11/27</span><span>12/04</span></div></div>
      <div className="recent-card"><div className="card-heading"><h3>最近项目</h3><button onClick={() => navigate("projects")}>查看全部</button></div>
      {projects.slice(0, 3).map((project) => <button className="recent-row" key={project.id} onClick={() => openProject(project.id)}><ProjectIcon icon={project.icon} color={project.color} /><span>{project.title}<small>{project.status}</small></span><ListArrow /></button>)}
      </div>
    </div>
  </>
}

export function Projects({ projects, openProject, navigate, platform, showOverlay, closeOverlay, archiveProject }: WorkspaceContentProps) {
  const [tab, setTab] = useState("全部")
  const [checked, setChecked] = useState<string[]>([])
  const [sort, setSort] = useState("default")
  const visible = projects.filter((project) => tab === "全部" || project.status === tab)
  if (sort === "progress") visible.sort((a, b) => b.progress - a.progress)
  const visibleIds = new Set(visible.map((project) => project.id))
  const activeChecked = checked.filter((id) => visibleIds.has(id))
  return <>
    <PageHead title="项目" note={`共 ${projects.length} 个项目`} action={<Button size="sm" onClick={() => navigate("create")}><Plus size={15} />新建</Button>} />
    <div className="app-filter-row">
      <Tabs value={tab} onValueChange={(next) => { setTab(next); setChecked([]) }}><TabsList aria-label="筛选项目">
        {(platform === "ios" ? ["全部", "进行中", "已完成"] : ["全部", "进行中", "已完成", "规划中"]).map((item) => <TabsTrigger key={item} value={item}>{item}</TabsTrigger>)}
      </TabsList></Tabs>
      <IconButton label="排序与筛选" onClick={() => showOverlay({ title: "排序与筛选", description: "更改当前项目的展示方式。", content: <div className="dialog-actions"><Button variant="outline" onClick={() => { setTab("规划中"); setChecked([]); closeOverlay() }}>规划中</Button><Button onClick={() => { setSort(sort === "default" ? "progress" : "default"); closeOverlay() }}>{sort === "default" ? "按进度排列" : "恢复默认排序"}</Button></div> })}><SlidersHorizontal size={16} /></IconButton>
    </div>
    {activeChecked.length > 0 && <div className="bulk-tools"><span>已选择 {activeChecked.length} 项</span><div className="compact"><Button size="sm" variant="ghost" onClick={() => setChecked([])}>取消选择</Button><Button size="sm" variant="outline" onClick={() => showOverlay({ title: "归档选中的项目？", description: `已选择 ${activeChecked.length} 个项目。`, content: <div className="dialog-actions"><Button variant="outline" onClick={closeOverlay}>取消</Button><Button variant="destructive" onClick={() => { activeChecked.forEach(archiveProject); setChecked([]); closeOverlay() }}>确认归档</Button></div> })}>归档</Button></div></div>}
    {visible.length ? <div className="app-list">
      {visible.map((project) => <div className="project-row" key={project.id}>
        {platform === "desktop" && <Checkbox aria-label={`选择${project.title}`} checked={checked.includes(project.id)} onCheckedChange={(next) => setChecked((items) => next ? [...items, project.id] : items.filter((id) => id !== project.id))} />}
        <button className="list-item-button" onClick={() => openProject(project.id)}><ProjectIcon icon={project.icon} color={project.color} /><span><strong>{project.title}</strong><small>{project.date}</small></span>{platform === "desktop" && <div className="list-meter"><Meter value={project.progress} label="项目进度" /></div>}<ProjectBadge status={project.status} /><ListArrow /></button>
      </div>)}
    </div> : <div className="app-inline-empty"><FolderOpen size={27} /><p>当前筛选下没有项目。</p><Button variant="outline" onClick={() => setTab("全部")}>查看全部</Button></div>}
  </>
}

export function Detail({ selectedProject: project, showOverlay, closeOverlay, archiveProject, navigate, setTask }: WorkspaceContentProps) {
  if (!project) return <StateSample state="empty" onAction={() => navigate("create")} />
  return <>
    <PageHead title={project.title} note={project.description} action={<IconButton label="项目操作" onClick={() => showOverlay({ title: "项目操作", description: project.title, content: <div className="dialog-actions"><Button variant="outline" onClick={closeOverlay}>取消</Button><Button variant="destructive" onClick={() => { archiveProject(project.id); navigate("projects") }}><Archive size={15} />归档项目</Button></div> })}><Ellipsis size={20} /></IconButton>} />
    <div className="detail-banner"><ProjectIcon icon={project.icon} color={project.color} /><div><ProjectBadge status={project.status} /><p><CalendarDays size={13} /> 截止日期 {project.date}{project.priority && " · " + project.priority + "优先级"}</p></div><strong>{project.progress}%</strong><Meter value={project.progress} label="项目进度" /></div>
    <Tabs defaultValue="tasks" className="detail-tabs">
      <TabsList><TabsTrigger value="tasks">项目任务</TabsTrigger><TabsTrigger value="activity">活动记录</TabsTrigger></TabsList>
      <TabsContent value="tasks"><div className="app-list">
        {projectTasks.map((task) => <label className="task-row" key={task}><Checkbox checked={(project.completedTasks ?? []).includes(task)} onCheckedChange={(next) => setTask(project.id, task, next === true)} /><span>{task}</span></label>)}
      </div></TabsContent>
      <TabsContent value="activity"><div className="app-list"><div className="task-row"><CircleCheck size={17} /><span>今天 10:20 · 更新项目进度</span></div><div className="task-row"><Plus size={17} /><span>11 月 20 日 · 创建项目</span></div></div></TabsContent>
    </Tabs>
  </>
}

export function SearchPage({ projects, openProject }: WorkspaceContentProps) {
  const [query, setQuery] = useState("")
  const result = projects.filter((item) => `${item.title} ${item.description}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
  return <>
    <PageHead title="搜索" note="按项目名称或说明查找。" />
    <div className="input-with-icon"><Search size={17} /><Input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="搜索项目名称" placeholder="搜索项目名称…" />{query && <Button variant="ghost" size="sm" onClick={() => setQuery("")}>清除</Button>}</div>
    <h3 className="app-section-title">{query ? `搜索结果 · ${result.length}` : "最近项目"}</h3>
    {result.length ? <div className="app-list">{result.map((project) => <button key={project.id} className="list-item-button" onClick={() => openProject(project.id)}><ProjectIcon icon={project.icon} color={project.color} /><span><strong>{project.title}</strong><small>{project.status}</small></span><ListArrow /></button>)}</div> :
    <div className="app-inline-empty"><Search size={27} /><p>没有找到「{query}」。</p><Button variant="outline" onClick={() => setQuery("")}>清除搜索</Button></div>}
  </>
}
