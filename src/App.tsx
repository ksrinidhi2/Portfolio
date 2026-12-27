import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import type { NavLink } from './navLinks'

export default function App() {
  // Message shown when someone picks a section that isn't built yet.
  const [notice, setNotice] = useState('')

  // Hide the message again after a few seconds.
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3000)
    return () => window.clearTimeout(timer)
  }, [notice])

  function handleNavigate(event: MouseEvent<HTMLAnchorElement>, link: NavLink) {
    // Sections that exist scroll normally.
    if (link.ready) {
      setNotice('')
      return
    }
    event.preventDefault()
    setNotice(`The ${link.label} section is coming soon.`)
  }

  return (
    <div className="page">
      <Navbar onNavigate={handleNavigate} />
      <Hero onNavigate={handleNavigate} />
      <Footer />
      <div className={notice ? 'notice notice--visible' : 'notice'} role="status">
        {notice}
      </div>
    </div>
  )
}