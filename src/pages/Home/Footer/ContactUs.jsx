import React, { memo, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import Msg_in_Body from "@components/Message/Msg_in_Body";
import { supabase } from "@db/supabaseClient";
import "@styles/main.css";
import "@styles/Public/Home.css";

const INQUIRY_CATEGORIES = [
  {
    value: "consulting_anveshana",
    label: "Anveṣaṇa - Product Audit & Advice",
    placeholder:
      "Explain what your challenge is with knowing your product - too many moving parts, need guidance, need product exploration...",
  },
  {
    value: "consulting_anupalana",
    label: "Anupālana - Product Integrity Retainer",
    placeholder:
      "Briefly describe your application footprint (monolith, microservices), current staging stability, and upcoming release target...",
  },
  {
    value: "certifications",
    label: "Academy & Certification Enrollment",
    placeholder:
      "Are you inquiring about individual practitioner certification or team-wide POT methodology training?",
  },
  {
    value: "feedback",
    label: "Feedback & Suggestions",
    placeholder:
      "Share your thoughts, suggestions, or observed issues regarding our open-access curriculum and tools...",
  },
  {
    value: "other",
    label: "General Inquiry",
    placeholder:
      "It is completely fine if you are not sure yet. How can our desk assist you today?",
  },
];

function ContactUs() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    category: "consulting_anveshana",
    message: "",
    corporate_fax: "", // Invisible honeypot trap
  });

  const [message, setMessage] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activePlaceholder =
    INQUIRY_CATEGORIES.find((cat) => cat.value === formData.category)?.placeholder ||
    "Type your detailed message here...";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email.trim());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    // Honeypot check: reject bots silently without touching the database
    if (formData.corporate_fax) {
      setMessage({
        type: "error",
        text: "Automated submission detected. Request discarded.",
      });
      return;
    }

    if (!formData.fullName.trim()) {
      setMessage({ type: "error", text: "Please provide your full name." });
      return;
    }

    if (!validateEmail(formData.email)) {
      setMessage({
        type: "error",
        text: "Please provide a valid, verifiable email address format (name@domain.com).",
      });
      return;
    }

    if (formData.message.trim().length < 15) {
      setMessage({
        type: "error",
        text: "Please provide at least 15 characters describing your inquiry.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("contact_us").insert([
        {
          full_name: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          category: formData.category,
          message: formData.message.trim(),
          user_agent: navigator.userAgent,
        },
      ]);

      if (error) {
        throw error;
      }

      setMessage({
        type: "success",
        text: "Thank you. Your inquiry has been registered. Our desk will review and reach out directly.",
      });

      setFormData({
        fullName: "",
        email: "",
        category: "consulting_anveshana",
        message: "",
        corporate_fax: "",
      });
    } catch (err) {
      console.error("Inquiry submission error:", err);
      setMessage({
        type: "error",
        text: "Unable to submit your message at this time. Please reach out via phone or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout
      title="Contact & Inquiries"
      description="Connect with our advisory desk for consulting audits, team enablement, certifications, or feedback."
      keywords={[
        "Contact POT",
        "Consulting Intake",
        "Certification Inquiries",
        "Feedback",
      ]}
    >
      <div className="homepage-container">
        <main role="main">
          {/* TOP HERO */}
          <header className="home-hero-section">
            <span className="home-hero-tag">Direct Communications</span>
            <h1 className="home-hero-title">Contact &amp; Collaborations</h1>
            <p className="home-hero-subtitle">
              Reach out directly to discuss architectural audits, whole-product retainers,
              certifications, or platform feedback.
            </p>
          </header>

          {/* SPLIT GRID */}
          <div className="home-grid-2">
            {/* LEFT COLUMN: 3 PILLAR CARDS */}
            <div className="home-info-stack">
              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Advisory Desk</span>
                </div>
                <h3>Consulting &amp; Practice Audits</h3>
                <p className="home-pillar-desc">
                  We conduct 4-week foundational audits (<strong>Anveṣaṇa</strong>) and multi-month
                  systems retainers (<strong>Anupālana</strong>) for startups and scaling SaaS
                  platforms.
                </p>
                <div className="home-card-footer">
                  <div className="home-pillar-links">
                    <Link to="/consulting" className="home-pill-link">
                      Consulting Overview
                    </Link>
                    <Link to="/consulting/assessment" className="home-pill-link">
                      Self-Assessment
                    </Link>
                  </div>
                </div>
              </article>

              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Enablement</span>
                </div>
                <h3>Academy &amp; Practitioner Support</h3>
                <p className="home-pillar-desc">
                  Supporting practitioners and engineering organizations with living Check Case
                  methodology rollouts, curriculum inquiries, and team-wide training.
                </p>
                <div className="home-card-footer">
                  <div className="home-pillar-links">
                    <Link to="/faq" className="home-pill-link">
                      Read FAQ
                    </Link>
                    <Link to="/privacy-policy" className="home-pill-link">
                      Data Sanctity Policy
                    </Link>
                  </div>
                </div>
              </article>

              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Open Curriculum</span>
                </div>
                <h3>Feedback &amp; Platform Suggestions</h3>
                <p className="home-pillar-desc">
                  Share suggestions to improve the academy portal, report broken links, or propose
                  new reference modules.
                </p>
              </article>
            </div>

            {/* RIGHT COLUMN: FORM CARD */}
            <div className="home-pillar-card">
              <div className="home-card-top-row">
                <span className="home-meta-badge home-meta-badge--navy">Direct Intake</span>
              </div>
              <h3>Send a Message</h3>

              <Msg_in_Body
                type={message.type}
                text={message.text}
                duration={10000}
                onExpire={() => setMessage({ type: "", text: "" })}
              />

              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot field (hidden from view) */}
                <input
                  type="text"
                  name="corporate_fax"
                  className="home-honeypot"
                  value={formData.corporate_fax}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="home-form-group">
                  <label htmlFor="fullName" className="home-form-label">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    className="home-input"
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="home-form-group">
                  <label htmlFor="email" className="home-form-label">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="home-input"
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="home-form-group">
                  <label htmlFor="category" className="home-form-label">
                    Inquiry Subject *
                  </label>
                  <select
                    id="category"
                    name="category"
                    className="home-select"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    {INQUIRY_CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="home-form-group">
                  <label htmlFor="message" className="home-form-label">
                    Message Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="home-textarea"
                    placeholder={activePlaceholder}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                  <span className="home-form-hint">
                    Provide relevant details so our desk can review context before replying.
                  </span>
                </div>

                <p className="home-form-notice">
                  Notice: Submissions are logged for security and origin authenticity. Automated
                  scraping, malformed payloads, or abusive submissions will be filtered and blocked
                  at the network perimeter.
                </p>

                <button type="submit" className="home-submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}

export default memo(ContactUs);