import { sfx } from '../sound'
import { useEffect, useState } from 'react'
import { profile } from '../data'

// Smoothly scroll to a section, leaving room for a sticky header.
export function scrollToId(id, offset = 72) {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top: y, behavior: 'smooth' })
}

// Which section is currently in view (for highlighting the menu).
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      // At the very bottom, highlight the last section.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = ids[ids.length - 1]
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])
  return active
}

// Copy the email address and briefly show "Copied".
export function useCopy() {
  const [copied, setCopied] = useState(false)
  const copy = async (text = profile.email) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const t = document.createElement('textarea')
      t.value = text
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    sfx.ok()
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return [copied, copy]
}

// True only if the CV PDF really exists in /public.
export function useCvAvailable() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    fetch(profile.cv, { method: 'HEAD' })
      .then((r) => setOk(r.ok && (r.headers.get('content-type') || '').includes('pdf')))
      .catch(() => setOk(false))
  }, [])
  return ok
}

// Reveal-on-scroll: adds "in" class to elements with [data-reveal].
export function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}
