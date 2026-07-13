import React from 'react'
import "./About.css"

const About = () => {
  return (
    <div>
         <section className="about">
  <div className="about-container">

    <div className="about-image">
      <img src="/about.png" alt="Healthcare" />
    </div>

    <div className="about-content">
      <h2>About Us</h2>

      <p>
        UNIOS is a pharmaceutical technology company building innovative software solutions for the pharmaceutical and healthcare industry.
         Our mission is to simplify operations through intelligent, secure, and scalable technology while creating a connected digital ecosystem for manufacturers,
          distributors, warehouses, pharmacies, hospitals, and healthcare organizations.
      </p>
    </div>

  </div>
</section>
    </div>
  )
}

export default About