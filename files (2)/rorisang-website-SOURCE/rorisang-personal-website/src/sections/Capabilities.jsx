import { capabilities } from '../data.js'

export default function Capabilities() {
  return (
    <section className="caps" aria-labelledby="caps-h">
      <h2 id="caps-h" className="section-title" data-reveal>Technical capabilities</h2>
      <p className="caps-intro" data-reveal>Only what my projects and studies show. This list will grow as I do.</p>
      <div className="caps-rows">
        {capabilities.map((c) => (
          <div className="cap" key={c.group} data-reveal>
            <h3>{c.group}</h3>
            <p className="cap-items">{c.items.map((t) => <span key={t}>{t}</span>)}</p>
            <p className="cap-note">{c.note}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
