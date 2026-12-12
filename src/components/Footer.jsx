
import "./Footer.css";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.6v1.6h.1A4 4 0 0 1 16.8 8c4 0 4.7 2.6 4.7 5.9V21h-3.8v-6.3c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9.5V9Z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-1.9c-3.1.68-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.12.08 1.72 1.15 1.72 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.11-.28-.49-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.6 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.25-5.1 5.53.4.34.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        <div className="footer-brand">
          <a href="/" className="footer-logo">
            <span className="footer-logo-symbol">∞</span>
            <span>
              <strong>FlowMint</strong>
              <small>TECHNOLOGIES</small>
            </span>
          </a>

          <p>
            Innovate. Build. Transform.
            <br />
            Digital solutions for businesses ready to grow.
          </p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>

            <a href="https://www.linkedin.com/in/deva-anand-prabhu-d-24679126a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>

            <a href="https://github.com/DevaAnandPrabhu" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/projects">Projects</a>
          <a href="/process">Our Process</a>
        </div>

        <div className="footer-column">
          <h3>Our Services</h3>
          <a href="/services">Web Development</a>
          <a href="/services">AI & Automation</a>
          <a href="/services">Custom Software</a>
        </div>

        <div className="footer-column footer-contact">
          <h3>Get in Touch</h3>
          <span>Have a project idea?</span>
          <span>Let's discuss how technology can help your business.</span>

          <a href="/contact" className="footer-contact-link">
            Start a Conversation <ArrowIcon />
          </a>
        </div>
      </div>

      <div className="footer-middle">
        <h2>
          Let's build something
          <br />
          <span>meaningful together.</span>
        </h2>

        <a href="/contact" className="footer-cta">
          Start a Project <ArrowIcon />
        </a>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} FlowMint Technologies.
          All rights reserved.
        </p>

        <div>
          <a href="/">Home</a>
          <a href="/contact">Contact</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
