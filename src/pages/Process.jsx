
import { motion } from "motion/react";
import {
  MessageCircle,
  ClipboardList,
  Palette,
  Code2,
  Rocket,
  Check,
  ArrowUpRight,
  Lightbulb,
  Layers,
  Zap,
  ShieldCheck,
} from "lucide-react";

import "./Process.css";

const steps = [
  {
    number: "01",
    subtitle: "UNDERSTAND",
    title: "Discover",
    description:
      "We begin by understanding your business, goals, challenges and project requirements.",
    icon: MessageCircle,
    className: "discover",
    details: [
      "Understand your requirements",
      "Identify business goals",
      "Define project scope",
    ],
  },
  {
    number: "02",
    subtitle: "PLAN",
    title: "Strategize",
    description:
      "We create a clear development plan and identify the right technologies for your needs.",
    icon: ClipboardList,
    className: "plan",
    details: [
      "Choose suitable technologies",
      "Plan features and functionality",
      "Define project milestones",
    ],
  },
  {
    number: "03",
    subtitle: "CREATE",
    title: "Design",
    description:
      "We plan intuitive user experiences and create a visual direction for your digital solution.",
    icon: Palette,
    className: "design",
    details: [
      "Create the interface structure",
      "Focus on user experience",
      "Establish visual consistency",
    ],
  },
  {
    number: "04",
    subtitle: "DEVELOP",
    title: "Build",
    description:
      "We transform the approved plan into a functional digital product using modern technologies.",
    icon: Code2,
    className: "develop",
    details: [
      "Develop frontend and backend",
      "Integrate required services",
      "Connect databases and APIs",
    ],
  },
  {
    number: "05",
    subtitle: "DELIVER",
    title: "Launch",
    description:
      "We test the solution, resolve issues and prepare it for deployment and future improvements.",
    icon: Rocket,
    className: "launch",
    details: [
      "Test functionality",
      "Fix identified issues",
      "Prepare for deployment",
    ],
  },
];

const principles = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Purpose First",
    description: "Understand the problem before choosing the solution.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Thoughtful Design",
    description: "Create experiences that are clear and easy to use.",
  },
  {
    number: "03",
    icon: Zap,
    title: "Modern Technology",
    description: "Use suitable tools to build practical digital solutions.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Quality Focus",
    description: "Prioritize reliability, testing and maintainability.",
  },
];

function Process() {
  return (
    <main className="process-page">

      {/* HERO */}
      <section className="process-hero">
        <motion.div
          className="process-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="process-label">
            HOW WE WORK — OUR PROCESS
          </span>

          <h1>
            From ideas
            <span> to meaningful </span>
            digital solutions.
          </h1>

          <p>
            A thoughtful approach to turning your ideas into
            practical digital experiences. Every step is guided
            by clarity, creativity and the right technology.
          </p>

          <a href="#process-steps" className="process-button">
            Explore Our Process
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <motion.div
          className="process-hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="process-circle circle-one"></div>
          <div className="process-circle circle-two"></div>

          <div className="process-hero-symbol">∞</div>

          <span>IDEAS INTO IMPACT</span>
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <section className="process-intro">
        <span className="process-label">
          01 — A CLEAR WAY FORWARD
        </span>

        <div className="process-intro-content">
          <div className="process-intro-image">
            <img
              src="/Warm%20AI%20Coding%20Workspace.png"
              alt="Modern technology development workspace"
            />

            <div className="process-image-caption">
              <span>THINK</span>
              <span>CREATE</span>
              <span>TRANSFORM</span>
            </div>
          </div>

          <div className="process-intro-text">
            <h2>
              Good results begin with
              <span> a thoughtful process.</span>
            </h2>

            <p>
              Great digital solutions are not built by technology
              alone. They require understanding, planning,
              creativity and careful execution.
            </p>

            <p>
              At FlowMint Technologies, we follow a structured
              approach that keeps every project organized,
              purposeful and focused on its goals.
            </p>

            <div className="process-intro-highlight">
              <span>∞</span>
              <p>Clear thinking. Practical development. Meaningful results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FIVE PROCESS STEPS */}
      <section className="process-steps" id="process-steps">
        <div className="process-section-heading">
          <div>
            <span className="process-label">
              02 — OUR WORKFLOW
            </span>

            <h2>
              Five steps.
              <span> One clear direction.</span>
            </h2>
          </div>

          <span className="process-count">
            FROM CONCEPT TO COMPLETION — 05 STEPS
          </span>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                className={`process-step ${step.className}`}
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
              >
                <div className="process-step-top">
                  <span className="process-step-number">
                    {step.number}
                  </span>

                  <span className="process-step-icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </span>

                  <ArrowUpRight
                    className="process-step-arrow"
                    size={20}
                  />
                </div>

                <span className="process-step-subtitle">
                  {step.subtitle}
                </span>

                <h3>{step.title}</h3>

                <p className="process-step-description">
                  {step.description}
                </p>

                <div className="process-step-details">
                  {step.details.map((detail) => (
                    <div key={detail}>
                      <Check size={15} />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="process-principles">
        <div className="process-principles-content">
          <span className="process-label">
            03 — WHAT GUIDES OUR WORK
          </span>

          <h2>
            Built with purpose.
            <span> Driven by quality.</span>
          </h2>

          <p>
            Our approach is based on principles that help us
            make better decisions, create useful experiences
            and deliver technology that serves a real purpose.
          </p>

          <a href="/about" className="process-text-link">
            Discover FlowMint
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="process-principles-grid">
          {principles.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <motion.div
                className="process-principle-card"
                key={principle.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="principle-top">
                  <span>{principle.number}</span>
                  <Icon size={24} strokeWidth={1.5} />
                </div>

                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="process-cta">
        <span className="process-label">
          04 — YOUR IDEA STARTS HERE
        </span>

        <h2>
          Ready to turn your idea
          <span> into something meaningful?</span>
        </h2>

        <p>
          Let's understand your vision and explore the right
          technology for your next project.
        </p>

        <a href="/contact" className="process-button">
          Start a Conversation
          <ArrowUpRight size={17} />
        </a>
      </section>

    </main>
  );
}

export default Process;
