import { useState } from "react"
import {
  Grid2x1SwipeCards,
  Grid2x2SwipeCards,
  HorizontalSwipeCards,
  LandscapeSwipeCards,
  VerticalSwipeCards,
  type SwipeCardData,
} from "@/design-system/patterns/swipe-cards"
import { LabCard } from "./LabCard"

function LandscapeArtwork({ variant }: { variant: "wave" | "bento" | "orbit" }) {
  if (variant === "bento") {
    return (
      <svg viewBox="0 0 420 240" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多端栅格排版示意图">
        <rect width="420" height="240" fill="var(--muted)" />
        <circle cx="350" cy="48" r="74" fill="var(--primary)" fillOpacity="0.14" />
        <rect x="28" y="34" width="174" height="82" rx="16" fill="var(--card)" stroke="var(--border)" />
        <rect x="218" y="34" width="174" height="82" rx="16" fill="var(--primary)" fillOpacity="0.15" stroke="var(--primary)" strokeOpacity="0.3" />
        <rect x="28" y="130" width="112" height="76" rx="14" fill="var(--card)" stroke="var(--border)" />
        <rect x="154" y="130" width="112" height="76" rx="14" fill="var(--card)" stroke="var(--border)" />
        <rect x="280" y="130" width="112" height="76" rx="14" fill="var(--accent)" stroke="var(--primary)" strokeOpacity="0.24" />
        <rect x="48" y="56" width="84" height="10" rx="5" fill="var(--primary)" fillOpacity="0.72" />
        <rect x="48" y="76" width="122" height="7" rx="3.5" fill="var(--muted-foreground)" fillOpacity="0.34" />
        <rect x="238" y="56" width="76" height="10" rx="5" fill="var(--primary)" />
        <rect x="238" y="76" width="120" height="7" rx="3.5" fill="var(--primary)" fillOpacity="0.4" />
      </svg>
    )
  }

  if (variant === "orbit") {
    return (
      <svg viewBox="0 0 420 240" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="潘通配色层次光环图">
        <rect width="420" height="240" fill="var(--accent)" />
        <circle cx="210" cy="120" r="96" stroke="var(--primary)" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="210" cy="120" r="64" stroke="var(--primary)" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="210" cy="120" r="34" fill="var(--primary)" />
        <circle cx="302" cy="96" r="10" fill="var(--card)" stroke="var(--primary)" strokeWidth="3" />
        <circle cx="136" cy="158" r="8" fill="var(--card)" stroke="var(--success)" strokeWidth="2.5" />
        <rect x="196" y="114" width="28" height="12" rx="6" fill="#ffffff" fillOpacity="0.92" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 420 240" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="毛玻璃层叠质感示意图">
      <defs>
        <linearGradient id="swipe-wave-bg" x1="0" y1="0" x2="420" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect width="420" height="240" fill="url(#swipe-wave-bg)" />
      <circle cx="344" cy="54" r="62" fill="#ffffff" fillOpacity="0.34" />
      <rect x="34" y="42" width="256" height="132" rx="18" fill="var(--card)" fillOpacity="0.88" stroke="#ffffff" strokeOpacity="0.72" strokeWidth="1.5" />
      <rect x="56" y="68" width="118" height="12" rx="6" fill="var(--primary)" fillOpacity="0.85" />
      <rect x="56" y="92" width="192" height="8" rx="4" fill="var(--muted-foreground)" fillOpacity="0.32" />
      <rect x="56" y="108" width="154" height="8" rx="4" fill="var(--muted-foreground)" fillOpacity="0.22" />
      <rect x="56" y="132" width="84" height="22" rx="11" fill="var(--accent)" />
      <rect x="134" y="116" width="246" height="88" rx="16" fill="var(--card)" fillOpacity="0.94" stroke="var(--border)" />
      <rect x="156" y="140" width="96" height="10" rx="5" fill="var(--foreground)" fillOpacity="0.28" />
      <rect x="156" y="160" width="166" height="8" rx="4" fill="var(--muted-foreground)" fillOpacity="0.28" />
    </svg>
  )
}

const verticalItems: readonly SwipeCardData[] = [
  {
    id: "v-1",
    eyebrow: "01 晨间简报",
    badge: "今日优先",
    title: "设计系统每周走查概览",
    description: "本周期重点校准三套潘通语义色卡与移动端触控热区，全部示例组件保持舒展留白。",
    metric: "12 项",
    metricLabel: "已完成验收",
    footer: "支持上下拖动或点右侧箭头",
    surface: "tinted",
  },
  {
    id: "v-2",
    eyebrow: "02 灵感切片",
    badge: "毛玻璃",
    title: "高透胶囊导航交互触感",
    description: "按住滑块横拖时跟手响应，松手后自动吸附到最近目标槽位，兼顾低动画模式。",
    metric: "320 ms",
    metricLabel: "吸附过渡",
    footer: "cubic-bezier(.16,1,.3,1)",
    surface: "glass",
  },
  {
    id: "v-3",
    eyebrow: "03 跨端一致性",
    badge: "双端",
    title: "桌面 H5 与 iOS 同源排版",
    description: "通过 CSS Container Query 自适应容器宽度，在卡片窄列与宽幅展示间平滑切换。",
    metric: "94.2%",
    metricLabel: "样式直用率",
    footer: "零反向依赖评审台",
    surface: "solid",
  },
  {
    id: "v-4",
    eyebrow: "04 待办聚焦",
    badge: "收尾",
    title: "构建检查与多主题对比度校验",
    description: "确认静谧云蓝、云舞摩卡、暮光虹彩浅深色下标题、正文与辅助标签全部可读。",
    metric: "AA 级",
    metricLabel: "对比度标准",
    footer: "点击卡片可触发详情回调",
    surface: "accent",
  },
]

const horizontalItems: readonly SwipeCardData[] = [
  {
    id: "h-1",
    eyebrow: "PALETTE · 01",
    badge: "静谧云蓝",
    title: "经典蓝 × 石板蓝语义体系",
    description: "默认冷调工作台氛围，以高明度冰蓝微光与深海主色拉开清晰的信息层阶。",
    metric: "19-4052",
    metricLabel: "PANTONE 主色",
    footer: "支持左右拖动抽滑",
    surface: "tinted",
  },
  {
    id: "h-2",
    eyebrow: "PALETTE · 02",
    badge: "云舞摩卡",
    title: "云舞白 × 摩卡慕斯暖感",
    description: "柔雾奶咖表面配合柔和桃点缀，适合轻社区、内容阅读与生活方式场景。",
    metric: "17-1230",
    metricLabel: "年度代表色",
    footer: "Card 02 / 04",
    surface: "glass",
  },
  {
    id: "h-3",
    eyebrow: "PALETTE · 03",
    badge: "暮光虹彩",
    title: "未来黄昏 × 长春花紫调",
    description: "极具辨识度的数字感紫蓝渐变基底，在深色模式下依然保持温柔低眩光。",
    metric: "19-3936",
    metricLabel: "PANTONE 靛紫",
    footer: "Card 03 / 04",
    surface: "solid",
  },
  {
    id: "h-4",
    eyebrow: "SURFACE · 04",
    badge: "全胶囊",
    title: "均匀高透磨砂控制条",
    description: "去除表面斜向白渐变，保留 1px 内高光描边与柔和边缘投影，视觉更纯净。",
    metric: "14 px",
    metricLabel: "Backdrop Blur",
    footer: "Card 04 / 04",
    surface: "accent",
  },
]

const landscapeItems: readonly SwipeCardData[] = [
  {
    id: "l-1",
    eyebrow: "LANDSCAPE · 01",
    badge: "材质规范",
    title: "跨屏磨砂层叠与安全留白舞台",
    description: "横屏卡片左侧承载宽幅示意图或插画，右侧聚焦核心主张与指标读数；左右悬浮箭头自动避让正文区。",
    metric: "16:9 / 21:9",
    metricLabel: "双横屏画幅",
    footer: "支持键盘 ← / → 切换",
    surface: "glass",
    media: <LandscapeArtwork variant="wave" />,
  },
  {
    id: "l-2",
    eyebrow: "LANDSCAPE · 02",
    badge: "栅格系统",
    title: "便当盒模块与多设备响应策略",
    description: "一套 Token 驱动桌面端横向展示与移动端纵向阅读，所有计数启用等宽数字防止切换微抖。",
    metric: "2+1 / 2×2",
    metricLabel: "弹性组合网格",
    footer: "三套主题实时换肤",
    surface: "tinted",
    media: <LandscapeArtwork variant="bento" />,
  },
  {
    id: "l-3",
    eyebrow: "LANDSCAPE · 03",
    badge: "主题联动",
    title: "三套潘通标准配色即时预览",
    description: "点击顶部配色与深浅切换按钮，横屏插画、毛玻璃胶囊与卡片边框将即时同步重绘。",
    metric: "100%",
    metricLabel: "语义变量驱动",
    footer: "Slide 03 / 03",
    surface: "accent",
    media: <LandscapeArtwork variant="orbit" />,
  },
]

const grid2x1Items: readonly SwipeCardData[] = [
  { id: "g21-1", eyebrow: "对比 A", badge: "桌面 H5", title: "双列舒展留白", description: "卡片内边距 16–20px，信息层级从容清晰。", metric: "54 px", metricLabel: "行高基线", surface: "glass" },
  { id: "g21-2", eyebrow: "对比 B", badge: "iOS App", title: "单手触控热区", description: "保留顶部安全区与全胶囊底栏导航曲率。", metric: "44 pt", metricLabel: "触控最小热区", surface: "tinted" },
  { id: "g21-3", eyebrow: "材质 A", badge: "Wave Dots", title: "波点渐变背景", description: "极细点阵配合三点环境光晕呈现通透深度。", metric: "12 px", metricLabel: "波点步距", surface: "solid" },
  { id: "g21-4", eyebrow: "材质 B", badge: "Pure Solid", title: "纯净单色背景", description: "专注高密度表单、文档阅读与对比度检查。", metric: "4.5:1", metricLabel: "文本对比度", surface: "glass" },
  { id: "g21-5", eyebrow: "动效 A", badge: "320 ms", title: "跟手拖拽吸附", description: "滑动位移超过 18% 或达到阈值速率自动翻页。", metric: "0.28", metricLabel: "边缘阻尼", surface: "tinted" },
  { id: "g21-6", eyebrow: "动效 B", badge: "Reduced", title: "减弱动态降级", description: "开启减少动态效果后自动关闭位移动画即时切换。", metric: "1 ms", metricLabel: "无障碍兼容", surface: "accent" },
]

const grid2x2Items: readonly SwipeCardData[] = [
  { id: "g22-1", eyebrow: "01 操作", badge: "Button", title: "全胶囊按钮", description: "均匀高透磨砂填充", metric: "9999px", metricLabel: "圆角", surface: "glass" },
  { id: "g22-2", eyebrow: "02 导航", badge: "TabBar", title: "毛玻璃底栏", description: "滚动轻量缩放 94%", metric: "4 槽", metricLabel: "主导航", surface: "tinted" },
  { id: "g22-3", eyebrow: "03 浮层", badge: "Dialog", title: "跨端自适应弹层", description: "桌面弹窗 / 手机 Sheet", metric: "220 ms", metricLabel: "入场", surface: "solid" },
  { id: "g22-4", eyebrow: "04 图表", badge: "Charts", title: "语义数据图组", description: "折线 / 饼图 / 点阵 / 柱图", metric: "4 类", metricLabel: "可变体", surface: "glass" },
  { id: "g22-5", eyebrow: "05 社交", badge: "Social", title: "互动胶囊条", description: "透明等净间距布局", metric: "4 项", metricLabel: "对齐", surface: "tinted" },
  { id: "g22-6", eyebrow: "06 流程", badge: "Flow", title: "节点与步骤流", description: "支持拖拽重算连线", metric: "5 态", metricLabel: "状态色", surface: "glass" },
  { id: "g22-7", eyebrow: "07 幻灯", badge: "Deck", title: "原子幻灯片", description: "桌面全屏单屏零滚动", metric: "12 件", metricLabel: "积木", surface: "solid" },
  { id: "g22-8", eyebrow: "08 滑动", badge: "Swipe", title: "五态滑动卡", description: "覆盖全方向与栅格分页", metric: "5 套", metricLabel: "模组", surface: "accent" },
]

export function SwipeCardsBench({ notify }: { notify: (message: string) => void }) {
  const [verticalMode, setVerticalMode] = useState<"stack" | "reel">("stack")
  const [horizontalMode, setHorizontalMode] = useState<"peek" | "stack">("peek")
  const [landscapeAspect, setLandscapeAspect] = useState<"16:9" | "21:9">("16:9")

  return (
    <div className="lab-stack">
      {/* Row 1: Vertical + Horizontal */}
      <div className="lab-two">
        <LabCard
          title="上下滑动卡片 · VerticalSwipeCards"
          note="支持上下拖拽抽滑、右侧胶囊箭头、圆点跳转与 ↑ / ↓ 键盘切换，不劫持页面滚轮。"
        >
          <div className="control-group" role="group" aria-label="上下滑动模式">
            <button
              type="button"
              aria-pressed={verticalMode === "stack"}
              onClick={() => setVerticalMode("stack")}
            >
              层叠堆叠 stack
            </button>
            <button
              type="button"
              aria-pressed={verticalMode === "reel"}
              onClick={() => setVerticalMode("reel")}
            >
              单页平推 reel
            </button>
          </div>
          <div className="component-bench glass-bench">
            <VerticalSwipeCards
              items={verticalItems}
              variant={verticalMode}
              onSelectItem={(item) => notify(`打开上下滑卡片：${item.title}`)}
            />
          </div>
        </LabCard>

        <LabCard
          title="左右滑动卡片 · HorizontalSwipeCards"
          note="支持「邻卡露出」与「叠卡抽滑」两种形式，随手势呈现轻微倾斜角度与回弹吸附。"
        >
          <div className="control-group" role="group" aria-label="左右滑动模式">
            <button
              type="button"
              aria-pressed={horizontalMode === "peek"}
              onClick={() => setHorizontalMode("peek")}
            >
              邻卡露出 peek
            </button>
            <button
              type="button"
              aria-pressed={horizontalMode === "stack"}
              onClick={() => setHorizontalMode("stack")}
            >
              叠卡抽滑 stack
            </button>
          </div>
          <div className="component-bench glass-bench">
            <HorizontalSwipeCards
              items={horizontalItems}
              variant={horizontalMode}
              onSelectItem={(item) => notify(`选中左右滑卡片：${item.title}`)}
            />
          </div>
        </LabCard>
      </div>

      {/* Row 2: Full-width Landscape Swipe Cards */}
      <LabCard
        title="横屏滑动卡片 · LandscapeSwipeCards"
        note="宽幅图文混排滑动舞台，配备左右边缘避让的悬浮毛玻璃箭头与底部页码条，适配 16:9 与 21:9 画幅。"
      >
        <div className="control-group" role="group" aria-label="横屏比例">
          <button
            type="button"
            aria-pressed={landscapeAspect === "16:9"}
            onClick={() => setLandscapeAspect("16:9")}
          >
            16:9 标准横屏
          </button>
          <button
            type="button"
            aria-pressed={landscapeAspect === "21:9"}
            onClick={() => setLandscapeAspect("21:9")}
          >
            21:9 超宽横幅
          </button>
        </div>
        <div className="component-bench glass-bench">
          <LandscapeSwipeCards
            items={landscapeItems}
            aspect={landscapeAspect}
            onSelectItem={(item) => notify(`查看横屏卡片：${item.title}`)}
          />
        </div>
      </LabCard>

      {/* Row 3: 2x1 + 2x2 Grid Swipe Cards */}
      <div className="lab-two">
        <LabCard
          title="2×1 滑动卡片 · Grid2x1SwipeCards"
          note="每页并排展示 2 张等宽卡片（自动按 2 张分页），适合双端对照、方案 A/B 比较与配对指标。"
        >
          <div className="component-bench glass-bench">
            <Grid2x1SwipeCards
              items={grid2x1Items}
              onSelectItem={(item) => notify(`选中 2×1 卡片：${item.title}`)}
            />
          </div>
        </LabCard>

        <LabCard
          title="2×2 滑动卡片 · Grid2x2SwipeCards"
          note="每页呈现四宫格便当盒卡片（自动按 4 张分页），适合工具矩阵、模块索引与多维速览。"
        >
          <div className="component-bench glass-bench">
            <Grid2x2SwipeCards
              items={grid2x2Items}
              onSelectItem={(item) => notify(`选中 2×2 卡片：${item.title}`)}
            />
          </div>
        </LabCard>
      </div>
    </div>
  )
}
