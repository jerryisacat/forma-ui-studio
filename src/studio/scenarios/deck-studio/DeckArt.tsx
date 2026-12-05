export type DeckArtVariant = "architecture" | "editorial" | "palette" | "chart"

/**
 * Pure vector SVG illustrations bound to Forma UI CSS tokens
 * (automatically adapts to blue/mocha/iris palettes and light/dark modes).
 */
export function DeckArtwork({
  variant,
  className,
}: {
  variant: DeckArtVariant
  className?: string
}) {
  if (variant === "architecture") {
    return (
      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="设计系统三层架构示意图"
      >
        <defs>
          <linearGradient id="deck-arch-bg" x1="0" y1="0" x2="640" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--muted)" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#deck-arch-bg)" />
        <circle cx="540" cy="70" r="110" fill="var(--primary)" fillOpacity="0.12" />
        <circle cx="110" cy="300" r="120" fill="var(--brand-accent)" fillOpacity="0.22" />

        {/* Three layered translucent glass slabs */}
        <rect x="68" y="62" width="504" height="68" rx="18" fill="var(--card)" fillOpacity="0.88" stroke="var(--border)" strokeWidth="1.5" />
        <rect x="92" y="84" width="124" height="24" rx="12" fill="var(--primary)" fillOpacity="0.16" />
        <circle cx="108" cy="96" r="5" fill="var(--primary)" />
        <rect x="122" y="92" width="76" height="8" rx="4" fill="var(--primary)" fillOpacity="0.72" />
        <rect x="242" y="86" width="136" height="10" rx="5" fill="var(--foreground)" fillOpacity="0.2" />
        <rect x="242" y="102" width="210" height="7" rx="3.5" fill="var(--muted-foreground)" fillOpacity="0.28" />

        <rect x="68" y="148" width="504" height="68" rx="18" fill="var(--card)" fillOpacity="0.92" stroke="var(--primary)" strokeOpacity="0.34" strokeWidth="1.5" />
        <rect x="92" y="170" width="124" height="24" rx="12" fill="var(--primary)" />
        <rect x="114" y="178" width="80" height="8" rx="4" fill="#ffffff" fillOpacity="0.92" />
        <rect x="242" y="172" width="164" height="10" rx="5" fill="var(--foreground)" fillOpacity="0.28" />
        <rect x="242" y="188" width="268" height="7" rx="3.5" fill="var(--muted-foreground)" fillOpacity="0.32" />

        <rect x="68" y="234" width="504" height="68" rx="18" fill="var(--card)" fillOpacity="0.88" stroke="var(--border)" strokeWidth="1.5" />
        <rect x="92" y="256" width="124" height="24" rx="12" fill="var(--accent)" />
        <circle cx="108" cy="268" r="5" fill="var(--success)" />
        <rect x="122" y="264" width="70" height="8" rx="4" fill="var(--success)" fillOpacity="0.8" />
        <rect x="242" y="258" width="144" height="10" rx="5" fill="var(--foreground)" fillOpacity="0.2" />
        <rect x="242" y="274" width="236" height="7" rx="3.5" fill="var(--muted-foreground)" fillOpacity="0.28" />
      </svg>
    )
  }

  if (variant === "palette") {
    return (
      <svg
        viewBox="0 0 480 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="三套潘通配色与毛玻璃卡片视觉示例"
      >
        <rect width="480" height="360" fill="var(--muted)" />
        <circle cx="120" cy="110" r="110" fill="var(--primary)" fillOpacity="0.16" />
        <circle cx="370" cy="260" r="120" fill="var(--brand-accent)" fillOpacity="0.26" />

        <rect x="44" y="54" width="120" height="252" rx="18" fill="#0f4c81" />
        <rect x="60" y="236" width="88" height="10" rx="5" fill="#ffffff" fillOpacity="0.92" />
        <rect x="60" y="256" width="62" height="7" rx="3.5" fill="#9cc9fa" fillOpacity="0.85" />
        <circle cx="104" cy="130" r="28" fill="#ffffff" fillOpacity="0.16" />

        <rect x="180" y="54" width="120" height="252" rx="18" fill="#a47864" />
        <rect x="196" y="236" width="88" height="10" rx="5" fill="#ffffff" fillOpacity="0.92" />
        <rect x="196" y="256" width="66" height="7" rx="3.5" fill="#ffbe98" fillOpacity="0.88" />
        <circle cx="240" cy="130" r="28" fill="#ffffff" fillOpacity="0.16" />

        <rect x="316" y="54" width="120" height="252" rx="18" fill="#4c5578" />
        <rect x="332" y="236" width="88" height="10" rx="5" fill="#ffffff" fillOpacity="0.92" />
        <rect x="332" y="256" width="64" height="7" rx="3.5" fill="#d9cef5" fillOpacity="0.88" />
        <circle cx="376" cy="130" r="28" fill="#ffffff" fillOpacity="0.16" />
      </svg>
    )
  }

  if (variant === "chart") {
    return (
      <svg
        viewBox="0 0 640 240"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="组件复用效率与一致性增长趋势图"
      >
        <defs>
          <linearGradient id="deck-chart-area" x1="0" y1="36" x2="0" y2="208" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill="var(--card)" />
        <line x1="48" y1="48" x2="592" y2="48" stroke="var(--border)" strokeDasharray="4 4" />
        <line x1="48" y1="101" x2="592" y2="101" stroke="var(--border)" strokeDasharray="4 4" />
        <line x1="48" y1="154" x2="592" y2="154" stroke="var(--border)" strokeDasharray="4 4" />
        <line x1="48" y1="208" x2="592" y2="208" stroke="var(--border)" />

        <path
          d="M 60 184 C 140 176, 178 148, 248 130 C 318 112, 376 88, 446 68 C 504 52, 546 46, 584 38 L 584 208 L 60 208 Z"
          fill="url(#deck-chart-area)"
        />
        <path
          d="M 60 184 C 140 176, 178 148, 248 130 C 318 112, 376 88, 446 68 C 504 52, 546 46, 584 38"
          stroke="var(--primary)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {[
          [60, 184],
          [184, 152],
          [314, 114],
          [446, 68],
          [584, 38],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="6.5" fill="var(--card)" stroke="var(--primary)" strokeWidth="3" />
          </g>
        ))}
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 640 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="建筑光影与毛玻璃留白插画"
    >
      <defs>
        <linearGradient id="deck-ed-sky" x1="0" y1="0" x2="640" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.86" />
          <stop offset="56%" stopColor="var(--chart-2)" stopOpacity="0.72" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#deck-ed-sky)" />
      <circle cx="486" cy="112" r="72" fill="#ffffff" fillOpacity="0.22" />
      <circle cx="486" cy="112" r="42" fill="#ffffff" fillOpacity="0.34" />
      <path d="M0 296 L190 176 L342 262 L494 188 L640 282 L640 400 L0 400 Z" fill="var(--brand-deep)" fillOpacity="0.35" />
      <rect x="52" y="54" width="234" height="146" rx="22" fill="#ffffff" fillOpacity="0.22" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.5" />
      <rect x="76" y="84" width="128" height="12" rx="6" fill="#ffffff" fillOpacity="0.92" />
      <rect x="76" y="108" width="176" height="8" rx="4" fill="#ffffff" fillOpacity="0.62" />
      <rect x="76" y="124" width="150" height="8" rx="4" fill="#ffffff" fillOpacity="0.52" />
      <rect x="76" y="152" width="84" height="24" rx="12" fill="#ffffff" fillOpacity="0.86" />
    </svg>
  )
}

