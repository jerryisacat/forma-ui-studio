import { useEffect, useId, useRef, useState } from "react"
import { Bell, Check, ChevronDown, ChevronRight, CircleAlert, Copy, Download, Ellipsis, ExternalLink, FileText, Flame, Heart, Info, LoaderCircle, PencilLine, Plus, Share2, Trash2 } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator,
  DropdownMenuShortcut, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { IconButton, Meter, ProjectBadge, ProjectIcon } from "@/design-system/patterns/brand"
import { BarComparisonChart, DonutPieChart, DotMatrixChart, LineAreaChart } from "@/design-system/patterns/charts"
import { GlassCombobox, type ComboboxOption } from "@/design-system/patterns/glass-combobox"
import { PreviewDialog } from "@/design-system/patterns/preview-dialog"
import {
  ChatBubble, FeedPostCard, FollowButton, GlassComposer, ReactionBar, SegmentedPills, StoryAvatar, TopicChip,
  type GlassComposerHandle,
} from "@/design-system/patterns/social-kit"
import { StateSample } from "@/design-system/patterns/state-sample"
import { StatusBar } from "@/studio/frames/DeviceChrome"
import { initialProjects } from "@/studio/scenarios/b2b-workspace/fixtures"
import { EditorialMedia } from "@/studio/scenarios/b2c-social/SocialArt"
import { quickReplies, trendingTopics } from "@/studio/scenarios/b2c-social/fixtures"
import { previewStates } from "@/studio/studio-nav"
import { DeckBench } from "./DeckBench"
import { FlowchartBench } from "./FlowchartBench"
import { LabCard } from "./LabCard"
import { LoadingImageBench } from "./LoadingImageBench"
import { SearchBench } from "./SearchBench"
import { SwipeCardsBench } from "./SwipeCardsBench"

const componentGroups = [
  { id: "actions", num: "01", label: "操作", summary: "胶囊毛玻璃按钮、尺寸变体、下拉菜单与悬停提示" },
  { id: "inputs", num: "02", label: "输入", summary: "文本校验、选择器、复选半选、单选、开关与滑块" },
  { id: "dropdowns", num: "03", label: "下拉选单", summary: "操作型菜单、分组选择器与可搜索多选 Combobox" },
  { id: "navigation", num: "04", label: "导航", summary: "面包屑、页签、等宽分页与折叠面板" },
  { id: "display", num: "05", label: "展示", summary: "状态徽标、头像、进度条、多维数据图表与项目数据列表" },
  { id: "feedback", num: "06", label: "反馈", summary: "告警提示、轻提示 Toast、图片加载进度与多态骨架空状态" },
  { id: "overlays", num: "07", label: "浮层", summary: "桌面居中对话框与 iOS 标准竖屏底部面板 Sheet" },
  { id: "social", num: "08", label: "社交模块", summary: "关注胶囊、透明等净间距互动栏、双模式输入条与图文卡" },
  { id: "flowchart", num: "09", label: "流程图", summary: "可拖拽分支画布、5 类节点状态、纵向流与线性步骤条" },
  { id: "deck", num: "10", label: "幻灯片", summary: "画板、页码、标题、正文、列表、引用块、插入图片与轻量舞台" },
  { id: "swipe-cards", num: "11", label: "滑动卡片", summary: "上下滑、左右滑、横屏宽卡、2×1 双列与 2×2 四宫格滑动卡片" },
  { id: "search", num: "12", label: "搜索", summary: "毛玻璃搜索框、即时联想、范围切换、多选标签筛选、历史热词与空态建议" },
] as const

type ComponentGroupId = (typeof componentGroups)[number]["id"]

const ownerOptions: readonly ComboboxOption[] = [
  { value: "lin", label: "林乔", description: "设计负责人 · 品牌与视觉", group: "设计团队", dot: "#0F4C81" },
  { value: "zhou", label: "周一鸣", description: "交互设计师 · 移动端体验", group: "设计团队", dot: "#6667AB" },
  { value: "chen", label: "陈予安", description: "前端架构 · 设计系统", group: "工程团队", dot: "#A47864" },
  { value: "su", label: "苏禾", description: "休假中（暂不可分配）", group: "工程团队", dot: "#94A3B8", disabled: true },
]

const tagOptions: readonly ComboboxOption[] = [
  { value: "glass", label: "毛玻璃材质", group: "视觉规范", dot: "#0F4C81" },
  { value: "pantone", label: "潘通配色", group: "视觉规范", dot: "#A47864" },
  { value: "ios", label: "iOS 适配", group: "端侧体验", dot: "#6667AB" },
  { value: "motion", label: "手势动效", group: "端侧体验", dot: "#2A6FB0" },
  { value: "a11y", label: "无障碍焦点", group: "质量验收", dot: "#8B5E4B" },
]

