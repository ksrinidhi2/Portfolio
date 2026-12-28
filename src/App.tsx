import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import CaseStudy from './components/CaseStudy'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { projects } from './data/projects'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        {projects.map((project) => (
          <CaseStudy key={project.id} project={project} />
        ))}
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
