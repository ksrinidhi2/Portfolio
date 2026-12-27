import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { navLinks, type NavLink } from '../navLinks'
import '../styles/navbar.css'

type NavbarProps = {
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, link: NavLink) => void
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  // Let keyboard users close the mobile menu with Escape.
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <header className="navbar">
      <a className="navbar__logo" href="#home" aria-label="Srinidhi Karanam, home">
        <span className="navbar__mark" aria-hidden="true">SK</span>
        <span className="navbar__name">Srinidhi Karanam</span>
      </a>

      <button
        type="button"
        className="navbar__toggle"
        aria-expanded={menuOpen}
        aria-controls="main-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? 'Close' : 'Menu'}
      </button>

      <nav id="main-menu" className={menuOpen ? 'navbar__menu is-open' : 'navbar__menu'} aria-label="Main">
        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={link.id === 'home' ? 'page' : undefined}
                onClick={(event) => {
                  setMenuOpen(false)
                  onNavigate(event, link)
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}