import { useCallback, useEffect, useMemo, useState } from 'react'
import Nav, { CommandPalette } from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import { About, Experience, Projects } from './components/Work.jsx'
import Music from './components/Music.jsx'
import { Contact, Volunteering } from './components/Contact.jsx'
import { useReveal } from './components/ui.jsx'
import { profile } from './data.js'
import './styles.css'

const read = (k, fallback) => { try { return localStorage.getItem(k) ?? fallback } catch { return fallback } }
const save = (k, v) => { try { localStorage.setItem(k, v) } catch { /* storage blocked */ } }

export default function App() {
  const [theme, setTheme] = useState(() => read('theme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  // "Engineer" or "Musician": tints the accent and swaps the hero card.
  const [lens, setLens] = useState(() => read('lens', 'code'))
  const [palette, setPalette] = useState(false)
  useReveal()

  useEffect(() => { document.documentElement.dataset.theme = theme; save('theme', theme) }, [theme])
  useEffect(() => { document.documentElement.dataset.lens = lens; save('lens', lens) }, [lens])
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((o) => !o) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  const actions = useMemo(() => [
    { group: 'Actions', label: 'Download résumé', icon: 'doc', run: () => window.open(profile.resume, '_blank') },
    { group: 'Actions', label: 'Email Rachelann', icon: 'mail', run: () => { window.location.href = `mailto:${profile.email}` } },
    { group: 'Actions', label: 'Switch light / dark', icon: 'moon', run: toggleTheme },
    { group: 'Actions', label: 'View as engineer', icon: 'grid', run: () => setLens('code') },
    { group: 'Actions', label: 'View as musician', icon: 'music', run: () => setLens('score') },
  ], [toggleTheme])

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Nav theme={theme} toggleTheme={toggleTheme} onSearch={() => setPalette(true)} />
      <Hero lens={lens} setLens={setLens} />
      <main>
        <About />
        <Experience />
        <Projects />
        <Music />
        <Volunteering />
        <Contact />
      </main>
      <footer className="footer">
        <span className="mono">~/rachelann · GVSU SWE ’28 · Music minor</span>
        <span className="mono muted">built with React + Vite · deployed on Vercel · press {navigator.platform?.includes('Mac') ? '⌘' : 'Ctrl'}K</span>
      </footer>
      <CommandPalette open={palette} onClose={() => setPalette(false)} actions={actions} />
    </>
  )
}
