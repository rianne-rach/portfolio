import { useEffect, useState } from 'react'
import Staff from './Staff.jsx'
import { Icon, Segmented, Toggle } from './ui.jsx'
import { profile, repertoire, ensembles } from '../data.js'
import { setSound } from '../sound.js'

// profile.json, as tokens so it can be syntax-coloured while it types out.
const CODE = [
  [['p', '{']],
  [['k', '  "name"'], ['p', ': '], ['s', `"${profile.name}"`], ['p', ',']],
  [['k', '  "major"'], ['p', ': '], ['s', '"Software Engineering"'], ['p', ',']],
  [['k', '  "focus"'], ['p', ': '], ['s', `"${profile.focus}"`], ['p', ',']],
  [['k', '  "minor"'], ['p', ': '], ['s', '"Music (Voice)"'], ['p', ',']],
  [['k', '  "stack"'], ['p', ': ['], ['s', '"Python"'], ['p', ', '], ['s', '"C"'], ['p', ', '], ['s', '"JS"'], ['p', ', '], ['s', '"React"'], ['p', '],']],
  [['k', '  "gpa"'], ['p', ': '], ['n', profile.gpa], ['p', ',']],
  [['k', '  "repertoire"'], ['p', ': '], ['n', String(repertoire.length)], ['p', ',']],
  [['k', '  "ensembles"'], ['p', ': '], ['n', String(ensembles.length)], ['p', ',']],
  [['k', '  "available"'], ['p', ': '], ['b', 'true']],
  [['p', '}']],
]
const TOTAL = CODE.flat().reduce((a, [, t]) => a + t.length, 0)

function CodeCard() {
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(TOTAL); return }
    let n = 0
    const id = setInterval(() => { n += 3; setShown(Math.min(TOTAL, n)); if (n >= TOTAL) clearInterval(id) }, 16)
    return () => clearInterval(id)
  }, [])
  let used = 0
  return (
    <figure className="card code-card">
      <figcaption className="window-bar">
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="mono">profile.json</span>
      </figcaption>
      <pre className="code" aria-label="Profile as JSON">
        {CODE.map((line, i) => {
          const start = used
          const len = line.reduce((a, [, t]) => a + t.length, 0)
          used += len
          const typing = shown < TOTAL && shown > start && shown <= start + len
          let left = shown - start
          return (
            <div key={i} className="code-line">
              <span className="ln">{String(i + 1).padStart(2, ' ')}</span>
              <span>
                {line.map(([kind, text], j) => {
                  const part = text.slice(0, Math.max(0, left))
                  left -= text.length
                  return <span key={j} className={'tok-' + kind}>{part}</span>
                })}
                {typing && <span className="caret" />}
              </span>
            </div>
          )
        })}
      </pre>
    </figure>
  )
}

function ProgramCard() {
  const pieces = repertoire.slice(0, 4)
  return (
    <figure className="card program-card">
      <p className="program-eyebrow">Grand Valley State University · Department of Music, Theatre &amp; Dance</p>
      <h3 className="program-title">Studio Program</h3>
      <p className="program-sub">{profile.name}, <em>voice</em></p>
      <ol className="program-list">
        {pieces.map((p) => (
          <li key={p.title}>
            <span className="pt" lang={p.lang}>{p.title}</span>
            <span className="leader" aria-hidden="true" />
            <span className="pc">{p.composer}</span>
          </li>
        ))}
      </ol>
      <p className="program-foot">Program subject to change · Please silence your phones</p>
    </figure>
  )
}

export default function Hero({ lens, setLens }) {
  const [sound, setSoundState] = useState(false)
  const toggleSound = (v) => { setSound(v); setSoundState(v) }

  return (
    <header className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow mono">{lens === 'code' ? '// software engineer × classical vocalist' : 'voice · piano · violin'}</p>
          <h1 className="hero-name">
            <span>{profile.first}</span>
            <span className="serif">{profile.last}</span>
          </h1>
          <p className="hero-tag">{profile.tagline} <span className="muted">{profile.lede}</span></p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">See my work</a>
            <a className="btn" href={profile.resume} target="_blank" rel="noreferrer"><Icon name="doc" />Résumé</a>
          </div>
          <div className="lens">
            <Segmented label="View as" value={lens} onChange={setLens} options={[['code', 'Engineer'], ['score', 'Musician']]} />
          </div>
        </div>
        <div className="hero-card" key={lens}>
          {lens === 'code' ? <CodeCard /> : <ProgramCard />}
        </div>
      </div>
      <div className="staff-wrap">
        <Staff />
        <div className="staff-caption">
          <span className="mono">Run your cursor across the staff</span>
          <label className="sound-toggle">
            <Icon name={sound ? 'sound' : 'mute'} />
            <span>Sound</span>
            <Toggle checked={sound} onChange={toggleSound} label="Sound for the staff" />
          </label>
        </div>
      </div>
    </header>
  )
}
