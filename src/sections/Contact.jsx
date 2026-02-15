function Contact() {
  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Let’s Build Something Together</h2>

      <p className="contact-text">
        Have a project in mind, an opportunity, or just want to connect?
        Feel free to reach out — I’d love to hear from you.
      </p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>

        <button type="submit" className="btn primary">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;
