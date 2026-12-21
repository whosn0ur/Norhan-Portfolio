import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { profile } from '../data'
import { useTall, useTyped, calm } from './hooks'
import { sfx } from '../sound'
import './scene.css'

// The explorable scene: wide (1600x900) and tall (800x1300) drawings,
// a button above each object, and the "fly into the object" transition.
export default function SceneShell({ spots, render, intro, hint, className = '', bg }) {
  const tall = useTall()
  const mode = tall ? 'tall' : 'wide'
  const [W, H] = tall ? [800, 1300] : [1600, 900]
  const navigate = useNavigate()
  const [hover, setHover] = useState(null)
  const heroRef = useRef(null)

  // Keep every button on screen: slide it sideways if it would poke past an edge,
  // and move its pin the other way so it still points at its building.
  const labels = spots.map((s) => s.name).join('|')
  useLayoutEffect(() => {
    const fit = () => {
      const hero = heroRef.current
      if (!hero) return
      const hb = hero.getBoundingClientRect()
      const left = Math.max(hb.left, 0) + 6
      const right = Math.min(hb.right, window.innerWidth) - 6
      hero.querySelectorAll('.tag.btn').forEach((t) => {
        t.style.marginLeft = '0px'
        t.style.setProperty('--pin', '0px')
        const r = t.getBoundingClientRect()
        let dx = 0
        if (r.left < left) dx = left - r.left
        else if (r.right > right) dx = right - r.right
        if (dx) {
          const max = r.width / 2 - 16
          t.style.marginLeft = `${dx}px`
          t.style.setProperty('--pin', `${Math.max(-max, Math.min(max, -dx))}px`)
        }
      })
    }
    fit()
    window.addEventListener('resize', fit)
    document.fonts?.ready.then(fit)
    return () => window.removeEventListener('resize', fit)
  }, [tall, labels])

  const pct = ([x, y, w, h]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%` })
  const enter = (e, to, box) => {
    if (!to || calm() || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    sfx.enter()
    navigate(to)
  }

  return (
    <div ref={heroRef} className={`hero ${tall ? 'tall' : ''} ${className}`} style={{ background: bg }}>
      <div className="stage">
        <svg className="room" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          {render({ tall, mode, hover, W, H })}
        </svg>

        {hint && !tall && <p className="hint">{hint}</p>}

        <nav aria-label="Sections">
          {/* big buildings first, smaller ones later so they sit on top (buttons are above all of them) */}
          {[...spots].filter((s) => s[mode]).sort((a, b) => b[mode][2] * b[mode][3] - a[mode][2] * a[mode][3]).map((s) => {
            const box = s[mode]
            const align = s.align && typeof s.align === 'object' ? s.align[mode] : s.align
            const props = {
              className: `hot ${s.tagBottom ? 'tag-bottom' : ''} ${align ? `tag-${align}` : ''} ${s.className || ''}`,
              style: pct(box),
              'data-sfx': s.to || s.onClick ? 'own' : undefined,
              onMouseEnter: () => { setHover(s.id); sfx.hover() },
              onMouseLeave: () => setHover(null),
              onFocus: () => setHover(s.id),
              onBlur: () => setHover(null),
            }
            const label = s.noTag ? <span className="sr">{s.name}</span> : (
              <span className="tag btn">
                {s.icon && <span className="ico" aria-hidden="true">{s.icon}</span>}
                <b>{s.name}</b>
                {s.value && <small>{s.value}</small>}
                {s.arrow !== false && <i aria-hidden="true">{s.href ? '↗' : '→'}</i>}
              </span>
            )
            if (s.onClick) return <button key={s.id} type="button" {...props} onClick={s.onClick} aria-pressed={s.pressed} aria-label={s.aria}>{label}</button>
            if (s.href) return <a key={s.id} {...props} href={s.href} target="_blank" rel="noreferrer">{label}</a>
            return <Link key={s.id} {...props} to={s.to} onClick={(e) => enter(e, s.to, box)}>{label}</Link>
          })}
        </nav>

        {intro && (
          <div className={`screen ${intro.className || ''}`} style={pct(intro[mode])}>
            <IntroCard />
          </div>
        )}
      </div>
    </div>
  )
}

// Her intro, shown on the billboard.
function IntroCard() {
  const typed = useTyped("SELECT * FROM talent WHERE name = 'Norhan';")
  return (
    <>
      <p className="sql"><span>&gt;</span> {typed}<i className="caret" /></p>
      <div className="who">
        <div className="mono-badge">NH</div>
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
        </div>
      </div>
      <p className="row">
        <a className="pill yellow" href={profile.cv} target="_blank" rel="noreferrer">Open my CV ↗</a>
      </p>
    </>
  )
}

// Wraps a drawn object so it lifts when its button is hovered.
export function Lift({ id, hover, children, className = '' }) {
  return <g className={`obj ${hover === id ? 'up' : ''} ${className}`}>{children}</g>
}
