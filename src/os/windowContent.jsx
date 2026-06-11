import { designer, projects, caseStudies, skills, resume, contact } from '../data/portfolio.js'

function Profile() {
  return (
    <div className="win-content">
      <div className="profile-head">
        <div className="profile-avatar">AS</div>
        <div>
          <h2>{designer.name}</h2>
          <p className="muted">{designer.role} · {designer.location}</p>
          <span className="pill pill-green">{designer.status}</span>
        </div>
      </div>
      <p className="lead">{designer.tagline}</p>
      {designer.bio.split('\n\n').map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </div>
  )
}

function Projects() {
  return (
    <div className="win-content">
      <div className="project-grid">
        {projects.map((p) => (
          <article key={p.id} className="project-card">
            <div className="project-thumb" style={{ '--accent': p.color }}>
              <span className="project-thumb-mark">{p.name.slice(0, 1)}</span>
            </div>
            <div className="project-meta">
              <h3>{p.name}</h3>
              <span className="pill">{p.tag}</span>
              <span className="muted small">{p.year}</span>
            </div>
            <p className="small">{p.desc}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

function Cases() {
  return (
    <div className="win-content">
      {caseStudies.map((cs) => (
        <article key={cs.id} className="case-card">
          <span className="muted small">{cs.project}</span>
          <h3>{cs.title}</h3>
          <p className="small">{cs.summary}</p>
          <div className="case-results">
            {cs.results.map((r) => (
              <span key={r} className="pill pill-accent">{r}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}

function Skills() {
  return (
    <div className="win-content">
      {skills.map((g) => (
        <div key={g.group} className="skill-group">
          <h3>{g.group}</h3>
          <div className="skill-tags">
            {g.items.map((s) => (
              <span key={s} className="pill">{s}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function Resume() {
  return (
    <div className="win-content">
      {resume.experience.map((e) => (
        <div key={e.company} className="resume-item">
          <div className="resume-row">
            <h3>{e.role}</h3>
            <span className="muted small">{e.period}</span>
          </div>
          <p className="muted small">{e.company}</p>
          <ul className="small">
            {e.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="resume-item">
        <h3>Education</h3>
        <p className="small">{resume.education}</p>
      </div>
      <div className="resume-item">
        <h3>Daily tools</h3>
        <div className="skill-tags">
          {resume.tools.map((t) => (
            <span key={t} className="pill">{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Contact() {
  return (
    <div className="win-content">
      <p className="lead">Let's make something people enjoy using.</p>
      <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a>
      <div className="contact-links">
        {contact.links.map((l) => (
          <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="contact-link">
            <span>{l.label}</span>
            <span className="muted small">{l.handle}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

export const APPS = [
  { id: 'profile', title: 'Profile', icon: 'profile', content: <Profile />, w: 560, h: 520 },
  { id: 'projects', title: 'Projects', icon: 'projects', content: <Projects />, w: 680, h: 560 },
  { id: 'cases', title: 'Case Studies', icon: 'cases', content: <Cases />, w: 620, h: 560 },
  { id: 'skills', title: 'Skills', icon: 'skills', content: <Skills />, w: 540, h: 500 },
  { id: 'resume', title: 'Resume', icon: 'resume', content: <Resume />, w: 580, h: 560 },
  { id: 'contact', title: 'Contact', icon: 'contact', content: <Contact />, w: 480, h: 420 },
]
