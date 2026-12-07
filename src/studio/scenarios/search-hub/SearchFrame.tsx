import { useEffect, useRef, useState } from "react"
import { BookOpen, Component, Image as ImageIcon, Search, Sparkles } from "lucide-react"
import { GlassTabBar, useTabBarScroll } from "@/design-system/patterns/glass-tab-bar"
import { LoadingImage } from "@/design-system/patterns/loading-image"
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
import { StateSample } from "@/design-system/patterns/state-sample"
import { BrowserChrome, DeviceCaption, StatusBar } from "@/studio/frames/DeviceChrome"
import type { PreviewState } from "@/studio/studio-nav"
import {
  defaultRecentSearches,
  emptyFallbackSuggestions,
  hotSearchTopics,
  searchHubEntries,
  type SearchHubEntry,
  type SearchItemScope,
} from "./fixtures"
import { searchIosNav, searchScenes, type SearchScene } from "./manifest"

export interface SearchFrameProps {
  platform: "desktop" | "ios"
  scene: SearchScene
  previewState: PreviewState
  navigate: (scene: SearchScene) => void
  clearState: () => void
  notify: (message: string) => void
}

function FeaturedPreviewArtwork() {
  return (
    <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图库检索视觉预览">
      <defs>
        <linearGradient id="sh-preview-bg" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#sh-preview-bg)" />
      <circle cx="246" cy="48" r="34" fill="#ffffff" fillOpacity="0.24" />
      <rect x="26" y="34" width="142" height="86" rx="14" fill="#ffffff" fillOpacity="0.2" stroke="#ffffff" strokeOpacity="0.45" />
      <rect x="40" y="54" width="76" height="8" rx="4" fill="#ffffff" fillOpacity="0.9" />
      <rect x="40" y="72" width="102" height="6" rx="3" fill="#ffffff" fillOpacity="0.6" />
      <path d="M0 138 Q90 108 175 128 T320 118 L320 180 L0 180 Z" fill="var(--brand-deep)" fillOpacity="0.45" />
    </svg>
  )
}

const scopeMeta: Record<SearchItemScope, { label: string; icon: typeof Component }> = {
  components: { label: "组件资产", icon: Component },
  docs: { label: "规范文档", icon: BookOpen },
  media: { label: "视觉图库", icon: ImageIcon },
}

