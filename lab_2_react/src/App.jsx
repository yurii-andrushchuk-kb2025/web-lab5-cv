import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Profile from './components/Profile.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Reviews from './components/Reviews.jsx'
import Footer from './components/Footer.jsx'
import ContactForm from './components/ContactForm.jsx'

function getTimeBasedTheme() {
  const hours = new Date().getHours()
  return hours >= 7 && hours < 21 ? 'light' : 'dark'
}

function App() {
  const [theme, setTheme] = useState(getTimeBasedTheme)

  // Синхронізація класу dark для Tailwind CSS v4 та періодична перевірка часу доби
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleOpenContact = () => {
    window.dispatchEvent(new CustomEvent('open-contact-modal'))
  }

  return (
    <div
      className={`${theme === 'dark' ? 'dark' : ''} min-h-screen bg-slate-100 text-slate-800 antialiased transition-colors duration-300 selection:bg-indigo-500/30 dark:bg-slate-950 dark:text-slate-100 dark:selection:text-indigo-200`}
    >
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Header
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenContact={handleOpenContact}
        />
        <main className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Profile />
            <Skills />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Experience />
            <Education />
            <Reviews />
          </div>
        </main>
        <Footer />
      </div>
      <ContactForm />
    </div>
  )
}

export default App
