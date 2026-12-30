import SceneShell, { Lift } from './SceneShell'
import { profile } from '../data'
import { calm, useTall } from './hooks'
import { useTheme } from '../theme'
import { sfx } from '../sound'

const ink = '#111113', panel = '#3A3C42', silver = '#D9DADC', yellow = '#FFC93C', white = '#FAFAF7'
const mono = 'JetBrains Mono, monospace'

// Data City: every building is a bar in a bar chart, with a button on top.
// Day in light mode, night in dark mode.
const L = {
  wide: {
    ground: 770,
    billboard: [480, 70, 520, 330],
    b: {
      about: [20, 520, 175, 250],
      education: [210, 380, 200, 390],
      projects: [560, 430, 360, 340],
      skills: [1020, 160, 170, 610],
      experience: [1210, 380, 180, 390],
      cv: [1405, 610, 90, 160],
      contact: [1505, 450, 85, 320],
      recommendations: [428, 590, 116, 180],
    },
    sky: [1330, 80],
    grid: [152, 306, 461, 615],
    cars: [800, 860],
  },
  tall: {
    ground: 1220,
    billboard: [60, 125, 680, 360],
    b: {
      skills: [30, 720, 200, 500],
      projects: [300, 560, 200, 660],
      education: [530, 790, 255, 430],
      about: [20, 1010, 170, 210],
      cv: [200, 1090, 90, 130],
      experience: [470, 1030, 150, 190],
      contact: [690, 1110, 100, 110],
      recommendations: [335, 1080, 110, 140],
    },
    sky: [690, 535],
    grid: [700, 860, 1020],
    cars: [1245, 1280],
  },
}

// what sits on each roof (antenna, dome, chimney): the button goes above it
const roofTop = (id, tall) => ({ about: 40, education: 10, skills: 84, contact: tall ? 0 : 76 }[id] || 0)

export const buttons = [
  { id: 'about', name: 'About me', value: 'Cairo' },
  { id: 'education', name: 'Education', value: '15+' },
  { id: 'skills', name: 'Skills', value: '66' },
  { id: 'experience', name: 'Experience', value: '4' },
  { id: 'cv', name: 'My CV', value: 'PDF' },
  { id: 'recommendations', name: 'Recommendations', value: '3' },
  { id: 'contact', name: 'Contact' },
]

function rnd(n) { const x = Math.sin(n * 99.13) * 43758.5; return x - Math.floor(x) }

function Windows({ x, y, w, h, seed, col = 26, row = 34 }) {
  const cols = Math.max(1, Math.floor((w - 20) / col))
  const rows = Math.max(1, Math.floor((h - 10) / row))
  const gx = (w - cols * 14) / (cols + 1)
  const out = []
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const on = rnd(seed * 31 + r * 7 + c * 3) < 0.38
    out.push(<rect key={`${r}-${c}`} className={`win ${on ? 'on' : ''}`} x={x + gx + c * (14 + gx)} y={y + r * row} width="14" height="20" rx="2" style={on ? { animationDelay: `${rnd(seed + r + c) * 6}s` } : undefined} />)
  }
  return <g>{out}</g>
}

