import { CircleAlert, FolderOpen, LockKeyhole, WifiOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

export type FeedbackState = "loading" | "empty" | "error" | "offline" | "forbidden"

const errorCopies = {
  empty: { icon: FolderOpen, title: "这里还没有内容", text: "新建一个项目后，就能在这里看到进度。", action: "新建项目" },
  error: { icon: CircleAlert, title: "内容加载失败", text: "暂时无法获取数据，请稍后重试。", action: "重新加载" },
  offline: { icon: WifiOff, title: "当前处于离线状态", text: "联网后即可恢复同步并继续操作。", action: "重试连接" },
  forbidden: { icon: LockKeyhole, title: "你没有访问权限", text: "请联系空间管理员获取权限。", action: "返回首页" },
} as const

export function StateSample({ state, onAction }: { state: FeedbackState; onAction: () => void }) {
  if (state === "loading") return <div className="skeleton-sample" role="status" aria-label="正在加载">
    <Skeleton className="skeleton-title" /><Skeleton className="skeleton-subtitle" /><Skeleton className="skeleton-hero" />
    {["one", "two", "three"].map((key) => <div className="skeleton-row" key={key}><Skeleton /><Skeleton /></div>)}
  </div>
  const copy = errorCopies[state]
  const Icon = copy.icon
  return <div className="empty-sample">
    <span className={`empty-icon state-${state}`}><Icon size={26} /></span>
    <h2>{copy.title}</h2><p>{copy.text}</p><Button onClick={onAction}>{copy.action}</Button>
  </div>
}
