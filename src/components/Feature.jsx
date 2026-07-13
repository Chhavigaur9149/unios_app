import React from "react";
import truck from "../assets/truck.svg";
import book from "../assets/book.svg";
import wallet from "../assets/wallet.svg";
import mobile from "../assets/mobile.svg";
import logo from "/logo.png";
import "./Feature.css";

const features = [
  {
    icon: truck,
    title: "Timely Slot Delivery",
    desc: "Live tracking with digital payment",
    color: "#7a0099",
  },
  {
    icon: book,
    title: "Medicine Catalogue",
    desc: "1 Lakh+ medicines detailed information",
    color: "#7a0099",
  },
  {
    icon: wallet,
    title: "Primary & Secondary Market",
    desc: "Cheaper procurement and better margins",
    color: "#7a0099",
  },
  {
    icon: mobile,
    title: "Digital Footprint",
    desc: "Grow your business digitally",
    color: "#773a92",
  },
];

const Feature = () => {
  return (
    <section className="features">
      <div className="features-wrapper">
        <div className="section-header">
          <h2>Why Choose UNIOS?</h2>
          <p>
            Comprehensive features designed for modern pharmacies and healthcare
            businesses.
          </p>
        </div>

        <div className="features-container">
          <div className="features-grid">
            {features.map((item, index) => (
              <div
                className="feature-card"
                key={index}
                // style={{ "--card-color": item.color }}
              >
               

                <div
                  className="icon-wrapper"
                  style={{
                    backgroundColor: `${item.color}20`,
                  }}
                >
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="icon"
                  />
                </div>

                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="center-logo-wrapper">

            <div className="orbit orbit-1">
              <span></span>
            </div>

            <div className="orbit orbit-2">
              <span></span>
            </div>

            <div className="orbit orbit-3">
              <span></span>
            </div>

            <img
              src={logo}
              alt="UNIOS"
              className="center-logo"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feature;