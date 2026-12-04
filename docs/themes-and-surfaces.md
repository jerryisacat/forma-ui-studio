# 配色、背景与表面材质规范

- **状态**：已验收（详见 `docs/STATUS.md`）
- **源码位置**：
  - 语义变量：`src/design-system/tokens/themes.css`
  - 主题元数据与 Canvas 色值：`src/design-system/tokens/themes.ts`
  - 磨砂表面与按钮材质：`src/design-system/tokens/surfaces.css`
  - 基础字体与页面画布：`src/design-system/tokens/base.css`

---

## 1. 三套潘通标准主题（同时支持，均含深浅模式）

通过 HTML 根节点属性组合切换，零运行时重排成本：

- 配色方案：`document.documentElement.dataset.palette = "blue" | "mocha" | "iris"`（默认 `blue`）
- 深浅模式：`document.documentElement.classList.toggle("dark", isDark)`

### 方案一：静谧云蓝（`blue`，默认）
- **潘通锚点**：`PANTONE 19-4052 Classic Blue`（经典蓝 `#0F4C81`）+ `PANTONE 16-4019 Slate Blue`（石板蓝 `#899BB8`）+ `PANTONE 11-4201 Cloud Dancer` 氛围底
- **气质**：冷静克制的瑞士 / Apple 生产力工具感，适合高频信息与跨端工作台。

| 语义 Token | 浅色值 | 深色值 | 用途 |
| --- | --- | --- | --- |
| `--brand-deep` | `#0F4C81` | `#0E2D4D` | 品牌徽标底色 |
| `--brand-accent` | `#9CC9FA` | `#8BC4FF` | 品牌点缀与 Hero 高光 |
| `--primary` | `#0F4C81` | `#7EBAF8` | 主操作色 |
| `--background` | `#F3F5F8` | `#111720` | 页面基底色 |
| `--card` | `#FFFFFF` | `#17202C` | 不透明卡片表面 |
| `--foreground` | `#162233` | `#EDF3FA` | 主要文字 |
| `--muted-foreground` | `#53647A` | `#9BAEC4` | 次要说明文字 |
| `--border` | `#DAE2EC` | `#2D3C4E` | 边界与分割线 |
| `--success` | `#1D5E96` | `#7EBAF8` | 强调、激活态与进度条 |
| `--warning` / `--destructive` | `#9A621E` / `#B5343C` | `#F3C37D` / `#F28B92` | 警告与危险操作 |

### 方案二：云舞摩卡（`mocha`）
- **潘通锚点**：`PANTONE 11-4201 Cloud Dancer`（2026 年度色·云舞白 `#F0EEE9`）+ `PANTONE 17-1230 Mocha Mousse`（2025 年度色·摩卡慕斯 `#A47864`）+ `PANTONE 19-1012 French Roast`（法式烘焙 `#58423F`）+ `PANTONE 13-1023 Peach Fuzz`（柔和桃 `#FFBE98`）
- **气质**：温润纸感与人文编辑气质，护眼舒适。

| 语义 Token | 浅色值 | 深色值 |
| --- | --- | --- |
| `--brand-deep` / `--primary` | `#58423F` | `#3A2925` / `#E5B296` |
| `--brand-accent` | `#FFBE98` | `#FFBE98` |
| `--background` / `--card` | `#F0EEE9` / `#FFFFFF` | `#1B1614` / `#241D1A` |
| `--foreground` / `--muted-foreground` | `#2F2320` / `#6F5D57` | `#F4EDE8` / `#B8A69E` |
| `--success` / `--ring` | `#8B5E4B` / `#A47864` | `#E5B296` / `#FFBE98` |

### 方案三：暮光虹彩（`iris`）
- **潘通锚点**：`PANTONE 19-3936 Future Dusk`（未来黄昏 `#474972`）+ `PANTONE 17-3938 Very Peri`（2022 年度色·长春花蓝 `#6667AB`）+ `PANTONE 13-3820 Lavender Fog`（薰衣草雾 `#D2C4D6`）
- **气质**：现代流体玻璃与轻科技感，在波点渐变背景上磨砂折射层次最突出。

| 语义 Token | 浅色值 | 深色值 |
| --- | --- | --- |
| `--brand-deep` / `--primary` | `#474972` / `#56579C` | `#2D2E4F` / `#AEACF2` |
| `--brand-accent` | `#D8CEFA` | `#CFC9FF` |
| `--background` / `--card` | `#F5F4F8` / `#FFFFFF` | `#141521` / `#1C1E2E` |
| `--foreground` / `--muted-foreground` | `#202138` / `#5E607D` | `#EFEFF8` / `#A6A7C4` |
| `--success` / `--ring` | `#5B5CA3` / `#6667AB` | `#B8B5F7` / `#CFC9FF` |

---

## 2. 页面背景样式与半透明磨砂层

支持 3 种背景模式，通过 HTML 根节点 `data-backdrop="dots" | "solid" | "gradient"` 实时切换（在「偏好设置 → 背景样式」可体验）：

- **`dots`（波点渐变，默认）**：3 个低饱和度潘通径向环境光晕 + `12px × 12px` 细波点网格（`background-attachment: fixed`），搭配半透明磨砂容器（`--glass-surface` + `backdrop-filter: blur(14px) saturate(140%)`）。
- **`solid`（纯白背景）**：浅色模式下为纯净 `#FFFFFF` 画布、深色模式下为纯净深色基底，去除波点与渐变，适合强调极简清晰度或高密度信息阅读的场景。
- **`gradient`（渐变背景）**：仅保留 3 色柔和环境径向渐变（`--page-gradient`），去除波点纹理，保留半透明磨砂层次。
- **不支持 `backdrop-filter` 的环境**：自动回退为高可读性不透明或微透底色（`--card`）。

## 3. 排版、间距与圆角基准

- **字体**：数字与英文使用 `Manrope Variable` / `Inter Variable`（通过 `@fontsource-variable/*` 本地加载），中文回退系统无衬线字体（`PingFang SC` / `Microsoft YaHei`）。
- **标准字阶**：标题 `36/44`、页面标题 `24/32`、区域标题 `18/26`、正文 `15/22`、辅助 `13/19`。
- **间距与呼吸感原则**：以 `4px` 为基础步长；卡片内边距桌面端建议 `16–20px`、移动端 `13–15px`；列表行高不低于 `46–54px`，避免用压缩留白和极小字号来强塞单屏内容。
- **圆角层级**：小控件 `8px`、普通卡片 `12–16px`、按钮与底部导航统一采用全胶囊圆角（`--glass-btn-radius: 9999px`）。
