import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from './ui.jsx'
import { Link, PAGES, navigate } from '../router.jsx'
import { profile, projects, repertoire } from '../data.js'

export default function Nav({ path, theme, toggleTheme, onSearch }) {
  const [menu, setMenu] = useState(false)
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
      <nav className={'topbar' + (scrolled ? ' scrolled' : '')} aria-label="Site">
        <div className="top-left">
          <button className="icon-btn menu-btn" onClick={() => setMenu(true)} aria-label="Open pages menu" aria-expanded={menu}>
            <span className="burger" aria-hidden="true"><i /><i /><i /></span>
          </button>
          <Link to="/" className="monogram" aria-label="Home"><span>R</span><span className="serif">E</span></Link>
        </div>
        <span className="page-name">{path !== '/' && PAGES.find((p) => p.path === path)?.label}</span>
        <div className="top-actions">
          <button className="search-btn" onClick={onSearch} aria-label="Search the site">
            <Icon name="search" /><span>Search</span><kbd>{mac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        </div>
      </nav>
      <SidePanel open={menu} onClose={() => setMenu(false)} path={path} />
    </>
  )
}

// The side panel: every page, slid in from the left.
function SidePanel({ open, onClose, path }) {
  const panel = useRef(null)
  useEffect(() => {
    if (!open) return
    panel.current?.focus({ preventScroll: true })
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div className={'layer drawer-layer' + (open ? ' open' : '')} inert={!open}>
      <div className="backdrop" onClick={onClose} />
      <aside ref={panel} className="drawer" role="dialog" aria-modal="true" aria-label="Pages" tabIndex={-1}>
        <div className="drawer-head">
          <span className="drawer-name">{profile.first} <span className="serif">{profile.last}</span></span>
          <button className="icon-btn" onClick={onClose} aria-label="Close menu"><Icon name="close" /></button>
        </div>
        <ul className="drawer-list">
          {PAGES.map((p, i) => (
            <li key={p.path} style={{ '--i': i }}>
              <Link to={p.path} onClick={onClose} className={path === p.path ? 'on' : ''} aria-current={path === p.path ? 'page' : undefined}>
                <Icon name={p.icon} />
                <span>{p.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="drawer-foot">
          <Link to="/music" anchor="videos" onClick={onClose} className="drawer-extra"><Icon name="play" />Performance videos</Link>
          <a className="drawer-extra" href={profile.resume} target="_blank" rel="noreferrer"><Icon name="doc" />Résumé (PDF)</a>
        </div>
      </aside>
    </div>
  )
}

// ⌘K / Ctrl-K: jump to any page or item, or run a quick action.
export function CommandPalette({ open, onClose, actions }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef(null)
  const items = useMemo(() => [
    ...PAGES.map((p) => ({ group: 'Pages', label: p.label, icon: p.icon, to: p.path })),
    { group: 'Pages', label: 'Repertoire', icon: 'music', to: '/music', anchor: 'repertoire' },
    { group: 'Pages', label: 'Performance videos', icon: 'play', to: '/music', anchor: 'videos' },
    ...projects.map((p) => ({ group: 'Projects', label: p.name, hint: p.stack.join(' · '), icon: 'grid', to: '/projects', anchor: 'p-' + p.id })),
    ...repertoire.map((p) => ({ group: 'Repertoire', label: p.title, hint: p.composer, icon: 'music', to: '/music', anchor: 'repertoire' })),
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
    else navigate(it.to, it.anchor)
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
