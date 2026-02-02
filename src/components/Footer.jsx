import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="logo-text">Dev<span className="highlight">Portfolio</span></h3>
            <p>Building digital excellence through code and creativity.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Landing Pages</a></li>
              <li><a href="#services">Full Websites</a></li>
              <li><a href="#services">E-Commerce</a></li>
              <li><a href="#services">Custom Development</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Connect</h4>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/miguel-c-a8803727a/" className="social-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/Mike323334" className="social-link" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.instagram.com/app_programmer/" className="social-link" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 DevPortfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
