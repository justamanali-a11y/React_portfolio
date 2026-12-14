
import { useCallback, useEffect, useRef, useState } from 'react'

import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Experiences from './components/Achievements.jsx'
import Certificates from './components/Certificates.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Toast from './components/Toast.jsx'
import AutoScroll from './components/AutoScroll.jsx'

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme')

    if (saved === 'dark') return true
    if (saved === 'light') return false
  } catch (error) {
    // Ignore localStorage errors
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function App() {
  const [isDark, setIsDark] = useState(getInitialTheme)
  const [toast, setToast] = useState({
    visible: false,
    message: '',
  })

  const toastTimer = useRef(null)

  // Apply theme and save user preference
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)

    try {
      localStorage.setItem(
        'portfolio-theme',
        isDark ? 'dark' : 'light'
      )
    } catch (error) {
      // Ignore localStorage errors
    }
  }, [isDark])

  // Toast notification
  const showToast = useCallback((message) => {
    setToast({
      visible: true,
      message,
    })

    clearTimeout(toastTimer.current)

    toastTimer.current = setTimeout(() => {
      setToast((previous) => ({
        ...previous,
        visible: false,
      }))
    }, 3200)
  }, [])

  // Clear timer on unmount
  useEffect(() => {
    return () => clearTimeout(toastTimer.current)
  }, [])

  return (
    <div className="min-h-screen w-full bg-white text-gray-900 dark:bg-[#0b0b12] dark:text-white transition-colors duration-300">

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((previous) => !previous)}
      />

      {/* Automatic page scrolling */}
      <AutoScroll />

      <main>
        <Hero showToast={showToast} />
        <About />
        <Skills />
        <Education />
        <Experiences />
        <Certificates />
        <Projects />
        <Contact />
      </main>

      <Footer showToast={showToast} />

      <Toast
        visible={toast.visible}
        message={toast.message}
      />

    </div>
  )
}
