import {Routes,Route, useLocation}from "react-router-dom"
import { useEffect } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Projects from "./components/Projects"
import HomepageProjects from "./components/HomepageProjects"
import Skills from "./components/Skills"
import Certificates from "./components/Certificates"
import Contact from "./components/Contact"
import ProjectDetail from "./pages/ProjectDetail"
import ProjectArchive from "./pages/ProjectArchive"

function Homepage() {
  return (
    <main className="flex flex-col gap-11 bg-black px-5 pb-12 pt-24 text-white sm:gap-14 sm:px-8 sm:pb-16 sm:pt-28">
      <Hero />
      <About />
      <Skills />
      <Certificates />
      <HomepageProjects />
    </main>
  )
}

function ScrollToTop() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        })
      })
      return
    }

    window.scrollTo(0, 0)
  }, [hash, pathname])

  return null
}

function App()
{
  return (
    <>
    <ScrollToTop />
    <Navbar />
    
    
    
    
        <Routes>
      <Route path="/" element={<Homepage />}></Route>
      
      <Route path="/projects" element={<Projects />}></Route>
      <Route path="/projects/archive" element={<ProjectArchive />}></Route>
      <Route path="/projects/:projectId" element={<ProjectDetail />}></Route>
 
      <Route path="/contact" element={<Contact />}></Route>
    </Routes>    
    </>
  )
}
export default App
