import { useState } from "react"
import { BookOpen, Image as ImageIcon, Layers, Lightbulb, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DonutPieChart,
  DotMatrixChart,
  LineAreaChart,
  type CategoryChartDatum,
  type LineChartPoint,
} from "@/design-system/patterns/charts"
import {
  DeckViewport,
  SlideBody,
  SlideCallout,
  SlideCanvas,
  SlideDivider,
  SlideFigure,
  SlideFooter,
  SlideGrid,
  SlideHeader,
  SlideHighlight,
  SlideList,
  SlidePageNumber,
  SlideQuote,
  SlideStat,
  SlideTitle,
  type DeckSlideItem,
  type SlidePageNumberVariant,
  type SlideSurface,
} from "@/design-system/patterns/deck"
import { DeckArtwork, deckSampleImageSrc } from "@/studio/scenarios/deck-studio/DeckArt"
import { LabCard } from "./LabCard"

const benchTrendData: readonly LineChartPoint[] = [
  { label: "W1", value: 62 },
  { label: "W2", value: 71 },
  { label: "W3", value: 79 },
  { label: "W4", value: 88 },
  { label: "W5", value: 94 },
]

const benchPieData: readonly CategoryChartDatum[] = [
  { label: "基础原语", value: 48, tone: "primary" },
  { label: "毛玻璃套件", value: 30, tone: "secondary" },
  { label: "图表与流", value: 22, tone: "warm" },
]

const benchDotData: readonly CategoryChartDatum[] = [
  { label: "已验收", value: 76, tone: "primary" },
  { label: "评审中", value: 18, tone: "secondary" },
  { label: "待微调", value: 6, tone: "warm" },
]

