import React from 'react';

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Technical Skills</span>
          <h2 className="section-title"><span>Technologies I</span> <span className="highlight">Master</span></h2>
          <p className="section-description">
            Proficient in modern programming languages and frameworks
          </p>
        </div>
        <div className="skills-grid" role="list">
          <article className="skill-card" role="listitem">
            <div className="skill-icon react" aria-hidden="true">⚛️</div>
            <h3>React</h3>
            <p>Building dynamic, component-based user interfaces with React and Next.js</p>
          </article>
          <article className="skill-card" role="listitem">
            <div className="skill-icon vue" aria-hidden="true">💚</div>
            <h3>Vue.js</h3>
            <p>Creating progressive web applications with Vue and Nuxt.js frameworks</p>
          </article>
          <article className="skill-card" role="listitem">
            <div className="skill-icon python" aria-hidden="true">🐍</div>
            <h3>Python</h3>
            <p>Creating data-driven applications with Django and Flask frameworks</p>
          </article>
          <article className="skill-card" role="listitem">
            <div className="skill-icon node" aria-hidden="true">🟢</div>
            <h3>Node.js</h3>
            <p>Building scalable server-side applications with Express.js and RESTful APIs</p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Skills;
