import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react"
import {
  ArrowUpRight, Bell, Check, ChevronRight, CircleAlert, Copy, Download, Ellipsis, ExternalLink,
  FileText, Focus, FolderOpen, Info, LoaderCircle, Map, MousePointer2, Play, Plus, Sparkles, Timer,
} from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { initialProjects, iosNav, motions, previewStates, sceneGroups, scenes, type Scene, type StudioPage } from "./catalog"
import { GlassTabBar, useTabBarScroll } from "./glass-tab-bar"
import { GlassSparkles, IconButton, Meter, PreviewDialog, ProjectBadge, ProjectIcon, StateSample } from "./ui"

export function PageMap({ openScene }: { openScene: (scene: Scene) => void }) {
  return <div className="lab-stack">
    {sceneGroups.map((group) => <section className="map-group" key={group.title}><div className="lab-section-heading"><h2>{group.title}</h2><p>{group.description}</p></div>
      <div className="map-grid">{group.ids.map((id) => {
        const scene = scenes.find((item) => item.id === id)!
        const Icon = scene.icon
        return <button className="map-card" key={id} onClick={() => openScene(id)}>
          <div className="map-card-top"><span className="lab-symbol"><Icon size={20} /></span><ArrowUpRight size={17} /></div>
          <div><h3>{scene.title}</h3><p>{scene.description}</p></div>
          <div className="tag-stack">{scene.patterns.map((pattern) => <span className="neutral-tag" key={pattern}>{pattern}</span>)}</div>
        </button>
      })}</div>
    </section>)}
    <section className="inventory-callout"><Map size={22} /><div><h2>按产品场景选用</h2><p>内容型产品可补充发布、收藏、分享和评论。交易型产品可补充购物车、订单、退款和售后。涉及系统能力时，再验收相机、定位、通知、文件和权限恢复流程。</p></div></section>
  </div>
}

const palette = [
  { name: "品牌·深松绿", token: "--brand-deep", hex: "#163C2B", dark: "#163C2B", ink: "white" },
  { name: "品牌·酸橙绿", token: "--brand-lime", hex: "#C8EE78", dark: "#C8EE78", ink: "#153527" },
  { name: "页面背景", token: "--background", hex: "#F4F6F2", dark: "#151C17", ink: "var(--foreground)" },
  { name: "内容表面", token: "--card", hex: "#FFFFFF", dark: "#1C2620", ink: "var(--foreground)" },
  { name: "主要文字", token: "--foreground", hex: "#1B2820", dark: "#EFF5EA", ink: "var(--background)" },
  { name: "文本辅助", token: "--muted-foreground", hex: "#526158", dark: "#AABAAF", ink: "var(--background)" },
  { name: "分割与边界", token: "--border", hex: "#DFE6DC", dark: "#37453B", ink: "var(--foreground)" },
  { name: "成功", token: "--success", hex: "#276540", dark: "#84C49A", ink: "var(--background)" },
  { name: "警告", token: "--warning", hex: "#8A5819", dark: "#F3C17B", ink: "var(--background)" },
  { name: "错误", token: "--destructive", hex: "#A52C32", dark: "#F08D91", ink: "var(--background)" },
  { name: "焦点", token: "--ring", hex: "#487C35", dark: "#C8EE78", ink: "var(--background)" },
]

function LabCard({ title, note, children, className = "" }: { title: string; note?: string; children: ReactNode; className?: string }) {
  return <section className={`lab-card ${className}`}><div className="lab-section-heading"><h2>{title}</h2>{note && <p>{note}</p>}</div>{children}</section>
}

