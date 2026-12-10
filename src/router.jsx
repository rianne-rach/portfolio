import { useEffect, useState } from 'react'

// A tiny path router: each page has its own URL (/projects, /music...).
// vercel.json sends every path to index.html so deep links work.

export const PAGES = [
  { path: '/', label: 'Home', icon: 'home' },
  { path: '/about', label: 'About', icon: 'person' },
  { path: '/experience', label: 'Experience', icon: 'briefcase' },
  { path: '/projects', label: 'Projects', icon: 'grid' },
  { path: '/music', label: 'Music', icon: 'music' },
  { path: '/volunteering', label: 'Volunteering', icon: 'heart' },
  { path: '/contact', label: 'Contact', icon: 'mail' },
]

const listeners = new Set()
const current = () => (PAGES.some((p) => p.path === window.location.pathname) ? window.location.pathname : '/')

// Go to a page, optionally scrolling to an element on it.
export function navigate(path, anchor) {
  if (path !== window.location.pathname) window.history.pushState({}, '', path)
  listeners.forEach((fn) => fn(current()))
  requestAnimationFrame(() => {
    const el = anchor && document.getElementById(anchor)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  })
}

export function useRoute() {
  const [path, setPath] = useState(current)
  useEffect(() => {
    listeners.add(setPath)
    const onPop = () => setPath(current())
    window.addEventListener('popstate', onPop)
    return () => { listeners.delete(setPath); window.removeEventListener('popstate', onPop) }
  }, [])
  return path
}

// An <a> that navigates without reloading the page.
export function Link({ to, anchor, children, onClick, ...rest }) {
  return (
    <a
      href={to + (anchor ? '#' + anchor : '')}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return
        e.preventDefault()
        onClick?.()
        navigate(to, anchor)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
