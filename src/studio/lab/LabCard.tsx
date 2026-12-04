import type { ReactNode } from "react"

export function LabCard({ title, note, children, className = "" }: { title: string; note?: string; children: ReactNode; className?: string }) {
  return <section className={`lab-card ${className}`}><div className="lab-section-heading"><h2>{title}</h2>{note && <p>{note}</p>}</div>{children}</section>
}
