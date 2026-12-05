import { useEffect, useState } from "react"
import { Lightbulb, X } from "lucide-react"
import {
  DonutPieChart,
  DotMatrixChart,
  LineAreaChart,
  type CategoryChartDatum,
  type LineChartPoint,
} from "@/design-system/patterns/charts"
import {
  DeckControls,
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
} from "@/design-system/patterns/deck"
import { StateSample } from "@/design-system/patterns/state-sample"
import { BrowserChrome, DeviceCaption, StatusBar } from "@/studio/frames/DeviceChrome"
import type { PreviewState } from "@/studio/studio-nav"
import { deckSampleImageSrc } from "./DeckArt"
import { deckScenes, type DeckScene } from "./manifest"

const reuseTrendData: readonly LineChartPoint[] = [
  { label: "W1", value: 62 },
  { label: "W2", value: 71 },
  { label: "W3", value: 79 },
  { label: "W4", value: 88 },
  { label: "W5", value: 94 },
]

const reuseSourceData: readonly CategoryChartDatum[] = [
  { label: "基础原语", value: 48, tone: "primary" },
  { label: "毛玻璃套件", value: 30, tone: "secondary" },
  { label: "图表与流", value: 22, tone: "warm" },
]

const auditDotData: readonly CategoryChartDatum[] = [
  { label: "已验收", value: 76, tone: "primary" },
  { label: "评审中", value: 18, tone: "secondary" },
  { label: "待微调", value: 6, tone: "warm" },
]

export interface DeckFrameProps {
  platform: "desktop" | "ios"
  scene: DeckScene
  previewState: PreviewState
  navigate: (scene: DeckScene) => void
  clearState: () => void
  notify: (message: string) => void
}

