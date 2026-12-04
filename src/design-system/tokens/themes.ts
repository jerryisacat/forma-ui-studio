export type ThemeId = "blue" | "mocha" | "iris"
export type BackdropStyle = "dots" | "solid" | "gradient"

export const backdropStyles: readonly { id: BackdropStyle; name: string; shortName: string; description: string }[] = [
  { id: "dots", name: "波点渐变", shortName: "波点", description: "柔和环境渐变叠加细波点纹理。" },
  { id: "solid", name: "纯白背景", shortName: "纯白", description: "干净纯粹的单色画布，无纹理干扰。" },
  { id: "gradient", name: "渐变背景", shortName: "渐变", description: "柔和多色环境渐变，去除波点纹理。" },
] as const

export type SwatchSpec = {
  name: string
  token: string
  hex: string
  dark: string
  ink: string
  pantone?: string
}

export type ColorThemeSpec = {
  id: ThemeId
  name: string
  shortName: string
  pantoneLabel: string
  description: string
  dot: string
  dotDark: string
  swatches: SwatchSpec[]
  orbit: {
    bloom0: string
    bloom1: string
    bloom2: string
    ringRgb: [number, number, number]
    ringDelta: [number, number, number]
    strand: string
    star: string
  }
}

export const colorThemes: readonly ColorThemeSpec[] = [
  {
    id: "blue",
    name: "静谧云蓝",
    shortName: "云蓝",
    pantoneLabel: "PANTONE 19-4052 经典蓝 · 16-4019 石板蓝 · 11-4201 云舞白",
    description: "理性克制的瑞士/苹果工具感，适配高频数据与多端协作。",
    dot: "#0F4C81",
    dotDark: "#7EBAF8",
    swatches: [
      { name: "品牌·经典蓝", token: "--brand-deep", hex: "#0F4C81", dark: "#0E2D4D", ink: "white", pantone: "19-4052" },
      { name: "品牌·柔光蓝", token: "--brand-accent", hex: "#9CC9FA", dark: "#8BC4FF", ink: "#0C2947" },
      { name: "主操作·Primary", token: "--primary", hex: "#0F4C81", dark: "#7EBAF8", ink: "var(--primary-foreground)", pantone: "19-4052" },
      { name: "页面背景", token: "--background", hex: "#F3F5F8", dark: "#111720", ink: "var(--foreground)" },
      { name: "内容表面", token: "--card", hex: "#FFFFFF", dark: "#17202C", ink: "var(--foreground)" },
      { name: "主要文字", token: "--foreground", hex: "#162233", dark: "#EDF3FA", ink: "var(--background)" },
      { name: "文本辅助", token: "--muted-foreground", hex: "#53647A", dark: "#9BAEC4", ink: "var(--background)" },
      { name: "分割与边界", token: "--border", hex: "#DAE2EC", dark: "#2D3C4E", ink: "var(--foreground)" },
      { name: "强调·石板蓝", token: "--success", hex: "#1D5E96", dark: "#7EBAF8", ink: "var(--background)", pantone: "16-4019" },
      { name: "警告", token: "--warning", hex: "#9A621E", dark: "#F3C37D", ink: "var(--background)" },
      { name: "错误", token: "--destructive", hex: "#B5343C", dark: "#F28B92", ink: "var(--background)" },
      { name: "焦点", token: "--ring", hex: "#2A6FB0", dark: "#7EBAF8", ink: "var(--background)" },
    ],
    orbit: {
      bloom0: "rgba(156,201,250,.24)",
      bloom1: "rgba(74,140,214,.14)",
      bloom2: "rgba(74,140,214,0)",
      ringRgb: [114, 166, 226],
      ringDelta: [68, 52, 29],
      strand: "rgba(170,210,252,.28)",
      star: "rgba(214,236,255,.68)",
    },
  },
  {
    id: "mocha",
    name: "云舞摩卡",
    shortName: "摩卡",
    pantoneLabel: "PANTONE 11-4201 云舞白 · 17-1230 摩卡慕斯 · 19-1012 法式烘焙",
    description: "2025–2026 潘通双年度色组合，温润护眼且富有人文编辑气质。",
    dot: "#A47864",
    dotDark: "#E5B296",
    swatches: [
      { name: "品牌·法式烘焙", token: "--brand-deep", hex: "#58423F", dark: "#3A2925", ink: "white", pantone: "19-1012" },
      { name: "品牌·柔和桃", token: "--brand-accent", hex: "#FFBE98", dark: "#FFBE98", ink: "#35211B", pantone: "13-1023" },
      { name: "主操作·Primary", token: "--primary", hex: "#58423F", dark: "#E5B296", ink: "var(--primary-foreground)", pantone: "19-1012" },
      { name: "页面背景·云舞白", token: "--background", hex: "#F0EEE9", dark: "#1B1614", ink: "var(--foreground)", pantone: "11-4201" },
      { name: "内容表面", token: "--card", hex: "#FFFFFF", dark: "#241D1A", ink: "var(--foreground)" },
      { name: "主要文字", token: "--foreground", hex: "#2F2320", dark: "#F4EDE8", ink: "var(--background)" },
      { name: "文本辅助", token: "--muted-foreground", hex: "#6F5D57", dark: "#B8A69E", ink: "var(--background)" },
      { name: "分割与边界", token: "--border", hex: "#DDD5CE", dark: "#41342F", ink: "var(--foreground)" },
      { name: "强调·摩卡慕斯", token: "--success", hex: "#8B5E4B", dark: "#E5B296", ink: "var(--background)", pantone: "17-1230" },
      { name: "警告", token: "--warning", hex: "#9E6424", dark: "#F4C280", ink: "var(--background)" },
      { name: "错误", token: "--destructive", hex: "#AE3A3E", dark: "#F19295", ink: "var(--background)" },
      { name: "焦点", token: "--ring", hex: "#A47864", dark: "#FFBE98", ink: "var(--background)", pantone: "17-1230" },
    ],
    orbit: {
      bloom0: "rgba(255,190,152,.25)",
      bloom1: "rgba(182,132,108,.15)",
      bloom2: "rgba(182,132,108,0)",
      ringRgb: [194, 146, 122],
      ringDelta: [58, 48, 36],
      strand: "rgba(255,204,174,.28)",
      star: "rgba(255,232,214,.70)",
    },
  },
  {
    id: "iris",
    name: "暮光虹彩",
    shortName: "虹彩",
    pantoneLabel: "PANTONE 19-3936 未来黄昏 · 17-3938 长春花蓝 · 13-3820 薰衣草雾",
    description: "现代流体玻璃气质，在波点渐变与高透磨砂层上折射层次最灵动。",
    dot: "#6667AB",
    dotDark: "#AEACF2",
    swatches: [
      { name: "品牌·未来黄昏", token: "--brand-deep", hex: "#474972", dark: "#2D2E4F", ink: "white", pantone: "19-3936" },
      { name: "品牌·柔光丁香", token: "--brand-accent", hex: "#D8CEFA", dark: "#CFC9FF", ink: "#242547" },
      { name: "主操作·长春花蓝", token: "--primary", hex: "#56579C", dark: "#AEACF2", ink: "var(--primary-foreground)", pantone: "17-3938" },
      { name: "页面背景", token: "--background", hex: "#F5F4F8", dark: "#141521", ink: "var(--foreground)" },
      { name: "内容表面", token: "--card", hex: "#FFFFFF", dark: "#1C1E2E", ink: "var(--foreground)" },
      { name: "主要文字", token: "--foreground", hex: "#202138", dark: "#EFEFF8", ink: "var(--background)" },
      { name: "文本辅助", token: "--muted-foreground", hex: "#5E607D", dark: "#A6A7C4", ink: "var(--background)" },
      { name: "分割与边界", token: "--border", hex: "#DFDCEB", dark: "#353752", ink: "var(--foreground)" },
      { name: "强调·长春花蓝", token: "--success", hex: "#5B5CA3", dark: "#B8B5F7", ink: "var(--background)", pantone: "17-3938" },
      { name: "警告", token: "--warning", hex: "#966122", dark: "#F2C27D", ink: "var(--background)" },
      { name: "错误", token: "--destructive", hex: "#B63952", dark: "#F390A3", ink: "var(--background)" },
      { name: "焦点", token: "--ring", hex: "#6667AB", dark: "#CFC9FF", ink: "var(--background)", pantone: "17-3938" },
    ],
    orbit: {
      bloom0: "rgba(216,206,250,.26)",
      bloom1: "rgba(130,131,206,.16)",
      bloom2: "rgba(130,131,206,0)",
      ringRgb: [152, 150, 218],
      ringDelta: [64, 58, 36],
      strand: "rgba(212,204,252,.28)",
      star: "rgba(235,230,255,.72)",
    },
  },
] as const
