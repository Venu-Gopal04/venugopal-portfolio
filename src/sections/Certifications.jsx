function Certifications() {
  return (
    <section className="certifications">
      <h2 className="section-title">Certifications</h2>

      <div className="certifications-grid">
        <div className="cert-card">
          <h3>Web Development</h3>
          <p className="cert-issuer">Issued by LearnWik Solutions Pvt Ltd</p>
          <p className="cert-desc">
            Covered frontend, backend development, REST APIs, and database
            integration with hands-on projects.
          </p>

          <a
            href="https://drive.google.com/file/d/1LSc3qTtLzk_9ZvDcMXh5zMZYcd3r9dMM/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="cert-link"
          >
            View Certificate
          </a>
        </div>

        <div className="cert-card">
          <h3>AI / Machine Learning Fundamentals</h3>
          <p className="cert-issuer">Issued by LBITS TECHNOLOGIES PVT LTD</p>
          <p className="cert-desc">
            Learned core concepts of AI, machine learning, and practical
            applications of LLMs.
          </p>

          <a
            href="https://drive.google.com/file/d/1bFqLSyrgMqMH5NmsKULtEzaR1iHBbc5F/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="cert-link"
          >
            View Certificate
          </a>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
