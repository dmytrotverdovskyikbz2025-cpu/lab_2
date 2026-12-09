import About from './components/About'
import ContactForm from './components/ContactForm'
import Contacts from './components/Contacts'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Reviews from './components/Reviews'
import Skills from './components/Skills'
import { useTheme } from './useTheme'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className={theme}>
      <div className="min-h-screen bg-stone-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main className="mx-auto grid max-w-[67rem] gap-10 px-6 py-10 md:grid-cols-[1fr_16rem]">
          <div className="min-w-0 space-y-10">
            <About />
            <Experience />
            <Education />
            <Reviews />
          </div>
          <aside className="space-y-8">
            <Contacts />
            <Skills />
            <ContactForm />
          </aside>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
