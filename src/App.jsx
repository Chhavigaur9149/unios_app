import React from "react";
import TopNav from "./shared/TopNav";
import Footer from "./shared/Footer";
import "./App.css";
import Hero from "./hooks/Hero";
import { Routes, Route } from "react-router-dom";
import PrivacyPage from './hooks/Privacy'
import About from "./components/About";
import ContactForm from "./components/Contactform";
import Terms from "./hooks/Terms";

const App = () => {
  return (
    <>
      <TopNav />

      <div className="page-shell">
        <div className="hero-wrapper">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default App;
