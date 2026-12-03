const steps = [
  { when: '2024', what: 'Began BSc Software Engineering with Multimedia', where: 'Limkokwing University of Creative Technology (LUCT)' },
  { when: '2026', what: 'Project Manager, Code Warriors', where: 'A five-person LUCT software engineering team (role as listed on the team website)' },
  { when: '2028', what: 'Expected graduation', where: 'BSc Software Engineering with Multimedia' },
]

export default function Journey() {
  return (
    <section className="journey" aria-labelledby="j-h">
      <h2 id="j-h" className="section-title" data-reveal>My journey</h2>
      <ol className="timeline">
        {steps.map((s) => (
          <li key={s.when} data-reveal>
            <time>{s.when}</time>
            <div>
              <h3>{s.what}</h3>
              <p>{s.where}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
