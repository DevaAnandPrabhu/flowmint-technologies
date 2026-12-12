
import "./About.css";

const values = [
  {
    number: "01",
    symbol: "✳",
    title: "Innovation",
    description:
      "We explore modern technologies and creative ideas to develop useful digital solutions.",
  },
  {
    number: "02",
    symbol: "◎",
    title: "Purpose",
    description:
      "We begin by understanding business needs and focus on solving meaningful problems.",
  },
  {
    number: "03",
    symbol: "♡",
    title: "Quality",
    description:
      "We value reliable development, attention to detail and thoughtful execution.",
  },
  {
    number: "04",
    symbol: "◇",
    title: "Simplicity",
    description:
      "We make technology easier to use through practical and intuitive experiences.",
  },
];

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications designed around business requirements.",
  },
  {
    number: "02",
    title: "AI & Automation",
    description:
      "AI-powered features and automation that help simplify workflows and everyday tasks.",
  },
  {
    number: "03",
    title: "Custom Software",
    description:
      "Purpose-built software solutions to address specific operational and business needs.",
  },
];

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="section-label">
            ABOUT FLOWMINT TECHNOLOGIES
          </span>

          <h1>
            Technology with
            <span> purpose. </span>
            Innovation without limits.
          </h1>

          <p>
            FlowMint Technologies is a technology services company
            focused on building modern websites, intelligent AI
            solutions and custom software for growing businesses.
          </p>

          <a href="/services" className="about-button">
            Explore Our Services ↗
          </a>
        </div>

        <div className="about-hero-visual">
          <div className="about-infinity">
            <span>∞</span>
          </div>

          <div className="about-visual-caption">
            <span>INFINITE IDEAS</span>
            <span>ENDLESS POSSIBILITIES</span>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="about-story-heading">
          <span className="section-label">01 — OUR STORY</span>
          <span className="about-side-label">
            IDEAS INTO INNOVATION
          </span>
        </div>

        <div className="about-story-grid">
          <div className="about-story-title">
            <h2>
              Building technology that
              <span> moves businesses forward.</span>
            </h2>
          </div>

          <div className="about-story-image">
            <img
              src="/flowmint-our-story.png"
              alt="Modern technology workspace"
            />
          </div>

          <div className="about-story-text">
            <p>
              FlowMint Technologies is built around a simple idea:
              making digital technology useful and accessible for
              businesses.
            </p>

            <p>
              We focus on web development, AI integration and
              custom software to turn business requirements into
              practical digital experiences.
            </p>

            <p>
              Our approach combines modern development tools,
              thoughtful planning and a focus on real-world needs.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="about-services">
        <div className="about-values-heading">
          <span className="section-label">02 — WHAT WE DO</span>
          <h2>Technology services built around your needs.</h2>
          <p>
            We focus on three areas of digital development.
          </p>
        </div>

        <div className="about-services-grid">
          {services.map((service) => (
            <article className="about-service-card" key={service.number}>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="/services">Explore Service ↗</a>
            </article>
          ))}
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-purpose">
        <div className="purpose-card mission-card">
          <span className="section-label">03 — OUR MISSION</span>
          <div className="purpose-symbol">✳</div>
          <h2>Make technology work for businesses.</h2>
          <p>
            To create accessible, reliable and useful digital
            solutions that help businesses simplify operations,
            solve problems and achieve their goals.
          </p>
        </div>

        <div className="purpose-card vision-card">
          <span className="section-label">04 — OUR VISION</span>
          <div className="purpose-symbol">∞</div>
          <h2>Build a smarter digital future.</h2>
          <p>
            To become a trusted technology partner known for
            meaningful innovation, practical digital products
            and solutions that create lasting value.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="about-values-heading">
          <span className="section-label">05 — WHAT GUIDES US</span>
          <h2>Our values shape everything we build.</h2>
          <p>
            The principles behind our ideas, decisions and solutions.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value) => (
            <article
              className="about-value-card"
              key={value.number}
            >
              <div className="about-value-top">
                <span>{value.number}</span>
                <span className="value-symbol">{value.symbol}</span>
              </div>

              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="about-approach">
        <div className="about-approach-image">
          <img
            src="/flowmint-our-approach.png"
            alt="Digital technology and software development"
          />
        </div>

        <div className="approach-content">
          <span className="section-label">06 — OUR APPROACH</span>

          <h2>
            Good ideas deserve
            <span> thoughtful execution.</span>
          </h2>

          <p>
            We follow a structured development approach:
            understanding requirements, planning the solution,
            developing the application, testing and refining it.
          </p>

          <a href="/process" className="about-text-link">
            Explore Our Process ↗
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <span className="section-label">LET'S BUILD WHAT'S NEXT</span>

        <h2>
          Have a business challenge?
          <span> Let's solve it together.</span>
        </h2>

        <p>
          Tell us about your idea and let's explore how technology
          can help.
        </p>

        <a href="/contact" className="about-button">
          Start a Conversation ↗
        </a>
      </section>

    </main>
  );
}

export default About;