/**
 * Self-contained inline SVG image data URI so <SlideFigure src={...} />
 * demonstrates real <img> rendering with zero external network dependencies.
 */
export const deckSampleImageSrc =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f4c81"/>
          <stop offset="55%" stop-color="#4e79a7"/>
          <stop offset="100%" stop-color="#dbe9f8"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g)"/>
      <circle cx="496" cy="96" r="68" fill="#ffffff" fill-opacity="0.24"/>
      <rect x="48" y="48" width="268" height="156" rx="20" fill="#ffffff" fill-opacity="0.18" stroke="#ffffff" stroke-opacity="0.45"/>
      <rect x="74" y="82" width="142" height="12" rx="6" fill="#ffffff" fill-opacity="0.92"/>
      <rect x="74" y="108" width="196" height="8" rx="4" fill="#ffffff" fill-opacity="0.68"/>
      <rect x="74" y="126" width="160" height="8" rx="4" fill="#ffffff" fill-opacity="0.54"/>
      <rect x="74" y="156" width="92" height="24" rx="12" fill="#ffffff" fill-opacity="0.86"/>
      <path d="M0 286 Q160 220 320 264 T640 240 L640 360 L0 360 Z" fill="#0b2742" fill-opacity="0.28"/>
    </svg>`,
  )
