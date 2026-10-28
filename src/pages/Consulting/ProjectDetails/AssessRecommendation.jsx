// src/pages/Consulting/ProjectDetails/AssessRecommendation.jsx

export default function AssessRecommendation({ answers = {} }) {
  // Check if minimum assessment anchors have been answered
  const hasStarted = Boolean(answers["product_footprint"] || answers["primary_catalyst"]);

  if (!hasStarted) {
    return (
      <section className="recommendation-placeholder" style={{ padding: "1.5rem", textAlign: "center", color: "#64748b" }}>
        <p>Complete the architectural dimensions above to calculate your engagement sizing.</p>
      </section>
    );
  }

  const isAnupalana =
    answers["product_footprint"] === "multi_service" ||
    answers["primary_catalyst"] === "active_churn";

  return (
    <article className="pcs-content" id="intake-printable-report">
      {/* Existing green/blue recommendation banner and Print button */}
      {isAnupalana ? (
        <div className="tier-banner tier-anupalana">
          {/* Anupalana Banner Details */}
        </div>
      ) : (
        <div className="tier-banner tier-anveshana">
          <h3>Tier 1: Anveṣaṇa (अन्वेषण) — Product Foundational Audit</h3>
          <p><strong>Duration / Cadence:</strong> 4-Week Targeted Diagnostic Sprint</p>
          <p>Full-stack binary exploration (UI, API, DB), living Check Case baseline, and dark spot discovery.</p>
        </div>
      )}
    </article>
  );
}