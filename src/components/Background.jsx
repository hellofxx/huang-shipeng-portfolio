import { useEffect, useRef, useState } from "react"
import "./Background.css"

/**
 * Background — Acid Green Cyberpunk
 * Animated canvas (drifting particle field + scan line) with grid overlay
 */
export default function Background() {
  const canvasRef = useRef(null)
  const [hasVideo, setHasVideo] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch("/hero.mp4", { method: "HEAD" })
      .then((r) => {
        if (!cancelled) setHasVideo(r.ok)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (hasVideo) return

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    let raf
    let w = 0
    let h = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener("resize", resize)

    // Particle field
    const COUNT = Math.max(40, Math.floor((w * h) / 28000))
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12 - 0.06,
      a: Math.random() * 0.5 + 0.15,
    }))

    let scanY = 0
    let t = 0

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      // Faint grid
      ctx.strokeStyle = "rgba(124, 252, 0, 0.02)"
      ctx.lineWidth = 1
      const gap = 80
      const off = (t * 0.15) % gap
      for (let x = -off; x < w; x += gap) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = -off; y < h; y += gap) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Connect nearby particles with faint lines (network effect)
      ctx.strokeStyle = "rgba(124, 252, 0, 0.06)"
      ctx.lineWidth = 0.5
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.globalAlpha = (120 - dist) / 120 * 0.3
            ctx.stroke()
          }
        }
      }
      ctx.globalAlpha = 1

      // Particles (acid green)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        const pulse = (Math.sin(t * 0.03) + 1) * 0.5
        const currentA = p.a * (0.6 + pulse * 0.4)

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * (0.9 + pulse * 0.2), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(124, 252, 0, ${currentA * 0.5})`
        ctx.fill()

        if (p.r > 1) {
          ctx.shadowColor = 'rgba(124, 252, 0, 0.4)'
          ctx.shadowBlur = 6
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }

      // Scan line
      scanY = (scanY + 0.4) % (h + 120)
      const grad = ctx.createLinearGradient(0, scanY - 80, 0, scanY + 80)
      grad.addColorStop(0, "rgba(124,252,0,0)")
      grad.addColorStop(0.3, "rgba(124,252,0,0.02)")
      grad.addColorStop(0.5, "rgba(124,252,0,0.05)")
      grad.addColorStop(0.7, "rgba(124,252,0,0.02)")
      grad.addColorStop(1, "rgba(124,252,0,0)")
      ctx.fillStyle = grad
      ctx.fillRect(0, scanY - 80, w, 160)

      ctx.strokeStyle = "rgba(124,252,0,0.06)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, scanY)
      ctx.lineTo(w, scanY)
      ctx.stroke()

      t += 1
      raf = requestAnimationFrame(draw)
    }

    if (!prefersReduced) {
      raf = requestAnimationFrame(draw)
    } else {
      draw()
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [hasVideo])

  return (
    <div className="bg" aria-hidden="true">
      <div
        className="bg-image"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}hero-banner.jpg)` }}
      />
      <canvas ref={canvasRef} className="bg-canvas" />
      {hasVideo && (
        <video
          className="bg-video"
          autoPlay
          loop
          muted
          playsInline
          poster=""
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      )}
      <div className="bg-grid" />
      <div className="bg-veil" />
    </div>
  )
}
