import About from './components/About'
import Contacts from './components/Contacts'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Skills from './components/Skills'

function App() {
  return (
    <div className="min-h-screen bg-stone-100 text-slate-900">
      <Header />
      <main className="mx-auto grid max-w-[67rem] gap-10 px-6 py-10 md:grid-cols-[1fr_16rem]">
        <div className="min-w-0 space-y-10">
          <About />
          <Experience />
          <Education />
        </div>
        <aside className="space-y-8">
          <Contacts />
          <Skills />
        </aside>
      </main>
      <Footer />
    </div>
  )
}

export default App
