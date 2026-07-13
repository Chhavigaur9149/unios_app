import React from "react";
import "../hooks/Hero.css";
import phone from "../assets/phone img.svg";

const Fronthero = () => {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="content">

 
        <h1>
          Streamline Your Pharmacy Business With
          <span> UNIOS</span>
        </h1>

        <p>
          India's comprehensive B2B platform for pharma and healthcare
          products. Manage procurement, inventory, delivery and growth
          from a single digital ecosystem.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">
            Download App
          </button>

          <button className="btn-secondary">
            Explore Features
          </button>
        </div>

       

      </div>

      
    </section>
  );
};

export default Fronthero;