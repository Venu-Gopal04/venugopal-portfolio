function Projects() {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">

        {/* Featured Project */}
        <div className="project-card featured">
          <h3>Full-Stack Task Management App</h3>
          <p className="project-desc">
            A microservices-based task management platform that integrates a React.js,
            frontend with a Python analytics engine to track daily workflows and visualize
            real-time user productivity scores.
          </p>

          <p className="project-tech">
            Tech Stack: React, Context API, CSS3, Node.js(Core API), Python, Express.js
          </p>

          <ul>
            <li>React frontend manages daily tasks.</li>
            <li>Python backend analyzez productivity</li>
            <li>Microservices architecture ensures scalable performance.</li>
          </ul>

          <div className="project-links">
            <a href="https://leadmasters-assessment.vercel.app/login" target="_blank">Live Demo</a>
            <a href="https://github.com/Venu-Gopal04/leadmasters-assessment" target="_blank">GitHub</a>
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <h3>LLM Resume Analyzer</h3>
          <p className="project-desc">
            A Large Language Model based system to evaluate resumes
            and generate detailed feedback for candidates.
          </p>

          <p className="project-tech">
            Tech Stack: Python, FastAPI, OpenAI API
          </p>

          <ul>
            <li>AI-based resume feedback</li>
            <li>Skill gap identification</li>
            <li>Scalable backend APIs</li>
          </ul>

          <div className="project-links">
            <a href="https://llm-resume-analyzer.onrender.com/" target="_blank">Live Demo</a>
            <a href="https://github.com/Venu-Gopal04/llm-resume-analyzer" target="_blank">GitHub</a>
          </div>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <h3>RAG Agentic AI Chatbot</h3>
          <p className="project-desc">
            An intelligent chatbot using Retrieval-Augmented Generation
            to answer queries from custom data sources.
          </p>

          <p className="project-tech">
            Tech Stack: Python, LangChain, Vector DB
          </p>

          <ul>
            <li>Context-aware responses</li>
            <li>Document-based querying</li>
            <li>Agentic workflow design</li>
          </ul>

          <div className="project-links">
            <a href="https://github.com/Venu-Gopal04/rag-agentic-ai-chatbot" target="_blank">GitHub</a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;
