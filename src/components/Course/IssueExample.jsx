// components/IssueExample.jsx
import React from "react";

export default function IssueExample({
  heading,           // optional title
  headingLevel = "h4",
  status,            // NEW: optional status string (e.g., "In Testing (Pending PO)")
  assignedTo,        // NEW: optional owner string (e.g., "Srilu Balla")
  symptom,
  evidence,          // string | node | array
  impact,
  why,
  attach,
  issueTitle,
  expectedActual,    // string | { expected, actual }
  className = "bullet-no",
  labels = {},       // custom label overrides
  imageSrc,
  imageAlt,
  imagePosition = "right",
}) {
  const L = {
    status: labels.status || "Status:",
    assignedTo: labels.assignedTo || "Assigned To:",
    symptom: labels.symptom || "Symptom:",
    evidence: labels.evidence || "Evidence:",
    impact: labels.impact || "Impact:",
    why: labels.why || "Why It Matters:",
    attach: labels.attach || "Attach:",
    issueTitle: labels.issueTitle || "Issue Title:",
    expectedActual: labels.expectedActual || "Expected vs Actual:",
  };

  const HeadingTag = headingLevel;

  const renderBlock = (label, value) => {
    if (!value) return null;
    if (Array.isArray(value)) {
      return (
        <li>
          <strong>{label}</strong>{" "}
          <ul>
            {value.map((v, i) => (
              <li key={i}>{v}</li>
            ))}
          </ul>
        </li>
      );
    }
    return (
      <li>
        <strong>{label}</strong> {value}
      </li>
    );
  };

  const renderExpectedActual = () => {
    if (!expectedActual) return null;
    if (typeof expectedActual === "string") {
      return (
        <li>
          <strong>{L.expectedActual}</strong> {expectedActual}
        </li>
      );
    }
    const { expected, actual } = expectedActual || {};
    if (!expected && !actual) return null;
    return (
      <li>
        <strong>{L.expectedActual}</strong>{" "}
        <ul>
          {expected && (
            <li>
              <strong>Expected:</strong> {expected}
            </li>
          )}
          {actual && (
            <li>
              <strong>Actual:</strong> {actual}
            </li>
          )}
        </ul>
      </li>
    );
  };

  const renderImage = () => {
    if (!imageSrc) return null;
    return (
      <div
        style={{
          display: "flex",
          justifyContent: imagePosition === "left" ? "flex-start" : "flex-end",
          marginBottom: "1rem",
        }}
      >
        <img
          src={imageSrc}
          alt={imageAlt || "Issue screenshot"}
          style={{
            maxWidth: "400px",
            borderRadius: "0.5rem",
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          }}
        />
      </div>
    );
  };

  return (
    <div className="issue-example">
      {heading && <HeadingTag>{heading}</HeadingTag>}
      {imagePosition === "top" && renderImage()}
      <ul className={className}>
        {renderBlock(L.status, status)}
        {renderBlock(L.assignedTo, assignedTo)}
        {renderBlock(L.symptom, symptom)}
        {renderBlock(L.evidence, evidence)}
        {renderBlock(L.impact, impact)}
        {renderBlock(L.why, why)}
        {renderBlock(L.attach, attach)}
        {renderBlock(L.issueTitle, issueTitle)}
        {renderExpectedActual()}
      </ul>
      {(imagePosition === "left" || imagePosition === "right") && renderImage()}
    </div>
  );
}
