import React from 'react'
import "./hero.css"
import phone from "../assets/phone img.svg"
import Fronthero from '../components/Fronthero'
import State from '../components/state'
import About from '../components/About'
import Feature from '../components/Feature'
import Ecosystem from '../components/Ecosystem'




const Hero = () => {
  return (
    <div>
      <Fronthero />
      <State />
      <About />
      <Feature />
      <Ecosystem /> 
     
    </div>
  )
}

export default Hero