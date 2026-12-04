import { Fragment, useRef, useState } from "react"
import {
  Check, ChevronLeft, ChevronRight, Flame, Heart, Link2, MapPin,
  Plus, Search, Send, Sparkles, TrendingUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { IconButton } from "@/design-system/patterns/brand"
import { GlassComposer, ReactionBar, type GlassComposerHandle } from "@/design-system/patterns/social-kit"
import { currentUserId, exploreCategories, moments, trendingTopics, type SocialPost } from "./fixtures"
import { EditorialMedia, SocialAvatar } from "./SocialArt"
import type { SocialContentProps } from "./types"

export function FeedScene(props: SocialContentProps) {
  const { users, posts, likedIds, bookmarkedIds, followingIds, openPost, toggleLike, toggleBookmark, toggleFollow, navigate, showOverlay, closeOverlay, notify, platform } = props
  const [tab, setTab] = useState<"recommend" | "following">("recommend")
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const byId = (id: string) => users.find((u) => u.id === id) ?? users[0]

  const suggestedCreators = users.filter((u) => u.id !== currentUserId)

  const visiblePosts = posts.filter((post) => {
    const matchTab = tab === "recommend" || post.authorId === currentUserId || followingIds.includes(post.authorId)
    const matchTag = !activeTag || post.tags.includes(activeTag)
    return matchTab && matchTag
  })

  function openShare(post: SocialPost) {
    const author = byId(post.authorId)
    showOverlay({
      title: "分享这条动态",
      description: `来自 ${author.name} · ${post.tags[0] ?? "Luma 轻圈"}`,
      content: <div className="social-share-sheet">
        <div className="social-share-actions">
          <Button variant="outline" size="sm" onClick={() => { closeOverlay(); notify("动态链接已复制") }}><Link2 size={14} />复制链接</Button>
          <Button variant="outline" size="sm" onClick={() => { closeOverlay(); navigate("messages"); notify("已选择发送给轻圈好友") }}><Send size={14} />发给好友</Button>
        </div>
        <Button onClick={() => { closeOverlay(); notify("已生成轻圈分享卡片") }}><Sparkles size={14} />生成氛围长图卡片</Button>
      </div>,
    })
  }

  return <div className="social-feed-stack">
    <div className="social-feed-header">
      <div className="social-segmented" role="tablist" aria-label="动态流切换">
        <button type="button" role="tab" aria-selected={tab === "recommend"} onClick={() => setTab("recommend")}>推荐</button>
        <button type="button" role="tab" aria-selected={tab === "following"} onClick={() => setTab("following")}>关注</button>
      </div>
      {platform === "desktop" && <Button size="sm" onClick={() => navigate("compose")}><Plus size={14} />发动态</Button>}
    </div>

    <section className="moments-strip" aria-label="此刻瞬间">
      {moments.map((moment) => {
        const user = byId(moment.userId)
        return <button
          key={moment.id}
          type="button"
          className="moment-pill"
          onClick={() => showOverlay({
            title: `${user.name} · ${moment.status}`,
            description: `${user.handle} · ${moment.time}`,
            content: <div className="moment-dialog-body">
              <EditorialMedia variant={moment.art} caption={moment.status} compact />
              <p>{moment.note}</p>
              <Button size="sm" onClick={() => { closeOverlay(); notify(`已回应 ${user.name} 的此刻瞬间`) }}><Heart size={14} />轻点回应</Button>
            </div>,
          })}
        >
          <SocialAvatar user={user} size="md" ring />
          <span>{user.name}</span>
          <small>{moment.status}</small>
        </button>
      })}
    </section>

    {activeTag && <div className="active-tag-bar">
      <span>正在看话题 <strong>{activeTag}</strong></span>
      <button type="button" onClick={() => setActiveTag(null)}>清除筛选</button>
    </div>}

    <div className="social-post-list">
      {visiblePosts.map((post, postIndex) => {
        const author = byId(post.authorId)
        const liked = likedIds.includes(post.id)
        const bookmarked = bookmarkedIds.includes(post.id)
        const following = followingIds.includes(author.id)
        const isMe = author.id === currentUserId
        return <Fragment key={post.id}>
          <article className="social-card">
            <header className="social-card-head">
              <button type="button" className="social-author" onClick={() => { props.setProfileView(isMe ? "me" : "other"); navigate("profile") }}>
                <SocialAvatar user={author} size="sm" />
                <span><strong>{author.name}</strong><small>{post.time}{post.location ? ` · ${post.location}` : ""}</small></span>
              </button>
              {!isMe && <button type="button" className={`follow-pill ${following ? "is-following" : ""}`} onClick={() => toggleFollow(author.id)}>
                {following ? <><Check size={12} />已关注</> : "+ 关注"}
              </button>}
            </header>

            <button type="button" className="social-card-copy" onClick={() => openPost(post.id)}>
              <p>{post.text}</p>
            </button>

            {post.tags.length > 0 && <div className="social-tag-row">
              {post.tags.map((tag) => <button key={tag} type="button" className={`topic-chip ${activeTag === tag ? "is-active" : ""}`} onClick={() => setActiveTag(activeTag === tag ? null : tag)}>{tag}</button>)}
            </div>}

            {post.media.length > 0 && <button type="button" className={`social-media-grid count-${Math.min(post.media.length, 3)}`} onClick={() => openPost(post.id)} aria-label="查看动态详情">
              {post.media.slice(0, 3).map((item, idx) => <EditorialMedia key={`${post.id}-${idx}`} variant={item.variant} caption={item.caption} compact={post.media.length > 1} hideCaption={post.media.length === 3 && idx > 0} />)}
            </button>}

            <footer>
              <ReactionBar
                likes={post.likes + (liked ? 1 : 0)}
                liked={liked}
                comments={post.comments.length}
                bookmarks={post.bookmarks + (bookmarked ? 1 : 0)}
                bookmarked={bookmarked}
                shares={post.shares}
                onLike={() => toggleLike(post.id)}
                onComment={() => openPost(post.id)}
                onBookmark={() => toggleBookmark(post.id)}
                onShare={() => openShare(post)}
              />
            </footer>
          </article>

          {!activeTag && postIndex === 0 && <section className="social-panel-card feed-insert-card" aria-label="热议话题">
            <div className="social-section-head">
              <h3><TrendingUp size={14} />热议话题</h3>
              <button type="button" className="insert-more-link" onClick={() => navigate("explore")}>更多发现</button>
            </div>
            <div className="inline-topics-grid">
              {trendingTopics.map((topic, idx) => <button key={topic.tag} type="button" className="inline-topic-tile" onClick={() => setActiveTag(topic.tag)}>
                <div className="inline-topic-top">
                  <span className="trend-rank">{idx + 1}</span>
                  <span className="trend-heat"><Flame size={11} />{topic.count}</span>
                </div>
                <strong>{topic.tag}</strong>
                <small>{topic.category}</small>
              </button>)}
            </div>
          </section>}

          {!activeTag && postIndex === 1 && <section className="social-panel-card feed-insert-card" aria-label="值得关注">
            <div className="social-section-head">
              <h3>值得关注</h3>
              <button type="button" className="insert-more-link" onClick={() => navigate("explore")}>全部创作者</button>
            </div>
            <div className="inline-creators-rail">
              {suggestedCreators.map((creator) => {
                const isFollowingCreator = followingIds.includes(creator.id)
                return <div className="inline-creator-card" key={creator.id}>
                  <SocialAvatar user={creator} size="sm" />
                  <div className="inline-creator-meta">
                    <strong>{creator.name}</strong>
                    <small>{creator.tag}</small>
                  </div>
                  <button type="button" className={`follow-pill ${isFollowingCreator ? "is-following" : ""}`} onClick={() => toggleFollow(creator.id)}>
                    {isFollowingCreator ? <><Check size={12} />已关注</> : "+ 关注"}
                  </button>
                </div>
              })}
            </div>
          </section>}
        </Fragment>
      })}

      {visiblePosts.length === 0 && <div className="social-empty-inline">
        <strong>还没有符合条件的动态</strong>
        <p>去关注几位喜欢的创作者，或发布你的第一条光影记录吧。</p>
        <Button size="sm" onClick={() => { setTab("recommend"); setActiveTag(null) }}>回到推荐流</Button>
      </div>}
    </div>
  </div>
}

export function PostDetailScene(props: SocialContentProps) {
  const { users, posts, selectedPostId, likedIds, bookmarkedIds, followingIds, toggleLike, toggleBookmark, toggleFollow, addComment, toggleCommentLike, navigate, notify } = props
  const post = posts.find((item) => item.id === selectedPostId) ?? posts[0]
  const author = users.find((u) => u.id === post.authorId) ?? users[0]
  const byId = (id: string) => users.find((u) => u.id === id) ?? users[0]
  const [slide, setSlide] = useState(0)
  const composerRef = useRef<GlassComposerHandle>(null)

  const safeSlide = Math.min(slide, Math.max(post.media.length - 1, 0))
  const liked = likedIds.includes(post.id)
  const bookmarked = bookmarkedIds.includes(post.id)
  const following = followingIds.includes(author.id)
  const isMe = author.id === currentUserId

  return <div className="social-detail-stack">
    <article className="social-card is-detail">
      <header className="social-card-head">
        <button type="button" className="social-author" onClick={() => { props.setProfileView(isMe ? "me" : "other"); navigate("profile") }}>
          <SocialAvatar user={author} size="sm" />
          <span><strong>{author.name}</strong><small>{author.handle} · {post.time}</small></span>
        </button>
        {!isMe && <button type="button" className={`follow-pill ${following ? "is-following" : ""}`} onClick={() => toggleFollow(author.id)}>
          {following ? <><Check size={12} />已关注</> : "+ 关注"}
        </button>}
      </header>

      {post.media.length > 0 && <div className="detail-gallery">
        <EditorialMedia variant={post.media[safeSlide].variant} caption={post.media[safeSlide].caption} />
        {post.media.length > 1 && <>
          <div className="gallery-controls">
            <IconButton label="上一张" onClick={() => setSlide((safeSlide - 1 + post.media.length) % post.media.length)}><ChevronLeft size={16} /></IconButton>
            <IconButton label="下一张" onClick={() => setSlide((safeSlide + 1) % post.media.length)}><ChevronRight size={16} /></IconButton>
          </div>
          <span className="gallery-counter">{safeSlide + 1} / {post.media.length}</span>
          <div className="gallery-dots" aria-hidden="true">
            {post.media.map((_, idx) => <i key={idx} className={idx === safeSlide ? "is-active" : ""} />)}
          </div>
        </>}
      </div>}

      <p className="detail-copy">{post.text}</p>

      <div className="detail-meta-row">
        {post.location && <span className="location-chip"><MapPin size={12} />{post.location}</span>}
        {post.tags.map((tag) => <span key={tag} className="topic-chip">{tag}</span>)}
      </div>

      <footer>
        <ReactionBar
          bordered
          likes={post.likes + (liked ? 1 : 0)}
          liked={liked}
          comments={post.comments.length}
          bookmarks={post.bookmarks + (bookmarked ? 1 : 0)}
          bookmarked={bookmarked}
          shares={post.shares}
          onLike={() => toggleLike(post.id)}
          onComment={() => composerRef.current?.focus()}
          onBookmark={() => toggleBookmark(post.id)}
          onShare={() => notify("已复制动态分享链接")}
        />
      </footer>
    </article>

    <section className="comments-panel">
      <div className="comments-head">
        <h3>评论区 <span>{post.comments.length}</span></h3>
        <small>按热度排序</small>
      </div>
      <div className="comments-list">
        {post.comments.map((comment) => {
          const commenter = byId(comment.authorId)
          return <div className={`comment-row ${comment.replyTo ? "is-reply" : ""}`} key={comment.id}>
            <SocialAvatar user={commenter} size="xs" />
            <div className="comment-body">
              <div className="comment-meta"><strong>{commenter.name}</strong><span>{comment.time}</span></div>
              <p>{comment.replyTo && <em>回复 @{comment.replyTo} </em>}{comment.text}</p>
            </div>
            <button type="button" className={`comment-like ${comment.liked ? "is-liked" : ""}`} onClick={() => toggleCommentLike(post.id, comment.id)}>
              <Heart size={12} fill={comment.liked ? "currentColor" : "none"} /><span>{comment.likes}</span>
            </button>
          </div>
        })}
        {post.comments.length === 0 && <p className="comments-empty">还没有评论，来说第一句吧。</p>}
      </div>

      <GlassComposer
        ref={composerRef}
        variant="expandable"
        placeholder="写下你的想法…"
        expandedPlaceholder="写下你的想法，回车或点击发送…"
        onSend={(text) => addComment(post.id, text)}
      />
    </section>
  </div>
}

export function ExploreScene(props: SocialContentProps) {
  const { users, posts, likedIds, followingIds, openPost, toggleFollow } = props
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string>("全部")
  const byId = (id: string) => users.find((u) => u.id === id) ?? users[0]

  const filtered = posts.filter((post) => {
    const matchCategory = category === "全部" || post.category === category
    const q = query.trim().toLowerCase()
    const author = byId(post.authorId)
    const matchQuery = !q || post.text.toLowerCase().includes(q) || post.tags.some((t) => t.toLowerCase().includes(q)) || author.name.toLowerCase().includes(q)
    return matchCategory && matchQuery
  })

  const creators = users.filter((user) => user.id !== currentUserId)

  return <div className="social-explore-stack">
    <div className="explore-search-wrap">
      <Search size={15} />
      <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索话题、动态或创作者…" aria-label="发现搜索" />
    </div>

    <div className="explore-cats" role="tablist" aria-label="内容分类">
      {exploreCategories.map((item) => <button key={item} type="button" role="tab" aria-selected={category === item} onClick={() => setCategory(item)}>{item}</button>)}
    </div>

    <section className="social-panel-card">
      <div className="social-section-head"><h3><TrendingUp size={15} />今日趋势话题</h3><span>实时更新</span></div>
      <div className="trend-list">
        {trendingTopics.map((topic, index) => <button key={topic.tag} type="button" className="trend-row" onClick={() => { setCategory(topic.category); setQuery("") }}>
          <span className="trend-rank">{index + 1}</span>
          <div><strong>{topic.tag}</strong><small>{topic.category}</small></div>
          <span className="trend-heat"><Flame size={12} />{topic.count}</span>
        </button>)}
      </div>
    </section>

    <section className="social-panel-card">
      <div className="social-section-head"><h3>推荐创作者</h3><span>同好精选</span></div>
      <div className="creator-rail">
        {creators.map((creator) => {
          const following = followingIds.includes(creator.id)
          return <div className="creator-card" key={creator.id}>
            <SocialAvatar user={creator} size="md" />
            <strong>{creator.name}</strong>
            <small>{creator.tag}</small>
            <button type="button" className={`follow-pill ${following ? "is-following" : ""}`} onClick={() => toggleFollow(creator.id)}>
              {following ? "已关注" : "+ 关注"}
            </button>
          </div>
        })}
      </div>
    </section>

    <section className="explore-masonry-wrap">
      <div className="social-section-head"><h3>双列精选探索</h3><span>{filtered.length} 条内容</span></div>
      <div className="explore-grid">
        {filtered.map((post) => {
          const author = byId(post.authorId)
          const liked = likedIds.includes(post.id)
          return <button key={post.id} type="button" className="explore-card" onClick={() => openPost(post.id)}>
            <EditorialMedia variant={post.media[0]?.variant ?? "sunrise"} caption={post.category} compact hideCaption />
            <div className="explore-card-body">
              <p>{post.text}</p>
              <div className="explore-card-foot">
                <span className="explore-author"><SocialAvatar user={author} size="xs" />{author.name}</span>
                <span className={`explore-likes ${liked ? "is-liked" : ""}`}><Heart size={11} fill={liked ? "currentColor" : "none"} />{post.likes + (liked ? 1 : 0)}</span>
              </div>
            </div>
          </button>
        })}
      </div>
      {filtered.length === 0 && <div className="social-empty-inline">
        <strong>没有找到相关内容</strong>
        <p>试试更换关键词，或切换回全部分类浏览。</p>
        <Button size="sm" variant="outline" onClick={() => { setQuery(""); setCategory("全部") }}>重置筛选</Button>
      </div>}
    </section>
  </div>
}
