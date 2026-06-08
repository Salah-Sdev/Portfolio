
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import NavBar from './Components/NavBar'
import Home from './Components/Home'
import Projects from './Components/Projects'
import Skills from './Components/Skills'
import Contact from './Components/Contact'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <Router>
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <NavBar darkMode={darkMode} setDarkMode={setDarkMode} />

        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="brand-ribbon">
            <div className="brand-ribbon-track">
              {Array.from({ length: 12 }).map((_, index) => (
                <span key={index} className="brand-ribbon-item dark:opacity-[0.05]">
                  Salah.Kh
                </span>
              ))}
              {Array.from({ length: 12 }).map((_, index) => (
                <span key={`dup-${index}`} className="brand-ribbon-item dark:opacity-[0.05]">
                  Salah.Kh
                </span>
              ))}
            </div>
          </div>
        </div>

        <main className="relative pt-28">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
      
            <Route path="*" element={<Navigate replace to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
