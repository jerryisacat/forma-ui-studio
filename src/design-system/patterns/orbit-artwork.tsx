import { useEffect, useRef } from "react"
import { colorThemes, type ThemeId } from "@/design-system/tokens/themes"

export function OrbitArtwork() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const ctx = el.getContext("2d")
    if (!ctx) return

    function draw() {
      if (!el || !ctx) return
      const paletteId = (document.documentElement.dataset.palette as ThemeId | undefined) ?? "blue"
      const theme = colorThemes.find((item) => item.id === paletteId) ?? colorThemes[0]
      const { bloom0, bloom1, bloom2, ringRgb, ringDelta, strand, star } = theme.orbit
      const width = 480
      const height = 245
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      el.width = width * scale
      el.height = height * scale
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      ctx.clearRect(0, 0, width, height)
      const bloom = ctx.createRadialGradient(335, 109, 6, 335, 109, 164)
      bloom.addColorStop(0, bloom0)
      bloom.addColorStop(.47, bloom1)
      bloom.addColorStop(1, bloom2)
      ctx.fillStyle = bloom
      ctx.fillRect(0, 0, width, height)
      const rings = 53
      const fragments = 96
      const point = (t: number, angle: number) => {
        const theta = Math.PI * 2 * t
        const centerX = 317 + 101 * Math.cos(theta) + 22 * Math.sin(theta * 2)
        const centerY = 126 + 62 * Math.sin(theta) - 19 * Math.cos(theta)
        const radius = 32 + 10 * Math.sin(theta + 0.5) + 4 * Math.cos(3 * theta)
        const rotation = theta - .6
        const x = radius * Math.cos(angle)
        const y = radius * Math.sin(angle) * .58
        return [centerX + x * Math.cos(rotation) - y * Math.sin(rotation), centerY + x * Math.sin(rotation) + y * Math.cos(rotation)]
      }
      for (let ring = 0; ring < rings; ring++) {
        const t = ring / rings
        const light = (Math.cos(t * Math.PI * 2 + .73) + 1) / 2
        ctx.beginPath()
        for (let segment = 0; segment <= fragments; segment++) {
          const [x, y] = point(t, segment / fragments * Math.PI * 2)
          if (segment === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.lineWidth = 0.55 + light * 0.23
        ctx.strokeStyle = `rgba(${ringRgb[0] + Math.round(ringDelta[0] * light)}, ${ringRgb[1] + Math.round(ringDelta[1] * light)}, ${ringRgb[2] + Math.round(ringDelta[2] * light)}, ${.24 + light * .44})`
        ctx.stroke()
      }
      for (let s = 0; s < 11; s++) {
        ctx.beginPath()
        for (let step = 0; step <= 128; step++) {
          const t = step / 128
          const [x, y] = point(t, s / 11 * Math.PI * 2 + t * Math.PI * 2)
          if (step === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = strand
        ctx.lineWidth = .61
        ctx.stroke()
      }
      const stars = [[192, 68], [254, 29], [457, 64], [434, 187], [226, 178], [368, 212], [164, 121]]
      for (const [x, y] of stars) {
        ctx.fillStyle = star
        ctx.fillRect(x, y, 1.5, 1.5)
      }
    }

    draw()
    const observer = new MutationObserver(draw)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette"] })
    return () => observer.disconnect()
  }, [])
  return <canvas className="orbit-artwork" ref={canvas} aria-hidden />
}
