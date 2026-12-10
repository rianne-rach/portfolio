import { useEffect, useRef } from 'react'
import { pluck } from '../sound.js'

// The hero's treble staff. Each line is a string, tuned to its note
// (E4 G4 B4 D5 F5, bottom to top: "Every Good Boy Does Fine"). Run the pointer
// across the lines to pluck them: the string vibrates and a note floats up.

const LINES = [
  { note: 'F', freq: 698.46 },
  { note: 'D', freq: 587.33 },
  { note: 'B', freq: 493.88 },
  { note: 'G', freq: 392.0 },
  { note: 'E', freq: 329.63 },
]
const N = 140 // points per string
const GLYPHS = ['♪', '♩', '♫', '♬']

export default function Staff() {
  const canvas = useRef(null)

  useEffect(() => {
    const c = canvas.current
    const ctx = c.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const strings = LINES.map(() => ({ y: new Float32Array(N), v: new Float32Array(N) }))
    let notes = []
    let w = 0, h = 0, gap = 0, top = 0
    let colors = {}
    let last = null

    function resize() {
      const r = c.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = r.width
      h = r.height
      c.width = w * dpr
      c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      gap = Math.min(26, h / 6)
      top = (h - gap * 4) / 2
      const cs = getComputedStyle(c)
      colors = { line: cs.color, accent: cs.getPropertyValue('--accent').trim() || '#ff5c93', muted: cs.getPropertyValue('--muted').trim() }
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(c)
    const themeWatch = new MutationObserver(resize)
    themeWatch.observe(document.documentElement, { attributes: true })

    function pluckAt(i, x, strength) {
      const s = strings[i]
      const k = Math.round((x / w) * (N - 1))
      const amp = Math.min(14, 5 + strength * 9) * (Math.random() < 0.5 ? -1 : 1)
      // A triangular pull centred where the pointer crossed.
      for (let j = 1; j < N - 1; j++) {
        const d = j < k ? j / Math.max(1, k) : (N - 1 - j) / Math.max(1, N - 1 - k)
        s.y[j] += amp * d
      }
      pluck(LINES[i].freq, strength)
      notes.push({ x, y: top + i * gap, t: 0, glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)], drift: Math.random() * 30 - 15 })
    }

    function onMove(e) {
      const r = c.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const now = performance.now()
      if (last && x >= 0 && x <= w && now - last.t < 120) {
        const speed = Math.hypot(x - last.x, y - last.y) / Math.max(1, now - last.t)
        LINES.forEach((_, i) => {
          const ly = top + i * gap
          if ((last.y - ly) * (y - ly) < 0) pluckAt(i, x, Math.min(1.5, speed))
        })
      }
      last = { x, y, t: now }
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf
    let prev = performance.now()
    const frame = (now) => {
      const dt = Math.min(0.033, (now - prev) / 1000)
      prev = now
      ctx.clearRect(0, 0, w, h)
      // Damped wave equation along each string.
      const steps = still ? 0 : 3
      for (const s of strings) {
        for (let n = 0; n < steps; n++) {
          for (let j = 1; j < N - 1; j++) s.v[j] += (s.y[j - 1] + s.y[j + 1] - 2 * s.y[j]) * 0.45
          for (let j = 1; j < N - 1; j++) { s.v[j] *= 0.992; s.y[j] += s.v[j] * 0.5 }
        }
        if (still) s.y.fill(0)
      }
      strings.forEach((s, i) => {
        const base = top + i * gap
        const energy = s.y.reduce((a, v) => a + Math.abs(v), 0) / N
        ctx.strokeStyle = energy > 0.25 ? colors.accent : colors.line
        ctx.globalAlpha = 0.35 + Math.min(0.65, energy / 3)
        ctx.lineWidth = 1.2 + Math.min(1, energy / 4)
        ctx.beginPath()
        for (let j = 0; j < N; j++) {
          const x = (j / (N - 1)) * w
          if (j === 0) ctx.moveTo(x, base + s.y[j])
          else ctx.lineTo(x, base + s.y[j])
        }
        ctx.stroke()
      })
      ctx.globalAlpha = 1
      notes = notes.filter((n) => {
        n.t += dt
        if (n.t > 1.6) return false
        ctx.globalAlpha = 1 - n.t / 1.6
        ctx.fillStyle = colors.accent
        ctx.font = `${20 + n.t * 8}px "Instrument Serif", Georgia, serif`
        ctx.fillText(n.glyph, n.x + n.drift * n.t, n.y - 10 - n.t * 46)
        return true
      })
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      themeWatch.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="staff" aria-hidden="true">
      <canvas ref={canvas} />
      <ol className="staff-notes">{LINES.map((l) => <li key={l.note}>{l.note}</li>)}</ol>
    </div>
  )
}
