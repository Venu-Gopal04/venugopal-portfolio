function Skills() {
  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Skills & Tech Stack</h2>

      <div className="skills-grid">
        <div className="skill-card">
          <h3>Frontend</h3>
          <p>HTML, CSS, JavaScript,React</p>
        </div>

        <div className="skill-card">
          <h3>Backend</h3>
          <p>Python (FastAPI), Node.js, Express.js</p>
        </div>
        
        <div className="skill-card">
          <h3>AI / GenAI</h3>
          <p>LLMs, RAG Pipelines, Prompt Engineering,
Groq API, LLaVA, LLaMA 3.3 70B,
HuggingFace Transformers, Model Evaluation</p>
        </div>

        <div className="skill-card">
          <h3>Computer Vision</h3>
          <p>YOLOv8s, OpenCV, Object Detection,
PPE Detection, Real-time Video Analysis,
Bounding Box Visualization</p>
        </div>

        <div className="skill-card">
          <h3>Database</h3>
          <p>MongoDB, SQL, ChromaDB (Vector Store), FAISS</p>
        </div>

        <div className="skill-card">
          <h3>Tools</h3>
          <p>Git, GitHub, VS Code, Render, HuggingFace Spaces</p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
