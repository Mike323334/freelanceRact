import React from 'react';

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Services</span>
          <h2 className="section-title"><span>What I</span> <span className="highlight">Offer</span></h2>
          <p className="section-description">
            Comprehensive web development services tailored to your business needs
          </p>
        </div>
        <div className="services-grid" role="list">
          <article className="service-card" role="listitem">
            <div className="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-label="Landing page icon">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
            </div>
            <h3>Landing Pages</h3>
            <p>High-converting landing pages with beautiful, informative, detailed designs and catchy animations designed to capture attention and drive action. Optimized for performance and user experience.</p>
            <ul className="service-features">
              <li>Responsive Design</li>
              <li>SEO Optimized</li>
              <li>Fast Loading</li>
              <li>Conversion Focused</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Services;
