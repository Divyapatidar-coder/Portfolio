import { useState } from 'react'
import './App.css'
import Nav from './components/Nav/Nav.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Skill from './components/Skills/Skill.jsx'
import Projects from './components/Projects/Projects.jsx'
import Contact from './components/Contact/Contact.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Nav/>
       <Home/>
      <About/>
      <Skill/>
      <Projects/>
      <Contact/>
    </>
  )
}

export default App
// https://github.com/Divyapatidar-coder/Portfolio.git