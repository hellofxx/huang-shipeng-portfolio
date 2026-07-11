import { useState, useEffect, useCallback } from "react"
import Background from "./components/Background"
import IntroScreen from "./components/IntroScreen"
import Navbar from "./components/Navbar"
import About from "./components/About"
import Projects from "./components/Projects"
import Awards from "./components/Awards"
import Contact from "./components/Contact"
import "./App.css"

export default function App() {
  const [entered, setEntered] = useState(false)

  const handleEnter = useCallback(() => {
    setEntered(true)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (!entered) {
        handleEnter()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [entered, handleEnter])

  return (
    <>
      <IntroScreen onEnter={handleEnter} />
      <Background />
      <Navbar />
      <main className={`main ${entered ? "main-entered" : ""}`}>
        <div className="main-top-spacer" />
        <About />
        <Projects />
        <Awards />
        <Contact />
      </main>
    </>
  )
}
