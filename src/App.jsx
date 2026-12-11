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
  '/about': 'Who I am, in code and in music',
  '/experience': 'IT, AI agents, teaching and leadership',
  '/projects': 'Sixteen apps, from coursework to work tools',
  '/music': 'Ensembles, repertoire, teachers and videos',
  '/volunteering': 'Teaching, service and the Messiah',
  '/contact': 'Email, LinkedIn, GitHub and résumé',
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
  // "Engineer" (dark) or "Musician" (light). The switch also sets the theme;
  // the theme button then flips light/dark on its own.
  const [lens, setLensState] = useState(() => read('lens', 'code'))
  const [theme, setTheme] = useState(() => read('theme', themeFor(read('lens', 'code'))))
  const [palette, setPalette] = useState(false)
  useReveal(path)

  // Switching restyles the whole page, so cross-fade it where supported.
  const setLens = useCallback((v) => {
    const apply = () => {
      const root = document.documentElement
      root.dataset.lens = v
      root.dataset.theme = themeFor(v)
      setLensState(v)
      setTheme(themeFor(v))
    }
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()
    // The browser runs this once it has captured the old page; the timer is a
    // safety net in case it never gets a frame (e.g. a background tab).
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
    document.title = page && path !== '/' ? `${page.label} · ${profile.name}` : `${profile.name} · Software Engineer & Vocalist`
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
        <span className="tech-only mono">~/rachelann · GVSU SWE ’28 · Music minor</span>
        <span className="mono muted">built with React + Vite · deployed on Vercel · press {navigator.platform?.includes('Mac') ? '⌘' : 'Ctrl'}K</span>
      </footer>
      <CommandPalette open={palette} onClose={() => setPalette(false)} actions={actions} />
    </LensContext.Provider>
  )
}

