import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./TopNav.css";
import { Link } from "react-router-dom";

const TopNav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src="/logo.png" alt="Logo" className="logo" />
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About us</Link>
        </li>
        <li>
          <Link to="/">Products</Link>
        </li>
        <li>
          <a href="#contact">Feature</a>
        </li>
        <li>
          <Link to="/contact">Contact Us</Link>
        </li>

        <button className="download-btn mobile-btn">
          Download App
        </button>
      </ul>

      <button className="download-btn desktop-btn">
        Download App
      </button>

      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default TopNav;