export function Tokens({ dark, notify }: { dark: boolean; notify: (message: string) => void }) {
  return <div className="lab-stack">
    <LabCard title="语义色板" note="选中任一色块可复制 CSS 变量。用顶部按钮切换深浅主题。">
      <div className="palette-grid">{palette.map(({ name, token, hex, dark: darkHex, ink }) => <button className="swatch-card" key={token} onClick={async () => {
        try { await navigator.clipboard.writeText(`var(${token})`); notify(`已复制 var(${token})`) } catch { notify(`CSS 变量 var(${token})`) }
      }}>
        <div className="swatch-color" style={{ background: `var(${token})`, color: ink }}><code>{dark ? darkHex : hex}</code><Copy size={15} /></div><strong>{name}</strong><code>{token}</code>
      </button>)}</div>
    </LabCard>
    <div className="lab-two">
      <LabCard title="排版" note="Manrope／Inter 数字和英文，中文使用系统字体。"><div className="type-preview"><p className="type-36">界面与秩序 <span>Aa</span></p><p className="type-24">页面标题 <code>24 / 32</code></p><p className="type-18">区域标题 <code>18 / 26</code></p><p>正文内容 <code>16 / 24</code></p><p className="type-14">辅助信息 <code>14 / 20</code></p></div></LabCard>
      <LabCard title="间距与圆角" note="间距以 4 px 为步长，圆角按组件层级使用。"><div className="space-preview">{[4, 8, 12, 16, 24, 32, 48].map((value) => <div key={value}><i style={{ width: value }} /><code>{value}</code></div>)}</div><div className="radius-preview">{[8, 12, 16, 24].map((value) => <div key={value} style={{ borderRadius: value }}><code>{value}</code></div>)}</div></LabCard>
    </div>
    <LabCard title="适配与可访问性"><div className="principle-grid">
      <div><Focus size={20} /><h3>焦点可见</h3><p>键盘焦点使用统一描边，状态同时用文字或图标表达。</p></div>
      <div><MousePointer2 size={20} /><h3>指针与触摸</h3><p>桌面区分悬停与按下。iOS 主导航和按钮提供更大的触控面积。</p></div>
      <div><Timer size={20} /><h3>减少动态效果</h3><p>响应系统偏好，缩短进入、弹层与进度过渡。</p></div>
    </div></LabCard>
  </div>
}

const componentGroups = [
  { id: "actions", label: "操作" }, { id: "inputs", label: "输入" }, { id: "navigation", label: "导航" },
  { id: "display", label: "展示" }, { id: "feedback", label: "反馈" }, { id: "overlays", label: "浮层" },
] as const

