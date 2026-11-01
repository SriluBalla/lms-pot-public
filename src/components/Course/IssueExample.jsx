// components/IssueExample.jsx
import React, { memo } from "react";

function IssueExample({
  heading,
  headingLevel = "h3",
  status,
  assignedTo,
  symptom,
  evidence,
  impact,
  why,
  attach,
  issueTitle,
  expectedActual,
  className = "bullet-no",
  labels = {},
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

  const tagNum = String(headingLevel).toLowerCase().replace(/[^1-6]/g, "") || "4";
  const HeadingTag = `h${tagNum}`;

  const renderBlock = (label, value) => {
    if (!value) return null;
    if (Array.isArray(value)) {
      return (
        <li>
          <strong>{label}</strong>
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
        <strong>{label}</strong> <span>{value}</span>
      </li>
    );
  };

  const renderExpectedActual = () => {
    if (!expectedActual) return null;
    if (typeof expectedActual === "string") {
      return (
        <li>
          <strong>{L.expectedActual}</strong> <span>{expectedActual}</span>
        </li>
      );
    }
    const { expected, actual } = expectedActual || {};
    if (!expected && !actual) return null;
    return (
      <li>
        <strong>{L.expectedActual}</strong>
        <ul>
          {expected && (
            <li>
              <strong>Expected:</strong> <span>{expected}</span>
            </li>
          )}
          {actual && (
            <li>
              <strong>Actual:</strong> <span>{actual}</span>
            </li>
          )}
        </ul>
      </li>
    );
  };

  const renderImage = () => {
    if (!imageSrc) return null;
    const fullSrc = imageSrc.startsWith("http")
      ? imageSrc
      : `${import.meta.env.BASE_URL}${imageSrc.replace(/^\/+/, "")}`;

    return (
      <figure
        style={{
          display: "flex",
          justifyContent: imagePosition === "left" ? "flex-start" : "flex-end",
          margin: "1rem 0",
        }}
      >
        <img
          src={fullSrc}
          alt={imageAlt || "Issue reference asset"}
          style={{
            maxWidth: "420px",
            width: "100%",
            height: "auto",
            borderRadius: "6px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
          }}
        />
      </figure>
    );
  };

  return (
    <article className="issue-example">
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
    </article>
  );
}

export default memo(IssueExample);