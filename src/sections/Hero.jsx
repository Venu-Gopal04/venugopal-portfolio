import "../styles/animations.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-name">Venugopal Ganji</h1>

        <h2 className="hero-role">
          AI/ML Engineer
        </h2>

        <p className="hero-tagline">
          Designing and Engineering Intelligent Systems That Solve Real-World Problems.
  Specializing in Generative AI, LLMs, Agentic Workflows & Scalable AI Applications.
        </p>

        <div className="hero-buttons">
            <a
            href="/Ganji_Venugopal_Resume.pdf"
            className="btn secondary"
            download
            >
            Download Resume
            </a>



        </div>
      </div>
    </section>
  );
}

export default Hero;
