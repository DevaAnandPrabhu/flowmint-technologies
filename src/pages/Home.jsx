
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Globe,
  Sparkles,
  Code2,
  Layers3,
  MoveRight,
} from "lucide-react";

import InfinityLoop from "../components/InfinityLoop";

// PROJECTS
const projects = [
  {
    number: "01",
    category: "AI APPLICATION",
    title: "AI Job Assistant for Students",
    description:
      "An AI-powered web application that helps students analyze their resumes, discover job opportunities, and receive job recommendations using AI APIs.",
    technologies: ["HTML", "CSS", "JavaScript", "Python", "Flask"],
    link: "https://ai-job-assistant-bay.vercel.app",
  },
  {
    number: "02",
    category: "FULL STACK APPLICATION",
    title: "Smart Vehicle Service System",
    description:
      "A full-stack vehicle service management application with service booking, vehicle management, appointment tracking, and service history.",
    technologies: ["React.js", "Python", "Flask", "MySQL"],
    link: "",
  },
  {
    number: "03",
    category: "FULL STACK APPLICATION",
    title: "Blog Management Application",
    description:
      "A blog management application that allows users to create, view, edit, and delete blog posts with image uploads and database integration.",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL"],
    link: "",
  },
  {
    number: "04",
    category: "MACHINE LEARNING",
    title: "Sign Language Recognition",
    description:
      "A machine learning project focused on recognizing sign language gestures and helping improve communication accessibility.",
    technologies: ["Python", "Machine Learning"],
    link: "https://github.com/DevaAnandPrabhu/sign-language-recognition-app",
  },
  {
    number: "05",
    category: "WEB APPLICATION",
    title: "Feedback Management System",
    description:
      "A web application developed   to collect and manage user feedback with secure authentication and database integration.",
    technologies: ["Python", "Flask", "JWT", "SQLite"],
    link: "",
  },
];

// SERVICES
const services = [
  {
    number: "01",
    icon: Globe,
    title: "Web Development",
    description:
      "Responsive and modern websites designed to help businesses build a strong digital presence.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI & Automation",
    description:
      "AI-powered features and automation solutions that simplify everyday business operations.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Custom Software",
    description:
      "Practical software applications developed around specific business requirements.",
  },
];

// DEVELOPMENT PROCESS
const process = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the business, requirements, and project goals.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Define the solution, technology, and development approach.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build, test, and refine the digital solution.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Deploy the solution and provide the necessary support.",
  },
];

function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <motion.span
            className="hero-tag"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            FLOWMINT TECHNOLOGIES
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Building Digital Solutions
            <br />
            <span>for Growing Businesses.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We create modern websites, intelligent AI solutions, and custom
            software to turn ideas into meaningful digital experiences.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <a href="/contact" className="primary-btn">
              Start a Project <ArrowUpRight size={18} />
            </a>

            <a href="/projects" className="secondary-btn">
              Explore Projects
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <InfinityLoop />
        </motion.div>
      </section>

      {/* ABOUT FLOWMINT SECTION */}
      <section className="intro-section">
        <div className="section-label">ABOUT FLOWMINT</div>

        <div className="intro-content">
          <div className="intro-text">
            <h2>
              Technology with a purpose.
              <br />
              Solutions with an impact.
            </h2>

            <p>
              FlowMint Technologies is a technology services initiative
              focused on web development, AI integration, and custom
              software. We combine practical development skills with
              modern technologies to build useful digital solutions
              for businesses and startups.
            </p>

            <a href="/about" className="text-link">
              Discover FlowMint <ArrowUpRight size={16} />
            </a>
          </div>

          <motion.div
            className="intro-image"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/flowmint-about.png"
              alt="FlowMint technology workspace"
            />
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <div>
            <span className="section-label">WHAT WE DO</span>
            <h2>Services & Expertise</h2>
          </div>

          <a href="/services" className="text-link">
            View all services <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="service-top">
                  <span>{service.number}</span>
                  <Icon size={26} strokeWidth={1.4} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ArrowUpRight className="service-arrow" size={20} />
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects-section" id="projects">
        <div className="section-heading">
          <div>
            <span className="section-label">SELECTED WORK</span>
            <h2>Projects built through technology.</h2>
          </div>

          <a href="/projects" className="text-link">
            Explore all projects <ArrowUpRight size={16} />
          </a>
        </div>

        <p className="projects-description">
          A selection of development projects showcasing practical
          applications of web development, AI, and software engineering.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="project-info">
                <span>
                  {project.number} / {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    View Project <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* WHY FLOWMINT SECTION */}
      <section className="why-section">
        <div className="why-content">
          <span className="section-label">WHY FLOWMINT</span>

          <h2>
            Turning ideas into
            <br />
            <span>digital possibilities.</span>
          </h2>

          <p>
            We focus on understanding real requirements and developing
            practical, reliable, and user-friendly technology solutions.
          </p>

          <a href="/about" className="text-link">
            More About Us <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="why-features">
          <div className="why-feature">
            <Layers3 size={25} />
            <div>
              <h3>Thoughtful Development</h3>
              <p>Solutions designed around actual requirements.</p>
            </div>
          </div>

          <div className="why-feature">
            <Code2 size={25} />
            <div>
              <h3>Modern Technologies</h3>
              <p>Using modern tools to build practical applications.</p>
            </div>
          </div>

          <div className="why-feature">
            <Sparkles size={25} />
            <div>
              <h3>Continuous Innovation</h3>
              <p>Exploring new ideas through technology and AI.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="process-section" id="process">
        <div className="section-heading">
          <div>
            <span className="section-label">HOW WE WORK</span>
            <h2>From idea to execution.</h2>
          </div>

          <a href="/process" className="text-link">
            Our process <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="process-grid">
          {process.map((item, index) => (
            <motion.div
              className="process-card"
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              {index !== process.length - 1 && (
                <MoveRight className="process-arrow" size={20} />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      
{/* FOUNDER SECTION */}
<section className="founder-section">
  <div className="founder-content">
    <span className="section-label">MEET THE FOUNDER</span>

    <h2>Deva Anand Prabhu</h2>

    <h3>Founder & Technology Developer</h3>

    <p>
      The founder of FlowMint Technologies, passionate about
      building modern web applications, AI-powered solutions,
      and custom software that solves real-world problems.
    </p>

    <a
      href="https://deva-portfolio-sepia.vercel.app/"
      target="_blank"
      rel="noopener noreferrer"
      className="primary-btn"
    >
      View Founder Portfolio <ArrowUpRight size={18} />
    </a>
  </div>
</section>


      {/* CONTACT CTA */}
      <section className="contact-cta" id="contact">
        <span className="section-label">HAVE A PROJECT IN MIND?</span>

        <h2>
          Let's build something
          <br />
          <span>meaningful together.</span>
        </h2>

        <p>
          Have an idea or business challenge? Let's discuss how technology
          can help.
        </p>

        <a href="/contact" className="primary-btn">
          Start a Conversation <ArrowUpRight size={18} />
        </a>
      </section>
    </main>
  );
}

export default Home;
