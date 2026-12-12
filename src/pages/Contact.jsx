
import { useState } from "react";
import { motion } from "motion/react";

import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  MapPin,
  CheckCircle,
  Send,
  Globe,
  Sparkles,
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://flowmint-backend-vnaq.onrender.com/api/enquiries",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to submit enquiry."
        );
      }

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        budget: "",
        message: "",
      });
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">

        <motion.div
          className="contact-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-label">
            LET'S START SOMETHING NEW
          </span>

          <h1>
            Have an idea?
            <span> Let's make it happen.</span>
          </h1>

          <p>
            Tell us about your project. Let's explore how we
            can turn your ideas into meaningful digital
            solutions.
          </p>

          <a href="#contact-form" className="contact-button">
            Discuss Your Project
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <motion.div
          className="contact-hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="contact-orbit contact-orbit-one"></div>
          <div className="contact-orbit contact-orbit-two"></div>

          <div className="contact-orbit-dot"></div>

          <div className="contact-infinity">∞</div>

          <span>INFINITE POSSIBILITIES</span>
        </motion.div>

      </section>

      {/* CONTACT INFORMATION AND FORM */}
      <section className="contact-content">

        {/* LEFT INFORMATION */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-label">
            GET IN TOUCH
          </span>

          <h2>
            Let's talk about
            <span> your next project.</span>
          </h2>

          <p>
            Whether you have a clear vision or just an initial
            idea, we're ready to hear from you. Let's explore
            how technology can help bring it to life.
          </p>

          <div className="contact-info-list">

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <Mail size={21} />
              </div>

              <div>
                <span>Email us</span>
                <a href="mailto:hello@flowminttechnologies.com">
                  hello@flowminttechnologies.com
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MessageCircle size={21} />
              </div>

              <div>
                <span>Project enquiries</span>
                <p>Let's discuss your requirements.</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <MapPin size={21} />
              </div>

              <div>
                <span>Location</span>
                <p>India · Working Worldwide</p>
              </div>
            </div>

          </div>

          <div className="contact-note">
            <span>∞</span>

            <p>
              Great ideas begin with a conversation.
            </p>
          </div>

          <div className="contact-availability">
            <span className="availability-dot"></span>
            <p>Open to discussing new project ideas</p>
          </div>

        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          className="contact-form-container"
          id="contact-form"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <div className="contact-form-heading">
            <span className="contact-label">
              PROJECT ENQUIRY
            </span>

            <h3>Tell us what you need.</h3>

            <p>
              Fill in the details below to get started.
            </p>
          </div>

          {submitted ? (

            <motion.div
              className="contact-success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="success-icon">
                <CheckCircle size={48} />
              </div>

              <h3>Thank you!</h3>

              <p>
                Your project enquiry has been submitted
                successfully. Thank you for contacting
                FlowMint Technologies.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setError("");
                }}
              >
                Submit Another Enquiry
                <ArrowUpRight size={15} />
              </button>
            </motion.div>

          ) : (

            <form onSubmit={handleSubmit}>

              {/* NAME AND EMAIL */}
              <div className="contact-form-row">

                <div className="contact-field">
                  <label htmlFor="name">
                    Your Name *
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="email">
                    Email Address *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              {/* COMPANY AND SERVICE */}
              <div className="contact-form-row">

                <div className="contact-field">
                  <label htmlFor="company">
                    Company Name
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Your company"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="service">
                    Service Required *
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="Web Development">
                      Web Development
                    </option>
                    <option value="AI & Automation">
                      AI & Automation
                    </option>
                    <option value="Custom Software">
                      Custom Software
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

              </div>

              {/* BUDGET */}
              <div className="contact-field">
                <label htmlFor="budget">
                  Estimated Budget
                </label>

                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                >
                  <option value="">Select your budget</option>
                  <option value="Below ₹10,000">
                    Below ₹10,000
                  </option>
                  <option value="₹10,000 - ₹25,000">
                    ₹10,000 - ₹25,000
                  </option>
                  <option value="₹25,000 - ₹50,000">
                    ₹25,000 - ₹50,000
                  </option>
                  <option value="₹50,000 - ₹1,00,000">
                    ₹50,000 - ₹1,00,000
                  </option>
                  <option value="Above ₹1,00,000">
                    Above ₹1,00,000
                  </option>
                  <option value="Not decided">
                    Not decided yet
                  </option>
                </select>
              </div>

              {/* MESSAGE */}
              <div className="contact-field">
                <label htmlFor="message">
                  Tell us about your project *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Describe your idea, requirements and goals..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* ERROR */}
              {error && (
                <p className="contact-error" role="alert">
                  {error}
                </p>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="contact-submit"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Send Project Enquiry"}

                <Send size={16} />
              </button>

              <p className="contact-form-footnote">
                * Required fields
              </p>

            </form>
          )}

        </motion.div>

      </section>

      {/* BOTTOM CTA */}
      <section className="contact-bottom">

        <div className="contact-bottom-decoration">
          <Sparkles size={24} />
        </div>

        <span className="contact-label">
          FLOWMINT TECHNOLOGIES
        </span>

        <h2>
          Let's create something
          <span> extraordinary.</span>
        </h2>

        <p>
          Every great digital solution starts with a simple idea.
        </p>

        <a href="/" className="contact-home-link">
          Back to Home
          <ArrowUpRight size={17} />
        </a>

      </section>

    </main>
  );
}

export default Contact;
