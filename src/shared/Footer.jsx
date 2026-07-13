import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo Section */}
        <div className="footer-section">
          <img src="/logo.png" alt="UNIOS" className="footer-logo" />

          <p>
            India's comprehensive B2B platform for Pharma & Healthcare
            products. Simplifying healthcare procurement and distribution
            across the country.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>


        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>

          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>
              315, SAS Towers, Medicity,
              Sector 38, Gurugram,
              Haryana 122001
            </span>
          </div>

          <div className="contact-item">
            <FaPhoneAlt />
            <span>+91 96714 80888</span>
          </div>

          <div className="contact-item">
            <FaEnvelope />
            <span>care@unios.in</span>
          </div>

          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 UNIOS. All Rights Reserved.</p>

        <div className="footer-bottom-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <a href="/">Support</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;