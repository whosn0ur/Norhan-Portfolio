import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BuildingArt } from '../scene/City'
import {
  profile, stats, projects, projectCategories, experience, cvSkillAreas,
  skillGroups, education, certificationGroups, languages, recommendations,
} from '../data'
import { useCopy } from '../shared/hooks'
import { Arrow, Github, Check, Copy, Mail, Linkedin, Download } from '../shared/Icons'

const ext = { target: '_blank', rel: 'noreferrer' }

// Page header: where you are in the city, plus the building you walked into.
function Head({ id, stage, title, lead }) {
  return (
    <header className="page-head">
      <div className="wrap page-head-in">
        <div>
          <Link className="back" to="/">← Back to the city</Link>
          <p className="stage-tag">{stage}</p>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        <BuildingArt id={id} />
      </div>
    </header>
  )
}

function ProjectCard({ p }) {
  return (
    <article className="card project">
      <div className="card-top">
        <span className="kicker">{p.category}</span>
        <span className={`badge ${p.badge === 'Live' ? 'live' : ''}`}>{p.badge}</span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      <p className="impact"><Check /> {p.impact}</p>
      <div className="chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
      {(p.live || p.code) && (
        <div className="row links">
          {p.live && <a className="pill yellow small" href={p.live} {...ext}>Live site <Arrow /></a>}
          {p.code && <a className="pill line small" href={p.code} {...ext}><Github /> Code</a>}
        </div>
      )}
    </article>
  )
}

// Under the city: just her CV.
export function ShortVersion() {
  return (
    <section className="cv-bar">
      <div className="wrap cv-bar-in">
        <p><b>{profile.name}</b><span>{profile.role} · Cairo</span></p>
        <a className="pill yellow" href={profile.cv} {...ext}><Download /> Download my CV</a>
      </div>
    </section>
  )
}

export function Projects() {
  const [cat, setCat] = useState('All')
  const list = cat === 'All' ? projects : projects.filter((p) => p.category === cat)
  return (
    <>
      <Head id="projects" stage="The billboard tower" title="Projects" lead="Competition wins, AI agents at work, data systems and live websites." />
      <section className="band paper">
        <div className="wrap">
          <div className="filters" role="tablist" aria-label="Filter projects">
            {projectCategories.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>
                {c} <small>{c === 'All' ? projects.length : projects.filter((p) => p.category === c).length}</small>
              </button>
            ))}
          </div>
          <div className="cards">{list.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
        </div>
      </section>
    </>
  )
}

