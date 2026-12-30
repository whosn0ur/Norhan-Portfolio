import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { profile } from './data'
import { useTheme } from './theme'
import { sfx, setMuted, useMuted } from './sound'
import { ShortVersion, Projects, Experience, Skills, Education, About, Contact, Recommendations, Lost } from './pages/Pages'
import City from './scene/City'

const menu = [
  { to: '/projects', name: 'Projects' },
  { to: '/experience', name: 'Experience' },
  { to: '/skills', name: 'Skills' },
  { to: '/education', name: 'Education' },
  { to: '/recommendations', name: 'Recommendations' },
  { to: '/about', name: 'About' },
  { to: '/contact', name: 'Contact' },
]
const ext = { target: '_blank', rel: 'noreferrer' }

function ThemeSwitch() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button type="button" className="theme" data-sfx="own" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>
      <span className={`knob ${dark ? 'on' : ''}`} aria-hidden="true">{dark ? '☾' : '☀'}</span>
    </button>
  )
}

function SoundSwitch() {
  const muted = useMuted()
  return (
    <button
      type="button"
      className="sound"
      data-sfx="own"
      aria-pressed={!muted}
      aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
      title={muted ? 'Sound off' : 'Sound on'}
      onClick={() => { setMuted(!muted); if (muted) setTimeout(() => sfx.click(), 0) }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
        {muted
          ? <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          : <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />}
      </svg>
    </button>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  // a soft click for every button and link (objects in the city make their own sounds)
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest?.('a, button')
      if (el && !el.closest('[data-sfx]')) sfx.click()
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    setOpen(false)
    const page = menu.find((m) => m.to === pathname)
    document.title = page ? `${page.name} · Norhan Hazem` : 'Norhan Hazem · Data Analyst'
  }, [pathname])

  return (
    <>
      <header className={`top ${open ? 'open' : ''}`}>
        <Link className="brand" to="/">norhan<b>.</b>data</Link>
        <SoundSwitch />
        <ThemeSwitch />
        <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="menu" aria-label="Main">
          {menu.map((m) => <NavLink key={m.to} to={m.to}>{m.name}</NavLink>)}
          <a className="pill yellow" href={profile.cv} {...ext}>My CV</a>
        </nav>
      </header>

      <main key={pathname}>
        <Routes>
          <Route path="/" element={<><City /><ShortVersion /></>} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/education" element={<Education />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Lost />} />
        </Routes>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p className="foot-big">Let's talk <b>data.</b></p>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <p className="row">
            <a href={profile.linkedin} {...ext}>LinkedIn</a>
            <a href={profile.github} {...ext}>GitHub</a>
            <a href={profile.cv} {...ext}>CV</a>
          </p>
        </div>
      </footer>
    </>
  )
}