export function DeckBench({ notify }: { notify: (message: string) => void }) {
  const [slideIndex, setSlideIndex] = useState(0)
  const [transition, setTransition] = useState<"slide" | "fade">("slide")
  const [pageNumVariant, setPageNumVariant] = useState<SlidePageNumberVariant>("fraction")
  const [surface, setSurface] = useState<SlideSurface>("glass")
  const [figureFrame, setFigureFrame] = useState<"clean" | "glass" | "elevated">("glass")

  const total = 5

  const slides: DeckSlideItem[] = [
    {
      id: "cover",
      eyebrow: "01 封面",
      title: "Forma UI 跨端设计体系提案",
      summary: "封面标题、关键词高亮、页眉徽标与主题深底画板组合。",
      content: (
        <SlideCanvas
          surface="accent"
          align="center"
          header={
            <SlideHeader
              eyebrow="FORMA UI · 2026"
              section="跨端设计体系评审"
              meta="Q2 提案"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Design Studio"
              note="三套潘通配色 · 毛玻璃胶囊"
              pageNumber={<SlidePageNumber current={1} total={total} variant={pageNumVariant} />}
            />
          }
        >
          <SlideTitle
            level="cover"
            eyebrow="DESIGN SYSTEM DECK"
            subtitle="用统一的潘通配色、克制留白与原子化幻灯片积木，让每一页汇报都清晰、轻盈、可复用。"
          >
            把复杂界面沉淀为<SlideHighlight>可组合</SlideHighlight>的视觉语言
          </SlideTitle>
          <SlideDivider label="核心议题" />
          <SlideGrid columns={3} gap="sm">
            <SlideStat value="3 套" label="潘通主题色卡" delta="含深浅" />
            <SlideStat value="10 类" label="复用组件资产" delta="零业务耦合" />
            <SlideStat value="双端" label="桌面 + iOS" delta="同源 Token" />
          </SlideGrid>
        </SlideCanvas>
      ),
    },
    {
      id: "editorial",
      eyebrow: "02 图文",
      title: "三层架构与插入图片混排",
      summary: "左文右图分栏，结合标题、正文、要点列表与毛玻璃图片框。",
      content: (
        <SlideCanvas
          surface={surface}
          header={
            <SlideHeader
              eyebrow="架构原则"
              section="设计系统底座与业务场景解耦"
              meta="SlideGrid · SlideFigure"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Design Studio"
              note="资产层零反向依赖评审台"
              pageNumber={<SlidePageNumber current={2} total={total} variant={pageNumVariant} />}
            />
          }
        >
          <SlideTitle level="page" subtitle="将 Token、通用组件与业务示例清晰分层，业务项目只摘取需要的那一层。">
            原子积木拼装，而非僵硬整页模板
          </SlideTitle>
          <SlideGrid columns="split-left" gap="md" align="center">
            <div style={{ display: "grid", gap: "12px" }}>
              <SlideBody>
                <p>
                  幻灯片页面由<strong>页眉、标题、正文、列表、图片、引用、页码</strong>等独立积木组成，每项遵循统一容器字阶与行高节奏。
                </p>
              </SlideBody>
              <SlideList
                marker="number"
                density="compact"
                items={[
                  { title: "色彩与材质层", description: "三套潘通色卡 + 三档页面背景自动继承" },
                  { title: "内容原语层", description: "标题、正文、引用、图片框、指标卡按需拼装" },
                  { title: "轻量播放层", description: "支持键盘翻页、网格总览与全屏演示" },
                ]}
              />
            </div>
            <SlideFigure
              frame="glass"
              aspect="16:9"
              caption="图 2.1 · 底座 Token、原子内容块与场景模板的三层边界"
              credit="VECTOR"
            >
              <DeckArtwork variant="architecture" />
            </SlideFigure>
          </SlideGrid>
        </SlideCanvas>
      ),
    },
    {
      id: "quote",
      eyebrow: "03 引用",
      title: "观点引用与核心结论强调",
      summary: "组合毛玻璃引用块、勾选要点清单与结论提示框。",
      content: (
        <SlideCanvas
          surface={surface}
          header={
            <SlideHeader
              eyebrow="设计主张"
              section="克制留白与信息节奏"
              meta="SlideQuote · SlideCallout"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Design Studio"
              note="拒绝小字挤爆单屏"
              pageNumber={<SlidePageNumber current={3} total={total} variant={pageNumVariant} />}
            />
          }
        >
          <SlideTitle level="page">好的幻灯片先让视线停下来，再传递结论</SlideTitle>
          <SlideGrid columns={2} gap="md" align="start">
            <SlideQuote
              variant="glass"
              quote="克制不是删掉信息，而是通过清晰的字阶、留白和视觉停顿，让观众在三秒内抓住每一页唯一想表达的主张。"
              author="林乔"
              source="Forma 视觉规范评审纪要"
            />
            <div style={{ display: "grid", gap: "12px" }}>
              <SlideList
                marker="check"
                density="compact"
                items={[
                  { title: "字阶清晰可扫描", description: "封面、章节、内页三档标题严格区分" },
                  { title: "全胶囊磨砂控制条", description: "退居画板边缘，不与正文争抢焦点" },
                  { title: "等宽数字页码", description: "翻页时位置稳定不跳动" },
                ]}
              />
              <SlideCallout tone="accent" title="排版护栏">
                单页正文建议控制在 3 个核心要点以内，配图保留充足安全留白。
              </SlideCallout>
            </div>
          </SlideGrid>
        </SlideCanvas>
      ),
    },
    {
      id: "metrics",
      eyebrow: "04 数据",
      title: "多维指标与图表并览",
      summary: "3 列数据指标卡配合面积折线图、环状饼图与点阵图，一屏呈现趋势与构成。",
      content: (
        <SlideCanvas
          surface={surface}
          header={
            <SlideHeader
              eyebrow="阶段成效"
              section="多维图表与阶段进展"
              meta="Line · Pie · DotMatrix"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Design Studio"
              note="虚构占位数据 · 悬停或点击图表高亮"
              pageNumber={<SlidePageNumber current={4} total={total} variant={pageNumVariant} />}
            />
          }
        >
          <SlideTitle level="page">折线、饼图与点阵图并览，一屏读懂趋势与结构</SlideTitle>
          <SlideGrid columns={3} gap="sm">
            <SlideStat value="94.2%" label="资产直接复用率" delta="+18%" />
            <SlideStat value="2.4 天" label="新场景交付周期" delta="-46%" />
            <SlideStat value="100%" label="AA 对比度达标" delta="3 主题" />
          </SlideGrid>
          <div className="deck-charts-grid">
            <div className="deck-chart-panel">
              <div className="deck-chart-panel-head">
                <strong>复用率趋势</strong>
                <span>折线图</span>
              </div>
              <div className="deck-chart-panel-body">
                <LineAreaChart data={benchTrendData} unit="%" compact />
              </div>
            </div>
            <div className="deck-chart-panel">
              <div className="deck-chart-panel-head">
                <strong>资产来源构成</strong>
                <span>环状饼图</span>
              </div>
              <div className="deck-chart-panel-body">
                <DonutPieChart data={benchPieData} centerValue="94%" centerLabel="直接复用" compact />
              </div>
            </div>
            <div className="deck-chart-panel">
              <div className="deck-chart-panel-head">
                <strong>视觉走查分布</strong>
                <span>点阵图</span>
              </div>
              <div className="deck-chart-panel-body">
                <DotMatrixChart data={benchDotData} columns={10} rows={5} compact />
              </div>
            </div>
          </div>
        </SlideCanvas>
      ),
    },
    {
      id: "closing",
      eyebrow: "05 收尾",
      title: "居中金句与行动收尾",
      summary: "居中引用块配合简短收尾正文，适合提案总结页。",
      content: (
        <SlideCanvas
          surface="tinted"
          align="center"
          header={
            <SlideHeader
              eyebrow="SUMMARY"
              section="感谢审阅"
              meta="End of Deck"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Design Studio"
              note="可在组件库中按需摘取任意单个积木"
              pageNumber={<SlidePageNumber current={5} total={total} variant={pageNumVariant} />}
            />
          }
        >
          <SlideQuote
            variant="centered"
            quote="从页码、标题、正文到引用块与图片框，每一块积木都能独立复用，也能瞬间拼出整套高质感 Deck。"
            author="Forma UI"
            source="Deck Component Kit"
          />
          <SlideBody tone="caption" align="center">
            <p>支持方向键 ← / → 翻页、按 G 唤起总览网格、按 F 切换全屏演示。</p>
          </SlideBody>
        </SlideCanvas>
      ),
    },
  ]

  return (
    <div className="lab-stack">
      {/* 1. Full interactive composed Deck preview */}
      <LabCard
        title="完整组合示例 · DeckViewport 幻灯片舞台"
        note="使用下方所有原子内容组件拼装而成的 5 页 Deck：支持键盘翻页、网格总览、缩略图条、全屏演示，并实时联动顶部 3 套潘通配色与深浅模式。"
      >
        <div className="deck-bench-controls">
          <div className="control-group deck-ctrl-inline" role="group" aria-label="画板底面风格">
            {([
              ["glass", "毛玻璃"],
              ["solid", "纯净底"],
              ["tinted", "轻渐变"],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={surface === key}
                onClick={() => setSurface(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="control-group deck-ctrl-inline" role="group" aria-label="页码样式">
            {([
              ["fraction", "01/05"],
              ["pill", "胶囊"],
              ["dots", "圆点"],
              ["minimal", "极简"],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={pageNumVariant === key}
                onClick={() => setPageNumVariant(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="control-group deck-ctrl-inline" role="group" aria-label="切页动效">
            <button type="button" aria-pressed={transition === "slide"} onClick={() => setTransition("slide")}>
              滑动
            </button>
            <button type="button" aria-pressed={transition === "fade"} onClick={() => setTransition("fade")}>
              淡入
            </button>
          </div>
        </div>
        <div className="component-bench glass-bench">
          <DeckViewport
            slides={slides}
            activeIndex={slideIndex}
            onIndexChange={(idx) => {
              setSlideIndex(idx)
              notify(`切换到第 ${idx + 1} 页：${slides[idx].title}`)
            }}
            transition={transition}
            pageNumberVariant={pageNumVariant}
            showProgress
            showControls
            showThumbnails
            allowFullscreen
          />
        </div>
      </LabCard>

      {/* 2. Atomic component gallery */}
      <div className="lab-two">
        <LabCard
          title="页眉、页脚与页码（SlideHeader / Footer / PageNumber）"
          note="4 种等宽数字页码样式（分数、胶囊、圆点、极简），保证翻页时视觉位置稳定。"
        >
          <div className="component-bench glass-bench deck-atom-stack">
            <div className="deck-atom-box">
              <SlideHeader eyebrow="CHAPTER 02" section="视觉材质规范" meta="2026 · Q2" />
              <SlideDivider />
              <SlideFooter
                brand="Forma Studio"
                note="内部评审示例"
                pageNumber={<SlidePageNumber current={3} total={8} variant="fraction" />}
              />
            </div>
            <div className="deck-pagenum-showcase">
              <div className="deck-pagenum-item">
                <span>fraction 分数</span>
                <SlidePageNumber current={3} total={8} variant="fraction" />
              </div>
              <div className="deck-pagenum-item">
                <span>pill 毛玻璃胶囊</span>
                <SlidePageNumber current={3} total={8} variant="pill" />
              </div>
              <div className="deck-pagenum-item">
                <span>dots 圆点进度</span>
                <SlidePageNumber current={3} total={6} variant="dots" onSelect={(i) => notify(`点击第 ${i + 1} 页圆点`)} />
              </div>
              <div className="deck-pagenum-item">
                <span>minimal 极简</span>
                <SlidePageNumber current={3} total={8} variant="minimal" />
              </div>
            </div>
          </div>
        </LabCard>

        <LabCard
          title="标题与正文（SlideTitle / SlideHighlight / SlideBody）"
          note="封面、章节、内页三档字阶，配合关键词高亮与舒展正文行高。"
        >
          <div className="component-bench glass-bench deck-atom-stack">
            <SlideTitle level="section" eyebrow="SECTION TITLE" subtitle="支持副标题与行内高亮标记，保持标题视觉呼吸感。">
              设计即<SlideHighlight>秩序与温度</SlideHighlight>
            </SlideTitle>
            <SlideDivider label="正文变体" />
            <SlideBody tone="lead">
              <p>Lead 导语正文：用于开篇核心观点陈述，字号略大、行高舒展。</p>
            </SlideBody>
            <SlideBody tone="default">
              <p>Default 标准正文：适合日常说明与段落分析，兼顾桌面大屏与移动端阅读舒适度。</p>
            </SlideBody>
            <SlideBody tone="caption">
              <p>Caption 辅助说明：用于数据口径注解、来源备注或图注补充。</p>
            </SlideBody>
          </div>
        </LabCard>

        <LabCard
          title="要点列表（SlideList）"
          note="提供主题圆点（bullet）、胶囊序号（number）与勾选（check）三种列表标记。"
        >
          <div className="component-bench glass-bench deck-atom-stack">
            <SlideList
              marker="bullet"
              density="compact"
              items={[
                { title: "圆点列表项", description: "适合平级要点列举与核心特性概述", badge: "bullet" },
              ]}
            />
            <SlideList
              marker="number"
              density="compact"
              items={[
                { title: "序号步骤项", description: "适合有先后顺序的流程拆解与路线图", badge: "number" },
              ]}
            />
            <SlideList
              marker="check"
              density="compact"
              items={[
                { title: "验收达成项", description: "适合优势总结、完成清单与对比结论", badge: "check" },
              ]}
            />
          </div>
        </LabCard>

        <LabCard
          title="引用块与结论框（SlideQuote / SlideCallout / SlideDivider）"
          note="引用块支持竖线（bar）、毛玻璃卡片（glass）与居中金句（centered）；结论框用于提炼核心洞察。"
        >
          <div className="component-bench glass-bench deck-atom-stack">
            <SlideQuote
              variant="bar"
              quote="把组件拆到足够原子，每一页幻灯片才能既保持一致气质，又不被模板框死。"
              author="陈予安"
              source="设计系统架构笔记"
            />
            <SlideQuote
              variant="glass"
              quote="毛玻璃材质应当服务于层级区分，而不是喧宾夺主。"
              author="林乔"
              source="Forma 评审共识"
            />
            <SlideCallout
              tone="accent"
              title="关键结论 · Callout"
              icon={<Lightbulb size={15} />}
            >
              通过统一 Token 变量，引用块与结论框在 3 套潘通配色与深浅模式下自动保持可读对比度。
            </SlideCallout>
          </div>
        </LabCard>

        <LabCard
          title="插入图片与媒体框（SlideFigure）"
          note="支持真实 <img> 图片与自定义插画/图表，提供纯净圆角、毛玻璃画框、柔和投影三种装裱，并附带图注与来源角标。"
        >
          <div className="control-group" role="group" aria-label="相框风格">
            {([
              ["clean", "纯净"],
              ["glass", "毛玻璃框"],
              ["elevated", "悬浮投影"],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={figureFrame === key}
                onClick={() => setFigureFrame(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="component-bench glass-bench deck-figure-grid">
            <SlideFigure
              src={deckSampleImageSrc}
              alt="静态图片插入示例"
              aspect="16:9"
              frame={figureFrame}
              caption="方式一：通过 src 直接插入图片，支持 cover / contain 与角标"
              credit="IMG"
            />
            <SlideFigure
              aspect="16:9"
              frame={figureFrame}
              caption="方式二：放入自定义矢量插画或图表组件，随主题色实时换肤"
              credit="SVG"
            >
              <DeckArtwork variant="palette" />
            </SlideFigure>
          </div>
        </LabCard>

        <LabCard
          title="数据指标块与快捷操作（SlideStat / SlideDivider）"
          note="大号等宽数字配合趋势徽标，便于在幻灯片中快速拼出 2–4 列核心数据。"
        >
          <div className="component-bench glass-bench deck-atom-stack">
            <SlideGrid columns={2} gap="sm">
              <SlideStat value="38 ms" label="平均切页响应" delta="60 fps" caption="硬件加速位移与透明过渡" />
              <SlideStat value="12 个" label="原子 Deck 组件" delta="开箱即用" tone="neutral" caption="零业务耦合，支持单拆复用" />
            </SlideGrid>
            <SlideDivider label="支持与基础组件混用" />
            <div className="compact">
              <Button size="sm" variant="outline" onClick={() => notify("已复制 Deck 组件导入路径")}>
                <Layers size={14} />查看积木清单
              </Button>
              <Button size="sm" variant="secondary" onClick={() => notify("已插入示例图片占位块")}>
                <ImageIcon size={14} />插入图片示例
              </Button>
              <Button size="sm" variant="ghost" onClick={() => notify("查阅 docs/components.md")}>
                <BookOpen size={14} />阅读文档
              </Button>
              <Button size="sm" onClick={() => { setSlideIndex(0); notify("已回到第 1 页封面") }}>
                <Sparkles size={14} />回到封面
              </Button>
            </div>
          </div>
        </LabCard>
      </div>
    </div>
  )
}
