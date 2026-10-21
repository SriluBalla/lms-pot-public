import React, { memo, useState } from "react";
import Layout from "@components/Layout/Layout";
import "@styles/main.css";
import "@styles/public/ContactUs.css";

const INQUIRY_CATEGORIES = [
  {
    value: "consulting",
    label: "Consulting & Audit (Tier 1 & Tier 2)",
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
    label: "Platform Feedback & Suggestions",
    placeholder:
      "Share your thoughts, suggestions, or observed issues regarding our open-access curriculum and tools...",
  },
  {
    value: "other",
    label: "General Inquiry",
    placeholder: "How can our desk assist you today?",
  },
];

function ContactUs() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    category: "consulting",
    message: "",
    corporate_fax: "", // Invisible honeypot trap
  });

  const [status, setStatus] = useState({ type: null, msg: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activePlaceholder =
    INQUIRY_CATEGORIES.find((cat) => cat.value === formData.category)
      ?.placeholder || "Type your detailed message here...";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email.trim());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: null, msg: "" });

    // Honeypot trap: if bot filled hidden field, abort silently
    if (formData.corporate_fax) {
      setStatus({
        type: "error",
        msg: "Automated submission detected. Request discarded.",
      });
      return;
    }

    if (!formData.fullName.trim()) {
      setStatus({ type: "error", msg: "Please provide your full name." });
      return;
    }

    if (!validateEmail(formData.email)) {
      setStatus({
        type: "error",
        msg: "Please provide a valid, verifiable email address format (name@domain.com).",
      });
      return;
    }

    if (formData.message.trim().length < 15) {
      setStatus({
        type: "error",
        msg: "Please provide at least 15 characters describing your inquiry.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Direct UI Simulation (Ready to hook up to your Supabase/API table insert)
      // Example payload: { full_name: formData.fullName, email: formData.email.toLowerCase().trim(), category: formData.category, message: formData.message }
      await new Promise((resolve) => setTimeout(resolve, 600));

      setStatus({
        type: "success",
        msg: "Thank you. Your inquiry has been registered. Our desk will review and reach out directly.",
      });

      setFormData({
        fullName: "",
        email: "",
        category: "consulting",
        message: "",
        corporate_fax: "",
      });
    } catch {
      setStatus({
        type: "error",
        msg: "Unable to submit your message at this time. Please reach out via phone or email.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout
      title="Contact & Inquiries | Product Owner in Test™"
      description="Connect with our advisory desk for consulting audits, team enablement, certifications, or feedback."
      keywords={[
        "Contact POT",
        "Consulting Intake",
        "Certification Inquiries",
        "Feedback",
      ]}
    >
      <div className="contact-container">
        <main>
          {/* TOP HEADER */}
          <header className="contact-header">
            <span className="consulting-hero-tag">Direct Communications</span>
            <h1 className="contact-title">Contact &amp; Collaborations</h1>
            <p className="contact-subtitle">
              Reach out directly to discuss architectural audits, whole-product
              retainers, certifications, or platform feedback.
            </p>
          </header>

          {/* SPLIT GRID (SSF ANATOMY) */}
          <div className="contact-grid">
            {/* LEFT COLUMN: 3 INFO CARDS */}
            <div className="contact-info-stack">
              <article className="contact-info-card">
                <div className="contact-info-icon">📍</div>
                <h3 className="contact-info-heading">Advisory Headquarters</h3>
                <p className="contact-info-desc">
                  Product Owner in Test Society, LLC
                  <br />
                  Charlotte, North Carolina, USA
                  <br />
                  <strong>Direct Line:</strong> (704) 925-2817
                </p>
              </article>

              <article className="contact-info-card">
                <div className="contact-info-icon">🤝</div>
                <h3 className="contact-info-heading">
                  Consulting &amp; Practice Audits
                </h3>
                <p className="contact-info-desc">
                  We conduct 4-week foundational audits (Anveṣaṇa) and multi-month
                  systems retainers (Anupālana) for startups and scaling SaaS
                  platforms.
                </p>
              </article>

              <article className="contact-info-card">
                <div className="contact-info-icon">👥</div>
                <h3 className="contact-info-heading">Academy &amp; Support</h3>
                <p className="contact-info-desc">
                  Supporting practitioners and engineering organizations through:
                </p>
                <ul className="contact-info-list">
                  <li>Living Check Case methodology rollout</li>
                  <li>Type-First syntax and data wikis</li>
                  <li>Curriculum inquiries and community guidance</li>
                </ul>
              </article>
            </div>

            {/* RIGHT COLUMN: THE FORM CARD */}
            <div className="contact-form-card">
              <h2 className="contact-form-heading">Send a Message</h2>

              {status.msg && (
                <div
                  className={`contact-feedback-banner ${
                    status.type === "success"
                      ? "contact-feedback--success"
                      : "contact-feedback--error"
                  }`}
                  role="alert"
                >
                  {status.msg}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot field (hidden from view) */}
                <input
                  type="text"
                  name="corporate_fax"
                  value={formData.corporate_fax}
                  onChange={handleChange}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="contact-form-group">
                  <label htmlFor="fullName" className="contact-label">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    className="contact-input"
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="email" className="contact-label">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="contact-input"
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="category" className="contact-label">
                    Inquiry Subject *
                  </label>
                  <select
                    id="category"
                    name="category"
                    className="contact-select"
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

                <div className="contact-form-group">
                  <label htmlFor="message" className="contact-label">
                    Message Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="contact-textarea"
                    placeholder={activePlaceholder}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                  <span className="contact-hint-text">
                    Provide relevant details so our desk can review context before replying.
                  </span>
                </div>

                <p className="contact-warning-text">
                  Notice: Submissions are logged for security and origin authenticity.
                  Automated scraping, malformed payloads, or abusive submissions
                  will be filtered and blocked at the network perimeter.
                </p>

                <button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={isSubmitting}
                >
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