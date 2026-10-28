// src/pages/Consulting/ProjectDetails/ClientDetails.jsx
import React, { memo, useState } from "react";
import { supabase } from "@db/supabaseClient";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Msg_in_Body from "@components/Message/Msg_in_Body";
import ViewTextField from "@components/QuestionTypes/View_TextField";

function ClientDetails() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    corporate_fax: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (fieldId, val) => {
    setFormData((prev) => ({ ...prev, [fieldId]: val }));
    if (errors[fieldId]) {
      setErrors((prev) => ({ ...prev, [fieldId]: "" }));
    }
  };

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(String(email).trim());

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    // Honeypot check
    if (formData.corporate_fax) return;

    // Contact field validations
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = "Full Name is required.";
    if (!validateEmail(formData.email)) errs.email = "Valid Work Email is required.";
    if (!formData.phone.trim() || formData.phone.trim().length < 10) {
      errs.phone = "Valid Phone Number is required (minimum 10 digits).";
    }
    if (!formData.companyName.trim()) errs.companyName = "Company or Product Name is required.";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsSubmitting(true);

    let intakePayload = {};
    try {
      const saved = sessionStorage.getItem("pot_intake_answers");
      if (saved) intakePayload = JSON.parse(saved);
    } catch {
      intakePayload = {};
    }

    const isAnupalana =
      intakePayload["product_footprint"] === "multi_service" ||
      intakePayload["primary_catalyst"] === "active_churn";
    const recommendedTier = isAnupalana ? "anupalana" : "anveshana";

    try {
      const { error } = await supabase.from("engagement_selection").insert([
        {
          full_name: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          phone_number: formData.phone.trim(),
          company_name: formData.companyName.trim(),
          recommended_tier: recommendedTier,
          intake_payload: intakePayload,
          terms_accepted: true,
          user_agent: navigator.userAgent,
        },
      ]);

      if (error) throw error;

      setMessage({
        type: "success",
        text: "✅ Architecture brief registered. The advisory desk will review your system context before our walkthrough.",
      });
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        companyName: "",
        corporate_fax: "",
      });
      sessionStorage.removeItem("pot_intake_answers");
    } catch (err) {
      console.error("Intake submission error:", err);
      setMessage({
        type: "error",
        text: "❌ Unable to submit brief. Verify connection or contact the advisory desk directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="client-details-module" id="client-details">
      <Heading
        id="heading-client-details"
        heading="2. Contact Anchors &amp; Brief Submission"
        headingLevel="h2"
      />

      <CourseContent
        id="client-submission-context"
        heading="Lead Verification &amp; Mutual Confidentiality"
        headingLevel="h3"
        colorClass="lite-blue-r"
      >
        <p>
          Submit this technical profile for review by the Product Owner in Test™ advisory desk. 
          All four contact anchors are required to verify the inbound brief and schedule the 
          architectural walkthrough.
        </p>
      </CourseContent>

      {message.text && <Msg_in_Body type={message.type} text={message.text} />}

      <form onSubmit={handleSubmit} noValidate className="intake-form">
        {/* Honeypot field */}
        <input
          type="text"
          name="corporate_fax"
          value={formData.corporate_fax}
          onChange={(e) => handleFieldChange("corporate_fax", e.target.value)}
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginTop: "1.5rem" }}>
          {/* Full Name */}
          <div>
            <ViewTextField
              question={{
                id: "fullName",
                question_text: "Full Name *",
                help_text: "Your Full Name and Preferred name in Peranthesis, if needed",
              }}
              value={formData.fullName}
              onChange={handleFieldChange}
              placeholder="e.g. Alex Morgan"
              colorClass="navy"
            />
            {errors.fullName && (
              <span className="field-error" style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: "0.25rem", display: "block" }}>
                {errors.fullName}
              </span>
            )}
          </div>

          {/* Work Email */}
          <div>
            <ViewTextField
              question={{
                id: "email",
                question_text: "Work Email *",
                help_text: "Must be a verifiable email domain.",
              }}
              value={formData.email}
              onChange={handleFieldChange}
              placeholder="alex@company.com"
              colorClass="navy"
            />
            {errors.email && (
              <span className="field-error" style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: "0.25rem", display: "block" }}>
                {errors.email}
              </span>
            )}
          </div>

          {/* Direct Phone */}
          <div>
            <ViewTextField
              question={{
                id: "phone",
                question_text: "Direct Phone Number *",
                help_text: "Minimum 10 digits for administrative lookup and walkthrough confirmation.",
              }}
              value={formData.phone}
              onChange={handleFieldChange}
              placeholder="(555) 000-0000"
              colorClass="navy"
            />
            {errors.phone && (
              <span className="field-error" style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: "0.25rem", display: "block" }}>
                {errors.phone}
              </span>
            )}
          </div>

          {/* Company / Product Name */}
          <div>
            <ViewTextField
              question={{
                id: "companyName",
                question_text: "Company / Product Entity *",
                help_text: "Organization or system name under evaluation.",
              }}
              value={formData.companyName}
              onChange={handleFieldChange}
              placeholder="Acme Technologies Inc."
              colorClass="navy"
            />
            {errors.companyName && (
              <span className="field-error" style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: "0.25rem", display: "block" }}>
                {errors.companyName}
              </span>
            )}
          </div>
        </div>

        {/* Mutual Confidentiality Disclaimer */}
        <div
          className="disclaimer-callout"
          style={{
            background: "#f1f5f9",
            padding: "1rem 1.25rem",
            borderRadius: "6px",
            margin: "1.75rem 0",
            border: "1px solid #cbd5e1",
          }}
        >
          <p style={{ fontSize: "0.85rem", color: "#334155", margin: 0, lineHeight: 1.6 }}>
            <strong>Submission Notice &amp; Mutual Confidentiality:</strong> By submitting 
            this intake, the submitter certifies that technical specifications and organizational 
            context provided are accurate to the best of their knowledge. Submission does not 
            create a binding advisory agreement or guarantee an engagement; Product Owner in Test Society, 
            LLC reserves the absolute right to accept, defer, or decline any intake based on 
            architectural scope, testability, and advisory desk capacity. In return, all proprietary 
            architectures, application designs, repository contexts, and system disclosures shared 
            herein are held under strict professional confidentiality and will never be disclosed, 
            leased, or shared with third parties. Clicking &ldquo;Submit Architecture Brief&rdquo; 
            signifies full acceptance of these terms.
          </p>
        </div>

        {/* Action Controls */}
        <div style={{ textAlign: "center", marginTop: "1rem" }}>
          <button
            type="submit"
            className="btn-submit-primary"
            disabled={isSubmitting}
            style={{
              padding: "0.75rem 2rem",
              background: "#0a8bb7",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              cursor: isSubmitting ? "not-allowed" : "pointer",
            }}
          >
            {isSubmitting ? "Submitting Brief..." : "Submit Project Details"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default memo(ClientDetails);