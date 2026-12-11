import { useEffect, useRef } from 'react'

// Musician mode background: a few faint staves drift across the page like
// slow water, and bend gently away from the pointer as it passes.

export default function StaffBackdrop() {
  const canvas = useRef(null)

  useEffect(() => {
    const c = canvas.current
    const ctx = c.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, color = '#a8834a'
    const pointer = { x: -9999, y: -9999, sx: -9999, sy: -9999 }

    function resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = window.innerWidth
      h = window.innerHeight
      c.width = w * dpr
      c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      color = getComputedStyle(c).color
    }
    resize()
    window.addEventListener('resize', resize)
    const onMove = (e) => { pointer.x = e.clientX; pointer.y = e.clientY }
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999 }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    let raf
    const frame = (now) => {
      const t = now / 1000
      // The pointer's influence trails behind it, so the ripple feels fluid.
      pointer.sx += (pointer.x - pointer.sx) * 0.08
      pointer.sy += (pointer.y - pointer.sy) * 0.08
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = color
      ctx.lineWidth = 1
      const staves = Math.max(2, Math.round(h / 320))
      const gap = 9
      for (let s = 0; s < staves; s++) {
        const base = ((s + 0.5) / staves) * h - gap * 2
        const phase = s * 1.7
        for (let l = 0; l < 5; l++) {
          ctx.globalAlpha = 0.14
          ctx.beginPath()
          for (let x = -10; x <= w + 10; x += 12) {
            const drift = still ? 0 : Math.sin(x / 260 + t * 0.35 + phase) * 10 + Math.sin(x / 120 - t * 0.5 + phase) * 3
            const y0 = base + l * gap + drift
            const dx = x - pointer.sx
            const dy = y0 - pointer.sy
            const bend = Math.exp(-(dx * dx) / 9000 - (dy * dy) / 5000) * 22 * Math.sign(dy || 1)
            const y = y0 + bend
            if (x === -10) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvas} className="staff-backdrop" aria-hidden="true" />
}
