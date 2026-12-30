import { useEffect, useState } from 'react'
import { navItems, site } from '../data/site'
import '../styles/navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  // Escape closes the mobile menu, and resizing to desktop resets it.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    function onResize() {
      if (window.innerWidth > 900) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header className="navbar">
      <a className="navbar__logo" href="#home" aria-label={`${site.name}, back to top`}>
        <span className="navbar__star" aria-hidden="true">✦</span>
        <span>{site.name}</span>
      </a>

      <div className="navbar__end">
        <nav id="site-menu" className={`navbar__menu${open ? ' is-open' : ''}`} aria-label="Main">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="navbar__resume" href={site.resume} target="_blank" rel="noopener noreferrer">
          Resume
        </a>

        <a className="navbar__talk" href="#contact" onClick={() => setOpen(false)}>
          Let’s Talk
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}
