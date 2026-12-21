import { useEffect, useState } from 'react'

export const calm = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Phones and portrait screens get the tall scene.
export function useTall() {
  const check = () => window.innerWidth < 760 || window.innerWidth / window.innerHeight < 0.78
  const [tall, setTall] = useState(check)
  useEffect(() => {
    const on = () => setTall(check())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return tall
}

// Types text out one character at a time.
export function useTyped(text, speed = 45, delay = 500) {
  const [n, setN] = useState(calm() ? text.length : 0)
  useEffect(() => {
    if (n >= text.length) return
    const t = setTimeout(() => setN(n + 1), n === 0 ? delay : speed)
    return () => clearTimeout(t)
  }, [n, text, speed, delay])
  return text.slice(0, n)
}
