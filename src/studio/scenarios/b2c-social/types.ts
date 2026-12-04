import type { ReactNode } from "react"
import type { BackdropStyle, ThemeId } from "@/design-system/tokens/themes"
import type { Platform, PreviewState } from "@/studio/studio-nav"
import type { ActivityItem, ArtVariant, ChatThread, SocialPost, SocialUser } from "./fixtures"
import type { SocialScene } from "./manifest"

export type SocialOverlay = { title: string; description: string; content: ReactNode }

export type SocialPreferences = {
  dmPolicy: "everyone" | "following" | "mutual"
  personalized: boolean
  showOnline: boolean
}

export type SocialFrameProps = {
  platform: Platform
  scene: SocialScene
  previewState: PreviewState
  users: SocialUser[]
  posts: SocialPost[]
  selectedPostId: string
  likedIds: string[]
  bookmarkedIds: string[]
  followingIds: string[]
  activities: ActivityItem[]
  threads: ChatThread[]
  activeThreadId: string
  profileView: "me" | "other"
  setProfileView: (next: "me" | "other") => void
  navigate: (scene: SocialScene) => void
  openPost: (postId: string) => void
  toggleLike: (postId: string) => void
  toggleBookmark: (postId: string) => void
  toggleFollow: (userId: string) => void
  addComment: (postId: string, text: string) => void
  toggleCommentLike: (postId: string, commentId: string) => void
  createPost: (payload: {
    text: string
    tags: string[]
    visibility: SocialPost["visibility"]
    media: { variant: ArtVariant; caption: string }[]
    location?: string
  }) => void
  markAllActivitiesRead: () => void
  openThread: (threadId: string) => void
  sendMessage: (threadId: string, text: string) => void
  startChatWith: (userId: string) => void
  saveProfile: (draft: { name: string; bio: string; location: string }) => void
  socialPrefs: SocialPreferences
  setSocialPref: <K extends keyof SocialPreferences>(key: K, value: SocialPreferences[K]) => void
  clearState: () => void
  notify: (message: string) => void
  dark: boolean
  setDark: (next: boolean) => void
  palette: ThemeId
  setPalette: (next: ThemeId) => void
  backdrop: BackdropStyle
  setBackdrop: (next: BackdropStyle) => void
}

export type SocialContentProps = SocialFrameProps & {
  showOverlay: (overlay: SocialOverlay) => void
  closeOverlay: () => void
}
