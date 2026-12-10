import { useMemo, useState } from 'react'
import { Icon, Segmented } from './ui.jsx'
import { SectionHead } from './Work.jsx'
import { ensembles, lessons, repertoire, videos } from '../data.js'

export default function Music() {
  return (
    <section className="section" id="music" aria-labelledby="music-title">
      <SectionHead id="music" num="4" kicker="Music" title={<>Works <span className="serif">studied &amp; performed</span></>}>
        Choirs old and new, a growing repertoire, and a lifetime of lessons.
      </SectionHead>
      <Ensembles />
      <Repertoire />
      <History />
      <Videos />
    </section>
  )
}

function Ensembles() {
  return (
    <div className="ensembles" data-reveal>
      {ensembles.map((e, i) => {
        const Tag = e.link ? 'a' : 'div'
        return (
          <Tag key={e.name} className={'card ensemble' + (e.past ? ' past' : '')} {...(e.link && { href: e.link, target: '_blank', rel: 'noreferrer' })}>
            <span className="ens-top">
              <span className="ens-num"><span className="mono tech-only">ensemble_{String(i + 1).padStart(3, '0')}</span><span className="music-only serif">No. {i + 1}</span></span>
              <span className={'ens-when' + (e.past ? '' : ' live')}>{e.since}</span>
            </span>
            <span className="kicker">{e.kind}</span>
            <h3>{e.name}{e.link && <Icon name="arrow" />}</h3>
            <p className="muted small">{[e.where, e.who].filter(Boolean).join(' · ')}</p>
            <p>{e.text}</p>
          </Tag>
        )
      })}
    </div>
  )
}

const TYPES = ['All', 'Art Song', 'Aria', 'Musical Theatre', 'Hymn']

function Repertoire() {
  const [type, setType] = useState('All')
  const [q, setQ] = useState('')
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return repertoire
      .map((p, i) => ({ ...p, n: repertoire.length - i }))
      .filter((p) => (type === 'All' || p.type === type) && (!needle || `${p.title} ${p.composer} ${p.credit ?? ''}`.toLowerCase().includes(needle)))
  }, [type, q])
  const terms = [...new Set(rows.map((r) => r.term))]
  const fresh = repertoire.filter((p) => p.added).length

  return (
    <div className="card repertoire" data-reveal id="repertoire">
      <div className="rep-head">
        <div>
          <h3>Repertoire</h3>
          <p className="muted small">{repertoire.length} pieces · <span className="new-dot" /> {fresh} new this term</p>
        </div>
        <label className="search">
          <Icon name="search" />
          <input type="search" placeholder="Search title or composer" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search repertoire" />
        </label>
      </div>
      <div className="rep-filter">
        <Segmented label="Filter by type" value={type} onChange={setType} options={TYPES.map((t) => [t, t === 'Musical Theatre' ? 'Theatre' : t])} />
      </div>
      {rows.length === 0 ? <p className="muted empty">No pieces match “{q}”.</p> : terms.map((term) => (
        <div key={term} className="rep-term">
          <p className="term-label mono">{term}</p>
          <ul className="rep-list">
            {rows.filter((r) => r.term === term).map((p) => (
              <li key={p.title} className="rep-row">
                <span className="rep-n"><span className="mono tech-only">{String(p.n).padStart(3, '0')}</span><span className="music-only serif">{p.n}.</span></span>
                <span className="rep-main">
                  <span className="rep-title serif" lang={p.lang}>{p.title}{p.added && <span className="badge">New</span>}</span>
                  <span className="rep-by">{p.composer}{p.dates && <span className="muted"> ({p.dates})</span>}{p.credit && <span className="muted"> · {p.credit}</span>}</span>
                </span>
                <span className={'pill type-' + p.type.split(' ')[0].toLowerCase()}>{p.type}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

// Lessons drawn as `git log --graph`, one branch per instrument.
const BRANCHES = [['piano', 'blue'], ['violin', 'amber'], ['voice', 'rose']]
const ORDER = [['piano', 0], ['piano', 1], ['violin', 0], ['violin', 1], ['piano', 2], ['piano', 3], ['piano', 4], ['piano', 5], ['piano', 6], ['voice', 0], ['voice', 1], ['voice', 2]]
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(16).padStart(7, '0').slice(0, 7)

function History() {
  const [open, setOpen] = useState(null)
  const rows = ORDER.map(([branch, i]) => ({ branch, ...lessons[branch][i] }))
  const span = Object.fromEntries(BRANCHES.map(([b]) => [b, [rows.findIndex((r) => r.branch === b), rows.findLastIndex((r) => r.branch === b)]]))

  return (
    <div className="card history" data-reveal>
      <div className="rep-head">
        <div>
          <h3>Music education</h3>
          <p className="muted small"><span className="mono tech-only">$ git log --graph --all</span><span className="music-only serif">A lineage of teachers, from the first lesson on</span></p>
        </div>
        <ul className="legend">
          {BRANCHES.map(([b, tone]) => <li key={b} className={tone}><i />{b}</li>)}
        </ul>
      </div>
      <ol className="graph">
        {rows.map((r, idx) => {
          const isOpen = open === idx
          const head = idx === rows.length - 1
          return (
            <li key={r.who} className={isOpen ? 'open' : ''}>
              <span className="lanes" aria-hidden="true">
                {BRANCHES.map(([b, tone]) => {
                  const [first, last] = span[b]
                  const live = idx >= first && (idx <= last || b === 'voice')
                  return (
                    <span key={b} className={`lane ${tone}${live ? ' live' : ''}${idx === first ? ' first' : ''}${idx === last && b !== 'voice' ? ' last' : ''}`}>
                      {r.branch === b && <i className="commit" />}
                    </span>
                  )
                })}
              </span>
              <button className="commit-row" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : idx)}>
                <span className="sha mono tech-only">{hash(r.who)}</span>
                {head && <span className="ref mono">HEAD → voice</span>}
                <span className="msg"><strong>{r.who}</strong> <span className="muted">{r.what}</span></span>
                <span className="when mono">{r.when}</span>
              </button>
              {isOpen && <p className="commit-body">{r.text}</p>}
            </li>
          )
        })}
      </ol>
      <p className="muted small foot"><span className="mono tech-only">Years of commits. Still compiling.</span><span className="music-only serif">Da capo al fine, and still practicing.</span></p>
    </div>
  )
}

function Videos() {
  const [playing, setPlaying] = useState(null)
  return (
    <div className="videos" data-reveal id="videos">
      {videos.map((v, i) => (
        <figure key={v.id} className={'card video' + (i === 0 ? ' lead' : '')}>
          <div className="frame">
            {playing === v.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <button className="poster" onClick={() => setPlaying(v.id)} aria-label={`Play ${v.title}`}>
                <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" />
                <span className="play"><Icon name="play" /></span>
              </button>
            )}
          </div>
          <figcaption>
            <strong>{v.title}</strong>
            <span className="muted small">{v.note}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
