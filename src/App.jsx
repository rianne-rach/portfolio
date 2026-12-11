import { useCallback, useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import Nav, { CommandPalette } from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import StaffBackdrop from './components/StaffBackdrop.jsx'
import { About, Experience, Projects } from './components/Work.jsx'
import Music from './components/Music.jsx'
import { Contact, Volunteering } from './components/Contact.jsx'
import { Icon, useReveal } from './components/ui.jsx'
import { Link, PAGES, useRoute } from './router.jsx'
import { profile } from './data.js'
import { LensContext } from './lens.js'
import './styles.css'

const read = (k, fallback) => { try { return localStorage.getItem(k) ?? fallback } catch { return fallback } }
const save = (k, v) => { try { localStorage.setItem(k, v) } catch { /* storage blocked */ } }
const themeFor = (lens) => (lens === 'score' ? 'light' : 'dark')

const BLURBS = {
  '/about': 'Background and education',
  '/experience': 'Jobs and internship',
  '/projects': 'Work, personal and class projects',
  '/music': 'Ensembles, repertoire and performances',
  '/volunteering': 'Teaching and service',
  '/contact': 'Email, LinkedIn and résumé',
}

// Home: the hero plus a tile for every page.
function Home() {
  return (
    <>
      <Hero />
      <main>
        <ul className="explore" data-reveal>
          {PAGES.filter((p) => p.path !== '/').map((p) => (
            <li key={p.path}>
              <Link to={p.path} className="card explore-tile">
                <span className="tile-icon"><Icon name={p.icon} /></span>
                <strong>{p.label}</strong>
                <span className="muted">{BLURBS[p.path]}</span>
                <span className="go" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}

export default function App() {
  const path = useRoute()
  // Engineer uses dark mode and Musician uses light. The theme button can
  // still switch either one.
  const [lens, setLensState] = useState(() => read('lens', 'code'))
  const [theme, setTheme] = useState(() => read('theme', themeFor(read('lens', 'code'))))
  const [palette, setPalette] = useState(false)
  useReveal(path)

  // Cross-fade between the two looks where the browser supports it.
  const setLens = useCallback((v) => {
    const apply = () => {
      const root = document.documentElement
      root.dataset.lens = v
      root.dataset.theme = themeFor(v)
      setLensState(v)
      setTheme(themeFor(v))
    }
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
    // The timer applies the change anyway if the browser never runs the
    // transition (for example in a background tab).
    let done = false
    const run = () => { if (!done) { done = true; flushSync(apply) } }
    document.startViewTransition(run)
    setTimeout(run, 400)
  }, [])

  useEffect(() => { document.documentElement.dataset.theme = theme; save('theme', theme) }, [theme])
  useEffect(() => { document.documentElement.dataset.lens = lens; save('lens', lens) }, [lens])
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((o) => !o) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    const page = PAGES.find((p) => p.path === path)
    document.title = page && path !== '/' ? `${page.label} · ${profile.name}` : `${profile.name} · Software Engineer & Musician`
  }, [path])

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  const actions = useMemo(() => [
    { group: 'Actions', label: 'Download résumé', icon: 'doc', run: () => window.open(profile.resume, '_blank') },
    { group: 'Actions', label: 'Email Rachelann', icon: 'mail', run: () => { window.location.href = `mailto:${profile.email}` } },
    { group: 'Actions', label: 'Switch light / dark', icon: 'moon', run: toggleTheme },
    { group: 'Actions', label: 'View as engineer', icon: 'grid', run: () => setLens('code') },
    { group: 'Actions', label: 'View as musician', icon: 'music', run: () => setLens('score') },
  ], [toggleTheme, setLens])

  const page = {
    '/': null,
    '/about': <About />,
    '/experience': <Experience />,
    '/projects': <Projects />,
    '/music': <Music />,
    '/volunteering': <Volunteering />,
    '/contact': <Contact />,
  }[path]

  return (
    <LensContext.Provider value={{ lens, setLens }}>
      <a className="skip" href="#content">Skip to content</a>
      {lens === 'score' && <StaffBackdrop />}
      <Nav path={path} theme={theme} toggleTheme={toggleTheme} onSearch={() => setPalette(true)} />
      <div id="content" key={path} className="page">
        {path === '/' ? <Home /> : <main className="page-main">{page}</main>}
      </div>
      <footer className="footer">
        <Link to="/contact" className="footer-name">{profile.name}</Link>
        <ul className="footer-links">
          <li><a href={`mailto:${profile.email}`}><Icon name="mail" />{profile.email}</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" />LinkedIn</a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" />GitHub</a></li>
          <li><a href={profile.resume} target="_blank" rel="noreferrer"><Icon name="doc" />Résumé</a></li>
        </ul>
      </footer>
      <CommandPalette open={palette} onClose={() => setPalette(false)} actions={actions} />
    </LensContext.Provider>
  )
}