export function Components({ notify }: { notify: (message: string) => void }) {
  const id = useId()
  const [buttonState, setButtonState] = useState("default")
  const [fieldState, setFieldState] = useState("default")
  const [overlay, setOverlay] = useState<"desktop" | "ios" | null>(null)
  const [status, setStatus] = useState<(typeof previewStates)[number]["id"]>("empty")
  const [slider, setSlider] = useState(48)
  const [tab, setTab] = useState("overview")
  const buttonMuted = buttonState === "disabled" || buttonState === "loading"
  return <TooltipProvider delayDuration={120}><Tabs defaultValue="actions" className="lab-stack components-lab">
    <TabsList className="lab-tabs" aria-label="组件类别">{componentGroups.map(({ id: key, label }) => <TabsTrigger key={key} value={key}>{label}</TabsTrigger>)}</TabsList>
    <TabsContent value="actions" className="lab-stack">
      <LabCard title="按钮 Button" note="同一个状态下比较主按钮、次按钮、描边、幽灵和危险变体。">
        <div className="control-group" aria-label="按钮状态">{[["default","默认"],["hover","悬停"],["active","按下"],["focus","聚焦"],["disabled","禁用"],["loading","加载中"]].map(([key,label]) => <button key={key} aria-pressed={buttonState === key} onClick={() => setButtonState(key)}>{label}</button>)}</div>
        <div className="component-bench button-bench">{(["default", "secondary", "outline", "ghost", "destructive"] as const).map((variant, index) => <div className="bench-item" key={variant}><Button data-demo-state={buttonState} variant={variant} disabled={buttonMuted} onClick={() => notify("按钮已触发")}>{buttonState === "loading" ? <LoaderCircle className="spinner" size={16} /> : index === 0 ? <Plus size={16} /> : null}{buttonState === "loading" ? "处理中" : ["主要操作", "次要操作", "描边按钮", "幽灵按钮", "危险操作"][index]}</Button><code>{variant === "default" ? "primary" : variant}</code></div>)}</div>
      </LabCard>
      <div className="lab-two">
        <LabCard title="尺寸与图标"><div className="component-bench compact"><Button size="sm" onClick={() => notify("小号按钮")}>小号</Button><Button onClick={() => notify("常规按钮")}>常规</Button><Button size="lg" onClick={() => notify("大号按钮")}>大号</Button><IconButton label="下载示例" onClick={() => notify("已触发下载示例")}><Download size={18} /></IconButton></div></LabCard>
        <LabCard title="菜单与悬停提示"><div className="component-bench compact">
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline"><Ellipsis size={17} />更多操作</Button></DropdownMenuTrigger><DropdownMenuContent align="start"><DropdownMenuItem onSelect={() => notify("已复制示例")}>复制</DropdownMenuItem><DropdownMenuItem onSelect={() => notify("已归档示例")}>归档</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label="了解更多"><Info size={19} /></Button></TooltipTrigger><TooltipContent>鼠标悬停或键盘聚焦后出现</TooltipContent></Tooltip>
        </div></LabCard>
      </div>
    </TabsContent>
    <TabsContent value="inputs" className="lab-stack">
      <div className="lab-two">
        <LabCard title="输入框与表单校验">
          <div className="control-group">{[["default", "默认"], ["focus", "聚焦"], ["error", "错误"], ["disabled", "禁用"], ["readOnly", "只读"]].map(([key, label]) => <button key={key} aria-pressed={fieldState === key} onClick={() => setFieldState(key)}>{label}</button>)}</div>
          <div className="component-bench column-bench"><div className="field"><Label htmlFor={id + "-email"}>工作邮箱</Label><Input key={fieldState} id={id + "-email"} type="email" data-demo-state={fieldState} aria-invalid={fieldState === "error"} aria-describedby={id + "-email-status"} placeholder="you@example.com" defaultValue={fieldState === "error" ? "forma@" : fieldState === "readOnly" ? "design@forma.example" : ""} disabled={fieldState === "disabled"} readOnly={fieldState === "readOnly"} /><small id={id + "-email-status"} className={fieldState === "error" ? "field-error" : ""}>{fieldState === "error" ? "请输入有效的邮箱地址。" : "用于接收项目更新通知。"}</small></div><div className="field"><Label htmlFor={id + "-textarea"}>说明</Label><Textarea id={id + "-textarea"} placeholder="填写项目说明…" /></div></div>
        </LabCard>
        <LabCard title="选择与开关"><div className="component-bench column-bench">
          <div className="field"><Label htmlFor={id + "-select"}>项目状态</Label><Select defaultValue="active"><SelectTrigger id={id + "-select"}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="active">进行中</SelectItem><SelectItem value="done">已完成</SelectItem><SelectItem value="backlog">待规划</SelectItem></SelectContent></Select></div>
          <label className="lab-setting"><Checkbox defaultChecked />订阅更新</label><label className="lab-setting"><Checkbox defaultChecked="indeterminate" />部分选择</label><label className="lab-setting"><Checkbox disabled />禁用选项</label>
          <RadioGroup defaultValue="week" className="lab-radio" aria-label="通知频率"><label><RadioGroupItem value="week" />每周</label><label><RadioGroupItem value="day" />每天</label></RadioGroup>
          <label className="lab-setting"><Switch defaultChecked />允许通知</label><div className="field"><Label>透明度 · {slider}%</Label><Slider aria-label="透明度" value={[slider]} onValueChange={([value]) => setSlider(value)} /></div>
        </div></LabCard>
      </div>
    </TabsContent>
    <TabsContent value="navigation" className="lab-stack">
      <LabCard title="页签、面包屑与分页"><div className="component-bench column-bench"><nav className="lab-breadcrumb" aria-label="面包屑"><button onClick={() => setTab("overview")}>工作空间</button><ChevronRight size={14} /><button onClick={() => setTab("projects")}>项目</button><ChevronRight size={14} /><strong aria-current="page">当前页面</strong></nav>
        <Tabs value={tab} onValueChange={setTab}><TabsList><TabsTrigger value="overview">总览</TabsTrigger><TabsTrigger value="projects">项目</TabsTrigger><TabsTrigger value="activity">活动</TabsTrigger><TabsTrigger disabled value="disabled">禁用</TabsTrigger></TabsList>
          <TabsContent value="overview"><p>总览内容区</p></TabsContent><TabsContent value="projects"><p>项目内容区</p></TabsContent><TabsContent value="activity"><p>活动内容区</p></TabsContent></Tabs>
        <PaginationSample /></div>
      </LabCard>
      <LabCard title="折叠面板"><Accordion type="single" collapsible className="lab-accordion"><AccordionItem value="1"><AccordionTrigger>如何进入场景预览？</AccordionTrigger><AccordionContent>在左侧选择场景预览，再选择要检查的页面。</AccordionContent></AccordionItem><AccordionItem value="2"><AccordionTrigger>如何检查深色模式？</AccordionTrigger><AccordionContent>使用顶部的深浅主题切换按钮。</AccordionContent></AccordionItem></Accordion></LabCard>
    </TabsContent>
    <TabsContent value="display" className="lab-stack">
      <div className="lab-two"><LabCard title="标签、状态与头像"><div className="component-bench column-bench"><div className="compact"><ProjectBadge status="进行中" /><ProjectBadge status="已完成" /><ProjectBadge status="规划中" /><Badge variant="outline">默认标签</Badge></div><div className="compact">{["林", "周", "陈"].map((name) => <Avatar key={name} className="user-avatar"><AvatarFallback>{name}</AvatarFallback></Avatar>)}</div></div></LabCard>
      <LabCard title="进度条"><div className="component-bench column-bench"><Meter value={slider} label="项目进度" /><Slider aria-label="调整进度" value={[slider]} onValueChange={([value]) => setSlider(value)} /><p>{slider}% 已完成</p></div></LabCard></div>
      <LabCard title="项目数据与列表"><div className="app-list">{initialProjects.slice(0, 3).map((item) => <button key={item.id} className="list-item-button" onClick={() => notify(`已选择${item.title}`)}><ProjectIcon project={item} /><span><strong>{item.title}</strong><small>{item.date}</small></span><ProjectBadge status={item.status} /><ChevronRight size={15} /></button>)}</div></LabCard>
    </TabsContent>
    <TabsContent value="feedback" className="lab-stack">
      <div className="lab-two">
        <LabCard title="通知与提示"><div className="component-bench column-bench">
          <Alert><Info /><AlertTitle>版本更新</AlertTitle><AlertDescription>新的项目筛选方式已启用。</AlertDescription></Alert>
          <Alert variant="destructive"><CircleAlert /><AlertTitle>无法同步</AlertTitle><AlertDescription>检查网络连接后重试。</AlertDescription></Alert>
          <Button onClick={() => notify("操作成功 · 轻提示示例")}><Bell size={16} />触发 Toast</Button>
        </div></LabCard>
        <LabCard title="页面状态"><div className="control-group">{previewStates.filter((item) => item.id !== "default").map(({ id: key, name }) => <button key={key} aria-pressed={status === key} onClick={() => setStatus(key)}>{name}</button>)}</div>
        <div className="component-bench state-bench">{status !== "default" ? <StateSample state={status} onAction={() => setStatus("default")} /> : <div className="empty-sample"><Check size={25} /><h2>已恢复正常</h2><p>选择另一种状态继续体验。</p></div>}</div></LabCard>
      </div>
    </TabsContent>
    <TabsContent value="overlays" className="lab-stack">
      <div className="lab-two">
        <LabCard title="对话框 Dialog" note="桌面端确认、取消、关闭与 Esc 退出。"><div className="component-bench compact"><Button variant="outline" onClick={() => setOverlay("desktop")}><FileText size={17} />打开对话框</Button></div></LabCard>
        <LabCard title="底部面板 Sheet" note="iOS 端的短流程表单和上下文操作。"><div className="component-bench compact"><Button variant="outline" onClick={() => setOverlay("ios")}><ExternalLink size={17} />打开底部面板</Button></div></LabCard>
      </div>
    </TabsContent>
    <PreviewDialog open={!!overlay} onClose={() => setOverlay(null)} title="归档这个项目？" description="归档操作会从当前工作区隐藏示例项目。" platform={overlay ?? "desktop"}><div className="dialog-actions"><Button variant="outline" onClick={() => setOverlay(null)}>取消</Button><Button variant="destructive" onClick={() => { setOverlay(null); notify("示例项目已归档") }}>确认归档</Button></div></PreviewDialog>
  </Tabs></TooltipProvider>
}

