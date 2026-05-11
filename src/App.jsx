import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Hero from './sections/hero'
import Navbar from './components/Navbar'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import ProjectDetail from './components/ProjectDetail'
import Contactt from './components/contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

// Composant pour la page d'accueil avec toutes les sections
const HomePage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
       <Footer />
      <Contactt />
    </>
  )
}

const App = () => {
  return (
    <Router>
      <div className="cursor-none"> {/* Désactive le curseur standard sur tout le site */}
        <CustomCursor />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App