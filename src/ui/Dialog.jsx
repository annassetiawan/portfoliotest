import { useEffect } from 'react'
import { designer, projects, caseStudies, skills, resume, contact } from '../data/portfolio.js'
import { sfx } from '../game/audio.js'

function AboutPanel() {
  return (
    <>
      <p className="dlg-tagline">“{designer.tagline}”</p>
      {designer.bio.split('\n\n').map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <div className="dlg-badges">
        <span className="badge">📍 {designer.location}</span>
        <span className="badge badge--green">● {designer.status}</span>
      </div>
    </>
  )
}

function ProjectsPanel() {
  return (
    <div className="dlg-cards">
      {projects.map((p) => (
        <div key={p.id} className="card" style={{ '--card-accent': p.color }}>
          <div className="card-head">
            <span className="card-chip" />
            <span className="card-name">{p.name}</span>
            <span className="card-year">{p.year}</span>
          </div>
          <div className="card-tag">{p.tag}</div>
          <p className="card-desc">{p.desc}</p>
        </div>
      ))}
    </div>
  )
}

function CasesPanel() {
  return (
    <div className="dlg-cards">
      {caseStudies.map((c) => (
        <div key={c.id} className="card">
          <div className="card-tag">{c.project}</div>
          <div className="card-name card-name--block">{c.title}</div>
          <p className="card-desc">{c.summary}</p>
          <div className="dlg-badges">
            {c.results.map((r) => (
              <span key={r} className="badge badge--gold">
                ★ {r}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function SkillsPanel() {
  return (
    <div className="dlg-cards">
      {skills.map((g) => (
        <div key={g.group} className="card">
          <div className="card-name card-name--block">⚒ {g.group}</div>
          <div className="dlg-badges">
            {g.items.map((s) => (
              <span key={s} className="badge">
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function ResumePanel() {
  return (
    <>
      {resume.experience.map((e) => (
        <div key={e.company} className="card">
          <div className="card-head">
            <span className="card-name">{e.role}</span>
            <span className="card-year">{e.period}</span>
          </div>
          <div className="card-tag">{e.company}</div>
          <ul className="card-list">
            {e.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="dlg-badges">
        <span className="badge badge--gold">🎓 {resume.education}</span>
        {resume.tools.map((t) => (
          <span key={t} className="badge">
            {t}
          </span>
        ))}
      </div>
    </>
  )
}

function ContactPanel() {
  return (
    <>
      <p>There’s a letter inside, ready to send. Say hi — Annas replies fast.</p>
      <a className="pixel-btn" href={`mailto:${contact.email}`}>
        ✉ {contact.email}
      </a>
      <div className="dlg-cards" style={{ marginTop: 12 }}>
        {contact.links.map((l) => (
          <a key={l.label} className="card card--link" href={l.url} target="_blank" rel="noreferrer">
            <div className="card-head">
              <span className="card-name">{l.label}</span>
              <span className="card-year">{l.handle}</span>
            </div>
          </a>
        ))}
      </div>
    </>
  )
}

function CatPanel() {
  return (
    <>
      <p className="dlg-tagline">“Mrrrp… meow.”</p>
      <p>
        Pixel has been quality-assurance lead on every project in this studio. Current status:
        recharging on the rug. You gained <strong>+1 cozy</strong>.
      </p>
    </>
  )
}

const PANELS = {
  about: { heading: 'About Annas', body: AboutPanel },
  projects: { heading: 'Projects', body: ProjectsPanel },
  cases: { heading: 'Case Studies', body: CasesPanel },
  skills: { heading: 'Skill Tree', body: SkillsPanel },
  resume: { heading: 'Resume', body: ResumePanel },
  contact: { heading: 'Contact', body: ContactPanel },
  cat: { heading: 'Pixel the Cat', body: CatPanel },
}

export default function Dialog({ item, isNew, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    if (item?.id === 'cat') sfx.meow()
  }, [item])

  if (!item) return null
  const panel = PANELS[item.id]
  if (!panel) return null
  const Body = panel.body

  return (
    <div className="dlg-overlay" onClick={onClose}>
      <div className="dlg pixel-panel" onClick={(e) => e.stopPropagation()}>
        <div className="dlg-header">
          <span className="dlg-title">{panel.heading}</span>
          {isNew && <span className="dlg-new">✦ new</span>}
          <button className="dlg-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <div className="dlg-body">
          <Body />
        </div>
        <div className="dlg-footer">esc / tap outside to close</div>
      </div>
    </div>
  )
}
