import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, LayoutGrid, Lightbulb, Presentation } from "lucide-react"
import { Button } from "@/components/ui/button"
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
  type SlidePageNumberVariant,
  type SlideSurface,
} from "@/design-system/patterns/deck"
import { GlassTabBar, useTabBarScroll } from "@/design-system/patterns/glass-tab-bar"
import { StateSample } from "@/design-system/patterns/state-sample"
import { BrowserChrome, DeviceCaption, StatusBar } from "@/studio/frames/DeviceChrome"
import type { PreviewState } from "@/studio/studio-nav"
import { DeckArtwork, deckSampleImageSrc } from "./DeckArt"
import { deckIosNav, deckScenes, type DeckScene } from "./manifest"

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
  notify,
}: DeckFrameProps) {
  const ios = platform === "ios"
  const [surface, setSurface] = useState<SlideSurface>("glass")
  const [pageNumVariant, setPageNumVariant] = useState<SlidePageNumberVariant>("fraction")
  const scrollArea = useRef<HTMLDivElement>(null)
  const { compact, onScroll, reset } = useTabBarScroll()

  useEffect(() => {
    scrollArea.current?.scrollTo(0, 0)
    reset()
  }, [scene, previewState, reset])

  const activeIndex = Math.max(0, deckScenes.findIndex((item) => item.id === scene))
  const info = deckScenes[activeIndex] ?? deckScenes[0]
  const total = deckScenes.length
  const goByIndex = (idx: number) => {
    const clamped = Math.min(Math.max(0, idx), total - 1)
    navigate(deckScenes[clamped].id)
  }

  const ratio = ios ? "auto" : "16:9"
  const padding = ios ? "compact" : "comfortable"

  const renderSlide = () => {
    const pageNum = (
      <SlidePageNumber
        current={activeIndex + 1}
        total={total}
        variant={pageNumVariant}
        onSelect={pageNumVariant === "dots" ? goByIndex : undefined}
      />
    )

    if (scene === "cover") {
      return (
        <SlideCanvas
          surface="accent"
          ratio={ratio}
          padding={padding}
          align="center"
          header={
            <SlideHeader
              eyebrow="FORMA DECK · 2026"
              section="跨端设计体系汇报"
              meta="Q2 提案"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Studio"
              note="潘通配色 · 毛玻璃胶囊"
              pageNumber={pageNum}
            />
          }
        >
          <SlideTitle
            level="cover"
            eyebrow="DESIGN SYSTEM"
            subtitle="通过原子化页码、标题、正文、引用块与图片框，快速构建风格一致的跨端幻灯片。"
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
          surface={surface}
          ratio={ratio}
          padding={padding}
          header={
            <SlideHeader
              eyebrow="02 图文分栏"
              section="原子内容块与媒体装裱"
              meta="SlideFigure"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Studio"
              note="图文混排示例"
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
                  { title: "统一画幅比例", description: "桌面保持 16:9 舞台，移动端自动转为纵向舒展阅读" },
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
          surface={surface}
          ratio={ratio}
          padding={padding}
          header={
            <SlideHeader
              eyebrow="03 引用主张"
              section="观点提炼与结论强调"
              meta="SlideQuote"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Studio"
              note="设计原则与共识"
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
          surface={surface}
          ratio={ratio}
          padding={padding}
          header={
            <SlideHeader
              eyebrow="04 数据成效"
              section="组件复用与交付效率"
              meta="SlideStat"
            />
          }
          footer={
            <SlideFooter
              brand="Forma Studio"
              note="虚构占位数据 · 仅作排版演示"
              pageNumber={pageNum}
            />
          }
        >
          <SlideTitle level="page">等宽数字指标卡配合趋势图，一屏看清阶段进展</SlideTitle>
          <SlideGrid columns={3} gap="sm">
            <SlideStat value="94.2%" label="资产直接复用率" delta="+18%" caption="覆盖多业务线" />
            <SlideStat value="2.4 天" label="新场景交付周期" delta="-46%" caption="对比从零搭建" />
            <SlideStat value="100%" label="对比度达标率" delta="AA" caption="3 套潘通色卡" />
          </SlideGrid>
          <SlideFigure frame="clean" aspect="auto" caption="图 4.1 · 近五个迭代周期组件复用占比走势">
            <DeckArtwork variant="chart" />
          </SlideFigure>
        </SlideCanvas>
      )
    }

    return (
      <SlideCanvas
        surface="tinted"
        ratio={ratio}
        padding={padding}
        header={
          <SlideHeader
            eyebrow="05 目录总览"
            section="全部幻灯片速览与收尾"
            meta={`共 ${total} 页`}
          />
        }
        footer={
          <SlideFooter
            brand="Forma Studio"
            note="点击任意页面卡片跳转"
            pageNumber={pageNum}
          />
        }
      >
        <SlideQuote
          variant="centered"
          quote="每一块积木都能独立复用，也能组合成一套完整的跨端 Deck。"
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
      aria-label={ios ? "iOS 幻灯片预览" : "桌面 H5 幻灯片预览"}
    >
      <DeviceCaption ios={ios} />
      <div className={`device-frame ${ios ? "phone-frame" : "desktop-frame"}`}>
        {!ios && <BrowserChrome domain="deck.forma.local" path={info.path} />}
        <div className={`app-viewport deck-viewport-shell ${ios ? "app-ios" : "app-desktop"}`}>
          {ios && <StatusBar />}

          {!ios ? (
            <div className="deck-desktop-layout">
              <aside className="deck-outline-rail" aria-label="幻灯片大纲">
                <div className="deck-outline-brand">
                  <span className="deck-outline-logo">
                    <Presentation size={14} />
                  </span>
                  <div>
                    <strong>Forma Deck</strong>
                    <small>{total} 页提案</small>
                  </div>
                </div>
                <nav className="deck-outline-list">
                  {deckScenes.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="deck-outline-item"
                      aria-current={scene === item.id ? "page" : undefined}
                      onClick={() => navigate(item.id)}
                    >
                      <span className="deck-outline-num">{item.num}</span>
                      <span>
                        <strong>{item.title}</strong>
                        <small>{item.eyebrow}</small>
                      </span>
                    </button>
                  ))}
                </nav>
              </aside>

              <div className="app-main deck-desktop-main" ref={scrollArea}>
                <div className="deck-desktop-topbar">
                  <div className="deck-desktop-title">
                    <strong>Forma 2026 设计体系提案</strong>
                    <span>{info.title}</span>
                  </div>
                  <div className="deck-desktop-tools">
                    <div className="deck-mini-pills" role="group" aria-label="画板底面">
                      {([
                        ["glass", "毛玻璃"],
                        ["solid", "纯净"],
                        ["tinted", "渐变"],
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
                    <div className="deck-mini-pills" role="group" aria-label="页码样式">
                      {([
                        ["fraction", "01/05"],
                        ["pill", "胶囊"],
                        ["dots", "圆点"],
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
                  </div>
                </div>

                <div key={`${scene}-${previewState}`} className="deck-desktop-stage">
                  {previewState === "default" ? (
                    <>
                      {renderSlide()}
                      <div className="deck-desktop-foot">
                        <span className="deck-desktop-foot-hint">
                          {info.num} / 0{total} · {info.title}
                        </span>
                        <DeckControls
                          current={activeIndex + 1}
                          total={total}
                          onPrev={() => goByIndex(activeIndex - 1)}
                          onNext={() => goByIndex(activeIndex + 1)}
                          onSelect={goByIndex}
                          pageNumberVariant={pageNumVariant}
                          overviewOpen={scene === "overview"}
                          onToggleOverview={() =>
                            navigate(scene === "overview" ? "cover" : "overview")
                          }
                          onToggleFullscreen={() =>
                            notify("提示：在「组件库 → 10 幻灯片」舞台中可体验原生全屏演示")
                          }
                        />
                      </div>
                    </>
                  ) : (
                    <StateSample
                      state={previewState}
                      onAction={() => {
                        clearState()
                        navigate("cover")
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="app-main deck-mobile-main" ref={scrollArea} onScroll={onScroll}>
                <div className="mobile-topbar deck-mobile-topbar">
                  <div className="deck-mobile-brand">
                    <span className="deck-outline-logo">
                      <Presentation size={13} />
                    </span>
                    <div>
                      <strong>Forma Deck</strong>
                      <small>{info.title}</small>
                    </div>
                  </div>
                  <div className="deck-mobile-top-actions">
                    <SlidePageNumber current={activeIndex + 1} total={total} variant="pill" />
                    <button
                      type="button"
                      className="deck-mobile-grid-btn"
                      aria-label="总览全部页面"
                      aria-pressed={scene === "overview"}
                      onClick={() => navigate(scene === "overview" ? "cover" : "overview")}
                    >
                      <LayoutGrid size={14} />
                    </button>
                  </div>
                </div>

                <div key={`${scene}-${previewState}`} className="deck-mobile-body">
                  {previewState === "default" ? (
                    <>
                      {renderSlide()}
                      <div className="deck-mobile-pager">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={activeIndex === 0}
                          onClick={() => goByIndex(activeIndex - 1)}
                        >
                          <ArrowLeft size={13} />上一页
                        </Button>
                        <SlidePageNumber
                          current={activeIndex + 1}
                          total={total}
                          variant="dots"
                          onSelect={goByIndex}
                        />
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={activeIndex === total - 1}
                          onClick={() => goByIndex(activeIndex + 1)}
                        >
                          下一页<ArrowRight size={13} />
                        </Button>
                      </div>
                    </>
                  ) : (
                    <StateSample
                      state={previewState}
                      onAction={() => {
                        clearState()
                        navigate("cover")
                      }}
                    />
                  )}
                </div>
              </div>

              <div className="ios-tabbar-wrap">
                <GlassTabBar
                  items={deckIosNav.map(({ id, label, icon }) => ({ id, title: label, icon }))}
                  activeId={deckIosNav.some((t) => t.id === scene) ? scene : "cover"}
                  onSelect={(next) => navigate(next)}
                  compact={compact}
                  label="幻灯片底栏导航"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
