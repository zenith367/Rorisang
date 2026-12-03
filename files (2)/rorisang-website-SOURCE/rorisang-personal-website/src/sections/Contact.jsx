import { profile } from '../data.js'

export default function Contact() {
  const year = new Date().getFullYear()
  return (
    <section className="contact" id="contact" aria-labelledby="c-h">
      <h2 id="c-h" className="contact-title" data-reveal>Let’s build something worth using.</h2>
      <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <ul className="contact-list">
        <li><span>GitHub</span><a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/zenith367</a></li>
        <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">Rorisang Thakholi</a></li>
        <li><span>Phone</span>
          <span>{profile.phones.map((p, k) => (
            <span key={p}>{k > 0 && ' / '}<a href={`tel:+266${p}`}>{p}</a></span>
          ))}</span>
        </li>
        <li><span>Location</span><span>{profile.location}</span></li>
      </ul>
      <footer className="footer">
        <span>© {year} Rorisang Thakholi</span>
        <a href="#top">Back to top</a>
      </footer>
    </section>
  )
}
