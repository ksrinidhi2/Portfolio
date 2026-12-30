import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import ProjectPage from './components/ProjectPage'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { projects } from './data/projects'
import { useHashRoute } from './hooks/useHashRoute'
import { useReveal } from './hooks/useReveal'

export default function App() {
  const route = useHashRoute()
  const pageKey = route.kind === 'project' ? `project-${route.id}` : 'home'
  const project = route.kind === 'project' ? projects.find((p) => p.id === route.id) : undefined

  useReveal(pageKey)

  // Coming back from a project page: go to the top, or to the section named in the hash
  useEffect(() => {
    if (route.kind === 'project') {
      window.scrollTo({ top: 0 })
      return
    }
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
    // Runs only when the page itself changes, not on every hash change within the home page
  }, [pageKey])

  return (
    <>
      <Navbar />
      <main>
        {route.kind === 'project' ? (
          <ProjectPage project={project} />
        ) : (
          <>
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
