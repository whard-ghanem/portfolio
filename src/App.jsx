import React from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import HeroSection from './components/sections/HeroSection'
import SkillsSections from './components/sections/SkillsSections'
import ProjectsSection from './components/sections/ProjectsSection'
import AboutSection from './components/sections/AboutSection'
import ContactSection from './components/sections/ContactSection'
import Footer from './components/sections/Footer'

const App = () => {
  return (
    <ThemeProvider>
      <div>
        <Navbar/>
        <HeroSection/>
        <SkillsSections/>
        <ProjectsSection/>
        <AboutSection/>
        <ContactSection/>
        <Footer/>
      </div>
    </ThemeProvider>
  )
}

export default App