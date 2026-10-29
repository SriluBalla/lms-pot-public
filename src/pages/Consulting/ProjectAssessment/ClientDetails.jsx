// src/pages/Consulting/ProjectAssessment/ClientDetails.jsx
import React, { memo, useState } from "react";
import { supabase } from "@db/supabaseClient";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Msg_in_Body from "@components/Message/Msg_in_Body";
import ViewTextField from "@components/QuestionTypes/View_TextField";
import { calculateFit } from "./intakeQuestions";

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
    if (e && e.preventDefault) e.preventDefault();
    setMessage({ type: "", text: "" });

    // Bot honeypot verification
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
      setMessage({
        type: "error",
        text: "Please complete all required fields marked with an asterisk (*).",
      });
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

    const { tier } = typeof calculateFit === "function"
      ? calculateFit(intakePayload)
      : { tier: "undecided" };

    try {
      const { data, error } = await supabase
        .from("consulting_intake_master")
        .insert([
          {
            full_name: formData.fullName.trim(),
            email: formData.email.trim().toLowerCase(),
            phone_number: formData.phone.trim(),
            company_name: formData.companyName.trim(),
            recommended_tier: tier || "undecided",
            intake_payload: intakePayload,
            terms_accepted: true,
            user_agent: navigator.userAgent,
          },
        ])
        .select();

      if (error) {
        throw error;
      }

      setMessage({
        type: "success",
        text: "✅ Architecture brief registered. The advisory desk will review your system context before the walkthrough.",
      });

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        companyName: "",
        corporate_fax: "",
      });

      sessionStorage.removeItem("pot_intake_answers");
      window.dispatchEvent(new CustomEvent("pot:answers-updated", { detail: {} }));
    } catch (err) {
      console.error("Intake submission error:", err);
      setMessage({
        type: "error",
        text: `❌ Submission failed: ${err.message || "Database connection error. Verify Supabase tables or try again."}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="client-details-module" id="client-details" style={{ marginTop: "2.5rem" }}>
      {message.text && (
        <div style={{ marginBottom: "1rem" }}>
          <Msg_in_Body
            type={message.type}
            text={message.text}
            duration={10000}
            onExpire={() => setMessage({ type: "", text: "" })}
          />
        </div>
      )}

      <CourseContent
        id="heading-client-details"
        heading="Contact Details for Submission"
        headingLevel="h2"
        colorClass="purple"
      >
        <Callout type="note" title="Advisory Submission & Session Retention">
          Submit contact details below to transmit this architecture brief directly to the advisory desk. Print or download an offline copy prior to submission; submitting will automatically reset local browser session state.
        </Callout>

        <form onSubmit={handleSubmit} noValidate style={{ marginTop: "1.25rem" }}>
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

          {/* Full Name */}
          <div style={{ marginBottom: "1rem" }}>
            <ViewTextField
              question={{
                id: "fullName",
                question_text: "Full Name *",
                help_text: "Full Name and preferred name in parentheses, if needed.",
              }}
              value={formData.fullName}
              onChange={(id, val) => handleFieldChange(id || "fullName", val)}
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
          <div style={{ marginBottom: "1rem" }}>
            <ViewTextField
              question={{
                id: "email",
                question_text: "Work Email *",
                help_text: "Must be a verifiable organizational email domain.",
              }}
              value={formData.email}
              onChange={(id, val) => handleFieldChange(id || "email", val)}
              placeholder="alex@company.com"
            />
            {errors.email && (
              <span className="field-error" style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: "0.25rem", display: "block" }}>
                {errors.email}
              </span>
            )}
          </div>

          {/* Direct Phone */}
          <div style={{ marginBottom: "1rem" }}>
            <ViewTextField
              question={{
                id: "phone",
                question_text: "Direct Phone Number *",
                help_text: "Minimum 10 digits for administrative lookup and walkthrough confirmation.",
              }}
              value={formData.phone}
              onChange={(id, val) => handleFieldChange(id || "phone", val)}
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
          <div style={{ marginBottom: "1rem" }}>
            <ViewTextField
              question={{
                id: "companyName",
                question_text: "Company / Product Entity *",
                help_text: "Organization or system entity name under evaluation.",
              }}
              value={formData.companyName}
              onChange={(id, val) => handleFieldChange(id || "companyName", val)}
              placeholder="Acme Technologies Inc."
              colorClass="navy"
            />
            {errors.companyName && (
              <span className="field-error" style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: "0.25rem", display: "block" }}>
                {errors.companyName}
              </span>
            )}
          </div>

          <Callout type="note" title="Submission Notice &amp; Mutual Confidentiality">
            By submitting this intake, the submitter certifies that technical specifications and organizational
            context provided are accurate to the best of knowledge. Submission does not create a binding
            advisory agreement; Product Owner in Test Society, LLC reserves the right to accept, defer, or
            decline any intake based on architectural scope and advisory desk capacity. In return, all
            proprietary architectures, application designs, repository contexts, and system disclosures shared
            herein remain under professional confidentiality and are never disclosed, leased, or shared with
            third parties. Submitting this brief signifies full acceptance of these terms.
          </Callout>

          {/* Action Controls */}
          <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
            <button
              type="submit"
              className="button"
              disabled={isSubmitting}
              style={{ cursor: isSubmitting ? "not-allowed" : "pointer" }}
            >
              {isSubmitting ? "Submitting Brief..." : "Submit Project Assessment"}
            </button>
          </div>
        </form>
      </CourseContent>
    </section>
  );
}

export default memo(ClientDetails);