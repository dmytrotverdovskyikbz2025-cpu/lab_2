import About from './components/About'
import Contacts from './components/Contacts'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Skills from './components/Skills'

function App() {
  return (
    <div>
      <Header />
      <main>
        <div>
          <About />
          <Experience />
          <Education />
        </div>
        <aside>
          <Contacts />
          <Skills />
        </aside>
      </main>
      <Footer />
    </div>
  )
}

export default App
