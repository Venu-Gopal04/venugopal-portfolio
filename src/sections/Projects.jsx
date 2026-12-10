function Projects() {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">

        {/* Featured Project */}
        <div className="project-card featured">
          <h3>Parivahan Setu - GenAI RTO Services Assistant</h3>
          <p className="project-desc">
            An AI-powered RAG-based virtual assistant designed to help Odisha citizens navigate complex RTO procedures by retrieving information from official government documents and providing accurate, contextual, step-by-step guidance through natural language conversations.
          </p>

          <p className="project-tech">
            Tech Stack: Python, FastAPI, Streamlit, Sentence Transformers, ChromaDB, Sarvam AI API, RAG
          </p>

          <ul>
            <li>RAG pipeline retrieves relevant information from official government documents using semantic search</li>
            <li>ChromaDB and Sentence Transformers enable efficient vector-based document retrieval.</li>
            <li>Sarvam AI generates contextual, source-grounded responses for driving licences, vehicle registration, required documents, and RTO procedures.</li>
          </ul>

          <div className="project-links">
            <a href="https://github.com/Venu-Gopal04/parivahan-setu" target="_blank">GitHub</a>
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <h3>TripCraft - AI Travel Itinerary Generator</h3>
          <p className="project-desc">
            An AI-powered full-stack web app that turns uploaded flight tickets, hotel bookings, and travel documents into structured, shareable day-by-day itineraries, so travelers don't have to plan manually.
          </p>

          <p className="project-tech">
            Tech Stack: React, Node.js, Express.js, MongoDB, JWT, Groq API (Llama 4 Scout, Llama 3.3 70B), Cloudinary
          </p>

          <ul>
            <li>Vision AI reads PDFs and images to extract flight numbers, airports, dates, layovers, and hotel details with high accuracy.</li>
            <li>Llama 3.3 70B turns the extracted data into a structured itinerary, stored in MongoDB with per-user history behind JWT authentication.</li>
            <li>Every itinerary gets a unique public share link that anyone can open without logging in, plus drag-and-drop uploads and a cinematic glassmorphism UI.</li>
          </ul>

          <div className="project-links">
            <a href="https://tripcraft-nu.vercel.app" target="_blank">Live Demo</a>
            <a href="https://github.com/Venu-Gopal04/tripcraft" target="_blank">GitHub</a>
          </div>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <h3>Project Health Reporting Agent - Automated RAG Status & Executive Reporting</h3>
          <p className="project-desc">
            An AI-assisted reporting agent that reads messy project-plan Excel files, decides each project's Red/Amber/Green health, and explains the reasoning in plain English. It generates weekly status reports and a monthly executive deck, so PMs don't have to compile them by hand.
          </p>

          <p className="project-tech">
            Tech Stack: Python, Pandas, OpenPyXL, Pydantic, python-pptx, Streamlit, Pytest
          </p>

          <ul>
            <li>Schema-tolerant Excel reader handles different column layouts, duplicate columns, and missing data, applying defaults and reporting a confidence score instead of crashing.</li>
            <li>Explainable 5-factor scoring engine (schedule variance, completion gap, critical path/float, blockers, milestone delay) gives every RAG status a written rationale with task-level evidence.</li>
            <li>Auto-generates weekly Markdown reports per project and a 7-slide executive PowerPoint comparing projects, flagging systemic risks and cases where the plan data disagrees with the PM's reported health.</li>
          </ul>

          <div className="project-links">
            <a href="https://github.com/Venu-Gopal04/zycus-project-health-agent" target="_blank">GitHub</a>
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
