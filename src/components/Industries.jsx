import React from 'react';

const Industries = () => {
  return (
    <section className="industries" id="industries">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Experience</span>
          <h2 className="section-title"><span>Industries I've</span> <span className="highlight">Worked With</span></h2>
          <p className="section-description">
            Diverse experience across multiple sectors and domains
          </p>
        </div>
        <div className="industries-grid" role="list">
          <article className="industry-card" role="listitem">
            <div className="industry-icon" aria-hidden="true">⚖️</div>
            <h3>Legal</h3>
            <p>Law firm websites, case management systems, and client portals with secure document handling.</p>
          </article>
          <article className="industry-card" role="listitem">
            <div className="industry-icon" aria-hidden="true">🏥</div>
            <h3>Medical</h3>
            <p>Healthcare platforms, appointment booking systems, and patient management solutions.</p>
          </article>
          <article className="industry-card" role="listitem">
            <div className="industry-icon" aria-hidden="true">🎨</div>
            <h3>Artistry</h3>
            <p>Portfolio websites for artists, galleries, and creative professionals showcasing their work.</p>
          </article>
          <article className="industry-card" role="listitem">
            <div className="industry-icon" aria-hidden="true">📚</div>
            <h3>Literature</h3>
            <p>Author websites, publishing platforms, and online bookstores with rich content features.</p>
          </article>
          <article className="industry-card" role="listitem">
            <div className="industry-icon" aria-hidden="true">🏢</div>
            <h3>Business</h3>
            <p>Corporate websites, CRM systems, and business automation solutions.</p>
          </article>
          <article className="industry-card" role="listitem">
            <div className="industry-icon" aria-hidden="true">🛍️</div>
            <h3>Retail</h3>
            <p>E-commerce platforms, inventory systems, and point-of-sale integrations.</p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Industries;
