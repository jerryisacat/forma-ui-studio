import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Bell, Flame, PenSquare, Plus, Settings, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/design-system/patterns/brand"
import { GlassTabBar, useTabBarScroll } from "@/design-system/patterns/glass-tab-bar"
import { PreviewDialog } from "@/design-system/patterns/preview-dialog"
import { StateSample } from "@/design-system/patterns/state-sample"
import { BrowserChrome, DeviceCaption, StatusBar } from "@/studio/frames/DeviceChrome"
import { currentUserId, trendingTopics } from "./fixtures"
import { socialDesktopNav, socialIosNav, socialNavParents, socialScenes, type SocialScene } from "./manifest"
import { ExploreScene, FeedScene, PostDetailScene } from "./scenes-feed"
import { ActivityScene, ComposeScene, MessagesScene } from "./scenes-interact"
import { ProfileScene, SocialSettingsScene } from "./scenes-space"
import { LumaMark, SocialAvatar } from "./SocialArt"
import type { SocialContentProps, SocialFrameProps, SocialOverlay } from "./types"

export type { SocialFrameProps }

export function SocialFrame(props: SocialFrameProps) {
  const { platform, scene, previewState, users, activities, threads, followingIds, toggleFollow, navigate } = props
  const ios = platform === "ios"
  const [container, attach] = useState<HTMLDivElement | null>(null)
  const [overlay, setOverlay] = useState<SocialOverlay | null>(null)
  const [overlayOpen, setOverlayOpen] = useState(false)
  const scrollArea = useRef<HTMLDivElement>(null)
  const { compact, onScroll, reset } = useTabBarScroll()

  useEffect(() => {
    scrollArea.current?.scrollTo(0, 0)
    reset()
    setOverlayOpen(false)
  }, [scene, previewState, reset])

  const showOverlay = (next: SocialOverlay) => { setOverlay(next); setOverlayOpen(true) }
  const closeOverlay = () => setOverlayOpen(false)
  const go = (next: SocialScene) => { closeOverlay(); navigate(next) }

  const activeSection = socialNavParents[scene] ?? scene
  const activeTab = socialIosNav.find((item) => item.id === activeSection)?.id
  const isIosRootTab = socialIosNav.some((item) => item.id === scene)
  const iosBackTarget: SocialScene = scene === "settings" ? "profile" : "feed"
  const info = socialScenes.find((item) => item.id === scene)!

  const unreadActivities = activities.filter((a) => a.unread).length
  const unreadMessages = threads.reduce((sum, t) => sum + t.unread, 0)
  const showRightRail = !ios && (scene === "feed" || scene === "post" || scene === "compose" || scene === "activity")
  const suggestedCreators = users.filter((u) => u.id !== currentUserId).slice(0, 3)

  return <section className={`frame-unit ${ios ? "ios-unit" : "h5-unit"} social-frame-unit`} data-profile="b2c" aria-label={ios ? "iOS App 预览" : "桌面 H5 预览"}>
    <DeviceCaption ios={ios} />
    <div className={`device-frame ${ios ? "phone-frame" : "desktop-frame"}`}>
      {!ios && <BrowserChrome domain="luma.social" path={info.path} />}
      <div className={`app-viewport social-viewport ${ios ? "app-ios" : "app-desktop"}`} ref={attach}>
        {ios && <StatusBar />}

        {!ios ? <div className={`social-desktop-layout ${showRightRail ? "has-right-rail" : "is-wide-main"}`}>
          <aside className="social-left-rail" aria-label="Luma 轻圈桌面导航">
            <button type="button" className="luma-wordmark" onClick={() => go("feed")}>
              <LumaMark /><span>luma<i>.</i></span>
            </button>
            <nav className="social-rail-nav">
              {socialDesktopNav.map(({ id, title, icon: Icon }) => {
                const badge = id === "activity" ? unreadActivities : id === "messages" ? unreadMessages : 0
                const isActive = scene === id || (scene === "post" && id === "feed")
                return <button key={id} type="button" onClick={() => go(id)} aria-current={isActive ? "page" : undefined}>
                  <Icon size={15} />
                  <span>{title}</span>
                  {badge > 0 && <small>{badge}</small>}
                </button>
              })}
            </nav>
            <Button size="sm" className="rail-compose-btn" onClick={() => go("compose")}>
              <PenSquare size={13} />发动态
            </Button>
          </aside>

          <div className="app-main social-main" ref={scrollArea}>
            <div key={`${scene}-${previewState}`} className="social-scene-body">
              {previewState === "default"
                ? <SocialSceneContent {...props} navigate={go} showOverlay={showOverlay} closeOverlay={closeOverlay} />
                : <StateSample state={previewState} onAction={() => {
                    props.clearState()
                    if (previewState === "empty") go("compose")
                    if (previewState === "forbidden") go("feed")
                  }} />}
            </div>
          </div>

          {showRightRail && <aside className="social-right-rail" aria-label="趋势与推荐关注">
            <div className="rail-card">
              <h4><TrendingUp size={13} />热议话题</h4>
              <div className="rail-topics">
                {trendingTopics.map((topic) => <button key={topic.tag} type="button" onClick={() => go("explore")}>
                  <strong>{topic.tag}</strong>
                  <span><Flame size={10} />{topic.count}</span>
                </button>)}
              </div>
            </div>
            <div className="rail-card">
              <h4>值得关注</h4>
              <div className="rail-creators">
                {suggestedCreators.map((creator) => {
                  const following = followingIds.includes(creator.id)
                  return <div className="rail-creator-row" key={creator.id}>
                    <SocialAvatar user={creator} size="xs" />
                    <div><strong>{creator.name}</strong><small>{creator.tag}</small></div>
                    <button type="button" className={`mini-follow ${following ? "is-following" : ""}`} onClick={() => toggleFollow(creator.id)}>
                      {following ? "已关注" : "关注"}
                    </button>
                  </div>
                })}
              </div>
            </div>
          </aside>}
        </div> : <>
          <div className="app-main social-main" ref={scrollArea} onScroll={onScroll}>
            <div className="mobile-topbar social-mobile-topbar">
              {scene === "feed"
                ? <button type="button" className="luma-wordmark is-compact" onClick={() => go("feed")}><LumaMark small /><span>luma<i>.</i></span></button>
                : isIosRootTab
                  ? <strong className="social-mobile-title">{info.title}</strong>
                  : <div className="social-mobile-back">
                      <IconButton label="返回" onClick={() => go(iosBackTarget)}><ArrowLeft size={19} /></IconButton>
                      <strong>{info.title}</strong>
                    </div>}
              <div className="social-mobile-actions">
                {scene !== "activity" && <IconButton label="互动通知" onClick={() => go("activity")}>
                  <Bell size={17} />{unreadActivities > 0 && <i className="unread-dot" />}
                </IconButton>}
                {scene === "profile"
                  ? <IconButton label="偏好设置" onClick={() => go("settings")}><Settings size={17} /></IconButton>
                  : scene !== "compose" && <button type="button" className="ios-compose-pill" aria-label="发布动态" onClick={() => go("compose")}><Plus size={14} /></button>}
              </div>
            </div>

            <div key={`${scene}-${previewState}`} className="social-scene-body">
              {previewState === "default"
                ? <SocialSceneContent {...props} navigate={go} showOverlay={showOverlay} closeOverlay={closeOverlay} />
                : <StateSample state={previewState} onAction={() => {
                    props.clearState()
                    if (previewState === "empty") go("compose")
                    if (previewState === "forbidden") go("feed")
                  }} />}
            </div>
          </div>

          <GlassTabBar
            items={socialIosNav}
            activeId={activeTab}
            onSelect={go}
            compact={compact}
            unreadId={unreadMessages > 0 ? "messages" : undefined}
          />
          <div className="home-indicator" aria-hidden />
        </>}

        <PreviewDialog
          open={overlayOpen && !!overlay}
          onClose={closeOverlay}
          title={overlay?.title ?? ""}
          description={overlay?.description ?? ""}
          platform={platform}
          container={container}
        >
          {overlay?.content ?? <Button onClick={closeOverlay}>完成</Button>}
        </PreviewDialog>
      </div>
    </div>
  </section>
}

function SocialSceneContent(props: SocialContentProps) {
  switch (props.scene) {
    case "feed": return <FeedScene {...props} />
    case "post": return <PostDetailScene {...props} />
    case "explore": return <ExploreScene {...props} />
    case "compose": return <ComposeScene {...props} />
    case "activity": return <ActivityScene {...props} />
    case "messages": return <MessagesScene {...props} />
    case "profile": return <ProfileScene {...props} />
    case "settings": return <SocialSettingsScene {...props} />
  }
}
