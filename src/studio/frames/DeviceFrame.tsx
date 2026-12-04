import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Bell, Check, ChevronDown, LockKeyhole, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { IconButton, Mark } from "@/design-system/patterns/brand"
import { GlassTabBar, useTabBarScroll } from "@/design-system/patterns/glass-tab-bar"
import { PreviewDialog } from "@/design-system/patterns/preview-dialog"
import { StateSample } from "@/design-system/patterns/state-sample"
import { desktopNav, iosNav, navParents, scenes, type Scene } from "@/studio/mock/fixtures"
import { Inbox, Profile, ProjectForm, SettingsPage } from "./scenes-account"
import { Detail, Overview, Projects, SearchPage } from "./scenes-core"
import { Checkout, Login, Result, Welcome } from "./scenes-flow"
import { PersonAvatar, StatusBar, type ContentProps, type FrameProps, type Overlay } from "./types"

export type { FrameProps }

export function AppFrame(props: FrameProps) {
  const { platform, scene, previewState, person, unread, navigate } = props
  const ios = platform === "ios"
  const signedOut = scene === "welcome" || scene === "login"
  const [container, attach] = useState<HTMLDivElement | null>(null)
  const [overlay, setOverlay] = useState<Overlay | null>(null)
  const [overlayOpen, setOverlayOpen] = useState(false)
  const scrollArea = useRef<HTMLDivElement>(null)
  const { compact, onScroll, reset } = useTabBarScroll()
  useEffect(() => {
    scrollArea.current?.scrollTo(0, 0)
    reset()
    setOverlayOpen(false)
  }, [scene, previewState, reset])
  const showOverlay = (next: Overlay) => { setOverlay(next); setOverlayOpen(true) }
  const closeOverlay = () => setOverlayOpen(false)
  const go = (next: Scene) => { closeOverlay(); navigate(next) }
  const activeSection = navParents[scene] ?? scene
  const mobileSection = activeSection === "checkout" ? "settings" : activeSection
  const activeTab = iosNav.find((item) => item.id === mobileSection)?.id
  const isIosRootTab = iosNav.some((item) => item.id === scene)
  const iosBackTarget: Scene = scene === "detail" || scene === "create"
    ? "projects"
    : scene === "profile" || scene === "checkout"
      ? "settings"
      : scene === "result"
        ? "checkout"
        : "overview"
  const info = scenes.find((item) => item.id === scene)!

  return <section className={`frame-unit ${ios ? "ios-unit" : "h5-unit"}`} aria-label={ios ? "iOS App 预览" : "桌面 H5 预览"}>
    <div className="device-caption"><span className="device-icon">{ios ? <span className="mini-phone" /> : <span className="mini-desktop" />}</span><strong>{ios ? "iOS App" : "桌面 H5"}</strong>{!ios && <span className="h5-scroll-hint">左右滑动查看</span>}<span>{ios ? "iPhone 模拟" : "Browser 模拟"}</span></div>
    <div className={`device-frame ${ios ? "phone-frame" : "desktop-frame"}`}>
      {!ios && <div className="browser-chrome"><span className="chrome-dots"><i /><i /><i /></span><span className="address"><LockKeyhole size={10} /> forma.local{info.path}</span><span className="chrome-spacer" /></div>}
      <div className={`app-viewport ${ios ? "app-ios" : "app-desktop"} ${signedOut ? "signed-out" : ""}`} ref={attach}>
        {ios && <StatusBar />}
        {!ios && !signedOut && <header className="product-header">
          <div className="app-topbar">
            <button className="wordmark" onClick={() => go("overview")}><Mark small />forma<span>.</span></button>
            <span className="topbar-divider" />
            <button className="app-space" onClick={() => showOverlay({ title: "切换工作空间", description: "选择你想查看的空间。", content: <Button onClick={closeOverlay}><Check size={15} />设计工作室</Button> })}>设计工作室 <ChevronDown size={12} /></button>
            <div className="app-top-right">
              <button className="app-search" onClick={() => go("search")}><Search size={14} />搜索项目</button>
              <IconButton label="消息中心" onClick={() => go("inbox")}><Bell size={17} />{unread.length > 0 && <i className="unread-dot" />}</IconButton>
              <button className="avatar-button" onClick={() => go("profile")} aria-label="个人资料"><PersonAvatar person={person} /></button>
            </div>
          </div>
          <nav className="product-topnav" aria-label="桌面 H5 主导航">
            {desktopNav.map(({ id, title, icon: Icon }) =>
              <button type="button" key={id} onClick={() => go(id)} aria-current={activeSection === id ? "page" : undefined}>
                <Icon size={15} />{title}{id === "inbox" && unread.length > 0 && <small>{unread.length}</small>}
              </button>)}
          </nav>
        </header>}
        <div className="app-main" ref={scrollArea} onScroll={ios && !signedOut ? onScroll : undefined}>
          {ios && !signedOut && <div className="mobile-topbar">
            {scene === "overview"
              ? <button className="wordmark" onClick={() => go("overview")}><Mark small />forma<span>.</span></button>
              : isIosRootTab
                ? <span aria-hidden="true" />
                : <IconButton label="返回" onClick={() => go(iosBackTarget)}><ArrowLeft size={20} /></IconButton>}
            <div><IconButton label="全局搜索" onClick={() => go("search")}><Search size={18} /></IconButton>
            <button className="avatar-button" aria-label="个人资料" onClick={() => go("profile")}><PersonAvatar person={person} /></button></div>
          </div>}
          <div key={`${scene}-${previewState}`} className="scene-body">
            {previewState === "default" ? <SceneContent {...props} navigate={go} showOverlay={showOverlay} closeOverlay={closeOverlay} /> :
              <StateSample state={previewState} onAction={() => {
                props.clearState()
                if (previewState === "empty") go("create")
                if (previewState === "forbidden") go("overview")
              }} />}
          </div>
        </div>
        {ios && !signedOut && <GlassTabBar items={iosNav} activeId={activeTab} onSelect={go} compact={compact} unreadId={unread.length > 0 ? "inbox" : undefined} />}
        {ios && <div className="home-indicator" aria-hidden />}
        <PreviewDialog open={overlayOpen && !!overlay} onClose={closeOverlay} title={overlay?.title ?? ""} description={overlay?.description ?? ""} platform={platform} container={container}>{overlay?.content ?? <Button onClick={closeOverlay}>完成</Button>}</PreviewDialog>
      </div>
    </div>
  </section>
}

function SceneContent(props: ContentProps) {
  switch (props.scene) {
    case "overview": return <Overview {...props} />
    case "projects": return <Projects {...props} />
    case "detail": return <Detail {...props} />
    case "search": return <SearchPage {...props} />
    case "create": return <ProjectForm {...props} />
    case "inbox": return <Inbox {...props} />
    case "settings": return <SettingsPage {...props} />
    case "profile": return <Profile {...props} />
    case "welcome": return <Welcome {...props} />
    case "login": return <Login {...props} />
    case "checkout": return <Checkout {...props} />
    case "result": return <Result {...props} />
  }
}
