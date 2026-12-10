// Plucked-string sound for the hero staff (Karplus-Strong): a burst of noise
// fed through a short, slightly damped delay line rings like a string.
// Sound is off until the visitor switches it on.

let ctx = null
let on = false
const cache = new Map()

export function setSound(value) {
  on = value
  if (on) {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)()
    ctx.resume()
  }
}
export const soundOn = () => on

function pluckBuffer(freq) {
  const key = Math.round(freq)
  if (cache.has(key)) return cache.get(key)
  const sr = ctx.sampleRate
  const n = Math.floor(sr * 1.6)
  const buf = ctx.createBuffer(1, n, sr)
  const d = buf.getChannelData(0)
  const period = Math.round(sr / freq)
  const line = Float32Array.from({ length: period }, () => Math.random() * 2 - 1)
  let idx = 0
  for (let i = 0; i < n; i++) {
    const next = (idx + 1) % period
    const v = 0.4985 * (line[idx] + line[next])
    d[i] = line[idx]
    line[idx] = v
    idx = next
  }
  cache.set(key, buf)
  return buf
}

export function pluck(freq, strength = 1) {
  if (!on || !ctx) return
  const src = ctx.createBufferSource()
  src.buffer = pluckBuffer(freq)
  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 2400 + strength * 2000
  const g = ctx.createGain()
  g.gain.value = 0.05 + 0.08 * Math.min(1, strength)
  src.connect(lp).connect(g).connect(ctx.destination)
  src.start()
}
