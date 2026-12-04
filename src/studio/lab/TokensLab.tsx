import { Copy, Focus, MousePointer2, Timer } from "lucide-react"
import { colorThemes, type ThemeId } from "@/design-system/tokens/themes"
import { LabCard } from "./LabCard"

export function TokensLab({ dark, palette, setPalette, notify }: {
  dark: boolean
  palette: ThemeId
  setPalette: (value: ThemeId) => void
  notify: (message: string) => void
}) {
  const activeTheme = colorThemes.find((item) => item.id === palette) ?? colorThemes[0]
  return <div className="lab-stack">
    <LabCard title="语义色板" note="支持三套潘通标准配色方案与深浅模式实时切换，点击任一色块可复制 CSS 变量。">
      <div className="palette-banner">
        <div className="palette-banner-copy"><strong>当前方案：{activeTheme.name}</strong><small>{activeTheme.pantoneLabel} · {activeTheme.description}</small></div>
        <div className="palette-switch" role="group" aria-label="切换色板方案">
          {colorThemes.map((item) => <button key={item.id} type="button" aria-pressed={palette === item.id} onClick={() => setPalette(item.id)}>
            <span className="palette-dot" style={{ background: dark ? item.dotDark : item.dot }} /><span>{item.name}</span>
          </button>)}
        </div>
      </div>
      <div className="palette-grid">{activeTheme.swatches.map(({ name, token, hex, dark: darkHex, ink, pantone }) => <button className="swatch-card" key={token} onClick={async () => {
        try { await navigator.clipboard.writeText(`var(${token})`); notify(`已复制 var(${token})`) } catch { notify(`CSS 变量 var(${token})`) }
      }}>
        <div className="swatch-color" style={{ background: `var(${token})`, color: ink }}><code>{dark ? darkHex : hex}</code><Copy size={15} /></div>
        <div className="swatch-meta"><strong>{name}</strong>{pantone && <span className="swatch-pantone">{pantone}</span>}</div>
        <code>{token}</code>
      </button>)}</div>
    </LabCard>
    <div className="lab-two">
      <LabCard title="排版" note="Manrope／Inter 数字和英文，中文使用系统字体。"><div className="type-preview"><p className="type-36">界面与秩序 <span>Aa</span></p><p className="type-24">页面标题 <code>24 / 32</code></p><p className="type-18">区域标题 <code>18 / 26</code></p><p className="type-15">正文内容 <code>15 / 22</code></p><p className="type-13">辅助信息 <code>13 / 19</code></p></div><p className="type-note">注：场景预览设备框内为压缩比例演示，实际复用按以上标准字阶执行。</p></LabCard>
      <LabCard title="间距与圆角" note="间距以 4 px 为步长，按钮与底部导航统一采用胶囊弧度。"><div className="space-preview">{[4, 8, 12, 16, 24, 32, 48].map((value) => <div key={value}><i style={{ width: value }} /><code>{value}</code></div>)}</div><div className="radius-preview">{[{ value: 8, label: "8" }, { value: 12, label: "12" }, { value: 16, label: "16" }, { value: 24, label: "24" }, { value: 9999, label: "胶囊" }].map(({ value, label }) => <div key={label} style={{ borderRadius: value }}><code>{label}</code></div>)}</div></LabCard>
    </div>
    <LabCard title="适配与可访问性"><div className="principle-grid">
      <div><Focus size={20} /><h3>焦点可见</h3><p>键盘焦点使用统一描边，状态同时用文字或图标表达。</p></div>
      <div><MousePointer2 size={20} /><h3>指针与触摸</h3><p>桌面区分悬停与按下。iOS 主导航和按钮提供更大的触控面积。</p></div>
      <div><Timer size={20} /><h3>减少动态效果</h3><p>响应系统偏好，缩短进入、弹层与进度过渡。</p></div>
    </div></LabCard>
  </div>
}
