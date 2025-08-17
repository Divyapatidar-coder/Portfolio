import React from 'react'
import './Home.css'
import Typing from 'react-typing-effect'
const Home = () => {
  return (
    <div id="home">
      
<div className="lefthome">
  <div className="detail">
<div className="line1"> I'M</div>
<div className="line2">DIVYA PATIDAR</div>
<div className="line3">
<Typing text={["MERN STACK DEVELOPER"]}
speed={100}
eraseSpeed={50}
eraseDelay={1000}
typingDelay={500}
cursor='|'/>
</div>

<button className='hire-button'>HIRE ME</button>
</div>
</div>


<div className="righthome">
  <div className="rotating">
  <img className='logo' src='src/assets/logo/image.jpeg' alt="Logo" />
</div>
</div>
    </div>
  )
}

export default Home