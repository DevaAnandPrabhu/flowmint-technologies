
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BrainCircuit,
  CarFront,
  BookOpen,
  Code2,
} from "lucide-react";

import "./Projects.css";

const projects = [
  {
    number: "01",
    category: "AI APPLICATION",
    title: "AI Job Assistant for Students",
    description:
      "An AI-powered web application designed to help students discover job opportunities and improve their resumes through resume analysis and job recommendations.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "Flask",
      "AI APIs",
    ],
    icon: BrainCircuit,
    link: "https://ai-job-assistant-bay.vercel.app",
    linkText: "View Live Project",
  },
  {
    number: "02",
    category: "FULL STACK APPLICATION",
    title: "Smart Vehicle Service System",
    description:
      "A full-stack application designed to manage vehicle service operations, including service booking, vehicle management, appointment handling and service history.",
    technologies: ["React.js", "Python", "Flask", "MySQL"],
    icon: CarFront,
    link: null,
  },
  {
    number: "03",
    category: "FULL STACK APPLICATION",
    title: "Blog Management Application",
    description:
      "A blog management application that allows users to create, view, edit and delete blog posts with image uploads and publish-date management.",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL"],
    icon: BookOpen,
    link: null,
  },
];

const technologies = [
  "React.js",
  "JavaScript",
  "HTML & CSS",
  "Python",
  "Flask",
  "Node.js",
  "Express.js",
  "MySQL",
];

function Projects() {
  return (
    <main className="projects-page">

      {/* HERO SECTION */}
      <section className="projects-hero">

        <motion.div
          className="projects-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">
            OUR WORK — PROJECTS
          </span>

          <h1>
            Ideas transformed
            <span> into digital solutions.</span>
          </h1>

          <p>
            Explore selected projects that demonstrate our
            approach to web development, AI applications
            and custom software solutions.
          </p>

          <a href="#selected-projects" className="projects-button">
            Explore Projects
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <motion.div
          className="projects-hero-art"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="projects-art-circle">
            <Code2 size={100} strokeWidth={1} />
          </div>

          <div className="projects-art-caption">
            <span>DESIGN</span>
            <span>DEVELOP</span>
            <span>INNOVATE</span>
          </div>
        </motion.div>

      </section>

      {/* SELECTED PROJECTS INTRO */}
      <section className="projects-intro">

        <span className="section-label">
          01 — SELECTED PROJECTS
        </span>

        <div className="projects-intro-layout">

          {/* LEFT SIDE IMAGE */}
          <motion.div
            className="projects-intro-image"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/Warm%203D%20Tech%20Workspace.png"
              alt="FlowMint technology workspace"
            />
          </motion.div>

          {/* RIGHT SIDE CONTENT */}
          <motion.div
            className="projects-intro-content"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <h2>
              Practical solutions.
              <span> Real development experience.</span>
            </h2>

            <p>
              Each project represents an opportunity to explore
              technology, solve problems and build useful digital
              applications.
            </p>

            <div className="projects-intro-points">
              <span>01 — Web Development</span>
              <span>02 — AI Applications</span>
              <span>03 — Custom Software</span>
            </div>

          </motion.div>

        </div>
      </section>

      {/* PROJECT CARDS */}
      <section
        className="projects-list"
        id="selected-projects"
      >

        <div className="projects-list-heading">
          <span className="section-label">
            02 — DEVELOPMENT WORK
          </span>

          <span className="projects-side-label">
            SELECTED DIGITAL SOLUTIONS
          </span>
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
              >

                <div className="project-card-top">
                  <span>
                    {project.number} / {project.category}
                  </span>

                  <Icon size={32} strokeWidth={1.3} />
                </div>

                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {project.linkText}
                    <ArrowUpRight size={17} />
                  </a>
                )}

              </motion.article>
            );
          })}

        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="projects-tech">

        <span className="section-label">
          03 — TECHNOLOGIES
        </span>

        <h2>
          Built with modern
          <span> technologies.</span>
        </h2>

        <p>
          Our development work explores modern tools and
          technologies to create practical digital applications.
        </p>

        <div className="projects-tech-list">
          {technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>

      </section>

      {/* CONTACT CTA */}
      <section className="projects-cta">

        <span className="section-label">
          HAVE AN IDEA?
        </span>

        <h2>
          Let's build something
          <span> meaningful together.</span>
        </h2>

        <p>
          Have a project in mind? Let's discuss how we
          can turn your idea into a digital solution.
        </p>

        <a href="/contact" className="projects-button">
          Start a Project
          <ArrowUpRight size={17} />
        </a>

      </section>

    </main>
  );
}

export default Projects;
