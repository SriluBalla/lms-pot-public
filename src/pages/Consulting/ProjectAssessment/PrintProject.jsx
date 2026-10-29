// src/pages/Consulting/ProjectAssessment/PrintProject.jsx
import React, { memo, useState, useEffect } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrintButton from "@components/Button/PrintButton";
import { INTAKE_QUESTIONS, calculateFit } from "./intakeQuestions";

function PrintProject() {
  const [answers, setAnswers] = useState(() => {
    try {
      const saved = sessionStorage.getItem("pot_intake_answers");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const handleSync = (e) => setAnswers(e.detail || {});
    window.addEventListener("pot:answers-updated", handleSync);
    return () => window.removeEventListener("pot:answers-updated", handleSync);
  }, []);

  // Safe fallback if calculateFit is temporarily desynced in Vite HMR
  const fitResult = typeof calculateFit === "function" 
    ? calculateFit(answers) 
    : { tier: "undecided", isComplete: false, answeredCount: 0, totalCount: (INTAKE_QUESTIONS || []).length };

  const hasStarted = Object.keys(answers).length > 0;

  // Group answered questions by section for structured display
  const questionsList = Array.isArray(INTAKE_QUESTIONS) ? INTAKE_QUESTIONS : [];
  const answeredGroups = questionsList.reduce((acc, q) => {
    const rawVal = answers[q.id];
    if (rawVal === undefined || rawVal === null || rawVal === "") return acc;

    let displayAnswer = "";
    if (q.type === "radio") {
      const opt = q.options?.find((o) => o.id === rawVal);
      displayAnswer = opt ? opt.label : String(rawVal);
    } else if (q.type === "true_false") {
      displayAnswer = rawVal === true ? q.true_label : q.false_label;
    } else if (q.type === "checkbox" && Array.isArray(rawVal)) {
      displayAnswer = rawVal
        .map((valId) => q.checkbox_options?.find((c) => c.id === valId)?.label || valId)
        .join(", ");
    }

    if (!acc[q.section]) acc[q.section] = [];
    acc[q.section].push({ id: q.id, question: q.question_text, answer: displayAnswer });
    return acc;
  }, {});

  return (
    <article className="pcs-content" id="cheat-project-details" style={{ marginTop: "2rem" }}>

      {/* Printable Document Header (Rendered on screen & PDF) */}
      <div
        className="pot-print-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "2px solid #0a8bb7",
          paddingBottom: "1rem",
          marginBottom: "1.5rem",
        }}
      >
        <div>
          <p style={{ margin: 0, fontSize: "1.5rem", color: "#0f172a", fontWeight: 700 }}>
            Product Owner in Test™
          </p>
          <p style={{ margin: "0.25rem 0 0 0", color: "#64748b", fontSize: "0.9rem" }}>
            Systems Integrity & Architectural Intake Assessment
          </p>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}images/global/Logo.png`}
          alt="POT Logo"
          style={{ height: "48px", width: "auto" }}
        />
      </div>

      {/* Top Action Bar with Section Heading and Print Button */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "1rem",
        }}
      >
        <Heading
          id="heading-engagement-sizing"
          heading="Project Assessment &amp; Engagement Recommendation"
          headingLevel="h3"
        />

        {hasStarted && (
          <div className="print-action-row">
            <PrintButton
              target="#cheat-project-details"
              label="🖨️ Download / Print Assessment PDF"
            />
          </div>
        )}
      </div>

      {/* State 1: Awaiting Dimensions */}
      {fitResult.tier === "undecided" && (
        <Callout type="warning" title="Assessment Pending">
          Answer key questions above to calculate engagement fit and PRINT the report. <br />
          ({fitResult.answeredCount} of {fitResult.totalCount} completed)
        </Callout>
      )}

      {/* State 2: Disqualified Operational Match */}
      {fitResult.tier === "not_qualified" && (
        <div style={{ marginTop: "1rem" }}>
          <CourseContent
            id="operational-mismatch-content"
            heading="Operational Mismatch: Independent Advisory Model Not Recommended"
            headingLevel="h3"
            colorClass="red-r"
          >
            <p>
              <strong>Context: Statutory Compliance Sign-Offs, Black-Box Testing, or Mid-Sprint Code Churn</strong>
            </p>
            <p>
              The Product Owner in Test™ framework operates on autonomous system exploration, continuous whole-product
              custody, and direct access across UI, API, and database layers. Environments requiring formal compliance
              sign-off liability or UI-only testing create friction with an autonomous advisory model.
            </p>
          </CourseContent>
        </div>
      )}

      {/* State 3: Tier 1 - Anveṣaṇa */}
      {fitResult.tier === "anveshana" && (
        <div style={{ marginTop: "1rem" }}>
          <CourseContent
            id="anveshana-recommendation-content"
            heading="Product Foundational Audit — Anveṣaṇa"
            headingLevel="h3"
            colorClass="green-r"
          >
            <p><strong>Cadence: 4-Week Targeted Diagnostic Sprint</strong></p>
            <p>
              Exploration across UI, API, and database layers; baseline living Check Case creation; and systematic dark spot discovery prior to major milestones.
            </p>
          </CourseContent>
        </div>
      )}

      {/* State 4: Tier 2 - Anupālana */}
      {fitResult.tier === "anupalana" && (
        <div style={{ marginTop: "1rem" }}>
          <CourseContent
            id="anupalana-recommendation-content"
            heading="Product Integrity Retainer — Anupālana"
            headingLevel="h3"
            colorClass="green-r"
          >
            <p><strong>Cadence: 3 to 6-Month Ongoing Advisory Retainer</strong></p>
            <p>
              Continuous whole-product stewardship, cross-boundary contract verification, regression shielding against sprint churn, and centralized test data sanity.
            </p>
          </CourseContent>
        </div>
      )}

      {/* Full Q&A Details */}
      {Object.keys(answeredGroups).length > 0 && (
        <div className="captured-qa-matrix" style={{ marginTop: "2rem" }}>
          <Heading
            id="heading-submitted-dimensions"
            heading="Evaluated System Dimensions"
            headingLevel="h3"
          />

          {Object.entries(answeredGroups).map(([sectionTitle, items]) => (
            <div key={sectionTitle} style={{ marginBottom: "1.5rem" }}>
              <h4 style={{ color: "#0a8bb7", margin: "0 0 0.75rem 0", fontSize: "1.1rem" }}>
                {sectionTitle}
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                {items.map((qa) => (
                  <div
                    key={qa.id}
                    style={{
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      borderRadius: "6px",
                      padding: "0.75rem 1rem",
                    }}
                  >
                    <p style={{ margin: "0 0 0.25rem 0", fontWeight: 600, color: "#1e293b", fontSize: "0.95rem" }}>
                      {qa.question}
                    </p>
                    <p style={{ margin: 0, color: "#475569", fontSize: "0.9rem", lineHeight: 1.5 }}>
                      &rarr; {qa.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

export default memo(PrintProject);