export function ComponentsLab({ notify }: { notify: (message: string) => void }) {
  const id = useId()
  const [buttonState, setButtonState] = useState("default")
  const [fieldState, setFieldState] = useState("default")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [sheetStage, attachSheetStage] = useState<HTMLDivElement | null>(null)
  const [status, setStatus] = useState<(typeof previewStates)[number]["id"]>("empty")
  const [pieStyle, setPieStyle] = useState<"donut" | "pie">("donut")
  const [slider, setSlider] = useState(48)
  const [tab, setTab] = useState("overview")
  const [menuShowGrid, setMenuShowGrid] = useState(true)
  const [menuCompact, setMenuCompact] = useState(false)
  const [menuSort, setMenuSort] = useState("updated")
  const [stageValue, setStageValue] = useState("design")
  const [owner, setOwner] = useState("lin")
  const [selectedTags, setSelectedTags] = useState<string[]>(["glass", "pantone"])
  const [followState, setFollowState] = useState<"none" | "following" | "mutual">("none")
  const [feedSegment, setFeedSegment] = useState<"recommend" | "following" | "curated">("recommend")
  const [activeTopic, setActiveTopic] = useState("#今日光影切片")
  const [liked, setLiked] = useState(true)
  const [bookmarked, setBookmarked] = useState(false)
  const [cardFollow, setCardFollow] = useState<"none" | "following">("none")
  const [demoMessages, setDemoMessages] = useState([
    { id: "m1", from: "peer" as const, text: "周末要不要去滨江美术馆拍光影？", time: "20:14" },
    { id: "m2", from: "me" as const, text: "好呀，我带 35mm 胶片机过去！", time: "20:16" },
  ])
  const chatLogRef = useRef<HTMLDivElement>(null)
  const dmComposerRef = useRef<GlassComposerHandle>(null)
  const [activeGroup, setActiveGroup] = useState<ComponentGroupId>("actions")
  const buttonMuted = buttonState === "disabled" || buttonState === "loading"

  useEffect(() => {
    const el = chatLogRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [demoMessages.length])

  useEffect(() => {
    const updateActive = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28) {
        setActiveGroup(componentGroups[componentGroups.length - 1].id)
        return
      }
      let current: ComponentGroupId = componentGroups[0].id
      for (const group of componentGroups) {
        const el = document.getElementById(`comp-${group.id}`)
        if (el && el.getBoundingClientRect().top <= 160) current = group.id
      }
      setActiveGroup(current)
    }
    updateActive()
    window.addEventListener("scroll", updateActive, { passive: true })
    return () => window.removeEventListener("scroll", updateActive)
  }, [])

  function jumpToGroup(groupId: ComponentGroupId) {
    setActiveGroup(groupId)
    const target = document.getElementById(`comp-${groupId}`)
    if (!target) return
    const reduced = document.documentElement.dataset.motion === "reduced" || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
  }

  const cycleFollow = () => {
    const next = followState === "none" ? "following" : followState === "following" ? "mutual" : "none"
    setFollowState(next)
    notify(next === "none" ? "已取消关注" : next === "following" ? "已切换为「已关注」" : "已切换为「已互关」")
  }

  const sendDemoChat = (text: string, triggerFly = false) => {
    setDemoMessages((prev) => [...prev, { id: String(Date.now()), from: "me" as const, text, time: "刚刚" }])
    if (triggerFly) dmComposerRef.current?.triggerSendMotion()
  }

  return <TooltipProvider delayDuration={120}><div className="components-catalog components-lab">
    <nav className="components-dock glass-panel" aria-label="组件分类快速跳转">
      {componentGroups.map(({ id: key, label }) => (
        <button
          key={key}
          type="button"
          aria-current={activeGroup === key ? "location" : undefined}
          onClick={() => jumpToGroup(key)}
        >
          {label}
        </button>
      ))}
    </nav>
    <section id="comp-actions" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[0]} />
      <LabCard title="按钮 Button" note="采用与底部毛玻璃导航一致的胶囊弧度与高透磨砂质感；同一状态下比较主按钮、次按钮、描边、幽灵和危险变体。">
        <div className="control-group" aria-label="按钮状态">{[["default","默认"],["hover","悬停"],["active","按下"],["focus","聚焦"],["disabled","禁用"],["loading","加载中"]].map(([key,label]) => <button key={key} aria-pressed={buttonState === key} onClick={() => setButtonState(key)}>{label}</button>)}</div>
        <div className="component-bench glass-bench button-bench">{(["default", "secondary", "outline", "ghost", "destructive"] as const).map((variant, index) => <div className="bench-item" key={variant}><Button data-demo-state={buttonState} variant={variant} disabled={buttonMuted} onClick={() => notify("按钮已触发")}>{buttonState === "loading" ? <LoaderCircle className="spinner" size={16} /> : index === 0 ? <Plus size={16} /> : null}{buttonState === "loading" ? "处理中" : ["主要操作", "次要操作", "描边按钮", "幽灵按钮", "危险操作"][index]}</Button><code>{variant === "default" ? "primary" : variant}</code></div>)}</div>
      </LabCard>
      <div className="lab-two">
        <LabCard title="尺寸与图标"><div className="component-bench glass-bench compact"><Button size="sm" onClick={() => notify("小号按钮")}>小号</Button><Button onClick={() => notify("常规按钮")}>常规</Button><Button size="lg" onClick={() => notify("大号按钮")}>大号</Button><IconButton label="下载示例" onClick={() => notify("已触发下载示例")}><Download size={18} /></IconButton></div></LabCard>
        <LabCard title="菜单与悬停提示"><div className="component-bench glass-bench compact">
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline"><Ellipsis size={17} />更多操作</Button></DropdownMenuTrigger><DropdownMenuContent align="start"><DropdownMenuItem onSelect={() => notify("已复制示例")}>复制</DropdownMenuItem><DropdownMenuItem onSelect={() => notify("已归档示例")}>归档</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label="了解更多"><Info size={19} /></Button></TooltipTrigger><TooltipContent>鼠标悬停或键盘聚焦后出现</TooltipContent></Tooltip>
        </div></LabCard>
      </div>
    </section>
    <section id="comp-inputs" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[1]} />
      <div className="lab-two">
        <LabCard title="输入框与表单校验">
          <div className="control-group">{[["default", "默认"], ["focus", "聚焦"], ["error", "错误"], ["disabled", "禁用"], ["readOnly", "只读"]].map(([key, label]) => <button key={key} aria-pressed={fieldState === key} onClick={() => setFieldState(key)}>{label}</button>)}</div>
          <div className="component-bench column-bench"><div className="field"><Label htmlFor={id + "-email"}>工作邮箱</Label><Input key={fieldState} id={id + "-email"} type="email" data-demo-state={fieldState} aria-invalid={fieldState === "error"} aria-describedby={id + "-email-status"} placeholder="you@example.com" defaultValue={fieldState === "error" ? "forma@" : fieldState === "readOnly" ? "design@forma.example" : ""} disabled={fieldState === "disabled"} readOnly={fieldState === "readOnly"} /><small id={id + "-email-status"} className={fieldState === "error" ? "field-error" : ""}>{fieldState === "error" ? "请输入有效的邮箱地址。" : "用于接收项目更新通知。"}</small></div><div className="field"><Label htmlFor={id + "-textarea"}>说明</Label><Textarea id={id + "-textarea"} placeholder="填写项目说明…" /></div></div>
        </LabCard>
        <LabCard title="选择与开关"><div className="component-bench lab-control-stack">
          <div className="lab-control-group">
            <span className="lab-control-caption">下拉选择</span>
            <div className="field"><Label htmlFor={id + "-select"}>项目状态</Label><Select defaultValue="active"><SelectTrigger id={id + "-select"}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="active">进行中</SelectItem><SelectItem value="done">已完成</SelectItem><SelectItem value="backlog">待规划</SelectItem></SelectContent></Select></div>
          </div>
          <div className="lab-control-group">
            <span className="lab-control-caption">复选与半选</span>
            <label className="lab-setting"><Checkbox defaultChecked />订阅更新</label>
            <label className="lab-setting"><Checkbox defaultChecked="indeterminate" />部分选择</label>
            <label className="lab-setting"><Checkbox disabled />禁用选项</label>
          </div>
          <div className="lab-control-group">
            <span className="lab-control-caption">单选组</span>
            <RadioGroup defaultValue="week" className="lab-radio" aria-label="通知频率"><label><RadioGroupItem value="week" />每周</label><label><RadioGroupItem value="day" />每天</label></RadioGroup>
          </div>
          <div className="lab-control-group">
            <span className="lab-control-caption">开关与滑块</span>
            <label className="lab-setting"><Switch defaultChecked />允许通知</label>
            <div className="field"><Label className="tabular-nums">透明度 · {slider}%</Label><Slider aria-label="透明度" value={[slider]} onValueChange={([value]) => setSlider(value)} /></div>
          </div>
        </div></LabCard>
      </div>
    </section>
    <section id="comp-dropdowns" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[2]} />
      <div className="lab-two">
        <LabCard title="操作型下拉菜单 Dropdown Menu" note="胶囊毛玻璃触发器 + 磨砂浮层，包含分组、快捷键、复选项、单选排序与危险操作。">
          <div className="component-bench glass-bench compact">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">项目操作<ChevronDown size={15} /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>常用操作</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem onSelect={() => notify("已进入编辑模式")}><PencilLine size={15} />重命名项目<DropdownMenuShortcut>⌘R</DropdownMenuShortcut></DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => notify("已复制项目链接")}><Copy size={15} />复制链接<DropdownMenuShortcut>⌘C</DropdownMenuShortcut></DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => notify("已打开分享设置")}><Share2 size={15} />邀请协作者</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>视图偏好</DropdownMenuLabel>
                <DropdownMenuCheckboxItem checked={menuShowGrid} onCheckedChange={(v) => setMenuShowGrid(v === true)}>显示辅助网格</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked={menuCompact} onCheckedChange={(v) => setMenuCompact(v === true)}>紧凑列表密度</DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>排序方式</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={menuSort} onValueChange={setMenuSort}>
                  <DropdownMenuRadioItem value="updated">按最近更新</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="progress">按完成进度</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onSelect={() => notify("已触发归档确认")}><Trash2 size={15} />归档并移出<DropdownMenuShortcut>⌫</DropdownMenuShortcut></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <span className="neutral-tag">排序：{menuSort === "updated" ? "最近更新" : "完成进度"}</span>
            {menuShowGrid && <span className="neutral-tag">辅助网格</span>}
            {menuCompact && <span className="neutral-tag">紧凑密度</span>}
          </div>
        </LabCard>
        <LabCard title="表单分组选择器 Select" note="胶囊形态表单选择器，支持选项分组、禁用状态与键盘上下键切换。">
          <div className="component-bench glass-bench column-bench">
            <div className="field">
              <Label htmlFor={id + "-stage"}>当前迭代阶段</Label>
              <Select value={stageValue} onValueChange={setStageValue}>
                <SelectTrigger id={id + "-stage"} className="glass-select-trigger w-full"><SelectValue placeholder="选择阶段" /></SelectTrigger>
                <SelectContent position="popper">
                  <SelectGroup>
                    <SelectLabel>探索与设计</SelectLabel>
                    <SelectItem value="research">需求调研</SelectItem>
                    <SelectItem value="design">视觉与交互评审</SelectItem>
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>研发与交付</SelectLabel>
                    <SelectItem value="dev">组件开发联调</SelectItem>
                    <SelectItem value="qa">体验验收</SelectItem>
                    <SelectItem value="archived" disabled>已归档（不可选）</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </LabCard>
      </div>
      <LabCard title="可搜索与多选下拉选单 Combobox" note="支持关键词过滤、分组、色点标识、多选胶囊回显与一键清空（源码位于 src/design-system/patterns/glass-combobox.tsx）。">
        <div className="component-bench glass-bench lab-two combobox-bench">
          <div className="field">
            <Label>单选 · 指定负责人</Label>
            <GlassCombobox
              options={ownerOptions}
              value={owner}
              onChange={(next) => { setOwner(next); if (next) notify(`已切换负责人`) }}
              placeholder="选择负责人…"
              searchPlaceholder="搜索姓名或角色…"
              ariaLabel="选择负责人"
            />
          </div>
          <div className="field">
            <Label>多选 · 评审标签筛选</Label>
            <GlassCombobox
              multiple
              options={tagOptions}
              value={selectedTags}
              onChange={setSelectedTags}
              placeholder="选择多个标签…"
              searchPlaceholder="筛选标签…"
              ariaLabel="选择评审标签"
            />
          </div>
        </div>
      </LabCard>
    </section>
    <section id="comp-navigation" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[3]} />
      <LabCard title="页签、面包屑与分页"><div className="component-bench column-bench"><nav className="lab-breadcrumb" aria-label="面包屑"><button onClick={() => setTab("overview")}>工作空间</button><ChevronRight size={14} /><button onClick={() => setTab("projects")}>项目</button><ChevronRight size={14} /><strong aria-current="page">当前页面</strong></nav>
        <Tabs value={tab} onValueChange={setTab}><TabsList><TabsTrigger value="overview">总览</TabsTrigger><TabsTrigger value="projects">项目</TabsTrigger><TabsTrigger value="activity">活动</TabsTrigger><TabsTrigger disabled value="disabled">禁用</TabsTrigger></TabsList>
          <TabsContent value="overview"><p>总览内容区</p></TabsContent><TabsContent value="projects"><p>项目内容区</p></TabsContent><TabsContent value="activity"><p>活动内容区</p></TabsContent></Tabs>
        <PaginationSample /></div>
      </LabCard>
      <LabCard title="折叠面板"><Accordion type="single" collapsible className="lab-accordion"><AccordionItem value="1"><AccordionTrigger>如何进入场景预览？</AccordionTrigger><AccordionContent>在左侧选择场景预览，再选择要检查的页面。</AccordionContent></AccordionItem><AccordionItem value="2"><AccordionTrigger>如何检查深色模式？</AccordionTrigger><AccordionContent>使用顶部的深浅主题切换按钮。</AccordionContent></AccordionItem></Accordion></LabCard>
    </section>
    <section id="comp-display" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[4]} />
      <div className="lab-two"><LabCard title="标签、状态与头像"><div className="component-bench column-bench"><div className="compact"><ProjectBadge status="进行中" /><ProjectBadge status="已完成" /><ProjectBadge status="规划中" /><Badge variant="outline">默认标签</Badge></div><div className="compact">{["林", "周", "陈"].map((name) => <Avatar key={name} className="user-avatar"><AvatarFallback>{name}</AvatarFallback></Avatar>)}</div></div></LabCard>
      <LabCard title="进度条"><div className="component-bench column-bench"><Meter value={slider} label="项目进度" /><Slider aria-label="调整进度" value={[slider]} onValueChange={([value]) => setSlider(value)} /><p className="tabular-nums">{slider}% 已完成</p></div></LabCard></div>
      <LabCard title="项目数据与列表"><div className="app-list">{initialProjects.slice(0, 3).map((item) => <button key={item.id} className="list-item-button" onClick={() => notify(`已选择${item.title}`)}><ProjectIcon icon={item.icon} color={item.color} /><span><strong>{item.title}</strong><small>{item.date}</small></span><ProjectBadge status={item.status} /><ChevronRight size={15} /></button>)}</div></LabCard>
      <LabCard
        title="数据图表套件（LineAreaChart / DonutPieChart / DotMatrixChart / BarComparisonChart）"
        note="源码位于 src/design-system/patterns/charts.tsx；统一读取语义色板变量，随 3 套潘通配色与深浅模式实时换肤，支持悬停/点选交互高亮。"
      >
        <div className="control-group" role="group" aria-label="饼图形态">
          <button type="button" aria-pressed={pieStyle === "donut"} onClick={() => setPieStyle("donut")}>环状饼图 Donut</button>
          <button type="button" aria-pressed={pieStyle === "pie"} onClick={() => setPieStyle("pie")}>实心饼图 Pie</button>
        </div>
        <div className="lab-two">
          <div className="component-bench glass-bench deck-atom-stack">
            <span className="lab-control-caption">面积折线图 · LineAreaChart</span>
            <LineAreaChart
              data={[
                { label: "W1", value: 62 },
                { label: "W2", value: 71 },
                { label: "W3", value: 79 },
                { label: "W4", value: 88 },
                { label: "W5", value: 94 },
              ]}
              unit="%"
            />
          </div>
          <div className="component-bench glass-bench deck-atom-stack">
            <span className="lab-control-caption">饼图 · DonutPieChart（支持悬停/点击扇区）</span>
            <DonutPieChart
              variant={pieStyle}
              centerValue="94%"
              centerLabel="复用占比"
              data={[
                { label: "基础原语", value: 48, tone: "primary" },
                { label: "毛玻璃套件", value: 30, tone: "secondary" },
                { label: "图表与流", value: 22, tone: "warm" },
              ]}
            />
          </div>
          <div className="component-bench glass-bench deck-atom-stack">
            <span className="lab-control-caption">点阵图 · DotMatrixChart（10 × 6 分布）</span>
            <DotMatrixChart
              columns={10}
              rows={6}
              data={[
                { label: "已验收", value: 76, tone: "primary" },
                { label: "评审中", value: 18, tone: "secondary" },
                { label: "待微调", value: 6, tone: "warm" },
              ]}
            />
          </div>
          <div className="component-bench glass-bench deck-atom-stack">
            <span className="lab-control-caption">柱状对比图 · BarComparisonChart</span>
            <BarComparisonChart
              unit="%"
              max={100}
              data={[
                { label: "To B 工作台", value: 96, tone: "primary" },
                { label: "To C 轻社区", value: 91, tone: "secondary" },
                { label: "Deck 幻灯片", value: 94, tone: "warm" },
                { label: "流程图画布", value: 88, tone: "soft" },
              ]}
            />
          </div>
        </div>
      </LabCard>
    </section>
    <section id="comp-feedback" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[5]} />
      <div className="lab-two">
        <LabCard title="通知与提示"><div className="component-bench column-bench">
          <Alert><Info /><AlertTitle>版本更新</AlertTitle><AlertDescription>新的项目筛选方式已启用。</AlertDescription></Alert>
          <Alert variant="destructive"><CircleAlert /><AlertTitle>无法同步</AlertTitle><AlertDescription>检查网络连接后重试。</AlertDescription></Alert>
          <Button onClick={() => notify("操作成功 · 轻提示示例")}><Bell size={16} />触发 Toast</Button>
        </div></LabCard>
        <LabCard title="页面状态"><div className="control-group">{previewStates.filter((item) => item.id !== "default").map(({ id: key, name }) => <button key={key} aria-pressed={status === key} onClick={() => setStatus(key)}>{name}</button>)}</div>
        <div className="component-bench state-bench">{status !== "default" ? <StateSample state={status} onAction={() => setStatus("default")} /> : <div className="empty-sample"><Check size={25} /><h2>已恢复正常</h2><p>选择另一种状态继续体验。</p></div>}</div></LabCard>
      </div>
      <LoadingImageBench notify={notify} />
    </section>
    <section id="comp-overlays" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[6]} />
      <div className="lab-two">
        <LabCard title="对话框 Dialog" note="桌面端确认、取消、关闭与 Esc 退出。"><div className="component-bench glass-bench compact"><Button variant="outline" onClick={() => setDialogOpen(true)}><FileText size={17} />打开对话框</Button></div></LabCard>
        <LabCard title="底部面板 Sheet" note="在模拟移动端容器内触发，还原 iOS 端的短流程上下文操作。"><div className="component-bench overlay-preview-bench">
          <div className="overlay-phone-stage" ref={attachSheetStage}>
            <StatusBar />
            <div className="overlay-phone-body">
              <div><strong>品牌官网改版</strong><p>点击下方按钮在手机视口内唤起底部面板。</p></div>
              <div className="overlay-phone-cards" aria-hidden="true"><span /><span /><span /></div>
              <Button variant="outline" size="sm" onClick={() => setSheetOpen(true)}><ExternalLink size={15} />打开底部面板</Button>
            </div>
            <div className="home-indicator" aria-hidden />
            <PreviewDialog open={sheetOpen} onClose={() => setSheetOpen(false)} title="归档这个项目？" description="归档操作会从当前工作区隐藏示例项目。" platform="ios" container={sheetStage}><div className="dialog-actions"><Button variant="outline" size="sm" onClick={() => setSheetOpen(false)}>取消</Button><Button variant="destructive" size="sm" onClick={() => { setSheetOpen(false); notify("示例项目已归档") }}>确认归档</Button></div></PreviewDialog>
          </div>
        </div></LabCard>
      </div>
    </section>
    <section id="comp-social" className="comp-section lab-stack" data-profile="b2c">
      <SectionHeading group={componentGroups[7]} />
      <div className="lab-two">
        <LabCard title="关注胶囊、分段切换与话题标签" note="源码位于 src/design-system/patterns/social-kit.tsx，适配 data-profile=b2c 空气感密度与 3 套潘通主题。">
          <div className="component-bench glass-bench lab-control-stack">
            <div className="lab-control-group">
              <span className="lab-control-caption">关注状态（点击循环切换）</span>
              <div className="compact">
                <FollowButton state={followState} onToggle={cycleFollow} />
                <FollowButton state="following" size="sm" onToggle={() => notify("小号已关注胶囊")} />
                <FollowButton state="mutual" size="sm" onToggle={() => notify("小号已互关胶囊")} />
              </div>
            </div>
            <div className="lab-control-group">
              <span className="lab-control-caption">胶囊分段切换 SegmentedPills</span>
              <div>
                <SegmentedPills
                  ariaLabel="内容流分段"
                  value={feedSegment}
                  onChange={(next) => { setFeedSegment(next); notify(`已切换至「${next === "recommend" ? "推荐" : next === "following" ? "关注" : "精选"}」`) }}
                  items={[{ id: "recommend", label: "推荐" }, { id: "following", label: "关注" }, { id: "curated", label: "精选" }]}
                />
              </div>
            </div>
            <div className="lab-control-group">
              <span className="lab-control-caption">话题与位置胶囊 TopicChip</span>
              <div className="compact">
                {["#今日光影切片", "#周末咖啡图鉴", "#我的桌面美学"].map((tag) => (
                  <TopicChip key={tag} label={tag} active={activeTopic === tag} onClick={() => setActiveTopic(tag)} />
                ))}
                <TopicChip variant="location" label="安福路 · 晴 22°C" />
              </div>
            </div>
          </div>
        </LabCard>
        <LabCard title="高频互动反馈栏 ReactionBar" note="支持点赞红心与计数弹跳、评论入口、品牌色收藏与分享，具备完整 aria-pressed 语义。">
          <div className="component-bench glass-bench lab-control-stack">
            <div className="lab-control-group">
              <span className="lab-control-caption">轻量化卡片底栏（无分割线 · 含 0 计数示例）</span>
              <ReactionBar
                likes={184 + (liked ? 1 : 0)}
                liked={liked}
                comments={12}
                bookmarks={62 + (bookmarked ? 1 : 0)}
                bookmarked={bookmarked}
                shares={0}
                onLike={() => setLiked((v) => !v)}
                onComment={() => notify("打开评论区")}
                onBookmark={() => { setBookmarked((v) => !v); notify(bookmarked ? "已取消收藏" : "已加入收藏夹") }}
                onShare={() => notify("已复制动态分享链接")}
              />
            </div>
            <div className="lab-control-group">
              <span className="lab-control-caption">详情页底栏（带顶部分割线）</span>
              <ReactionBar
                bordered
                likes={1280 + (liked ? 1 : 0)}
                liked={liked}
                comments={48}
                bookmarks={316 + (bookmarked ? 1 : 0)}
                bookmarked={bookmarked}
                shares={27}
                onLike={() => setLiked((v) => !v)}
                onComment={() => notify("聚焦评论输入框")}
                onBookmark={() => setBookmarked((v) => !v)}
                onShare={() => notify("生成氛围分享卡")}
              />
            </div>
          </div>
        </LabCard>
      </div>
      <div className="lab-two">
        <LabCard title="瞬间光环头像 StoryAvatar" note="支持 xs / sm / md / lg 四档尺寸、5 套低饱和色相、此刻瞬间主题光环与实时在线绿点。">
          <div className="component-bench glass-bench lab-control-stack">
            <div className="lab-control-group">
              <span className="lab-control-caption">尺寸梯度与瞬间光环</span>
              <div className="social-avatar-row">
                <div className="bench-item"><StoryAvatar label="苏禾" tone="blue" size="xs" /><code>xs</code></div>
                <div className="bench-item"><StoryAvatar label="陆离" tone="iris" size="sm" online /><code>sm · 在线</code></div>
                <div className="bench-item"><StoryAvatar label="白桃" tone="mocha" size="md" ring /><code>md · 光环</code></div>
                <div className="bench-item"><StoryAvatar label="程屿" tone="amber" size="lg" ring /><code>lg · 封面</code></div>
                <div className="bench-item"><StoryAvatar label="林知" tone="sage" size="md" online /><code>sage</code></div>
              </div>
            </div>
          </div>
        </LabCard>
        <LabCard title="气泡消息与双模式输入条 ChatBubble & GlassComposer" note="私信采用单行有字弹入圆形纸飞机，评论采用点击展开多行+工具栏，两者共用 45° 纸飞机发送动效。">
          <div className="component-bench glass-bench social-chat-bench">
            <div className="social-chat-log" ref={chatLogRef}>
              {demoMessages.map((msg) => <ChatBubble key={msg.id} from={msg.from} text={msg.text} time={msg.time} />)}
            </div>
            <div className="chat-quick-row">
              {quickReplies.map((reply) => <button key={reply} type="button" onClick={() => sendDemoChat(reply, true)}>{reply}</button>)}
            </div>
            <GlassComposer ref={dmComposerRef} variant="inline" placeholder="私信模式：输入后右侧弹入圆形发送钮…" onSend={(text) => sendDemoChat(text)} />
            <GlassComposer variant="expandable" placeholder="评论模式：点击展开多行输入与表情工具栏…" onSend={(text) => notify(`评论已发送：${text}`)} />
          </div>
        </LabCard>
      </div>
      <div className="lab-two">
        <LabCard title="图文动态卡片 FeedPostCard" note="组合 StoryAvatar、FollowButton、TopicChip、双图画廊与 ReactionBar 的标准消费级动态卡。">
          <div className="component-bench glass-bench">
            <FeedPostCard
              author="陆离"
              meta="18 分钟前 · 梧桐街区"
              avatarTone="iris"
              followState={cardFollow}
              onToggleFollow={() => setCardFollow((v) => v === "none" ? "following" : "none")}
              content="早晨八点的阳光斜着穿过百叶窗，把白墙切出了一整排温柔的冷暖色带。用胶片留住这一格安静。"
              tags={["#今日光影切片", "#胶片日记"]}
              media={<div className="social-media-grid count-2">
                <EditorialMedia variant="sunrise" caption="晨雾云蓝光带" compact />
                <EditorialMedia variant="gallery" caption="极简建筑立面" compact />
              </div>}
              footer={<ReactionBar
                likes={184 + (liked ? 1 : 0)}
                liked={liked}
                comments={3}
                bookmarks={62 + (bookmarked ? 1 : 0)}
                bookmarked={bookmarked}
                shares={19}
                onLike={() => setLiked((v) => !v)}
                onComment={() => notify("查看动态评论")}
                onBookmark={() => setBookmarked((v) => !v)}
                onShare={() => notify("已分享示例动态")}
              />}
            />
          </div>
        </LabCard>
        <LabCard title="双列探索卡片与趋势话题" note="适用于发现广场与兴趣瀑布流，与首页单列沉浸流形成密度对比。">
          <div className="component-bench glass-bench social-explore-bench">
            <div className="explore-grid">
              <button type="button" className="explore-card" onClick={() => notify("打开手冲咖啡图文详情")}>
                <EditorialMedia variant="coffee" compact hideCaption />
                <div className="explore-card-body">
                  <p>90°C 三段式手冲记录，水洗埃塞清亮花果调。</p>
                  <div className="explore-card-foot">
                    <span className="explore-author"><StoryAvatar label="白桃" tone="mocha" size="xs" />白桃</span>
                    <span className="explore-likes is-liked"><Heart size={11} fill="currentColor" />129</span>
                  </div>
                </div>
              </button>
              <button type="button" className="explore-card" onClick={() => notify("打开蓝调海岸图文详情")}>
                <EditorialMedia variant="coast" compact hideCaption />
                <div className="explore-card-body">
                  <p>趁着日落前四十分钟赶到海边，蓝调时刻的留白构图。</p>
                  <div className="explore-card-foot">
                    <span className="explore-author"><StoryAvatar label="苏禾" tone="blue" size="xs" />苏禾</span>
                    <span className="explore-likes"><Heart size={11} />312</span>
                  </div>
                </div>
              </button>
            </div>
            <div className="trend-list">
              {trendingTopics.map((topic, index) => <button key={topic.tag} type="button" className="trend-row" onClick={() => notify(`筛选话题 ${topic.tag}`)}>
                <span className="trend-rank">{index + 1}</span>
                <div><strong>{topic.tag}</strong><small>{topic.category}</small></div>
                <span className="trend-heat"><Flame size={12} />{topic.count}</span>
              </button>)}
            </div>
          </div>
        </LabCard>
      </div>
    </section>
    <section id="comp-flowchart" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[8]} />
      <FlowchartBench notify={notify} />
    </section>
    <section id="comp-deck" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[9]} />
      <DeckBench notify={notify} />
    </section>
    <section id="comp-swipe-cards" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[10]} />
      <SwipeCardsBench notify={notify} />
    </section>
    <section id="comp-search" className="comp-section lab-stack">
      <SectionHeading group={componentGroups[11]} />
      <SearchBench notify={notify} />
    </section>
    <PreviewDialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="归档这个项目？" description="归档操作会从当前工作区隐藏示例项目。" platform="desktop"><div className="dialog-actions"><Button variant="outline" onClick={() => setDialogOpen(false)}>取消</Button><Button variant="destructive" onClick={() => { setDialogOpen(false); notify("示例项目已归档") }}>确认归档</Button></div></PreviewDialog>
  </div></TooltipProvider>
}

function SectionHeading({ group }: { group: (typeof componentGroups)[number] }) {
  return <header className="comp-section-head">
    <span className="comp-section-num tabular-nums">{group.num}</span>
    <h2>{group.label}</h2>
    <small>{group.summary}</small>
  </header>
}

function PaginationSample() {
  const [page, setPage] = useState(1)
  return <nav className="lab-pagination" aria-label="页码"><Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>上一页</Button>{[1, 2, 3].map((number) => <Button key={number} size="sm" className="page-num-btn" variant={page === number ? "default" : "ghost"} aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</Button>)}<Button variant="outline" size="sm" disabled={page === 3} onClick={() => setPage(page + 1)}>下一页</Button></nav>
}
