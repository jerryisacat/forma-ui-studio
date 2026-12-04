import { BatteryFull, LockKeyhole, Signal, Wifi } from "lucide-react"

export function StatusBar() {
  return <div className="phone-status" aria-hidden="true"><strong>9:41</strong><span className="camera-island" /><span className="status-icons"><Signal size={12} fill="currentColor" /><Wifi size={13} /><BatteryFull size={16} /></span></div>
}

export function BrowserChrome({ path, domain = "forma.local" }: { path: string; domain?: string }) {
  return <div className="browser-chrome"><span className="chrome-dots"><i /><i /><i /></span><span className="address"><LockKeyhole size={10} /> {domain}{path}</span><span className="chrome-spacer" /></div>
}

export function DeviceCaption({ ios }: { ios: boolean }) {
  return <div className="device-caption">
    <span className="device-icon">{ios ? <span className="mini-phone" /> : <span className="mini-desktop" />}</span>
    <strong>{ios ? "iOS App" : "桌面 H5"}</strong>
    {!ios && <span className="h5-scroll-hint">左右滑动查看</span>}
    <span>{ios ? "iPhone 模拟" : "Browser 模拟"}</span>
  </div>
}
