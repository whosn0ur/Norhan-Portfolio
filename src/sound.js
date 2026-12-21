import { useEffect, useState } from 'react'

// Small synthesized sound effects (Web Audio, no files). Mute is remembered.
let ctx = null
let muted = typeof localStorage !== 'undefined' && localStorage.getItem('nh-sound') === 'off'
const listeners = new Set()

function audio(create) {
  if (muted) return null
  if (!ctx) {
    if (!create) return null
    const A = window.AudioContext || window.webkitAudioContext
    if (!A) return null
    ctx = new A()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(a, { freq, to, dur = 0.12, type = 'sine', vol = 0.08, at = 0 }) {
  const t = a.currentTime + at
  const o = a.createOscillator()
  const g = a.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.008)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(a.destination)
  o.start(t)
  o.stop(t + dur + 0.02)
}

function whoosh(a, { dur = 0.45, from = 300, to = 3200, vol = 0.12 } = {}) {
  const t = a.currentTime
  const buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const src = a.createBufferSource()
  src.buffer = buf
  const f = a.createBiquadFilter()
  f.type = 'bandpass'
  f.Q.value = 1.2
  f.frequency.setValueAtTime(from, t)
  f.frequency.exponentialRampToValueAtTime(to, t + dur)
  const g = a.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  src.connect(f).connect(g).connect(a.destination)
  src.start(t)
}

export const sfx = {
  // soft tick when pointing at a building (only after the visitor has interacted once)
  hover() { const a = audio(false); if (a && a.state === 'running') tone(a, { freq: 1200, dur: 0.04, type: 'triangle', vol: 0.025 }) },
  // button press
  click() { const a = audio(true); if (a) tone(a, { freq: 420, to: 640, dur: 0.08, type: 'square', vol: 0.035 }) },
  // flying into a building
  enter() { const a = audio(true); if (a) { whoosh(a); tone(a, { freq: 660, to: 990, dur: 0.18, type: 'triangle', vol: 0.05, at: 0.25 }) } },
  // sunrise: notes going up
  day() { const a = audio(true); if (a) [523, 659, 784, 1046].forEach((f, i) => tone(a, { freq: f, dur: 0.22, type: 'triangle', vol: 0.06, at: i * 0.07 })) },
  // nightfall: notes going down
  night() { const a = audio(true); if (a) [784, 622, 523, 392].forEach((f, i) => tone(a, { freq: f, dur: 0.26, type: 'sine', vol: 0.07, at: i * 0.08 })) },
  // copying, success
  ok() { const a = audio(true); if (a) [880, 1320].forEach((f, i) => tone(a, { freq: f, dur: 0.12, type: 'sine', vol: 0.06, at: i * 0.08 })) },
  // car horn
  honk() { const a = audio(true); if (a) [0, 0.16].forEach((at) => { tone(a, { freq: 330, dur: 0.12, type: 'sawtooth', vol: 0.03, at }); tone(a, { freq: 415, dur: 0.12, type: 'sawtooth', vol: 0.03, at }) }) },
}

export function setMuted(m) {
  muted = m
  localStorage.setItem('nh-sound', m ? 'off' : 'on')
  if (m && ctx) ctx.suspend()
  listeners.forEach((f) => f(m))
}

export function useMuted() {
  const [m, setM] = useState(muted)
  useEffect(() => { listeners.add(setM); return () => listeners.delete(setM) }, [])
  return m
}
