import { useEffect, useId, useRef, useState } from "react"
import { Check, ChevronDown, Search, X } from "lucide-react"

export type ComboboxOption = {
  value: string
  label: string
  description?: string
  group?: string
  dot?: string
  disabled?: boolean
}

type BaseProps = {
  options: readonly ComboboxOption[]
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  ariaLabel?: string
  className?: string
}

type SingleProps = BaseProps & {
  multiple?: false
  value: string
  onChange: (value: string) => void
}

type MultiProps = BaseProps & {
  multiple: true
  value: string[]
  onChange: (value: string[]) => void
}

export function GlassCombobox(props: SingleProps | MultiProps) {
  const {
    options,
    placeholder = "请选择…",
    searchPlaceholder = "搜索选项…",
    emptyText = "没有匹配的选项",
    ariaLabel = "下拉选单",
    className = "",
  } = props

  const id = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")

  useEffect(() => {
    if (!open) {
      setQuery("")
      return
    }
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  const keyword = query.trim().toLocaleLowerCase()
  const filtered = options.filter((opt) =>
    `${opt.label} ${opt.description ?? ""} ${opt.group ?? ""}`.toLocaleLowerCase().includes(keyword)
  )

  const selectedValues = props.multiple ? props.value : props.value ? [props.value] : []
  const selectedOptions = options.filter((opt) => selectedValues.includes(opt.value))

  function toggleOption(opt: ComboboxOption) {
    if (opt.disabled) return
    if (props.multiple) {
      const exists = props.value.includes(opt.value)
      props.onChange(exists ? props.value.filter((v) => v !== opt.value) : [...props.value, opt.value])
    } else {
      props.onChange(opt.value)
      setOpen(false)
    }
  }

  function clearSelection(event: React.MouseEvent) {
    event.stopPropagation()
    if (props.multiple) props.onChange([])
    else props.onChange("")
  }

  // Group filtered items while preserving original group order
  const groups: { name: string | undefined; items: ComboboxOption[] }[] = []
  for (const item of filtered) {
    const existing = groups.find((g) => g.name === item.group)
    if (existing) existing.items.push(item)
    else groups.push({ name: item.group, items: [item] })
  }

  return (
    <div ref={rootRef} className={`glass-combobox ${className}`} data-open={open}>
      <button
        type="button"
        className="glass-combobox-trigger"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id + "-listbox"}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="glass-combobox-value">
          {selectedOptions.length === 0 ? (
            <span className="glass-combobox-placeholder">{placeholder}</span>
          ) : props.multiple ? (
            <span className="glass-combobox-chips">
              {selectedOptions.slice(0, 2).map((opt) => (
                <span key={opt.value} className="glass-combobox-chip">
                  {opt.dot && <i className="glass-option-dot" style={{ background: opt.dot }} />}
                  {opt.label}
                </span>
              ))}
              {selectedOptions.length > 2 && (
                <span className="glass-combobox-chip glass-combobox-more">+{selectedOptions.length - 2}</span>
              )}
            </span>
          ) : (
            <span className="glass-combobox-single">
              {selectedOptions[0].dot && <i className="glass-option-dot" style={{ background: selectedOptions[0].dot }} />}
              <span>{selectedOptions[0].label}</span>
            </span>
          )}
        </span>
        <span className="glass-combobox-icons">
          {selectedOptions.length > 0 && (
            <span
              role="button"
              tabIndex={-1}
              aria-label="清除已选"
              className="glass-combobox-clear"
              onClick={clearSelection}
            >
              <X size={13} />
            </span>
          )}
          <ChevronDown size={15} className="glass-combobox-chevron" />
        </span>
      </button>

      {open && (
        <div
          id={id + "-listbox"}
          role="listbox"
          aria-multiselectable={props.multiple || undefined}
          className="glass-combobox-popover glass-panel"
        >
          <div className="glass-combobox-search">
            <Search size={14} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
            />
            {query && (
              <button type="button" aria-label="清空搜索" onClick={() => setQuery("")}>
                <X size={13} />
              </button>
            )}
          </div>
          <div className="glass-combobox-list">
            {filtered.length === 0 ? (
              <div className="glass-combobox-empty">{emptyText}</div>
            ) : (
              groups.map((group, idx) => (
                <div key={group.name ?? idx} className="glass-combobox-group">
                  {group.name && <div className="glass-combobox-group-label">{group.name}</div>}
                  {group.items.map((opt) => {
                    const isSelected = selectedValues.includes(opt.value)
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        disabled={opt.disabled}
                        className="glass-combobox-item"
                        onClick={() => toggleOption(opt)}
                      >
                        <span className="glass-combobox-item-main">
                          {opt.dot && <i className="glass-option-dot" style={{ background: opt.dot }} />}
                          <span>
                            <strong>{opt.label}</strong>
                            {opt.description && <small>{opt.description}</small>}
                          </span>
                        </span>
                        <span className="glass-combobox-check" aria-hidden="true">
                          {isSelected && <Check size={14} />}
                        </span>
                      </button>
                    )
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