// One building, drawn inside its box. Also used as the picture on each page's header.
export function Building({ id, box: [x, y, w, h], tall }) {
  const body = { fill: panel, stroke: ink, strokeWidth: 5 }
  const door = <rect x={x + w / 2 - 14} y={y + h - 40} width="28" height="40" rx="4" fill={ink} />
  if (id === 'about') return (
    <>
      <rect x={x + w * 0.68} y={y - 10} width="22" height="44" fill={panel} stroke={ink} strokeWidth="4" />
      {!calm() && [0, 1, 2].map((i) => <circle key={i} className="smoke" cx={x + w * 0.68 + 11} cy={y - 16} r="5" fill={i % 2 ? yellow : silver} style={{ animationDelay: `${i * 0.6}s` }} />)}
      <path d={`M${x - 8} ${y + 70} L${x + w / 2} ${y} L${x + w + 8} ${y + 70}Z`} fill={ink} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <rect x={x} y={y + 66} width={w} height={h - 66} {...body} />
      <rect x={x + 22} y={y + 96} width="44" height="40" rx="4" className="win" stroke={ink} strokeWidth="4" />
      <rect x={x + w - 66} y={y + 96} width="44" height="40" rx="4" className="win on" stroke={ink} strokeWidth="4" />
      <path d={`M${x + w / 2 - 10} ${y + 40} a8 8 0 0 1 10 -6 a8 8 0 0 1 10 6 q0 10 -10 18 q-10 -8 -10 -18z`} fill={yellow} />
      {door}
    </>
  )
  if (id === 'education') return (
    <>
      <path d={`M${x + w / 2 - 50} ${y + 40} a50 46 0 0 1 100 0z`} fill={silver} stroke={ink} strokeWidth="5" />
      <path d={`M${x + w / 2} ${y - 6} l40 16 -40 16 -40 -16z`} fill={ink} />
      <path d={`M${x + w / 2 + 40} ${y + 10} v18`} stroke={yellow} strokeWidth="4" />
      <path d={`M${x - 10} ${y + 92} L${x + w / 2} ${y + 40} L${x + w + 10} ${y + 92}Z`} fill={silver} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <text x={x + w / 2} y={y + 82} textAnchor="middle" fontFamily={mono} fontWeight="700" fontSize="16" fill={ink}>MIU</text>
      <rect x={x} y={y + 92} width={w} height={h - 92} fill={white} stroke={ink} strokeWidth="5" />
      {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={x + 14 + i * ((w - 46) / 4)} y={y + 108} width="18" height={h - 160} fill={silver} stroke={ink} strokeWidth="3" />)}
      <rect x={x} y={y + h - 40} width={w} height="12" fill={silver} stroke={ink} strokeWidth="4" />
      {door}
    </>
  )
  if (id === 'projects') {
    const sign = y + h - (tall ? 234 : 64)
    return (
    <>
      <rect x={x} y={y} width={w} height={h} {...body} />
      <rect x={x - 8} y={y - 10} width={w + 16} height="18" rx="4" fill={ink} />
      <Windows x={x} y={y + 30} w={w} h={h - 80} seed={3} />
      <rect x={x + w / 2 - 70} y={sign} width="140" height="26" rx="6" fill={yellow} stroke={ink} strokeWidth="4" />
      <text x={x + w / 2} y={sign + 19} textAnchor="middle" fontFamily={mono} fontWeight="700" fontSize="14" fill={ink}>PROJECTS · 10</text>
      {door}
    </>
    )
  }
  if (id === 'skills') return (
    <>
      <path d={`M${x + w / 2} ${y - 70} V${y}`} stroke={ink} strokeWidth="6" />
      <circle className="blink" cx={x + w / 2} cy={y - 72} r="8" fill={yellow} stroke={ink} strokeWidth="3" />
      <rect x={x + 20} y={y} width={w - 40} height="30" fill={panel} stroke={ink} strokeWidth="5" />
      <rect x={x} y={y + 30} width={w} height={h - 30} {...body} />
      <Windows x={x} y={y + 50} w={w} h={h - 110} seed={7} />
      {door}
    </>
  )
  if (id === 'experience') return (
    <>
      <rect x={x} y={y} width={w} height={h} {...body} />
      <rect x={x + 16} y={y + 20} width={w - 32} height="34" rx="6" fill={ink} />
      <text x={x + w / 2} y={y + 43} textAnchor="middle" fontFamily={mono} fontWeight="700" fontSize="15" fill={yellow}>WORK</text>
      <Windows x={x} y={y + 74} w={w} h={h - 130} seed={11} col={30} />
      {door}
    </>
  )
  if (id === 'cv') return (
    <>
      <path d={`M${x - 8} ${y + 30} h${w + 16} l-10 -30 h-${w - 4}z`} fill={yellow} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
      <path d={`M${x + 4} ${y + 30} v-26 M${x + 26} ${y + 30} v-28 M${x + 48} ${y + 30} v-28 M${x + 70} ${y + 30} v-26`} stroke={ink} strokeWidth="3" />
      <rect x={x} y={y + 30} width={w} height={h - 30} fill={white} stroke={ink} strokeWidth="5" />
      <g className="paper">
        <rect x={x + 14} y={y + 46} width={w - 28} height="56" rx="3" fill={white} stroke={ink} strokeWidth="3" />
        <text x={x + w / 2} y={y + 70} textAnchor="middle" fontFamily={mono} fontWeight="700" fontSize="18" fill={ink}>CV</text>
        <rect x={x + 22} y={y + 80} width={w - 44} height="5" rx="2" fill={silver} />
        <rect x={x + 22} y={y + 90} width={(w - 44) * 0.6} height="5" rx="2" fill={yellow} />
      </g>
      <rect x={x - 4} y={y + h - 30} width={w + 8} height="14" fill={panel} stroke={ink} strokeWidth="4" />
    </>
  )
  if (id === 'contact') return (
    <>
      {!tall && (
        <>
          <path d={`M${x + w / 2} ${y - 50} V${y}`} stroke={ink} strokeWidth="6" />
          <path d={`M${x + w / 2 - 22} ${y - 2} L${x + w / 2} ${y - 44} L${x + w / 2 + 22} ${y - 2}`} fill="none" stroke={ink} strokeWidth="4" />
          <circle cx={x + w / 2} cy={y - 52} r="7" fill={yellow} stroke={ink} strokeWidth="3" />
          {[1, 2].map((i) => <path key={i} className="wave" style={{ animationDelay: `${i * 0.4}s` }} d={`M${x + w / 2 - 10 - i * 10} ${y - 62 - i * 4} a${12 + i * 10} ${12 + i * 10} 0 0 1 ${20 + i * 20} 0`} fill="none" stroke={yellow} strokeWidth="4" strokeLinecap="round" />)}
        </>
      )}
      <rect x={x} y={y} width={w} height={h} {...body} />
      <rect x={x + 12} y={y + 18} width={w - 24} height="44" rx="5" fill={white} stroke={ink} strokeWidth="4" />
      <path d={`M${x + 12} ${y + 20} l${(w - 24) / 2} 24 l${(w - 24) / 2} -24`} fill="none" stroke={ink} strokeWidth="4" />
      {h > 200 && <Windows x={x} y={y + 80} w={w} h={h - 136} seed={13} col={34} />}
      {door}
    </>
  )
  if (id === 'recommendations') return (
    <>
      {/* a speech bubble on the roof: what people say about her */}
      <path d={`M${x + 12} ${y} h${w - 24} a12 12 0 0 1 12 12 v40 a12 12 0 0 1 -12 12 h-${w / 2 - 22} l-22 20 v-20 h-${w / 2 - 24} a12 12 0 0 1 -12 -12 v-40 a12 12 0 0 1 12 -12z`} fill={yellow} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      {[-26, 0, 26].map((d) => <path key={d} d={`M${x + w / 2 + d} ${y + 44} l-9 -9 a5.5 5.5 0 0 1 9 -6 a5.5 5.5 0 0 1 9 6z`} fill={ink} />)}
      <rect x={x} y={y + 84} width={w} height={h - 84} fill={white} stroke={ink} strokeWidth="5" />
      <rect x={x - 6} y={y + 80} width={w + 12} height="14" rx="4" fill={ink} />
      <rect x={x + 14} y={y + 104} width="22" height="22" rx="3" className="win on" stroke={ink} strokeWidth="3" />
      <rect x={x + w - 36} y={y + 104} width="22" height="22" rx="3" className="win on" stroke={ink} strokeWidth="3" />
      {door}
    </>
  )
  return null
}

