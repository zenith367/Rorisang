import { useState } from 'react'
import { projects, labelFor } from '../data.js'

export default function Work() {
  const [i, setI] = useState(0)
  const p = projects[i]
  const go = (n) => setI((n + projects.length) % projects.length)
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); go(i + 1) }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(i - 1) }
  }
  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <h2 id="work-h" className="section-title" data-reveal>My Projects</h2>
      <div className="work-grid">
        <ul className="work-list" role="tablist" aria-label="Projects" onKeyDown={onKey}>
          {projects.map((x, n) => (
            <li key={x.name} role="presentation">
              <button
                role="tab" id={`tab-${n}`} aria-selected={n === i} aria-controls="work-panel"
                tabIndex={n === i ? 0 : -1} className={n === i ? 'active' : ''}
                onClick={() => setI(n)}
              >
                {x.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="work-stage" id="work-panel" role="tabpanel" aria-labelledby={`tab-${i}`}>
          <div className="preview" key={p.url}>
            <div className="preview-loading">Loading live preview…</div>
            <iframe src={p.url} title={`Live preview of ${p.name}`} loading="lazy" tabIndex={-1}
              sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" />
          </div>
          <div className="meta" key={p.name}>
            <p className="kind">{p.category} · {labelFor(p.kind)}</p>
            <p className="desc">{p.desc}</p>
            {(p.role || p.tech.length > 0) && (
              <div className="aside">
                {p.role && <p className="role">{p.role}</p>}
                {p.tech.length > 0 && <p className="tech">{p.tech.join(', ')}</p>}
              </div>
            )}
            <div className="actions">
              <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">Open live project</a>
              <span className="pager">
                <button onClick={() => go(i - 1)} aria-label="Previous project">Prev</button>
                <span>{i + 1} / {projects.length}</span>
                <button onClick={() => go(i + 1)} aria-label="Next project">Next</button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
