import { profile } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero-photo">
        <img src={profile.homePhoto} alt="Portrait of Rorisang Thakholi wearing a cap and sunglasses" fetchpriority="high" />
      </div>
      <div className="hero-copy">
      <h1 className="hero-name" aria-label={profile.name}>
        <span aria-hidden="true" className="l1">Rorisang</span>
        <span aria-hidden="true" className="l2">Thakholi</span>
      </h1>
      <p className="hero-line">Engineering thoughtful digital experiences through technology, creativity and care.</p>
      <p className="hero-role">Software Engineer &nbsp;|&nbsp; Technology Innovator</p>
      </div>
      <a className="scroll-pill" href="#about" aria-label="Scroll to the About section">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M12 4v15M5.5 12.5 12 19l6.5-6.5" />
        </svg>
      </a>
      <div className="hero-fade" aria-hidden="true" />
    </section>
  )
}
