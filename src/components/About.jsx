import React from 'react';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">About Me</span>
          <h2 className="section-title"><span>Transforming Ideas Into</span> <span className="highlight">Digital Reality</span></h2>
          <p className="section-description">
            With expertise across multiple programming languages and industries, I deliver
            tailored solutions that exceed expectations.
          </p>
        </div>
        <div className="about-content" role="list">
          <article className="about-card" role="listitem">
            <div className="about-icon" aria-hidden="true">🎯</div>
            <h3>Precision & Quality</h3>
            <p>Every project is crafted with attention to detail, ensuring pixel-perfect implementations from Figma designs.</p>
          </article>
          <article className="about-card" role="listitem">
            <div className="about-icon" aria-hidden="true">⚡</div>
            <h3>Fast Delivery</h3>
            <p>Efficient development process without compromising quality, delivering projects on time and within budget.</p>
          </article>
          <article className="about-card" role="listitem">
            <div className="about-icon" aria-hidden="true">🔧</div>
            <h3>Full-Stack Expertise</h3>
            <p>Comprehensive knowledge of frontend and backend technologies to build complete, scalable solutions.</p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default About;
