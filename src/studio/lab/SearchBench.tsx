import { useState } from "react"
import { BookOpen, Component, Image as ImageIcon, Layers } from "lucide-react"
import {
  SearchBar,
  SearchEmptyState,
  SearchFilterBar,
  SearchHistoryTags,
  SearchResultGroup,
  SearchResultItem,
  SearchScopeTabs,
  SearchTagFilter,
  type SearchScopeItem,
  type SearchSuggestion,
  type SearchTagFilterItem,
} from "@/design-system/patterns/search-kit"
import { LabCard } from "./LabCard"

interface BenchSearchDoc {
  id: string
  scope: "components" | "docs" | "media"
  title: string
  description: string
  category: string
  tags: string[]
  meta: string
}

const benchDocs: readonly BenchSearchDoc[] = [
  {
    id: "sb-1",
    scope: "components",
    title: "LoadingImage 图片加载进度",
    description: "支持底部进度状态栏（bar）与右侧跳百分比（percent）两种读取提示，加载完成平滑淡入原图。",
    category: "反馈组件",
    tags: ["loading-image", "tabular-nums"],
    meta: "patterns/loading-image.tsx",
  },
  {
    id: "sb-2",
    scope: "components",
    title: "SwipeCard 滑动卡片套件",
    description: "涵盖上下、左右、横屏、2×1 与 2×2 五类拖拽吸附滑轨卡片，自动响应三套潘通色卡。",
    category: "组合组件",
    tags: ["swipe-cards", "gesture"],
    meta: "patterns/swipe-cards.tsx",
  },
  {
    id: "sb-3",
    scope: "docs",
    title: "三套潘通语义配色与毛玻璃表面规范",
    description: "静谧云蓝、云舞摩卡、暮光虹彩浅深色变量定义，含全胶囊按钮禁斜向白渐变约定。",
    category: "规范文档",
    tags: ["blue", "mocha", "iris"],
    meta: "docs/themes-and-surfaces.md",
  },
  {
    id: "sb-4",
    scope: "media",
    title: "Deck 幻灯片全屏沉浸展示模板",
    description: "由 SlideCanvas、SlideFigure 与悬浮毛玻璃底栏拼装而成，桌面端单屏零滚动。",
    category: "场景模板",
    tags: ["deck-studio", "16:9"],
    meta: "scenarios/deck-studio/",
  },
]

const initialRecent = ["毛玻璃按钮", "LoadingImage", "2×2 滑动卡片"]
const hotTags = [
  { text: "胶囊搜索框", rank: 1, heat: "热门" },
  { text: "云舞摩卡", rank: 2, heat: "98%" },
  { text: "幻灯片", rank: 3, heat: "新增" },
  { text: "流程图", rank: 4, heat: "常用" },
]

