import { useState } from 'react'
import { Icon, Sheet } from './ui.jsx'
import { about, experience, profile, projects, repertoire, skills } from '../data.js'

// Each section is also a movement, shown when the site is in Musician mode.
const MOVEMENTS = { 1: ['I', 'Prelude'], 2: ['II', 'Allegro'], 3: ['III', 'Scherzo'], 4: ['IV', 'Adagio cantabile'], 5: ['V', 'Interlude'], 6: ['VI', 'Coda'] }

export function SectionHead({ id, num, kicker, title, children }) {
  const [roman, tempo] = MOVEMENTS[num]
  return (
    <div className="section-head" data-reveal>
      <p className="kicker">
        <span className="tech-only"><span className="mono">§{num}</span> {kicker}</span>
        <span className="music-only">{roman}. {tempo} <span className="muted">· {kicker}</span></span>
      </p>
      <h2 id={id + '-title'}>{title}</h2>
      {children && <p className="section-lede">{children}</p>}
    </div>
  )
}

export function About() {
  // Widgets, iOS home-screen style: the numbers that matter at a glance.
  const widgets = [
    { label: 'GPA', value: profile.gpa, note: 'GVSU', tone: 'rose' },
    { label: 'Class of', value: '2028', note: profile.degree.replace('B.S. ', ''), tone: 'blue' },
    { label: 'Pieces', value: repertoire.length, note: 'in repertoire', tone: 'amber' },
    { label: 'Taal', value: 'NL', note: 'Advanced Dutch', tone: 'green' },
  ]
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <SectionHead id="about" num="1" kicker="About" title={<>Behind the code <span className="serif">&amp; the score</span></>} />
      <div className="about-grid">
        <div className="card prose" data-reveal>
          {about.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="widgets" data-reveal>
          {widgets.map((w) => (
            <div key={w.label} className={'widget ' + w.tone}>
              <span className="w-label">{w.label}</span>
              <span className="w-value">{w.value}</span>
              <span className="w-note">{w.note}</span>
            </div>
          ))}
          <div className="widget wide skills">
            <span className="w-label">Stack</span>
            <div className="chips">
              {[...skills.languages, ...skills.web, ...skills.platforms, ...skills.systems].map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
            <span className="w-label">Music</span>
            <div className="chips">{skills.music.map((s) => <span key={s} className="chip alt">{s}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <SectionHead id="experience" num="2" kicker="Experience" title={<>Jobs <span className="serif">running</span></>}>
        From IT and AI agents to training teams and running wedding receptions.
      </SectionHead>
      <ol className="timeline" data-reveal>
        {experience.map((job, i) => {
          const isOpen = open === i
          return (
            <li key={job.role + job.org} className={'job card' + (isOpen ? ' open' : '')}>
              <button className="job-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span className="job-when mono">{job.when}</span>
                <span className="job-title">
                  <strong>{job.role}</strong>
                  <span>{job.org} · {job.place}</span>
                </span>
                <span className="pill">{job.tag}</span>
                <span className="chev" aria-hidden="true" />
              </button>
              <div className="job-body">
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </li>
          )
        })}
      </ol>
      <div className="skill-concepts card" data-reveal>
        <span className="mono muted">concepts =</span>
        {skills.concepts.map((c) => <span key={c} className="chip">{c}</span>)}
      </div>
    </section>
  )
}

// Projects are app icons on a phone home screen; tapping one opens a sheet.
export function Projects() {
  const [open, setOpen] = useState(null)
  const featured = projects.find((p) => p.featured)
  const shown = projects.find((p) => p.id === open)
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <SectionHead id="projects" num="3" kicker="Projects" title={<>Apps <span className="serif">I&rsquo;ve built</span></>}>
        Tap an icon to open it.
      </SectionHead>
      <div className="projects-layout" data-reveal>
        <button className="feature card" onClick={() => setOpen(featured.id)} style={{ '--c1': featured.colors[0], '--c2': featured.colors[1] }}>
          <span className="feature-icon app-icon big"><span>{featured.glyph}</span></span>
          <span className="feature-copy">
            <span className="kicker">Featured · in progress</span>
            <strong>{featured.name}</strong>
            <span>{featured.blurb}</span>
          </span>
        </button>
        <div className="phone" aria-label="Project apps">
          <div className="phone-screen">
            <div className="status-bar mono" aria-hidden="true"><span>9:41</span><span>●●● ▮</span></div>
            <ul className="home-grid">
              {projects.map((p) => (
                <li key={p.id}>
                  <button className="app" onClick={() => setOpen(p.id)} aria-label={p.name} style={{ '--c1': p.colors[0], '--c2': p.colors[1] }}>
                    <span className="app-icon"><span>{p.glyph}</span></span>
                    <span className="app-name">{p.short ?? p.name}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="dock" aria-hidden="true"><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <Sheet open={!!shown} onClose={() => setOpen(null)} title={shown?.name ?? 'Project'}>
        {shown && (
          <div className="project-sheet" style={{ '--c1': shown.colors[0], '--c2': shown.colors[1] }}>
            <span className="app-icon big"><span>{shown.glyph}</span></span>
            <h3>{shown.name}</h3>
            <p className="kicker">{shown.kind}</p>
            <div className="chips center">{shown.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            <p>{shown.blurb}</p>
            {shown.link && <a className="btn primary" href={shown.link} target="_blank" rel="noreferrer"><Icon name="github" />View on GitHub</a>}
          </div>
        )}
      </Sheet>
    </section>
  )
}
