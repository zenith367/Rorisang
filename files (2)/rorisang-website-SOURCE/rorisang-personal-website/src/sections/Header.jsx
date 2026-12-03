import { useState } from 'react'
import { profile } from '../data.js'

const links = [['About', '#about'], ['Portfolio', '#work'], ['Contact', '#contact']]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <a className="mark" href="#top" aria-label="Rorisang Thakholi, back to top">{profile.name}</a>
      <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Primary">
        {links.map(([l, h]) => (
          <a key={l} href={h} onClick={() => setOpen(false)}>{l}</a>
        ))}
      </nav>
    </header>
  )
}
