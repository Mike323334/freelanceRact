import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar" role="navigation" aria-label="Main navigation">
      <div className="container">
        <div className="nav-wrapper">
          <a href="#home" className="logo" aria-label="DevPortfolio - Home">
            <span className="logo-text">Dev<span className="highlight">Portfolio</span></span>
          </a>
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`} id="navMenu" role="menubar">
            <li role="none"><a href="#home" className="nav-link active" onClick={() => scrollToSection('home')} role="menuitem">Home</a></li>
            <li role="none"><a href="#about" className="nav-link" onClick={() => scrollToSection('about')} role="menuitem">About</a></li>
            <li role="none"><a href="#services" className="nav-link" onClick={() => scrollToSection('services')} role="menuitem">Services</a></li>
            <li role="none"><a href="#skills" className="nav-link" onClick={() => scrollToSection('skills')} role="menuitem">Skills</a></li>
            <li role="none"><a href="#portfolio" className="nav-link" onClick={() => scrollToSection('portfolio')} role="menuitem">Portfolio</a></li>
            <li role="none"><a href="#contact" className="nav-link" onClick={() => scrollToSection('contact')} role="menuitem">Contact</a></li>
          </ul>
          <div className="language-toggle" role="group" aria-label="Language selection">
            <button id="langToggle" className="lang-btn active" data-lang="en" aria-label="Switch to English" aria-pressed="true">EN</button>
            <span className="lang-separator" aria-hidden="true">|</span>
            <button id="langToggleEs" className="lang-btn" data-lang="es" aria-label="Switch to Spanish" aria-pressed="false">ES</button>
          </div>
          <button 
            className="hamburger" 
            id="hamburger" 
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="navMenu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