// A building on its own, for page headers.
export function BuildingArt({ id }) {
  const box = L.wide.b[id]
  const top = roofTop(id, false) + 16
  const [x, y, w, h] = box
  return (
    <svg className="head-art" viewBox={`${x - 20} ${y - top} ${w + 40} ${h + top + 10}`} aria-hidden="true">
      <Building id={id} box={box} />
    </svg>
  )
}

function Car({ y, back, delay, color }) {
  return (
    <g className={`car ${back ? 'back' : ''}`} style={{ animationDelay: `${delay}s` }} onClick={sfx.honk}>
      <g transform={back ? `translate(0 ${y}) scale(-1 1)` : `translate(0 ${y})`}>
        <rect x="-60" y="-26" width="120" height="30" rx="10" fill={color} stroke={ink} strokeWidth="4" />
        <path d="M-36 -26 l14 -20 h40 l16 20z" fill={color} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
        <rect x="-22" y="-40" width="22" height="12" rx="2" fill={silver} />
        <circle cx="-34" cy="6" r="11" fill={ink} /><circle cx="34" cy="6" r="11" fill={ink} />
        <path className="beam" d="M60 -14 l80 -14 v32z" fill={yellow} opacity=".22" />
        <circle cx="58" cy="-14" r="5" fill={yellow} />
        <rect x="-50" y="-54" width="18" height="16" rx="3" fill={yellow} stroke={ink} strokeWidth="3" />
        <rect x="-28" y="-54" width="18" height="16" rx="3" fill={white} stroke={ink} strokeWidth="3" />
      </g>
    </g>
  )
}

