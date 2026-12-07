import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import {
  ArrowUpRight,
  Check,
  Clock,
  Flame,
  LoaderCircle,
  Search,
  SlidersHorizontal,
  Tag,
  Trash2,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

/* ============================================================================
 * 1. SearchBar (胶囊毛玻璃搜索框 + 即时联想下拉)
 * ============================================================================ */

export interface SearchSuggestion {
  id: string
  text: string
  category?: string
  hint?: string
  kind?: "recent" | "hot" | "item"
}

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onSubmit?: (value: string) => void
  onClear?: () => void
  placeholder?: string
  ariaLabel?: string
  size?: "sm" | "md" | "lg"
  shortcut?: string
  loading?: boolean
  submitLabel?: string
  suggestions?: readonly SearchSuggestion[]
  onSelectSuggestion?: (item: SearchSuggestion) => void
  autoFocus?: boolean
  className?: string
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  onClear,
  placeholder = "搜索组件、文档或示例…",
  ariaLabel = "搜索",
  size = "md",
  shortcut,
  loading = false,
  submitLabel,
  suggestions = [],
  onSelectSuggestion,
  autoFocus = false,
  className,
}: SearchBarProps) {
  const [focused, setFocused] = useState(false)
  const [activeSuggestion, setActiveSuggestion] = useState(-1)
  const wrapRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()

  const showDropdown = focused && suggestions.length > 0

  useEffect(() => {
    setActiveSuggestion(-1)
  }, [value, suggestions.length])

  useEffect(() => {
    if (!focused) return
    const handleOutside = (e: globalThis.MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setFocused(false)
      }
    }
    document.addEventListener("mousedown", handleOutside)
    return () => document.removeEventListener("mousedown", handleOutside)
  }, [focused])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (showDropdown && activeSuggestion >= 0 && suggestions[activeSuggestion]) {
      const picked = suggestions[activeSuggestion]
      onChange(picked.text)
      onSelectSuggestion?.(picked)
      setFocused(false)
      return
    }
    onSubmit?.(value)
    setFocused(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveSuggestion((prev) => (prev + 1) % suggestions.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveSuggestion((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1))
    } else if (e.key === "Escape") {
      setFocused(false)
    }
  }

  const handleClear = () => {
    onChange("")
    onClear?.()
    inputRef.current?.focus()
  }

  return (
    <div
      ref={wrapRef}
      className={cn("ds-search-wrap", `is-size-${size}`, className)}
      data-slot="search-bar"
      data-open={showDropdown || undefined}
    >
      <form className="ds-search-bar" role="search" onSubmit={handleSubmit}>
        <span className="ds-search-leading" aria-hidden="true">
          {loading ? <LoaderCircle size={size === "sm" ? 14 : 16} className="ds-search-spin" /> : <Search size={size === "sm" ? 14 : 16} />}
        </span>

        <input
          ref={inputRef}
          type="search"
          className="ds-search-input"
          value={value}
          onChange={(e) => {
            onChange(e.target.value)
            setFocused(true)
          }}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-expanded={showDropdown}
          aria-controls={showDropdown ? listId : undefined}
          aria-autocomplete={suggestions.length > 0 ? "list" : undefined}
          autoFocus={autoFocus}
        />

        {value.length > 0 ? (
          <button
            type="button"
            className="ds-search-clear"
            onClick={handleClear}
            aria-label="清除搜索关键词"
          >
            <X size={13} />
          </button>
        ) : (
          shortcut && (
            <kbd className="ds-search-shortcut" aria-hidden="true">
              {shortcut}
            </kbd>
          )
        )}

        {submitLabel && (
          <button type="submit" className="ds-search-submit">
            {submitLabel}
          </button>
        )}
      </form>

      {showDropdown && (
        <div className="ds-search-popover glass-panel" id={listId} role="listbox" aria-label="搜索建议">
          {suggestions.map((item, idx) => {
            const KindIcon =
              item.kind === "recent" ? Clock : item.kind === "hot" ? Flame : Search
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={activeSuggestion === idx}
                className={cn("ds-search-suggestion", activeSuggestion === idx && "is-highlighted")}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActiveSuggestion(idx)}
                onClick={() => {
                  onChange(item.text)
                  onSelectSuggestion?.(item)
                  setFocused(false)
                }}
              >
                <span className={cn("ds-search-sug-icon", item.kind && `is-kind-${item.kind}`)} aria-hidden="true">
                  <KindIcon size={13} />
                </span>
                <span className="ds-search-sug-text">
                  <SearchHighlight text={item.text} query={value} />
                </span>
                {item.category && <span className="ds-search-sug-cat">{item.category}</span>}
                {item.hint && <span className="ds-search-sug-hint">{item.hint}</span>}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* ============================================================================
 * 2. SearchScopeTabs & SearchFilterBar (范围切换 / 轻量筛选条)
 * ============================================================================ */

export interface SearchScopeItem {
  id: string
  label: string
  count?: number
}

export interface SearchScopeTabsProps {
  items: readonly SearchScopeItem[]
  value: string
  onChange: (id: string) => void
  ariaLabel?: string
  className?: string
}

export function SearchScopeTabs({
  items,
  value,
  onChange,
  ariaLabel = "搜索范围",
  className,
}: SearchScopeTabsProps) {
  return (
    <div className={cn("ds-search-scopes", className)} role="tablist" aria-label={ariaLabel} data-slot="search-scope-tabs">
      {items.map((item) => {
        const selected = item.id === value
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            className="ds-search-scope-pill"
            onClick={() => onChange(item.id)}
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span className="ds-search-scope-count">{item.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export interface SearchFilterBarProps {
  items: readonly SearchScopeItem[]
  value: string
  onChange: (id: string) => void
  onReset?: () => void
  resetLabel?: string
  className?: string
}

export function SearchFilterBar({
  items,
  value,
  onChange,
  onReset,
  resetLabel = "重置筛选",
  className,
}: SearchFilterBarProps) {
  return (
    <div className={cn("ds-search-filters", className)} data-slot="search-filter-bar">
      <span className="ds-search-filter-lead" aria-hidden="true">
        <SlidersHorizontal size={13} />
      </span>
      <div className="ds-search-filter-pills" role="group" aria-label="结果筛选">
        {items.map((item) => {
          const active = item.id === value
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              className="ds-search-filter-chip"
              onClick={() => onChange(item.id)}
            >
              <span>{item.label}</span>
              {item.count !== undefined && <small>{item.count}</small>}
            </button>
          )
        })}
      </div>
      {onReset && (
        <button type="button" className="ds-search-filter-reset" onClick={onReset}>
          {resetLabel}
        </button>
      )}
    </div>
  )
}

export interface SearchTagFilterItem {
  id: string
  label: string
  count?: number
  dot?: string
}

export interface SearchTagFilterProps {
  items: readonly SearchTagFilterItem[]
  selected: readonly string[]
  onChange: (next: string[]) => void
  multiple?: boolean
  layout?: "wrap" | "scroll"
  label?: string
  onClear?: () => void
  className?: string
}

export function SearchTagFilter({
  items,
  selected,
  onChange,
  multiple = true,
  layout = "wrap",
  label = "标签",
  onClear,
  className,
}: SearchTagFilterProps) {
  const toggleTag = (id: string) => {
    const exists = selected.includes(id)
    if (!multiple) {
      onChange(exists ? [] : [id])
      return
    }
    onChange(exists ? selected.filter((item) => item !== id) : [...selected, id])
  }

  return (
    <div
      className={cn("ds-search-tag-filter", `is-layout-${layout}`, className)}
      data-slot="search-tag-filter"
    >
      <div className="ds-search-tag-lead">
        <Tag size={12.5} aria-hidden="true" />
        <span>{label}</span>
      </div>

      <div className={cn("ds-search-tag-track", `is-layout-${layout}`)} role="group" aria-label={`${label}筛选`}>
        {items.map((item) => {
          const active = selected.includes(item.id)
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              className="ds-search-tag-pill"
              onClick={() => toggleTag(item.id)}
            >
              {active ? (
                <Check size={11.5} className="ds-search-tag-check" aria-hidden="true" />
              ) : (
                item.dot && (
                  <span
                    className="ds-search-tag-dot"
                    style={{ background: item.dot }}
                    aria-hidden="true"
                  />
                )
              )}
              <span>{item.label}</span>
              {item.count !== undefined && (
                <small className="ds-search-tag-count">{item.count}</small>
              )}
            </button>
          )
        })}
      </div>

      {selected.length > 0 && (
        <button
          type="button"
          className="ds-search-tag-clear"
          onClick={() => {
            onChange([])
            onClear?.()
          }}
        >
          <span>已选 {selected.length} · 清空</span>
        </button>
      )}
    </div>
  )
}

/* ============================================================================
 * 3. SearchHistoryTags (最近搜索 / 热门词条)
 * ============================================================================ */

export interface SearchTagItem {
  text: string
  tag?: string
  rank?: number
  heat?: string
}

export interface SearchHistoryTagsProps {
  title: string
  variant?: "recent" | "hot"
  items: readonly (string | SearchTagItem)[]
  onSelect: (text: string) => void
  onRemove?: (text: string) => void
  onClear?: () => void
  className?: string
}

export function SearchHistoryTags({
  title,
  variant = "recent",
  items,
  onSelect,
  onRemove,
  onClear,
  className,
}: SearchHistoryTagsProps) {
  const normalized: SearchTagItem[] = items.map((entry, idx) =>
    typeof entry === "string" ? { text: entry, rank: idx + 1 } : { rank: idx + 1, ...entry },
  )

  return (
    <section className={cn("ds-search-tags-block", `is-variant-${variant}`, className)} data-slot="search-history-tags">
      <div className="ds-search-tags-head">
        <div className="ds-search-tags-title">
          {variant === "hot" ? <Flame size={13} /> : <Clock size={13} />}
          <strong>{title}</strong>
        </div>
        {onClear && normalized.length > 0 && (
          <button type="button" className="ds-search-tags-clear" onClick={onClear}>
            <Trash2 size={12} />
            <span>清空</span>
          </button>
        )}
      </div>

      {normalized.length === 0 ? (
        <p className="ds-search-tags-empty">暂无最近搜索记录</p>
      ) : (
        <div className="ds-search-tags-list">
          {normalized.map((item) => (
            <div key={item.text} className="ds-search-tag-chip">
              <button
                type="button"
                className="ds-search-tag-btn"
                onClick={() => onSelect(item.text)}
              >
                {variant === "hot" && item.rank !== undefined && (
                  <span className={cn("ds-search-tag-rank", item.rank <= 3 && "is-top")}>
                    {item.rank}
                  </span>
                )}
                <span>{item.text}</span>
                {item.heat && <small className="ds-search-tag-heat">{item.heat}</small>}
              </button>
              {onRemove && (
                <button
                  type="button"
                  className="ds-search-tag-remove"
                  onClick={() => onRemove(item.text)}
                  aria-label={`移除「${item.text}」`}
                >
                  <X size={11} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

/* ============================================================================
 * 4. SearchHighlight (安全关键词高亮)
 * ============================================================================ */

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export function SearchHighlight({
  text,
  query,
  className,
}: {
  text: string
  query?: string
  className?: string
}) {
  const clean = query?.trim() ?? ""
  if (!clean) return <>{text}</>

  const matcher = new RegExp(`(${escapeRegExp(clean)})`, "gi")
  const parts = text.split(matcher)
  const lower = clean.toLowerCase()

  return (
    <>
      {parts.map((part, idx) =>
        part.toLowerCase() === lower ? (
          <mark key={idx} className={cn("ds-search-mark", className)}>
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        ),
      )}
    </>
  )
}

/* ============================================================================
 * 5. SearchResultGroup & SearchResultItem (结果分组与结果条目)
 * ============================================================================ */

export interface SearchResultGroupProps {
  title: string
  count?: number
  action?: ReactNode
  children: ReactNode
  className?: string
}

export function SearchResultGroup({
  title,
  count,
  action,
  children,
  className,
}: SearchResultGroupProps) {
  return (
    <section className={cn("ds-search-group", className)} data-slot="search-result-group">
      <div className="ds-search-group-head">
        <div className="ds-search-group-title">
          <h3>{title}</h3>
          {count !== undefined && <span className="ds-search-group-count">{count}</span>}
        </div>
        {action}
      </div>
      <div className="ds-search-group-list">{children}</div>
    </section>
  )
}

export interface SearchResultItemProps {
  title: string
  description?: string
  query?: string
  category?: string
  tags?: readonly string[]
  meta?: string
  leading?: ReactNode
  trailing?: ReactNode
  onClick?: () => void
  className?: string
}

export function SearchResultItem({
  title,
  description,
  query,
  category,
  tags,
  meta,
  leading,
  trailing,
  onClick,
  className,
}: SearchResultItemProps) {
  return (
    <button
      type="button"
      className={cn("ds-search-result-item", className)}
      onClick={onClick}
      data-slot="search-result-item"
    >
      {leading && <div className="ds-search-result-lead">{leading}</div>}
      <div className="ds-search-result-body">
        <div className="ds-search-result-top">
          <strong className="ds-search-result-title">
            <SearchHighlight text={title} query={query} />
          </strong>
          {category && <span className="ds-search-result-cat">{category}</span>}
        </div>
        {description && (
          <p className="ds-search-result-desc">
            <SearchHighlight text={description} query={query} />
          </p>
        )}
        {(tags?.length || meta) && (
          <div className="ds-search-result-meta">
            {tags?.map((tag) => (
              <span key={tag} className="ds-search-result-tag">
                {tag}
              </span>
            ))}
            {meta && <span className="ds-search-result-time">{meta}</span>}
          </div>
        )}
      </div>
      <span className="ds-search-result-trail" aria-hidden="true">
        {trailing ?? <ArrowUpRight size={15} />}
      </span>
    </button>
  )
}

/* ============================================================================
 * 6. SearchEmptyState (无结果空态与替代词推荐)
 * ============================================================================ */

export interface SearchEmptyStateProps {
  query?: string
  title?: string
  description?: string
  suggestions?: readonly string[]
  onSelectSuggestion?: (text: string) => void
  onReset?: () => void
  resetLabel?: string
  className?: string
}

export function SearchEmptyState({
  query,
  title,
  description = "试试更换关键词、缩短搜索词，或点击下方推荐词条快速查找。",
  suggestions = [],
  onSelectSuggestion,
  onReset,
  resetLabel = "清除搜索条件",
  className,
}: SearchEmptyStateProps) {
  const heading =
    title ?? (query?.trim() ? `没有找到与「${query.trim()}」匹配的内容` : "输入关键词开始搜索")

  return (
    <div className={cn("ds-search-empty", className)} role="status" data-slot="search-empty-state">
      <span className="ds-search-empty-icon" aria-hidden="true">
        <Search size={22} />
      </span>
      <h3>{heading}</h3>
      <p>{description}</p>
      {suggestions.length > 0 && onSelectSuggestion && (
        <div className="ds-search-empty-suggestions">
          <span>试试搜索：</span>
          {suggestions.map((word) => (
            <button
              key={word}
              type="button"
              className="ds-search-empty-chip"
              onClick={() => onSelectSuggestion(word)}
            >
              {word}
            </button>
          ))}
        </div>
      )}
      {onReset && (
        <button type="button" className="ds-search-empty-reset" onClick={onReset}>
          {resetLabel}
        </button>
      )}
    </div>
  )
}
