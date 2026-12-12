
import { motion } from "motion/react";
import {
  Globe,
  Sparkles,
  Code2,
  ArrowUpRight,
  Check,
  Lightbulb,
  Layers,
  Zap,
} from "lucide-react";

import "./Services.css";

const services = [
  {
    number: "01",
    icon: Globe,
    title: "Web Development",
    subtitle: "Digital experiences that make an impression.",
    description:
      "We create modern, responsive and user-friendly websites that help businesses build their online presence and connect with customers.",
    features: [
      "Business & Corporate Websites",
      "Landing Pages",
      "E-commerce Websites",
      "Web Applications",
      "Website Redesign",
    ],
    technologies: "React · JavaScript · HTML · CSS · Node.js",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI & Automation",
    subtitle: "Make everyday work smarter.",
    description:
      "We help businesses simplify repetitive tasks and improve productivity with intelligent AI-powered solutions and workflow automation.",
    features: [
      "AI Chatbots & Assistants",
      "Workflow Automation",
      "AI-powered Business Tools",
      "Document Processing",
      "API Integrations",
    ],
    technologies: "Python · AI APIs · Automation · REST APIs",
  },
  {
    number: "03",
    icon: Code2,
    title: "Custom Software",
    subtitle: "Technology designed around your business.",
    description:
      "We develop tailored software solutions that help businesses manage operations, organize information and solve specific challenges.",
    features: [
      "Business Management Systems",
      "Admin Dashboards",
      "Inventory Management",
      "Database Applications",
      "Custom Web Applications",
    ],
    technologies: "React · Node.js · Python · MySQL · MongoDB",
  },
];

const benefits = [
  {
    icon: Lightbulb,
    title: "Thoughtful Solutions",
    description:
      "We understand your requirements before choosing the right technology.",
  },
  {
    icon: Layers,
    title: "Built Around You",
    description:
      "Solutions designed to fit your business goals and workflows.",
  },
  {
    icon: Zap,
    title: "Ready to Grow",
    description:
      "Modern and scalable development with future possibilities in mind.",
  },
];

function Services() {
  return (
    <main className="services-page">

      {/* HERO */}
      <section className="services-hero">
        <motion.div
          className="services-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">
            WHAT WE DO — OUR SERVICES
          </span>

          <h1>
            Technology that moves
            <span> your business forward.</span>
          </h1>

          <p>
            From beautiful websites to intelligent automation and
            custom software, we create digital solutions that turn
            business challenges into opportunities.
          </p>

          <a href="#service-list" className="services-button">
            Explore Our Services <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <motion.div
          className="services-hero-art"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="services-art-circle">
            <span>∞</span>
          </div>

          <div className="services-art-caption">
            <span>IDEAS</span>
            <span>INNOVATION</span>
            <span>IMPACT</span>
          </div>
        </motion.div>
      </section>

      {/* OUR EXPERTISE */}
      <section className="services-intro">

        <div className="service-list-heading">
          <span className="section-label">
            01 — OUR EXPERTISE
          </span>

          <span className="service-side-label">
            TECHNOLOGY WITH PURPOSE
          </span>
        </div>

        <div className="services-intro-grid">

          {/* LEFT CONTENT */}
          <div className="services-intro-content">
            <h2>
              The right technology.
              <span> The right direction.</span>
            </h2>

            <p>
              Every business has different needs. That's why we focus
              on practical digital solutions that make work easier,
              improve customer experiences and support growth.
            </p>

            <div className="expertise-highlights">

              <div className="expertise-item">
                <Globe size={25} />

                <div>
                  <h3>Web Development</h3>
                  <p>
                    Modern, responsive and high-performing web solutions.
                  </p>
                </div>
              </div>

              <div className="expertise-item">
                <Sparkles size={25} />

                <div>
                  <h3>AI & Automation</h3>
                  <p>
                    Intelligent tools that simplify tasks and save time.
                  </p>
                </div>
              </div>

              <div className="expertise-item">
                <Code2 size={25} />

                <div>
                  <h3>Custom Software</h3>
                  <p>
                    Tailored applications for real business needs.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="services-intro-image">
            <img
              src="/Warm%203D%20Tech%20Workspace.png"
              alt="FlowMint Technologies web development, AI and custom software"
            />
          </div>

        </div>
      </section>

      {/* SERVICE LIST */}
      <section className="service-list" id="service-list">

        <div className="service-list-heading">
          <span className="section-label">
            02 — WHAT WE OFFER
          </span>

          <span className="service-side-label">
            THREE WAYS TO TRANSFORM
          </span>
        </div>

        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.article
              className="service-detail-card"
              key={service.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <div className="service-card-left">

                <div className="service-card-top">
                  <span>{service.number}</span>
                  <Icon size={34} strokeWidth={1.3} />
                </div>

                <h2>{service.title}</h2>
                <h3>{service.subtitle}</h3>

                <p>{service.description}</p>

                <div className="service-tech">
                  <span>TECHNOLOGIES</span>
                  <p>{service.technologies}</p>
                </div>

              </div>

              <div className="service-card-right">

                <span className="service-includes">
                  WHAT'S INCLUDED
                </span>

                <ul>
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <Check size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="/contact"
                  className="service-enquire-link"
                >
                  Discuss Your Project
                  <ArrowUpRight size={17} />
                </a>

              </div>
            </motion.article>
          );
        })}
      </section>

      {/* BENEFITS */}
      <section className="services-benefits">

        <div className="services-benefits-heading">
          <span className="section-label">
            03 — THE FLOWMINT APPROACH
          </span>

          <h2>
            More than technology.
            <span> A thoughtful partnership.</span>
          </h2>
        </div>

        <div className="services-benefits-grid">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                className="services-benefit-card"
                key={benefit.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <Icon size={30} strokeWidth={1.4} />

                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">

        <span className="section-label">
          HAVE A PROJECT IN MIND?
        </span>

        <h2>
          Let's find the right solution
          <span> for your next big idea.</span>
        </h2>

        <p>
          Tell us what you're planning. Let's explore what's possible.
        </p>

        <a href="/contact" className="services-button">
          Start a Project <ArrowUpRight size={17} />
        </a>

      </section>

    </main>
  );
}

export default Services;
