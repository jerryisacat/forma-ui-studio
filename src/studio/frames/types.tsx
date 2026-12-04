import type { ReactNode } from "react"
import { BatteryFull, Signal, Wifi } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { BackdropStyle, ThemeId } from "@/design-system/tokens/themes"
import type { Platform, PreviewState, Project, Scene } from "@/studio/mock/fixtures"

export type Person = { name: string; email: string; bio: string; image?: string }
export type Overlay = { title: string; description: string; content?: ReactNode }

export type FrameProps = {
  platform: Platform
  scene: Scene
  previewState: PreviewState
  projects: Project[]
  selectedProject?: Project
  openProject: (id: string) => void
  createProject: (title: string, description: string, priority: string) => void
  archiveProject: (id: string) => void
  setTask: (projectId: string, task: string, done: boolean) => void
  navigate: (scene: Scene) => void
  clearState: () => void
  unread: string[]
  markRead: (id?: string) => void
  person: Person
  savePerson: (person: Person) => void
  preferences: { email: boolean; push: boolean }
  setPreference: (key: "email" | "push", value: boolean) => void
  notify: (message: string) => void
  dark: boolean
  setDark: (value: boolean) => void
  palette: ThemeId
  setPalette: (value: ThemeId) => void
  backdrop: BackdropStyle
  setBackdrop: (value: BackdropStyle) => void
  annual: boolean
  setAnnual: (value: boolean) => void
}

export type ContentProps = FrameProps & {
  showOverlay: (overlay: Overlay) => void
  closeOverlay: () => void
}

export function PersonAvatar({ person }: { person: Person }) {
  return <Avatar className="user-avatar">{person.image && <AvatarImage src={person.image} alt="" />}<AvatarFallback>{person.name.slice(0, 1) || "F"}</AvatarFallback></Avatar>
}

export function PageHead({ title, note, action }: { title: string; note?: string; action?: ReactNode }) {
  return <div className="app-page-head"><div><h2>{title}</h2>{note && <p>{note}</p>}</div>{action}</div>
}

export function StatusBar() {
  return <div className="phone-status" aria-hidden="true"><strong>9:41</strong><span className="camera-island" /><span className="status-icons"><Signal size={12} fill="currentColor" /><Wifi size={13} /><BatteryFull size={16} /></span></div>
}