export function Experience() {
  return (
    <>
      <Head id="experience" stage="The office · 4 roles" title="Experience" lead="Where she has worked, led and volunteered." />
      <section className="band paper">
        <div className="wrap narrow">
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.org} className={e.current ? 'now' : ''}>
                <div className="t-head">
                  <h3>{e.role} <span>· {e.org}</span></h3>
                  <span className="when">{e.current && <b>Now</b>}{e.period}</span>
                </div>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

export function Skills() {
  const [area, setArea] = useState('Data & AI')
  const max = Math.max(...cvSkillAreas.map((a) => a.items.length))
  const total = cvSkillAreas.reduce((s, a) => s + a.items.length, 0)
  const sel = cvSkillAreas.find((a) => a.area === area)
  return (
    <>
      <Head id="skills" stage="The skyscraper · 66 skills" title="Skills" lead={`All ${total} skills from her CV, cleaned and sorted. Click a bar to see what's inside.`} />
      <section className="band paper">
        <div className="wrap">
          <div className="skills-grid">
            <div className="card">
              <p className="kicker">Skills per area</p>
              {cvSkillAreas.map((a) => (
                <button key={a.area} className={`bar ${area === a.area ? 'on' : ''}`} onClick={() => setArea(a.area)} aria-pressed={area === a.area}>
                  <span className="bar-name">{a.area}</span>
                  <span className="bar-track"><i style={{ width: `${(a.items.length / max) * 100}%` }} /></span>
                  <span className="bar-val">{a.items.length}</span>
                </button>
              ))}
            </div>
            <div className="card">
              <p className="kicker">Selected</p>
              <h3 className="sel-title">{sel.area} <small>{sel.items.length} skills</small></h3>
              <div className="chips big">{sel.items.map((s) => <span key={s}>{s}</span>)}</div>
            </div>
          </div>
          <h2 className="sub-title">Toolkit at a glance</h2>
          <div className="cards three">
            {skillGroups.slice(0, 3).map((g) => (
              <div key={g.id} className={`card ${g.id === 'data' ? 'hl' : ''}`}>
                <h3>{g.title}</h3>
                <div className="chips">{g.items.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
            ))}
          </div>
          <h2 className="sub-title">Languages</h2>
          <div className="langs">
            {languages.map((l) => (
              <div key={l.name} className="card">
                <div className="lang-top"><b>{l.name}</b><span>{l.level}</span></div>
                <div className="steps">{[1, 2, 3, 4, 5, 6].map((n) => <i key={n} className={n <= l.value ? 'f' : ''} />)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Education() {
  return (
    <>
      <Head id="education" stage="The university · MIU" title="Education & certificates" lead="A Computer Science degree, a Data Science minor and 15+ certificates." />
      <section className="band paper">
        <div className="wrap">
          <div className="card edu">
            <p className="kicker">{education.year}</p>
            <h3>{education.degree}</h3>
            <p className="muted">{education.school}</p>
            <span className="badge big">{education.minor}</span>
            <p className="kicker" style={{ marginTop: 22 }}>Relevant coursework</p>
            <div className="chips">{education.coursework.map((c) => <span key={c}>{c}</span>)}</div>
            <p className="muted small">{education.extra}</p>
          </div>
          <h2 className="sub-title">Certificates</h2>
          <div className="cards three">
            {certificationGroups.map((g) => (
              <div key={g.title} className="card">
                <h3>{g.title}</h3>
                <ul className="ticks">{g.items.map((c) => <li key={c}><Check /> {c}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Recommendations() {
  return (
    <>
      <Head id="recommendations" stage="The bubble house · LinkedIn" title="Recommendations" lead="What her manager and teammates say about working with her." />
      <section className="band paper">
        <div className="wrap narrow recs">
          {recommendations.map((r) => (
            <figure key={r.name} className="card">
              <figcaption className="rec-who">
                <span className="rec-face" aria-hidden="true">{r.initials}</span>
                <div>
                  <h3>{r.name}</h3>
                  <p className="muted">{r.title}</p>
                  <p className="kicker">{r.relation} · {r.date}</p>
                </div>
              </figcaption>
              <blockquote>{r.text.map((t) => <p key={t}>{t}</p>)}</blockquote>
            </figure>
          ))}
          <a className="pill ink" href={profile.linkedin} {...ext}><Linkedin /> See my LinkedIn</a>
        </div>
      </section>
    </>
  )
}

export function About() {
  return (
    <>
      <Head id="about" stage="Her house · Cairo" title="About Norhan" lead={profile.headline} />
      <section className="band paper">
        <div className="wrap about">
          <div className="prose">
            <p className="big">I like taking messy data, cleaning it, and turning it into something people can actually use.</p>
            <p>I'm a fourth-year Computer Science student at Misr International University with a minor in Data Science &amp; Analytics. My coursework covers data mining, business intelligence, databases and algorithms, and I work mostly with Power BI, Excel and SQL.</p>
            <p>I recently completed a six-month internship at VOIS-Legal, where I built Microsoft Copilot agents, researched sustainability and EU funding, and created SharePoint experiences. I've also won first place at the MSP/MIU software competition, shipped live websites, and translated 30 films on tight deadlines.</p>
            <p>Outside of tech I'm a board member at MSP and ACPC, I tutor younger students in pseudocode, and I volunteer with a charity supporting orphans.</p>
          </div>
          <aside className="card facts-list">
            <dl>
              <div><dt>Based in</dt><dd>{profile.location}</dd></div>
              <div><dt>Studying</dt><dd>{education.degree}</dd></div>
              <div><dt>Minor</dt><dd>Data Science &amp; Analytics</dd></div>
              <div><dt>Recently</dt><dd>Intern, VOIS-Legal</dd></div>
              <div><dt>Languages</dt><dd>{languages.map((l) => l.name).join(', ')}</dd></div>
            </dl>
            <a className="pill yellow" href={profile.cv} {...ext}><Download /> Download CV</a>
          </aside>
        </div>
      </section>
    </>
  )
}

export function Contact() {
  const [copied, copy] = useCopy()
  return (
    <>
      <Head id="contact" stage="The radio tower" title="Contact" lead="Open to data analyst internships and junior roles." />
      <section className="band paper">
        <div className="wrap narrow contact">
          <a className="contact-mail" href={`mailto:${profile.email}`}><Mail /> {profile.email}</a>
          <div className="row center">
            <button className="pill ink" onClick={() => copy()}>{copied ? <><Check /> Copied</> : <><Copy /> Copy email</>}</button>
            <a className="pill line" href={profile.linkedin} {...ext}><Linkedin /> LinkedIn</a>
            <a className="pill line" href={profile.github} {...ext}><Github /> GitHub</a>
            <a className="pill yellow" href={profile.cv} {...ext}><Download /> CV</a>
          </div>
        </div>
      </section>
    </>
  )
}

export function Lost() {
  return (
    <section className="band paper lost">
      <div className="wrap narrow">
        <p className="stage-tag dark">404 · row not found</p>
        <h1>This street is not on the map.</h1>
        <Link className="pill ink" to="/">Back to the city</Link>
      </div>
    </section>
  )
}
