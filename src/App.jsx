import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Skills from './sections/Skills'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'

const sections = [
  { id: 'home', label: 'Home', Component: Hero },
  { id: 'about', label: 'About', Component: About },
  { id: 'projects', label: 'Projects', Component: Projects },
  { id: 'experience', label: 'Experience', Component: Experience },
  { id: 'skills', label: 'Skills', Component: Skills },
  { id: 'certifications', label: 'Certifications', Component: Certifications },
  { id: 'contact', label: 'Contact', Component: Contact },
]

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar sections={sections} />
      <main id="main" className="container-width">
        {sections.map(({ id, Component }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`}>
            <Component />
          </section>
        ))}
      </main>
      <Footer />
    </>
  )
}
