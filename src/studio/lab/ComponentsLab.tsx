import { useId, useState } from "react"
import { Bell, Check, ChevronDown, ChevronRight, CircleAlert, Copy, Download, Ellipsis, ExternalLink, FileText, Info, LoaderCircle, PencilLine, Plus, Share2, Trash2 } from "lucide-react"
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
import { GlassCombobox, type ComboboxOption } from "@/design-system/patterns/glass-combobox"
import { PreviewDialog } from "@/design-system/patterns/preview-dialog"
import { StateSample } from "@/design-system/patterns/state-sample"
import { StatusBar } from "@/studio/frames/DeviceChrome"
import { initialProjects } from "@/studio/scenarios/b2b-workspace/fixtures"
import { previewStates } from "@/studio/studio-nav"
import { LabCard } from "./LabCard"

const componentGroups = [
  { id: "actions", label: "操作" }, { id: "inputs", label: "输入" }, { id: "dropdowns", label: "下拉选单" },
  { id: "navigation", label: "导航" }, { id: "display", label: "展示" }, { id: "feedback", label: "反馈" },
  { id: "overlays", label: "浮层" },
] as const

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
  const [slider, setSlider] = useState(48)
  const [tab, setTab] = useState("overview")
  const [menuShowGrid, setMenuShowGrid] = useState(true)
  const [menuCompact, setMenuCompact] = useState(false)
  const [menuSort, setMenuSort] = useState("updated")
  const [stageValue, setStageValue] = useState("design")
  const [owner, setOwner] = useState("lin")
  const [selectedTags, setSelectedTags] = useState<string[]>(["glass", "pantone"])
  const buttonMuted = buttonState === "disabled" || buttonState === "loading"

  return <TooltipProvider delayDuration={120}><Tabs defaultValue="actions" className="lab-stack components-lab">
    <TabsList className="lab-tabs" aria-label="组件类别">{componentGroups.map(({ id: key, label }) => <TabsTrigger key={key} value={key}>{label}</TabsTrigger>)}</TabsList>
    <TabsContent value="actions" className="lab-stack">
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
    </TabsContent>
    <TabsContent value="inputs" className="lab-stack">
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
            <div className="field"><Label>透明度 · {slider}%</Label><Slider aria-label="透明度" value={[slider]} onValueChange={([value]) => setSlider(value)} /></div>
          </div>
        </div></LabCard>
      </div>
    </TabsContent>
    <TabsContent value="dropdowns" className="lab-stack">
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
      <LabCard title="项目数据与列表"><div className="app-list">{initialProjects.slice(0, 3).map((item) => <button key={item.id} className="list-item-button" onClick={() => notify(`已选择${item.title}`)}><ProjectIcon icon={item.icon} color={item.color} /><span><strong>{item.title}</strong><small>{item.date}</small></span><ProjectBadge status={item.status} /><ChevronRight size={15} /></button>)}</div></LabCard>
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
        <LabCard title="对话框 Dialog" note="桌面端确认、取消、关闭与 Esc 退出。"><div className="component-bench glass-bench compact"><Button variant="outline" onClick={() => setDialogOpen(true)}><FileText size={17} />打开对话框</Button></div></LabCard>
        <LabCard title="底部面板 Sheet" note="在模拟移动端容器内触发，还原 iOS 端的短流程上下文操作。"><div className="component-bench overlay-preview-bench">
          <div className="overlay-phone-stage" ref={attachSheetStage}>
            <StatusBar />
            <div className="overlay-phone-body">
              <div><strong>品牌官网改版</strong><p>点击下方按钮在手机视口内唤起底部面板。</p></div>
              <div className="overlay-phone-cards" aria-hidden="true"><span /><span /></div>
              <Button variant="outline" size="sm" onClick={() => setSheetOpen(true)}><ExternalLink size={15} />打开底部面板</Button>
            </div>
            <PreviewDialog open={sheetOpen} onClose={() => setSheetOpen(false)} title="归档这个项目？" description="归档操作会从当前工作区隐藏示例项目。" platform="ios" container={sheetStage}><div className="dialog-actions"><Button variant="outline" size="sm" onClick={() => setSheetOpen(false)}>取消</Button><Button variant="destructive" size="sm" onClick={() => { setSheetOpen(false); notify("示例项目已归档") }}>确认归档</Button></div></PreviewDialog>
          </div>
        </div></LabCard>
      </div>
    </TabsContent>
    <PreviewDialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="归档这个项目？" description="归档操作会从当前工作区隐藏示例项目。" platform="desktop"><div className="dialog-actions"><Button variant="outline" onClick={() => setDialogOpen(false)}>取消</Button><Button variant="destructive" onClick={() => { setDialogOpen(false); notify("示例项目已归档") }}>确认归档</Button></div></PreviewDialog>
  </Tabs></TooltipProvider>
}

function PaginationSample() {
  const [page, setPage] = useState(1)
  return <nav className="lab-pagination" aria-label="页码"><Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>上一页</Button>{[1, 2, 3].map((number) => <Button key={number} size="sm" variant={page === number ? "default" : "ghost"} aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</Button>)}<Button variant="outline" size="sm" disabled={page === 3} onClick={() => setPage(page + 1)}>下一页</Button></nav>
}
