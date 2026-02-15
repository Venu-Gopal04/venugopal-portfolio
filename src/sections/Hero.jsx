import "../styles/animations.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-name">Venugopal Ganji</h1>

        <h2 className="hero-role">
          Full-Stack Developer & Web Developer
        </h2>

        <p className="hero-tagline">
          Building Modern, Scalable Web Experiences with Clean Code & Futuristic Design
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
