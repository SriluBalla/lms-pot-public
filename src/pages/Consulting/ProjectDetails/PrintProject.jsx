// src/pages/Consulting/ProjectDetails/ProjectDetailsCheatSheet.jsx
import React, { memo, useState, useEffect } from "react";
import Heading from "@components/Course/Heading";
import PrintButton from "@components/Button/PrintButton";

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

  // Sizing assessment logic
  const isAnupalana =
    answers["product_footprint"] === "multi_service" ||
    answers["primary_catalyst"] === "active_churn";

  const recommendation = isAnupalana
    ? {
        tier: "Tier 2: Anupālana (अनुपालन) — Product Integrity Retainer",
        cadence: "3 to 6-Month Fractional Advisory",
        focus: "Cross-boundary contract verification, regression shielding, and continuous data sanity.",
        badgeClass: "msg-warn",
      }
    : {
        tier: "Tier 1: Anveṣaṇa (अन्वेषण) — Product Foundational Audit",
        cadence: "4-Week Targeted Diagnostic Sprint",
        focus: "Full-stack binary exploration (UI, API, DB), living Check Case baseline, and dark spot discovery.",
        badgeClass: "msg-success",
      };

  return (
    <article className="pcs-content" id="cheat-project-details">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <PrintButton target="#cheat-project-details" label="🖨️ Download / Print Recomended Engagement" />
      </div>

      <Heading
        id="heading-cheat-project-details"
        heading="Diagnostic Assessment &amp; Engagement Sizing"
        headingLevel="h2"
      />

      <div className={`msg-wrapper ${recommendation.badgeClass}`} style={{ padding: "1.25rem", borderRadius: "6px", marginBottom: "1.5rem" }}>
        <h3 style={{ margin: "0 0 0.5rem 0" }}>{recommendation.tier}</h3>
        <p style={{ margin: "0 0 0.5rem 0", fontWeight: 600 }}>Duration / Cadence: {recommendation.cadence}</p>
        <p style={{ margin: 0 }}>{recommendation.focus}</p>
      </div>

      <div className="summary-breakdown" style={{ background: "#f8fafc", padding: "1rem", borderRadius: "6px" }}>
        <h4 style={{ margin: "0 0 0.75rem 0" }}>System Profile Captured</h4>
        <ul style={{ margin: 0, paddingLeft: "1.25rem", lineHeight: 1.6 }}>
          <li><strong>Product Footprint:</strong> {answers["product_footprint"] || "Not specified"}</li>
          <li><strong>Delivery Catalyst:</strong> {answers["primary_catalyst"] || "Not specified"}</li>
          <li><strong>Active Surfaces:</strong> {Array.isArray(answers["client_surfaces"]) && answers["client_surfaces"].length > 0 ? answers["client_surfaces"].join(", ") : "None specified"}</li>
          <li><strong>System Mission:</strong> {answers["product_mission"] || "None specified"}</li>
        </ul>
      </div>
    </article>
  );
}

export default memo(PrintProject);