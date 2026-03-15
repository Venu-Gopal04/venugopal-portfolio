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
        <div className="project-card">
          <h3>Video RAG Query System</h3>
          <p className="project-desc">
            Built a system enabling safety auditors to query CCTV footage using 
            natural language — e.g. 'Show me all forklift near-misses yesterday'.
            Implemented frame extraction (OpenCV), AI frame descriptions (Groq Vision LLM), 
            vector indexing (ChromaDB), and RAG-based answer generation with exact timestamps.
          </p>

          <p className="project-tech">
            Tech Stack: FastAPI , OpenCV , ChromaDB , Groq LLaVA , LLaMA 3.3 70B
          </p>

          <ul>
            <li>Natural language querying over CCTV footage with timestamps</li>
            <li>Vision LLM frame analysis with ChromaDB vector search</li>
            <li>RAG pipeline returning exact video moments for safety audits</li>
          </ul>

          <div className="project-links">
            <a href="https://video-rag-system.onrender.com/" target="_blank">Live Demo</a>
            <a href="https://github.com/Venu-Gopal04/video-rag-system" target="_blank">GitHub</a>
          </div>
        </div>
        <div className="project-card">
          <h3>Monday BI Agent</h3>
          <p className="project-desc">
            Built an AI-powered Business Intelligence agent for Skylark Drones 
            that connects to Monday.com and generates automated insights and compliance reports.
            Designed multi-step LLM pipeline for data retrieval, reasoning, and 
             structured report generation. Deployed on HuggingFace Spaces.
          </p>

          <p className="project-tech">
            Tech Stack: LLM , Monday.com API , RAG , HuggingFace Spaces, Vector DB
          </p>

          <ul>
            <li>Connects to Monday.com API to fetch real-time project data</li>
            <li>LLM-powered insights and automated compliance report generation</li>
            <li>Deployed on HuggingFace Spaces with conversational UI</li>
          </ul>

          <div className="project-links">
            <a href="https://huggingface.co/spaces/Venugopal04/monday-bi-agent" target="_blank">Live Demo</a>
            <a href="https://github.com/Venu-Gopal04/monday-bi-agent" target="_blank">GitHub</a>
          </div>
        </div>
        <div className="project-card">
          <h3>PPE Detection System</h3>
          <p className="project-desc">
            Built a real-time PPE compliance monitoring system using YOLOv8s to detect persons, 
            safety helmets, and unsafe behaviors in workplace images and videos.
          </p>

          <p className="project-tech">
            Tech Stack: YOLOv8s , OpenCV , FastAPI , Python
          </p>

          <ul>
            <li>YOLOv8s detects persons and safety gear in images and videos</li>
            <li>Frame-by-frame analysis with bounding boxes and alert timestamps</li>
            <li>Safety compliance report with violation flagging per video segment</li>
          </ul>

          <div className="project-links">
            <a href="https://ppe-detection-4gcz.onrender.com/" target="_blank">Live Demo</a>
            <a href="https://github.com/Venu-Gopal04/ppe-detection" target="_blank">GitHub</a>
          </div>
        </div>
    
      </div>
    </section>
  );
}

export default Projects;