function PaginationSample() {
  const [page, setPage] = useState(1)
  return <nav className="lab-pagination" aria-label="页码"><Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>上一页</Button>{[1, 2, 3].map((number) => <Button key={number} size="sm" variant={page === number ? "default" : "ghost"} aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</Button>)}<Button variant="outline" size="sm" disabled={page === 3} onClick={() => setPage(page + 1)}>下一页</Button></nav>
}

export function MotionLab({ reduced, setReduced }: { reduced: boolean; setReduced: (next: boolean) => void }) {
  const [selected, setSelected] = useState<(typeof motions)[number]>(motions[0])
  const [replay, setReplay] = useState(0)
  const [sampleTab, setSampleTab] = useState<(typeof iosNav)[number]["id"]>("overview")
  const sampleScroll = useRef<HTMLDivElement>(null)
  const { compact, onScroll, reset } = useTabBarScroll()
  const [slow, setSlow] = useState(false)
  const [systemReduced, setSystemReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = (event: MediaQueryListEvent) => setSystemReduced(event.matches)
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  const isReduced = reduced || systemReduced
  const duration = isReduced ? 0 : selected.duration * (slow ? 3 : 1)
  const navigationDemo = selected.id === "tab" || selected.id === "tab-scroll"
  const previewMotion = {
    "--replay-time": selected.id === "tab-scroll" ? undefined : duration + "ms",
    "--replay-ease": selected.easing,
    "--tab-slide-time": selected.id === "tab" ? duration + "ms" : undefined,
    "--tabbar-resize-time": selected.id === "tab-scroll" ? duration + "ms" : undefined,
  } as CSSProperties

  function play() {
    if (selected.id === "tab-scroll") {
      const content = sampleScroll.current
      content?.scrollTo({ top: compact ? 0 : content.scrollHeight, behavior: isReduced ? "auto" : "smooth" })
    } else if (selected.id === "tab") {
      const nextIndex = (iosNav.findIndex((item) => item.id === sampleTab) + 1) % iosNav.length
      setSampleTab(iosNav[nextIndex].id)
    } else {
      setReplay((count) => count + 1)
    }
  }

  return <div className="motion-grid">
    <div className="motion-list" aria-label="动效列表">{motions.map((motion) => <button key={motion.id} aria-pressed={selected.id === motion.id} onClick={() => {
      if (selected.id !== motion.id) {
        sampleScroll.current?.scrollTo(0, 0)
        reset()
      }
      setSelected(motion)
      setReplay(replay + 1)
    }}><span className="lab-symbol"><Sparkles size={17} /></span><span><strong>{motion.name}</strong><small>{motion.description}</small></span><code>{motion.duration} ms</code></button>)}</div>
    <LabCard title={selected.name} note={selected.description}>
      <div className="motion-stage" style={previewMotion}>
        {navigationDemo ? <div className="motion-phone-preview">
          <div className="motion-phone-scroll" ref={sampleScroll} onScroll={onScroll} role="region" aria-label="滚动内容示例" tabIndex={0}>
            <div aria-hidden="true" className="motion-phone-backdrop">
              <strong>{iosNav.find((item) => item.id === sampleTab)?.title}</strong><i /><i /><i /><i /><i />
            </div>
          </div>
          <GlassTabBar items={iosNav} activeId={sampleTab} onSelect={setSampleTab} compact={compact} unreadId="inbox" label="iOS 毛玻璃导航示例" />
        </div> : <div className={`motion-example example-${selected.id}`} key={selected.id + replay}>
          {selected.id === "press" ? <Button onClick={play}><Plus size={17} />新建项目</Button> :
            selected.id === "progress" ? <div className="motion-demo-progress"><div><span>项目进度</span><strong>72%</strong></div><div><i /></div></div> :
            selected.id === "toast" ? <div className="mock-toast glass-panel"><GlassSparkles /><Check size={20} /> 操作已完成</div> :
            selected.id === "fade" ? <div className="motion-tile"><FolderOpen size={24} /><strong>最近项目</strong></div> :
            <div className="motion-tile glass-panel"><GlassSparkles /><strong>{selected.id === "dialog" ? "确认操作" : "排序与筛选"}</strong><p>查看浮层进入过渡。</p><div className="compact"><Button variant="outline" size="sm" onClick={play}>重播</Button><Button size="sm" onClick={play}>确定</Button></div></div>}
        </div>}
      </div>
      <div className="motion-actions"><Button onClick={play}><Play size={15} />重播动效</Button><label><Switch checked={slow} onCheckedChange={setSlow} />慢速预览</label><label><Switch checked={isReduced} disabled={systemReduced} onCheckedChange={setReduced} />减少动态效果</label></div>
      <div className="motion-spec"><code>{duration} ms</code><code>{selected.easing}</code></div>
    </LabCard>
  </div>
}

export default function DesignLab({ page, openScene, dark, notify, reduced, setReduced }: {
  page: Exclude<StudioPage, "preview">
  openScene: (scene: Scene) => void
  dark: boolean
  notify: (message: string) => void
  reduced: boolean
  setReduced: (next: boolean) => void
}) {
  switch (page) {
    case "map": return <PageMap openScene={openScene} />
    case "tokens": return <Tokens dark={dark} notify={notify} />
    case "components": return <Components notify={notify} />
    case "motion": return <MotionLab reduced={reduced} setReduced={setReduced} />
  }
}
