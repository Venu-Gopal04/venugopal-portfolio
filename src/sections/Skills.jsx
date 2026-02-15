function Skills() {
  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Skills & Tech Stack</h2>

      <div className="skills-grid">
        <div className="skill-card">
          <h3>Frontend</h3>
          <p>HTML, CSS, JavaScript, Webflow, React</p>
        </div>

        <div className="skill-card">
          <h3>Backend</h3>
          <p>Python (FastAPI), Node.js, Express.js</p>
        </div>

        <div className="skill-card">
          <h3>Database</h3>
          <p>MongoDB</p>
        </div>

        <div className="skill-card">
          <h3>Tools</h3>
          <p>Git, GitHub</p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
