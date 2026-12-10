function Experience() {
  return (
    <section className="experience">
      <h2 className="section-title">Experience</h2>

      {/* Current Experience */}
      <div className="experience-card">
        <h3>AI / LLM - Analyst</h3>
        <span className="experience-company">Innodata Inc Pvt Ltd</span>
        <span className="experience-duration">Dec 2025 - July 2026</span>

        <ul>
          <li>Worked on Large Language Model (LLM) evaluation and analysis</li>
          <li>Reviewed, annotated, and validated AI-generated responses</li>
          <li>Analyzed model behavior for accuracy, relevance, and safety</li>
          <li>Collaborated with AI teams to improve model performance</li>
          <li>Gained hands-on exposure to real-world AI and NLP workflows</li>
        </ul>
      </div>

      {/* Internship Experience */}
      <div className="experience-card">
        <h3>Web-Developer Intern</h3>
        <span className="experience-duration">3 Months</span>

        <ul>
          <li>Developed full-stack web applications using React and FastAPI</li>
          <li>Built RESTful APIs and handled backend logic</li>
          <li>Worked with MongoDB for database operations</li>
          <li>Used Git & GitHub for version control and collaboration</li>
          <li>Focused on clean code, performance, and scalability</li>
        </ul>
      </div>
    </section>
  );
}

export default Experience;