export function SearchFrame({
  platform,
  scene,
  previewState,
  navigate,
  clearState,
  notify,
}: SearchFrameProps) {
  const ios = platform === "ios"
  const [query, setQuery] = useState(() => (scene === "empty" ? "全息投影组件" : scene === "results" ? "毛玻璃" : ""))
  const [scope, setScope] = useState<"all" | SearchItemScope>("all")
  const [filter, setFilter] = useState<"all" | "recommended">("all")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [recent, setRecent] = useState<string[]>(defaultRecentSearches)
  const [previewProgress, setPreviewProgress] = useState(72)
  const scrollArea = useRef<HTMLDivElement>(null)
  const { compact, onScroll, reset } = useTabBarScroll()

  useEffect(() => {
    scrollArea.current?.scrollTo(0, 0)
    reset()
    if (scene === "empty") {
      setQuery("全息投影组件")
    } else if (scene === "results") {
      setQuery((prev) => (!prev.trim() || prev === "全息投影组件" ? "毛玻璃" : prev))
    } else if (scene === "home") {
      setQuery((prev) => (prev === "全息投影组件" ? "" : prev))
    }
  }, [scene, previewState, reset])

  const trimmed = query.trim().toLowerCase()
  const matches = searchHubEntries.filter((item) => {
    const matchScope = scope === "all" || item.scope === scope
    const matchFilter = filter === "all" || Boolean(item.recommended)
    const matchTags =
      selectedTags.length === 0 ||
      selectedTags.some((tagId) => item.tags.some((t) => t.toLowerCase() === tagId.toLowerCase()))
    const matchQuery =
      !trimmed ||
      item.title.toLowerCase().includes(trimmed) ||
      item.description.toLowerCase().includes(trimmed) ||
      item.tags.some((t) => t.toLowerCase().includes(trimmed))
    return matchScope && matchFilter && matchTags && matchQuery
  })

  const tagFilterItems: SearchTagFilterItem[] = [
    { id: "毛玻璃", label: "毛玻璃", dot: "#0F4C81" },
    { id: "图库", label: "视觉图库", dot: "#A47864" },
    { id: "潘通", label: "潘通配色", dot: "#6667AB" },
    { id: "loading-image", label: "加载进度", dot: "#2A6FB0" },
    { id: "手势", label: "手势交互", dot: "#8B5E4B" },
    { id: "规范", label: "设计规范", dot: "#4C5578" },
  ].map((tag) => ({
    ...tag,
    count: searchHubEntries.filter((e) => e.tags.some((t) => t.toLowerCase() === tag.id.toLowerCase())).length,
  }))

  const scopeItems: SearchScopeItem[] = [
    { id: "all", label: "全部", count: searchHubEntries.length },
    { id: "components", label: "组件", count: searchHubEntries.filter((e) => e.scope === "components").length },
    { id: "docs", label: "文档", count: searchHubEntries.filter((e) => e.scope === "docs").length },
    { id: "media", label: "图库", count: searchHubEntries.filter((e) => e.scope === "media").length },
  ]

  const filterItems: SearchScopeItem[] = [
    { id: "all", label: "全部条目" },
    { id: "recommended", label: "已验收优先", count: searchHubEntries.filter((e) => e.recommended).length },
  ]

  const suggestions: SearchSuggestion[] = [
    ...searchHubEntries
      .filter((e) => !trimmed || e.title.toLowerCase().includes(trimmed) || e.tags.some((t) => t.toLowerCase().includes(trimmed)))
      .slice(0, 3)
      .map((e) => ({
        id: e.id,
        text: e.title,
        category: e.category,
        kind: "item" as const,
      })),
    ...recent
      .filter((r) => !trimmed || r.toLowerCase().includes(trimmed))
      .slice(0, 2)
      .map((r, i) => ({
        id: `rec-${i}`,
        text: r,
        category: "最近",
        kind: "recent" as const,
      })),
  ]

  const runSearch = (nextText: string) => {
    const clean = nextText.trim()
    setQuery(nextText)
    if (!clean) {
      navigate("home")
      return
    }
    setRecent((prev) => [clean, ...prev.filter((item) => item !== clean)].slice(0, 5))
    const hasHits = searchHubEntries.some(
      (e) =>
        e.title.toLowerCase().includes(clean.toLowerCase()) ||
        e.description.toLowerCase().includes(clean.toLowerCase()) ||
        e.tags.some((t) => t.toLowerCase().includes(clean.toLowerCase())),
    )
    navigate(hasHits ? "results" : "empty")
  }

  const groupedEntries = (["components", "docs", "media"] as const)
    .map((groupScope) => ({
      scope: groupScope,
      ...scopeMeta[groupScope],
      items: matches.filter((entry) => entry.scope === groupScope),
    }))
    .filter((group) => group.items.length > 0)

  const info = searchScenes.find((s) => s.id === scene) ?? searchScenes[0]

  const renderResultCard = (item: SearchHubEntry) => {
    const Icon = scopeMeta[item.scope].icon
    return (
      <SearchResultItem
        key={item.id}
        title={item.title}
        description={item.description}
        query={query}
        category={item.category}
        tags={item.tags}
        meta={ios ? undefined : item.meta}
        leading={
          <span className="search-hub-item-icon">
            <Icon size={16} />
          </span>
        }
        onClick={() => notify(`打开检索条目：${item.title}`)}
      />
    )
  }

  const renderContent = () => {
    if (previewState !== "default") {
      return (
        <StateSample
          state={previewState}
          onAction={() => {
            clearState()
            navigate("home")
          }}
        />
      )
    }

    if (scene === "home") {
      return (
        <div className={ios ? "search-hub-home is-ios" : "search-hub-home"}>
          <div className="search-hub-hero">
            <span className="search-hub-kicker">
              <Sparkles size={12} />
              全局资产检索引擎
            </span>
            <h2>快速定位组件、规范与视觉资产</h2>
            <p>支持关键词联想、范围过滤与即时高亮，覆盖工作台与轻量内容场景。</p>
          </div>

          <SearchBar
            size={ios ? "md" : "lg"}
            value={query}
            onChange={setQuery}
            onSubmit={runSearch}
            submitLabel="搜索"
            shortcut={ios ? undefined : "⌘K"}
            suggestions={suggestions}
            onSelectSuggestion={(s) => runSearch(s.text)}
            placeholder="搜索组件、潘通规范或图库资源…"
            ariaLabel="全局搜索入口"
          />

          <div className="search-hub-quick-scopes">
            {scopeItems.slice(1).map((item) => (
              <button
                key={item.id}
                type="button"
                className="search-hub-scope-card"
                onClick={() => {
                  setScope(item.id as SearchItemScope)
                  setQuery("")
                  navigate("results")
                }}
              >
                <strong>{item.label}</strong>
                <span>{item.count} 项资源</span>
              </button>
            ))}
          </div>

          <div className="search-hub-tags-grid">
            <SearchHistoryTags
              title="最近搜索"
              variant="recent"
              items={recent}
              onSelect={runSearch}
              onRemove={(word) => setRecent((prev) => prev.filter((item) => item !== word))}
              onClear={() => setRecent([])}
            />
            <SearchHistoryTags
              title="热门搜索"
              variant="hot"
              items={hotSearchTopics}
              onSelect={runSearch}
            />
          </div>
        </div>
      )
    }

    if (scene === "empty") {
      return (
        <div className={ios ? "search-hub-empty-view is-ios" : "search-hub-empty-view"}>
          <SearchBar
            size={ios ? "sm" : "md"}
            value={query}
            onChange={setQuery}
            onSubmit={runSearch}
            submitLabel={ios ? undefined : "搜索"}
            suggestions={suggestions}
            onSelectSuggestion={(s) => runSearch(s.text)}
            placeholder="换个关键词试试…"
            ariaLabel="无结果页搜索框"
          />

          <SearchEmptyState
            query={query}
            suggestions={emptyFallbackSuggestions}
            onSelectSuggestion={runSearch}
            onReset={() => {
              setQuery("")
              setScope("all")
              setFilter("all")
              navigate("home")
            }}
          />

          <SearchResultGroup title="猜你想找" count={3}>
            {searchHubEntries
              .filter((e) => e.recommended)
              .slice(0, 3)
              .map(renderResultCard)}
          </SearchResultGroup>
        </div>
      )
    }

    return (
      <div className={ios ? "search-hub-results-view is-ios" : "search-hub-results-view"}>
        <div className="search-hub-sticky-head">
          <SearchBar
            size={ios ? "sm" : "md"}
            value={query}
            onChange={setQuery}
            onSubmit={runSearch}
            submitLabel={ios ? undefined : "搜索"}
            suggestions={suggestions}
            onSelectSuggestion={(s) => runSearch(s.text)}
            placeholder="输入关键词筛选结果…"
            ariaLabel="结果页搜索框"
          />

          <div className="search-hub-controls-row">
            <SearchScopeTabs
              items={scopeItems}
              value={scope}
              onChange={(next) => setScope(next as "all" | SearchItemScope)}
            />
            {!ios && (
              <SearchFilterBar
                items={filterItems}
                value={filter}
                onChange={(next) => setFilter(next as "all" | "recommended")}
                onReset={
                  filter !== "all" || scope !== "all" || selectedTags.length > 0 || query
                    ? () => {
                        setFilter("all")
                        setScope("all")
                        setSelectedTags([])
                        setQuery("")
                      }
                    : undefined
                }
              />
            )}
          </div>

          <SearchTagFilter
            items={tagFilterItems}
            selected={selectedTags}
            onChange={setSelectedTags}
            layout={ios ? "scroll" : "wrap"}
            label="标签"
          />
        </div>

        <div className={ios ? "search-hub-results-body" : "search-hub-results-split"}>
          <div className="search-hub-results-main">
            {groupedEntries.length > 0 ? (
              groupedEntries.map((group) => (
                <SearchResultGroup
                  key={group.scope}
                  title={group.label}
                  count={group.items.length}
                >
                  {group.items.map(renderResultCard)}
                </SearchResultGroup>
              ))
            ) : (
              <SearchEmptyState
                query={query}
                suggestions={emptyFallbackSuggestions}
                onSelectSuggestion={runSearch}
                onReset={() => {
                  setQuery("")
                  setScope("all")
                  setFilter("all")
                  setSelectedTags([])
                }}
              />
            )}

            {ios && (scope === "all" || scope === "media") && (
              <div className="search-hub-side-card">
                <div className="search-hub-side-head">
                  <strong>图库匹配预览</strong>
                  <button
                    type="button"
                    className="search-hub-side-toggle"
                    onClick={() => setPreviewProgress((p) => (p >= 100 ? 64 : 100))}
                  >
                    {previewProgress >= 100 ? "重播读取" : "加载完成"}
                  </button>
                </div>
                <LoadingImage
                  variant="percent"
                  progress={previewProgress}
                  label="正在读取"
                  detail="海岸暮色 · WEBP"
                >
                  <FeaturedPreviewArtwork />
                </LoadingImage>
              </div>
            )}
          </div>

          {!ios && (
            <aside className="search-hub-side" aria-label="检索概览与图库预览">
              <div className="search-hub-side-card">
                <div className="search-hub-side-head">
                  <strong>检索统计</strong>
                  <span>{matches.length} 条命中</span>
                </div>
                <p>当前范围「{scopeItems.find((s) => s.id === scope)?.label}」，支持点按结果卡片直达源码或规范章节。</p>
              </div>

              <div className="search-hub-side-card">
                <div className="search-hub-side-head">
                  <strong>图库匹配预览</strong>
                  <button
                    type="button"
                    className="search-hub-side-toggle"
                    onClick={() => setPreviewProgress((p) => (p >= 100 ? 64 : 100))}
                  >
                    {previewProgress >= 100 ? "重播读取" : "加载完成"}
                  </button>
                </div>
                <LoadingImage
                  variant="percent"
                  progress={previewProgress}
                  label="正在读取"
                  detail="海岸暮色 · WEBP"
                >
                  <FeaturedPreviewArtwork />
                </LoadingImage>
              </div>
            </aside>
          )}
        </div>
      </div>
    )
  }

  return (
    <section
      className={`frame-unit ${ios ? "ios-unit" : "h5-unit"} search-frame-unit`}
      data-profile="b2b"
      aria-label={ios ? "iOS 搜索场景预览" : "桌面 H5 搜索场景预览"}
    >
      <DeviceCaption ios={ios} />
      <div className={`device-frame ${ios ? "phone-frame" : "desktop-frame"}`}>
        {!ios && <BrowserChrome domain="search.forma.local" path={info.path} />}
        <div className={`app-viewport search-hub-viewport ${ios ? "app-ios" : "app-desktop"}`}>
          {ios && <StatusBar />}

          {!ios ? (
            <div className="search-hub-desktop">
              <header className="search-hub-topbar">
                <button type="button" className="search-hub-brand" onClick={() => navigate("home")}>
                  <span className="search-hub-brand-mark">
                    <Search size={14} />
                  </span>
                  <strong>Forma Search</strong>
                </button>
                <nav className="search-hub-top-tabs" aria-label="搜索场景视图">
                  {searchScenes.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={scene === item.id ? "page" : undefined}
                      onClick={() => navigate(item.id)}
                    >
                      {item.title}
                    </button>
                  ))}
                </nav>
              </header>

              <div className="app-main search-hub-main" ref={scrollArea}>
                {renderContent()}
              </div>
            </div>
          ) : (
            <>
              <div className="app-main search-hub-mobile-main" ref={scrollArea} onScroll={onScroll}>
                <div className="mobile-topbar search-hub-mobile-top">
                  <strong>{info.title}</strong>
                  <span>Forma Search</span>
                </div>
                {renderContent()}
              </div>
              <div className="ios-tabbar-wrap">
                <GlassTabBar
                  items={searchIosNav}
                  activeId={scene}
                  onSelect={(next) => navigate(next)}
                  compact={compact}
                  label="搜索导航底栏"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
