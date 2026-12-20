import { Header, Hero, Projects } from './studio/Intro'
import { Experience, About, Toolbox, Notebook, Contact } from './studio/Sections'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource/caveat/latin-600.css'
import './studio/intro.css'
import './studio/sections.css'

export default function App() {
  return (
    <div className="studio" id="home">
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Toolbox />
        <Notebook />
      </main>
      <Contact />
    </div>
  )
}