function Cloud({ x, y, s, delay }) {
  return (
    <g className="cloud" style={{ animationDelay: `${delay}s` }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-60 20 a30 30 0 0 1 20 -44 a38 38 0 0 1 70 -6 a28 28 0 0 1 36 30 a20 20 0 0 1 -6 20z" fill={white} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      </g>
    </g>
  )
}

export default function City() {
  const { theme, toggle } = useTheme()
  const night = theme === 'dark'
  const phone = useTall()

  const spot = (id, mode) => {
    const [x, y, w, h] = L[mode].b[id]
    const up = roofTop(id, mode === 'tall')
    return [x, y - up, w, h + up]
  }
  const sky = (mode) => {
    const [x, y] = L[mode].sky
    const r = mode === 'tall' ? 40 : 54
    return [x - r, y - r, r * 2, r * 2]
  }

  const spots = [
    // the billboard: her intro, and the way into Projects
    { id: 'projects', name: 'Projects', value: '10', to: '/projects', wide: L.wide.billboard, tall: L.tall.billboard },
    // the tower under the billboard (with the PROJECTS sign) opens Projects too
    { id: 'tower', name: 'Projects', to: '/projects', noTag: true, wide: L.wide.b.projects, tall: L.tall.b.projects },
    ...buttons.map((b) => ({
      ...b,
      to: b.id === 'cv' ? undefined : `/${b.id}`,
      href: b.id === 'cv' ? profile.cv : undefined,
      // no room above this one on phones, so its button goes on the road
      tagBottom: phone && b.id === 'recommendations',
      wide: spot(b.id, 'wide'),
      tall: spot(b.id, 'tall'),
    })),
    {
      id: 'sky', name: night ? 'Day mode' : 'Night mode', icon: night ? '☀' : '☾', arrow: false, tagBottom: true,
      aria: night ? 'Switch to light mode' : 'Switch to dark mode', onClick: toggle,
      wide: sky('wide'), tall: sky('tall'),
    },
  ]

  const render = ({ tall, mode, hover, W, H }) => {
    const l = L[mode]
    const g = l.ground
    const [bx, by, bw, bh] = l.billboard
    const [sx, sy] = l.sky
    const R = tall ? 30 : 42
    const stars = Array.from({ length: tall ? 40 : 60 }, (_, i) => [rnd(i + 1) * W, rnd(i + 50) * (g - 300), 1.5 + rnd(i + 9) * 2.5])
    const tower = l.b.projects
    return (
      <>
        <defs>
          <linearGradient id="sky-night" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#151518" /><stop offset="1" stopColor="#2B2D31" />
          </linearGradient>
          <linearGradient id="sky-day" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C9CACE" /><stop offset="1" stopColor="#F4F4F1" />
          </linearGradient>
          <mask id="crescent">
            <rect x={sx - 80} y={sy - 80} width="160" height="160" fill="#fff" />
            <circle cx={sx + R * 0.5} cy={sy - R * 0.3} r={R * 0.86} fill="#000" />
          </mask>
        </defs>
        <rect x={-3000} y={-200} width={W + 6000} height={g + 200} fill={night ? 'url(#sky-night)' : 'url(#sky-day)'} />

        {night
          ? stars.map(([x, y, r], i) => <circle key={i} className={i % 3 ? '' : 'twinkle'} style={{ animationDelay: `${i * 0.37}s` }} cx={x} cy={y} r={r} fill={i % 7 ? silver : yellow} />)
          : !calm() && (tall
            ? [[120, 560, 0.6, 0], [520, 520, 0.5, -14]]
            : [[220, 150, 0.9, 0], [1460, 250, 0.7, -12], [900, 60, 0.6, -24]]).map(([x, y, s, d], i) => <Cloud key={i} x={x} y={y} s={s} delay={d} />)}

        {/* chart grid: the skyline is a bar chart */}
        {l.grid.map((y, i) => (
          <g key={y}>
            <path d={`M-3000 ${y} H${W + 3000}`} stroke={night ? '#45474d' : '#b4b6ba'} strokeWidth="2" strokeDasharray="6 10" />
            <text x="12" y={y - 8} fontFamily={mono} fontSize="13" fill={night ? '#6e7076' : '#8b8d93'}>{(l.grid.length - i) * 15}</text>
          </g>
        ))}

        {/* sun or moon: also the light/dark switch */}
        <g className={`obj ${hover === 'sky' ? 'up' : ''}`}>
          {night ? (
            <circle cx={sx} cy={sy} r={R} fill={yellow} stroke={ink} strokeWidth="5" mask="url(#crescent)" />
          ) : (
            <>
              <g className="spin" style={{ transformOrigin: `${sx}px ${sy}px` }}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <path key={i} d={`M${sx} ${sy - R - 10} v-16`} stroke={ink} strokeWidth="6" strokeLinecap="round" transform={`rotate(${i * 45} ${sx} ${sy})`} />
                ))}
              </g>
              <circle cx={sx} cy={sy} r={R} fill={yellow} stroke={ink} strokeWidth="5" />
            </>
          )}
        </g>

        {/* the billboard with her intro, on top of the Projects tower */}
        <g>
          <path d={`M${bx + bw * 0.38} ${by + bh} V${tower[1]} M${bx + bw * 0.62} ${by + bh} V${tower[1]}`} stroke={ink} strokeWidth="12" />
          <rect x={bx} y={by} width={bw} height={bh} rx="16" fill={ink} stroke={ink} strokeWidth="6" />
          <rect x={bx + 14} y={by + 14} width={bw - 28} height={bh - 28} rx="8" fill="#1C1D20" />
          {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={bx + 40 + i * ((bw - 80) / 5)} cy={by - 6} r="6" fill={yellow} stroke={ink} strokeWidth="3" />)}
        </g>

        {/* ground and road */}
        <rect x={-3000} y={g} width={W + 6000} height={H} fill={night ? '#1C1D20' : '#3A3C42'} />
        <rect x={-3000} y={g} width={W + 6000} height="16" fill={night ? panel : silver} />
        <path d={`M-3000 ${g} H${W + 3000}`} stroke={ink} strokeWidth="6" />
        <path d={`M-3000 ${g + (tall ? 52 : 64)} H${W + 3000}`} stroke={yellow} strokeWidth="5" strokeDasharray="34 26" />

        <Building id="projects" box={tower} tall={tall} />
        {/* big buildings at the back, small ones in front */}
        {[...buttons].sort((a, b) => area(l.b[b.id]) - area(l.b[a.id])).map(({ id }) => (
          <Lift key={id} id={id} hover={hover}>
            <Building id={id} box={l.b[id]} tall={tall} />
          </Lift>
        ))}

        {!calm() && (
          <>
            <Car y={l.cars[0]} delay={0} color={silver} />
            <Car y={l.cars[0]} delay={-5} color={yellow} />
            {!tall && <Car y={l.cars[1]} back delay={-3} color={white} />}
          </>
        )}
      </>
    )
  }

  return (
    <SceneShell
      className={`city ${night ? 'night' : 'day'}`}
      bg={night ? '#151518' : '#C9CACE'}
      hint="Click a building to explore"
      spots={spots}
      render={render}
      intro={{ wide: inset(L.wide.billboard, 22), tall: inset(L.tall.billboard, 18) }}
    />
  )
}

const area = ([, , w, h]) => w * h

function inset([x, y, w, h], p) { return [x + p, y + p, w - p * 2, h - p * 2] }
