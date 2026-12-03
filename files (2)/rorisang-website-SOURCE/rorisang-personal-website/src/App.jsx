import { useEffect } from 'react'
import Header from './sections/Header.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Work from './sections/Work.jsx'
import Capabilities from './sections/Capabilities.jsx'
import Journey from './sections/Journey.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  useEffect(() => {
    const bar = document.documentElement
    const onScroll = () => {
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.style.setProperty('--progress', max > 0 ? y / max : 0)
      bar.style.setProperty('--sy', Math.min(y, window.innerHeight))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.2 }
    )
    document.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n))
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <a className="skip" href="#about">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Capabilities />
        <Journey />
        <Contact />
      </main>
    </>
  )
}
