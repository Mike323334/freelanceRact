import React from 'react';

const Portfolio = () => {
  const projects = [
    {
      title: 'Legal Firm Website',
      tech: 'TypeScript • CSS',
      link: 'https://tech-staff-47161286.figma.site/',
      image: 'image3.png',
      description: 'Professional website built with TypeScript and CSS for legal services'
    },
    {
      title: 'Andrea Perez',
      tech: 'Canva • Design',
      link: 'https://miguelcj32.my.canva.site/andreaperez',
      image: 'image2.png',
      description: 'Creative design project using Canva for portfolio presentation'
    },
    {
      title: 'Transportes Web App',
      tech: 'React • Supabase',
      link: 'https://anonimotransportes-b8019.web.app/',
      image: 'image1.png',
      description: 'React application with Supabase backend for transportation services'
    },
    {
      title: 'Animaciones en React',
      tech: 'React Animations',
      link: 'https://mike323334.github.io/animations/',
      image: 'image4.png',
      description: 'Interactive React animations showcase demonstrating modern web animation techniques'
    },
    {
      title: 'Content Moderation Tool',
      tech: 'Python • React • Next.js',
      link: 'https://content-moderation-71254.web.app/',
      image: 'image5.png',
      description: 'Python and React application for detecting abusive language, spam, and suspicious behavior'
    }
  ];

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title"><span>Featured</span> <span className="highlight">Projects</span></h2>
          <p className="section-description">
            A selection of recent work showcasing my capabilities
          </p>
        </div>
        <div className="portfolio-grid" role="list">
          {projects.map((project, index) => (
            <article key={index} className="portfolio-item" role="listitem">
              <div className="portfolio-image">
                <img 
                  src={project.image} 
                  alt={`${project.title} - ${project.description}. Built with ${project.tech}`}
                  loading="lazy"
                  width="600"
                  height="400"
                />
                <div className="portfolio-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.tech}</p>
                  <a 
                    href={project.link} 
                    className="portfolio-link" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} project (opens in new tab)`}
                  >
                    View Project →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
