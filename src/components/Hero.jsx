import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="home" aria-label="Hero section">
      <div className="container">
        <div className="hero-content">
          <header className="hero-text">
            <h1 className="hero-title">
              <span>Building Digital</span> <span className="highlight">Excellence</span>
            </h1>
            <p className="hero-description">
              Full-Stack developer specializing in creating high-quality landing pages
              with beautiful, informative, detailed designs and catchy animations to production-ready code.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">Get Started</a>
              <a href="#portfolio" className="btn btn-secondary">View Work</a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <h3>50+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat-item">
                <h3>4+</h3>
                <p>Programming Languages</p>
              </div>
              <div className="stat-item">
                <h3>5+</h3>
                <p>Industries Served</p>
              </div>
            </div>
          </header>
          <div className="hero-image" aria-hidden="true">
            <div className="hero-card">
              <div className="code-snippet">
                <div className="code-header">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="code-body">
                  <code>
                    <span className="code-keyword">const</span> <span className="code-variable">developer</span> = {'{'}<br />
                    &nbsp;&nbsp;<span className="code-property">name</span>: <span className="code-string">'Professional Dev'</span>,<br />
                    &nbsp;&nbsp;<span className="code-property">skills</span>: [<span className="code-string">'React'</span>, <span className="code-string">'Vue'</span>, <span className="code-string">'Python'</span>, <span className="code-string">'Node.js'</span>],<br />
                    &nbsp;&nbsp;<span className="code-property">passion</span>: <span className="code-string">'Building Amazing Web Experiences'</span><br />
                    {'};'}
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </section>
  );
};

export default Hero;