export function SearchBench({ notify }: { notify: (message: string) => void }) {
  const [query, setQuery] = useState("毛玻璃")
  const [scope, setScope] = useState("all")
  const [filter, setFilter] = useState("all")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [recent, setRecent] = useState<string[]>(initialRecent)
  const [sizeDemo, setSizeDemo] = useState("")
  const [loadingDemo, setLoadingDemo] = useState(false)

  const trimmed = query.trim().toLowerCase()
  const scopeMatches = benchDocs.filter((doc) => {
    const matchScope = scope === "all" || doc.scope === scope
    const matchFilter =
      filter === "all" ||
      (filter === "component" && doc.scope === "components") ||
      (filter === "doc" && doc.scope !== "components")
    const matchTags =
      selectedTags.length === 0 ||
      selectedTags.some((tagId) =>
        doc.tags.some((t) => t.toLowerCase() === tagId.toLowerCase()) ||
        doc.title.toLowerCase().includes(tagId.toLowerCase()) ||
        doc.description.toLowerCase().includes(tagId.toLowerCase()),
      )
    const matchQuery =
      !trimmed ||
      doc.title.toLowerCase().includes(trimmed) ||
      doc.description.toLowerCase().includes(trimmed) ||
      doc.tags.some((t) => t.toLowerCase().includes(trimmed))
    return matchScope && matchFilter && matchTags && matchQuery
  })

  const tagFilterItems: SearchTagFilterItem[] = [
    { id: "loading-image", label: "加载进度", dot: "#2A6FB0", count: 1 },
    { id: "swipe-cards", label: "滑动卡片", dot: "#0F4C81", count: 1 },
    { id: "blue", label: "潘通配色", dot: "#6667AB", count: 1 },
    { id: "deck-studio", label: "幻灯片", dot: "#A47864", count: 1 },
  ]

  const scopeItems: SearchScopeItem[] = [
    { id: "all", label: "全部", count: benchDocs.length },
    { id: "components", label: "组件", count: benchDocs.filter((d) => d.scope === "components").length },
    { id: "docs", label: "文档", count: benchDocs.filter((d) => d.scope === "docs").length },
    { id: "media", label: "场景", count: benchDocs.filter((d) => d.scope === "media").length },
  ]

  const filterItems: SearchScopeItem[] = [
    { id: "all", label: "不限分类" },
    { id: "component", label: "仅组件源码" },
    { id: "doc", label: "规范与场景" },
  ]

  const suggestions: SearchSuggestion[] = [
    ...benchDocs
      .filter((d) => !trimmed || d.title.toLowerCase().includes(trimmed))
      .slice(0, 3)
      .map((d) => ({
        id: d.id,
        text: d.title,
        category: d.category,
        kind: "item" as const,
      })),
    { id: "sug-hot", text: "LoadingImage", category: "最近", kind: "recent" },
  ]

  const commitSearch = (nextText: string) => {
    const clean = nextText.trim()
    setQuery(clean)
    if (clean) {
      setRecent((prev) => [clean, ...prev.filter((item) => item !== clean)].slice(0, 5))
      notify(`搜索「${clean}」`)
    }
  }

  return (
    <div className="lab-stack">
      <LabCard
        title="组合搜索工作台 SearchBar + ScopeTabs + TagFilter + Highlight Results"
        note="源码位于 src/design-system/patterns/search-kit.tsx；支持联想下拉、键盘 ↑↓ 选中、范围计数、多选标签筛选、安全关键词高亮与空态建议。"
      >
        <div className="component-bench glass-bench lab-stack" style={{ overflow: "visible" }}>
          <SearchBar
            value={query}
            onChange={setQuery}
            onSubmit={commitSearch}
            submitLabel="搜索"
            shortcut="⌘K"
            suggestions={suggestions}
            onSelectSuggestion={(item) => commitSearch(item.text)}
            placeholder="输入关键词试试，如「毛玻璃」「Loading」「幻灯片」…"
            ariaLabel="组件库搜索演示"
          />

          <div className="compact" style={{ justifyContent: "space-between" }}>
            <SearchScopeTabs items={scopeItems} value={scope} onChange={setScope} />
            <SearchFilterBar
              items={filterItems}
              value={filter}
              onChange={setFilter}
              onReset={filter !== "all" || scope !== "all" || selectedTags.length > 0 ? () => { setFilter("all"); setScope("all"); setSelectedTags([]) } : undefined}
            />
          </div>

          <SearchTagFilter
            items={tagFilterItems}
            selected={selectedTags}
            onChange={setSelectedTags}
            label="标签筛选"
          />

          {scopeMatches.length > 0 ? (
            <SearchResultGroup title="匹配结果" count={scopeMatches.length}>
              {scopeMatches.map((item) => {
                const Icon =
                  item.scope === "components" ? Component : item.scope === "docs" ? BookOpen : ImageIcon
                return (
                  <SearchResultItem
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    query={query}
                    category={item.category}
                    tags={item.tags}
                    meta={item.meta}
                    leading={
                      <span className="lab-symbol">
                        <Icon size={17} />
                      </span>
                    }
                    onClick={() => notify(`打开检索项：${item.title}`)}
                  />
                )
              })}
            </SearchResultGroup>
          ) : (
            <SearchEmptyState
              query={query}
              suggestions={["毛玻璃", "LoadingImage", "潘通"]}
              onSelectSuggestion={(word) => commitSearch(word)}
              onReset={() => {
                setQuery("")
                setScope("all")
                setFilter("all")
                setSelectedTags([])
              }}
            />
          )}
        </div>
      </LabCard>

      <div className="lab-two">
        <LabCard
          title="搜索框尺寸与加载状态变体 SearchBar"
          note="提供小（sm）、默认（md）、大（lg）三档胶囊高度，聚焦时统一外层单焦环并自动弹出清除按钮。"
        >
          <div className="control-group" role="group" aria-label="切换检索状态">
            <button
              type="button"
              aria-pressed={!loadingDemo}
              onClick={() => setLoadingDemo(false)}
            >
              常规就绪
            </button>
            <button
              type="button"
              aria-pressed={loadingDemo}
              onClick={() => setLoadingDemo(true)}
            >
              正在检索（loading）
            </button>
          </div>
          <div className="component-bench glass-bench column-bench">
            <SearchBar
              size="sm"
              value={sizeDemo}
              onChange={setSizeDemo}
              loading={loadingDemo}
              placeholder="sm · 紧凑内嵌筛选…"
              ariaLabel="小号搜索框"
            />
            <SearchBar
              size="md"
              value={sizeDemo}
              onChange={setSizeDemo}
              loading={loadingDemo}
              shortcut="⌘K"
              placeholder="md · 标准全局搜索…"
              ariaLabel="中号搜索框"
            />
            <SearchBar
              size="lg"
              value={sizeDemo}
              onChange={setSizeDemo}
              loading={loadingDemo}
              submitLabel="搜索"
              onSubmit={(v) => notify(v.trim() ? `提交大号搜索：${v}` : "请输入搜索内容")}
              placeholder="lg · 搜索入口页大框…"
              ariaLabel="大号搜索框"
            />
          </div>
        </LabCard>

        <LabCard
          title="最近搜索、热门词条与空态组件 SearchHistoryTags & EmptyState"
          note="支持单条移除、一键清空最近记录、序号热搜榜，以及无结果时点击推荐词快速回填。"
        >
          <div className="component-bench glass-bench lab-stack">
            <SearchHistoryTags
              title="最近搜索"
              variant="recent"
              items={recent}
              onSelect={(word) => {
                setQuery(word)
                notify(`回填最近搜索：${word}`)
              }}
              onRemove={(word) => setRecent((prev) => prev.filter((item) => item !== word))}
              onClear={() => setRecent([])}
            />
            <SearchHistoryTags
              title="热门探索"
              variant="hot"
              items={hotTags}
              onSelect={(word) => {
                setQuery(word)
                notify(`检索热门词条：${word}`)
              }}
            />
            <div className="compact">
              <span className="lab-control-caption" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                <Layers size={13} />空态预览触发：
              </span>
              <button
                type="button"
                className="ds-search-empty-chip"
                onClick={() => setQuery("不存在的关键词")}
              >
                预览上方空结果状态
              </button>
            </div>
          </div>
        </LabCard>
      </div>
    </div>
  )
}
