import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from './ui.jsx'
import { profile, projects, repertoire } from '../data.js'

export const SECTIONS = [
  { id: 'about', label: 'About', icon: 'person' },
  { id: 'experience', label: 'Work', icon: 'briefcase' },
  { id: 'projects', label: 'Projects', icon: 'grid' },
  { id: 'music', label: 'Music', icon: 'music' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
]

// Which section is on screen, for the nav highlight.
function useScrollSpy() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const ids = [...SECTIONS.map((s) => s.id), 'volunteering']
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (vis) setActive(vis.target.id === 'volunteering' ? 'music' : vis.target.id)
    }, { rootMargin: '-40% 0px -55% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return active
}

export default function Nav({ theme, toggleTheme, onSearch }) {
  const active = useScrollSpy()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

  return (
    <>
      <nav className={'topbar' + (scrolled ? ' scrolled' : '')} aria-label="Sections">
        <a href="#top" className="monogram" aria-label="Back to top"><span>R</span><span className="serif">E</span></a>
        <ul className="top-links">
          {SECTIONS.map((s) => <li key={s.id}><a href={'#' + s.id} className={active === s.id ? 'on' : ''} aria-current={active === s.id ? 'true' : undefined}>{s.label}</a></li>)}
        </ul>
        <div className="top-actions">
          <button className="search-btn" onClick={onSearch} aria-label="Search the site">
            <Icon name="search" /><span>Search</span><kbd>{mac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        </div>
      </nav>
      <nav className="tabbar" aria-label="Sections">
        {SECTIONS.map((s) => (
          <a key={s.id} href={'#' + s.id} className={active === s.id ? 'on' : ''} aria-current={active === s.id ? 'true' : undefined}>
            <Icon name={s.icon} /><span>{s.label}</span>
          </a>
        ))}
      </nav>
    </>
  )
}

// ⌘K / Ctrl-K: jump anywhere, or run a quick action.
export function CommandPalette({ open, onClose, actions }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef(null)
  const items = useMemo(() => [
    ...SECTIONS.map((s) => ({ group: 'Go to', label: s.label, icon: s.icon, href: '#' + s.id })),
    { group: 'Go to', label: 'Repertoire', icon: 'music', href: '#repertoire' },
    { group: 'Go to', label: 'Performance videos', icon: 'play', href: '#videos' },
    { group: 'Go to', label: 'Volunteering', icon: 'heart', href: '#volunteering' },
    ...projects.map((p) => ({ group: 'Projects', label: p.name, hint: p.stack.join(' · '), icon: 'grid', href: '#projects' })),
    ...repertoire.map((p) => ({ group: 'Repertoire', label: p.title, hint: p.composer, icon: 'music', href: '#repertoire' })),
    ...actions,
  ], [actions])
  const shown = items.filter((it) => `${it.label} ${it.hint ?? ''} ${it.group}`.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 12)

  useEffect(() => {
    if (!open) return
    setQ('')
    setSel(0)
    setTimeout(() => input.current?.focus(), 30)
  }, [open])

  function run(it) {
    onClose()
    if (it.run) it.run()
    else if (it.href) setTimeout(() => document.querySelector(it.href)?.scrollIntoView({ behavior: 'smooth' }), 60)
  }
  function onKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(shown.length - 1, s + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)) }
    else if (e.key === 'Enter' && shown[sel]) run(shown[sel])
    else if (e.key === 'Escape') onClose()
  }

  return (
    <div className={'layer palette-layer' + (open ? ' open' : '')} inert={!open}>
      <div className="backdrop" onClick={onClose} />
      <div className="palette" role="dialog" aria-modal="true" aria-label="Search">
        <label className="palette-input">
          <Icon name="search" />
          <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setSel(0) }} onKeyDown={onKey} placeholder={`Search ${profile.first}'s site…`} aria-label="Search" role="combobox" aria-expanded="true" aria-controls="palette-list" />
          <kbd>esc</kbd>
        </label>
        <ul id="palette-list" role="listbox">
          {shown.length === 0 && <li className="palette-empty muted">Nothing matches “{q}”.</li>}
          {shown.map((it, i) => (
            <li key={it.group + it.label} role="option" aria-selected={i === sel}>
              <button className={i === sel ? 'on' : ''} onMouseEnter={() => setSel(i)} onClick={() => run(it)}>
                <Icon name={it.icon} />
                <span className="p-label">{it.label}{it.hint && <span className="muted"> · {it.hint}</span>}</span>
                <span className="p-group mono">{it.group}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
