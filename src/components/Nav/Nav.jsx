import React ,{useRef} from 'react'
import {Link} from 'react-scroll'
import './Nav.css'
const Nav = () => {

  let menu = useRef()
  let mobile = useRef()

  return (
   <nav>
   <h1>PORTFOLIO</h1>
   <ul className="desktopmenu">
    <li><Link to="home" activeClass='active' spy={true} smooth={true}   duration={800}>Home</Link></li>

    <li><Link to="about" activeClass='active' smooth={true} spy={true} duration={800}>About</Link></li>

    <li><Link to="skills" activeClass='active' smooth={true} spy={true} duration={800}>Skills</Link></li>

    <li><Link to="projects" activeClass='active' smooth={true} spy={true} duration={800}>Projects</Link></li>
    
    <li><Link to="contact" activeClass='active' smooth={true} spy={true} duration={800}>Contact</Link></li>
   </ul>

<div className="hamburger" ref={menu} onClick={() => {
 mobile.current.classList.toggle("activemobile")
 menu.current.classList.toggle("activeham")
}}>
  <div className="ham"></div>
  <div className="ham"></div>
  <div className="ham"></div>
</div>

   <ul className="mobilemenu" ref={mobile}>
    <li><Link to="home" activeClass='active' spy={true} smooth={true}   duration={800}>Home</Link></li>

    <li><Link to="about" activeClass='active' smooth={true} spy={true} duration={800}>About</Link></li>

    <li><Link to="skills" activeClass='active' smooth={true} spy={true} duration={800}>Skills</Link></li>

    <li><Link to="projects" activeClass='active' smooth={true} spy={true} duration={800}>Projects</Link></li>
    
    <li><Link to="contact" activeClass='active' smooth={true} spy={true} duration={800}>Contact</Link></li>
   </ul>
   </nav>
  )
}

export default Nav