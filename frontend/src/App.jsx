import React from 'react'
import axios from 'axios'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Resume from './components/Resume'
import DSA from './components/DSA'
import Certificates from './components/Certificates'
import Contact from './components/Contact'

// Main portfolio page — all sections stacked on "/"
const Home = () => (
  <>
    <Hero />
    <About />
    <Skills />
    <Projects />
    <DSA />
    <Certificates />
    <Resume />
    <Contact />
  </>
)

function App() {
  const location = useLocation()

  React.useEffect(() => {
    const trackVisitor = async () => {
      try {
        await axios.post(`${import.meta.env.VITE_API_URL}/api/track`, {
          path: location.pathname,
          userAgent: navigator.userAgent
        });
      } catch (err) {
        // Silently fail if backend is down
      }
    };
    trackVisitor();
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-dark text-white selection:bg-primary/30">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Add new page routes here, e.g.: */}
          {/* <Route path="/blog" element={<Blog />} /> */}
          {/* <Route path="/projects/:id" element={<ProjectDetail />} /> */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="py-10 border-t border-white/5 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Build with ❤️ using MERN & Tailwind</p>
      </footer>
    </div>
  )
}

export default App
