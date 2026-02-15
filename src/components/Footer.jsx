function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Venugopal Ganji. All rights reserved.</p>

      <div className="footer-links">
        <a
          href="https://github.com/Venu-Gopal04"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/venu-gopal-a721bb354/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <a href="mailto:ganjivenu143@gmail.com">
          Email
        </a>
      </div>
    </footer>
  );
}

export default Footer;