export function DeckFrame({
  platform,
  scene,
  previewState,
  navigate,
  clearState,
}: DeckFrameProps) {
  const ios = platform === "ios"
  const [overviewOpen, setOverviewOpen] = useState(false)

  useEffect(() => {
    setOverviewOpen(false)
  }, [scene, previewState])

  const activeIndex = Math.max(0, deckScenes.findIndex((item) => item.id === scene))
  const info = deckScenes[activeIndex] ?? deckScenes[0]
  const total = deckScenes.length
  const progressPct = ((activeIndex + 1) / total) * 100
  const isAccentSlide = scene === "cover"

  const goByIndex = (idx: number) => {
    const clamped = Math.min(Math.max(0, idx), total - 1)
    setOverviewOpen(false)
    navigate(deckScenes[clamped].id)
  }

  const padding = ios ? "compact" : "comfortable"

  const renderSlide = () => {
    const pageNum = (
      <SlidePageNumber current={activeIndex + 1} total={total} variant="minimal" />
    )

    if (scene === "cover") {
      return (
        <SlideCanvas
          surface="accent"
          ratio="full"
          padding={padding}
          align="center"
          className="deck-fullscreen-canvas"
          header={
            <SlideHeader
              eyebrow="FORMA DECK · 2026"
              section={ios ? undefined : "跨端设计体系汇报"}
              meta="Q2 提案"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Studio"
              note={ios ? undefined : "潘通配色 · 毛玻璃胶囊"}
              pageNumber={pageNum}
            />
          }
        >
          <SlideTitle
            level="cover"
            eyebrow="DESIGN SYSTEM"
            subtitle="通过原子化页码、标题、正文、引用块与图片框，构建风格一致的全屏跨端幻灯片。"
          >
            让每一页演示都保持<SlideHighlight>清晰与呼吸感</SlideHighlight>
          </SlideTitle>
          <SlideDivider label="提案概览" />
          <SlideGrid columns={3} gap="sm">
            <SlideStat value="3 套" label="潘通标准配色" delta="深浅双模" />
            <SlideStat value="12 个" label="Deck 原子组件" delta="自由拼装" />
            <SlideStat value="双端" label="桌面 + iOS" delta="同源排版" />
          </SlideGrid>
        </SlideCanvas>
      )
    }

    if (scene === "editorial") {
      return (
        <SlideCanvas
          surface="glass"
          ratio="full"
          padding={padding}
          align="center"
          className="deck-fullscreen-canvas"
          header={
            <SlideHeader
              eyebrow="02 图文分栏"
              section={ios ? undefined : "原子内容块与媒体装裱"}
              meta="SlideFigure"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Studio"
              note={ios ? undefined : "图文混排示例"}
              pageNumber={pageNum}
            />
          }
        >
          <SlideTitle
            level="page"
            subtitle="文字说明与毛玻璃图片框形成清晰主次，支持直接传入 img 或矢量插画。"
          >
            图文并置时的留白与比例规范
          </SlideTitle>
          <SlideGrid columns="split-left" gap="md" align="center">
            <div className="deck-scenario-col">
              <SlideBody>
                <p>
                  通过 <strong>SlideBody</strong> 控制阅读行宽，搭配 <strong>SlideList</strong> 将核心信息拆成可三秒扫读的编号步骤。
                </p>
              </SlideBody>
              <SlideList
                marker="number"
                density="compact"
                items={[
                  { title: "全屏沉浸画布", description: "画面铺满视口，导航退居底部磨砂浮条" },
                  { title: "图片装裱可选", description: "纯净圆角、毛玻璃相框、悬浮投影一键切换" },
                  { title: "图注与角标对齐", description: "来源标签悬浮于右下角，图注紧贴画框下方" },
                ]}
              />
            </div>
            <SlideFigure
              src={deckSampleImageSrc}
              alt="毛玻璃画框插入图片示例"
              aspect="16:9"
              frame="glass"
              caption="图 2.1 · SlideFigure(glass) 毛玻璃相框与来源角标"
              credit="IMG"
            />
          </SlideGrid>
        </SlideCanvas>
      )
    }

    if (scene === "quote") {
      return (
        <SlideCanvas
          surface="glass"
          ratio="full"
          padding={padding}
          align="center"
          className="deck-fullscreen-canvas"
          header={
            <SlideHeader
              eyebrow="03 引用主张"
              section={ios ? undefined : "观点提炼与结论强调"}
              meta="SlideQuote"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Studio"
              note={ios ? undefined : "设计原则与共识"}
              pageNumber={pageNum}
            />
          }
        >
          <SlideTitle level="page">把关键判断放大，让辅助细节退后一步</SlideTitle>
          <SlideGrid columns={2} gap="md" align="start">
            <SlideQuote
              variant="glass"
              quote="幻灯片不是文档的缩印版，而是用留白、字阶与停顿为听众建立清晰的注意力路径。"
              author="林乔"
              source="Forma 设计体系评审"
            />
            <div className="deck-scenario-col">
              <SlideList
                marker="check"
                density="compact"
                items={[
                  { title: "竖线 / 毛玻璃 / 居中三态引用", description: "按页面轻重灵活搭配" },
                  { title: "结论框独立高亮", description: "底部给出可执行结论或护栏建议" },
                ]}
              />
              <SlideCallout tone="accent" title="核心建议" icon={<Lightbulb size={15} />}>
                每页保留一个视觉主锚点（主图、大数字或核心引用），其余组件均围绕主锚点展开。
              </SlideCallout>
            </div>
          </SlideGrid>
        </SlideCanvas>
      )
    }

    if (scene === "metrics") {
      return (
        <SlideCanvas
          surface="glass"
          ratio="full"
          padding={padding}
          align="top"
          className="deck-fullscreen-canvas"
          header={
            <SlideHeader
              eyebrow="04 数据成效"
              section={ios ? undefined : "多维图表与阶段进展"}
              meta="Line · Pie · DotMatrix"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Studio"
              note={ios ? undefined : "虚构占位数据 · 悬停或点击图表高亮"}
              pageNumber={pageNum}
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
                <LineAreaChart data={reuseTrendData} unit="%" compact />
              </div>
            </div>
            <div className="deck-chart-panel">
              <div className="deck-chart-panel-head">
                <strong>资产来源构成</strong>
                <span>环状饼图</span>
              </div>
              <div className="deck-chart-panel-body">
                <DonutPieChart
                  data={reuseSourceData}
                  centerValue="94%"
                  centerLabel="直接复用"
                  compact={!ios}
                />
              </div>
            </div>
            <div className="deck-chart-panel">
              <div className="deck-chart-panel-head">
                <strong>视觉走查分布</strong>
                <span>点阵图</span>
              </div>
              <div className="deck-chart-panel-body">
                <DotMatrixChart data={auditDotData} columns={10} rows={5} compact />
              </div>
            </div>
          </div>
        </SlideCanvas>
      )
    }

    return (
      <SlideCanvas
        surface="tinted"
        ratio="full"
        padding={padding}
        align="center"
        className="deck-fullscreen-canvas"
        header={
          <SlideHeader
            eyebrow="05 目录总览"
            section={ios ? undefined : "全部幻灯片速览与收尾"}
            meta={`共 ${total} 页`}
          />
        }
        footer={
          <SlideFooter
            brand="Forma Studio"
            note={ios ? undefined : "点击任意页面卡片跳转"}
            pageNumber={pageNum}
          />
        }
      >
        <SlideQuote
          variant="centered"
          quote="每一块积木都能独立复用，也能组合成一套完整的全屏跨端 Deck。"
          author="Forma UI"
          source="Deck Component Suite"
        />
        <div className="deck-scenario-overview-grid">
          {deckScenes.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="deck-scenario-overview-item"
              aria-current={item.id === scene ? "page" : undefined}
              onClick={() => goByIndex(idx)}
            >
              <span className="ds-deck-thumb-num">{item.num}</span>
              <strong>{item.title}</strong>
              <small>{item.eyebrow}</small>
            </button>
          ))}
        </div>
      </SlideCanvas>
    )
  }

  return (
    <section
      className={`frame-unit ${ios ? "ios-unit" : "h5-unit"} deck-frame-unit`}
      data-profile="b2b"
      aria-label={ios ? "iOS 全屏幻灯片预览" : "桌面 H5 全屏幻灯片预览"}
    >
      <DeviceCaption ios={ios} />
      <div className={`device-frame ${ios ? "phone-frame" : "desktop-frame"}`}>
        {!ios && <BrowserChrome domain="deck.forma.local" path={info.path} />}
        <div
          className={`app-viewport deck-viewport-shell ${ios ? "app-ios is-ios-deck" : "app-desktop is-desktop-deck"} ${isAccentSlide && previewState === "default" ? "is-accent-stage" : ""}`}
        >
          {ios && (
            <div className="deck-ios-status-layer">
              <StatusBar />
            </div>
          )}

          {previewState === "default" ? (
            <div className="deck-immersive-stage">
              <div className="ds-deck-progress deck-stage-progress" aria-hidden="true">
                <span style={{ width: `${progressPct}%` }} />
              </div>

              <div key={scene} className="deck-immersive-slide">
                {renderSlide()}
              </div>

              <DeckControls
                current={activeIndex + 1}
                total={total}
                slideTitle={ios ? info.shortTitle : info.title}
                onPrev={() => goByIndex(activeIndex - 1)}
                onNext={() => goByIndex(activeIndex + 1)}
                onSelect={goByIndex}
                placement="floating"
                overviewOpen={overviewOpen}
                onToggleOverview={() => setOverviewOpen((prev) => !prev)}
                className="deck-floating-dock"
              />

              {overviewOpen && (
                <div className="ds-deck-overview deck-stage-overview" role="dialog" aria-label="幻灯片总览">
                  <div className="ds-deck-overview-head">
                    <div>
                      <strong>全部页面总览</strong>
                      <span>共 {total} 页 · 点击直达</span>
                    </div>
                    <button
                      type="button"
                      className="ds-deck-ctrl-btn"
                      onClick={() => setOverviewOpen(false)}
                      aria-label="关闭总览"
                    >
                      <X size={15} />
                    </button>
                  </div>
                  <div className="ds-deck-overview-grid">
                    {deckScenes.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        className="ds-deck-overview-card"
                        aria-current={item.id === scene ? "page" : undefined}
                        onClick={() => goByIndex(idx)}
                      >
                        <div className="ds-deck-overview-card-top">
                          <span className="ds-deck-thumb-num">{item.num}</span>
                          <span className="ds-deck-thumb-eyebrow">{item.eyebrow}</span>
                        </div>
                        <strong>{item.title}</strong>
                        <p>{item.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="deck-state-wrap">
              <StateSample
                state={previewState}
                onAction={() => {
                  clearState()
                  navigate("cover")
                }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
