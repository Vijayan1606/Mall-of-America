import { useEffect, useRef } from 'react'

export default function MallVideo({ className = '' }) {
  const canvasRef = useRef(null)
  const animRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // --- Scene constants ---
    const GOLD = 'rgba(212,160,23,'
    const WARM = 'rgba(255,210,120,'
    const WHITE = 'rgba(255,255,255,'

    // Light beams
    const beams = Array.from({ length: 7 }, (_, i) => ({
      x: 0.1 + i * 0.13,
      width: 0.04 + Math.random() * 0.03,
      alpha: 0.03 + Math.random() * 0.04,
      speed: 0.0002 + Math.random() * 0.0003,
      offset: Math.random() * Math.PI * 2,
    }))

    // Floating particles (dust motes)
    const particles = Array.from({ length: 120 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.5 + Math.random() * 1.5,
      speed: 0.00008 + Math.random() * 0.00012,
      drift: (Math.random() - 0.5) * 0.00004,
      alpha: 0.1 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
    }))

    // Bokeh circles (out-of-focus lights)
    const bokeh = Array.from({ length: 18 }, () => ({
      x: Math.random(),
      y: 0.1 + Math.random() * 0.5,
      r: 20 + Math.random() * 60,
      alpha: 0.04 + Math.random() * 0.08,
      speed: 0.00005 + Math.random() * 0.0001,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.5 ? GOLD : WARM,
    }))

    // Escalator silhouette points (two escalators, one each side)
    const drawEscalators = (W, H) => {
      // Left escalator
      ctx.save()
      ctx.globalAlpha = 0.18
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 1.5
      // Handrail left
      ctx.beginPath()
      ctx.moveTo(W * 0.08, H * 0.98)
      ctx.lineTo(W * 0.22, H * 0.55)
      ctx.stroke()
      // Handrail right
      ctx.beginPath()
      ctx.moveTo(W * 0.13, H * 0.98)
      ctx.lineTo(W * 0.27, H * 0.55)
      ctx.stroke()
      // Steps
      for (let s = 0; s < 10; s++) {
        const t = s / 9
        const x1 = W * (0.08 + t * 0.14)
        const y1 = H * (0.98 - t * 0.43)
        const x2 = W * (0.13 + t * 0.14)
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y1)
        ctx.stroke()
      }

      // Right escalator (mirrored)
      // Handrail left
      ctx.beginPath()
      ctx.moveTo(W * 0.87, H * 0.98)
      ctx.lineTo(W * 0.73, H * 0.55)
      ctx.stroke()
      // Handrail right
      ctx.beginPath()
      ctx.moveTo(W * 0.92, H * 0.98)
      ctx.lineTo(W * 0.78, H * 0.55)
      ctx.stroke()
      // Steps
      for (let s = 0; s < 10; s++) {
        const t = s / 9
        const x1 = W * (0.87 - t * 0.14)
        const y1 = H * (0.98 - t * 0.43)
        const x2 = W * (0.92 - t * 0.14)
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y1)
        ctx.stroke()
      }
      ctx.restore()
    }

    // Floor grid (perspective)
    const drawFloor = (W, H) => {
      ctx.save()
      ctx.globalAlpha = 0.06
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 0.5
      const horizon = H * 0.62
      const vp = { x: W * 0.5, y: horizon }
      // Horizontal lines
      for (let i = 0; i <= 10; i++) {
        const y = horizon + (H - horizon) * (i / 10)
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(W, y)
        ctx.stroke()
      }
      // Vertical lines vanishing to center
      for (let i = -8; i <= 8; i++) {
        const bx = W * 0.5 + i * (W / 9)
        ctx.beginPath()
        ctx.moveTo(vp.x, vp.y)
        ctx.lineTo(bx, H)
        ctx.stroke()
      }
      ctx.restore()
    }

    // Atrium ceiling grid (top)
    const drawCeiling = (W, H) => {
      ctx.save()
      ctx.globalAlpha = 0.07
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 0.5
      const horizon = H * 0.38
      const vp = { x: W * 0.5, y: horizon }
      for (let i = 0; i <= 8; i++) {
        const y = horizon * (i / 8)
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(W, y)
        ctx.stroke()
      }
      for (let i = -6; i <= 6; i++) {
        const bx = W * 0.5 + i * (W / 7)
        ctx.beginPath()
        ctx.moveTo(vp.x, vp.y)
        ctx.lineTo(bx, 0)
        ctx.stroke()
      }
      ctx.restore()
    }

    // Storefront silhouettes (mid level)
    const drawStorefronts = (W, H) => {
      ctx.save()
      ctx.globalAlpha = 0.22
      // Left storefronts
      const stores = [
        { x: 0.03, w: 0.12, h: 0.28, y: 0.55 },
        { x: 0.16, w: 0.09, h: 0.24, y: 0.58 },
        { x: 0.26, w: 0.07, h: 0.20, y: 0.62 },
      ]
      stores.forEach(s => {
        const sx = W * s.x, sy = H * s.y, sw = W * s.w, sh = H * s.h
        // Store body
        const g = ctx.createLinearGradient(sx, sy, sx, sy + sh)
        g.addColorStop(0, 'rgba(255,210,120,0.3)')
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(sx, sy, sw, sh)
        // Window glow
        ctx.fillStyle = 'rgba(255,220,140,0.15)'
        ctx.fillRect(sx + sw * 0.2, sy + sh * 0.1, sw * 0.6, sh * 0.5)
        // Outline
        ctx.strokeStyle = 'rgba(255,255,255,0.12)'
        ctx.lineWidth = 0.5
        ctx.strokeRect(sx, sy, sw, sh)
      })
      // Mirror for right side
      stores.forEach(s => {
        const sx = W * (1 - s.x - s.w), sy = H * s.y, sw = W * s.w, sh = H * s.h
        const g = ctx.createLinearGradient(sx, sy, sx, sy + sh)
        g.addColorStop(0, 'rgba(255,210,120,0.3)')
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(sx, sy, sw, sh)
        ctx.fillStyle = 'rgba(255,220,140,0.15)'
        ctx.fillRect(sx + sw * 0.2, sy + sh * 0.1, sw * 0.6, sh * 0.5)
        ctx.strokeStyle = 'rgba(255,255,255,0.12)'
        ctx.lineWidth = 0.5
        ctx.strokeRect(sx, sy, sw, sh)
      })
      ctx.restore()
    }

    let t = 0
    const draw = () => {
      const W = canvas.width
      const H = canvas.height
      t += 1

      // Base background gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H)
      bg.addColorStop(0, '#0a0704')
      bg.addColorStop(0.4, '#120d08')
      bg.addColorStop(0.7, '#1a1008')
      bg.addColorStop(1, '#0d0905')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, W, H)

      // Ambient center glow
      const cx = W * 0.5, cy = H * 0.45
      const ag = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.55)
      ag.addColorStop(0, `${GOLD}0.12)`)
      ag.addColorStop(0.5, `${GOLD}0.04)`)
      ag.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = ag
      ctx.fillRect(0, 0, W, H)

      // Sky/ceiling ambient
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.5)
      sky.addColorStop(0, 'rgba(255,220,160,0.06)')
      sky.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, W, H * 0.5)

      // Light beams from ceiling
      beams.forEach(b => {
        const phase = Math.sin(t * b.speed + b.offset)
        const bx = (b.x + phase * 0.03) * W
        const bw = b.width * W
        const g = ctx.createLinearGradient(bx, 0, bx, H * 0.9)
        g.addColorStop(0, `${WHITE}${b.alpha * 1.5})`)
        g.addColorStop(0.4, `${GOLD}${b.alpha})`)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.save()
        ctx.globalAlpha = 0.6 + phase * 0.2
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.moveTo(bx - bw / 2, 0)
        ctx.lineTo(bx + bw / 2, 0)
        ctx.lineTo(bx + bw * 2, H * 0.9)
        ctx.lineTo(bx - bw * 2, H * 0.9)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      })

      drawCeiling(W, H)
      drawStorefronts(W, H)
      drawFloor(W, H)
      drawEscalators(W, H)

      // Bokeh lights
      bokeh.forEach(b => {
        const bx = (b.x + Math.sin(t * b.speed + b.phase) * 0.04) * W
        const by = (b.y + Math.cos(t * b.speed * 0.7 + b.phase) * 0.03) * H
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, b.r)
        g.addColorStop(0, `${b.color}${b.alpha})`)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(bx - b.r, by - b.r, b.r * 2, b.r * 2)
      })

      // Dust particles
      particles.forEach(p => {
        p.y -= p.speed
        p.x += p.drift
        if (p.y < -0.01) p.y = 1.01
        if (p.x < 0) p.x = 1
        if (p.x > 1) p.x = 0
        const flicker = 0.7 + 0.3 * Math.sin(t * 0.05 + p.phase)
        ctx.save()
        ctx.globalAlpha = p.alpha * flicker
        ctx.fillStyle = `${WARM}1)`
        ctx.beginPath()
        ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      // Horizon glow (floor reflection)
      const hrz = ctx.createLinearGradient(0, H * 0.58, 0, H * 0.75)
      hrz.addColorStop(0, `${GOLD}0.08)`)
      hrz.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = hrz
      ctx.fillRect(0, H * 0.58, W, H * 0.17)

      // Vignette
      const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, W * 0.85)
      vig.addColorStop(0, 'rgba(0,0,0,0)')
      vig.addColorStop(1, 'rgba(0,0,0,0.75)')
      ctx.fillStyle = vig
      ctx.fillRect(0, 0, W, H)

      animRef.current = requestAnimationFrame(draw)
    }

    animRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  )
}
