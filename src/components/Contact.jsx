import { useState } from 'react'
import { Icon } from './ui.jsx'
import { SectionHead } from './Work.jsx'
import { profile, volunteering } from '../data.js'

export function Volunteering() {
  return (
    <section className="section" id="volunteering" aria-labelledby="volunteering-title">
      <SectionHead id="volunteering" num="5" kicker="Volunteering" title={<>Giving back <span className="serif">to community</span></>} />
      <ul className="vol-grid" data-reveal>
        {volunteering.map((v, i) => (
          <li key={v.role + v.org} className="card vol">
            <span className="muted small"><span className="mono tech-only">volunteer_{String(i + 1).padStart(3, '0')} · </span><span className="vol-when">{v.when}</span></span>
            <strong>{v.role}</strong>
            <span className="kicker">{v.org}</span>
            <p>{v.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { window.location.href = `mailto:${profile.email}` }
  }
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <SectionHead id="contact" num="6" kicker="Contact" title={<>Say <span className="serif">hello</span></>}>
        Open to connecting with fellow musicians and engineers, and to internships and collaborations.
      </SectionHead>
      <div className="card contact-card" data-reveal>
        <div className="avatar" aria-hidden="true">RE</div>
        <h3>{profile.name}</h3>
        <p className="muted">Software Engineering · GVSU ’28 · Voice minor</p>
        <ul className="contact-rows">
          <li>
            <a href={`mailto:${profile.email}`}><span className="tile rose"><Icon name="mail" /></span><span><small>email</small>{profile.email}</span></a>
            <button className="icon-btn" onClick={copy} aria-label="Copy email address"><Icon name="copy" /></button>
          </li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="tile blue"><Icon name="linkedin" /></span><span><small>LinkedIn</small>Rachelann Engelsma</span></a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer"><span className="tile ink"><Icon name="github" /></span><span><small>GitHub</small>rianne-rach</span></a></li>
          <li><a href={profile.resume} target="_blank" rel="noreferrer"><span className="tile amber"><Icon name="doc" /></span><span><small>Résumé</small>Engelsma_Resume.pdf</span></a></li>
        </ul>
      </div>
      <div className={'toast' + (copied ? ' show' : '')} role="status">{copied ? 'Email copied' : ''}</div>
    </section>
  )
}
