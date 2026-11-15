import React, { memo } from "react";
import Layout from "@components/Layout/Layout";
import PrsnUttar from "@components/Course/PrsnUttar";
import "@styles/main.css";
import "@styles/Public/Home.css";

function TermsConditions() {
  const commercialInquiries = [
    {
      question:
        "Why is release veto power or gatekeeping explicitly excluded from the terms of service?",
      answer:
        "Gatekeeping establishes an adversarial relationship and converts the testing desk into a scapegoat for business release pressures. The POT provides clear, unvarnished empirical visibility via live demos and Check Cases; go/no-go deployment decisions remain the sole operational prerogative of client leadership.",
    },
    {
      question:
        "Who retains ownership of the custom Check Cases and test data wikis authored during an engagement?",
      answer:
        "Under our Dual-IP framework, zero knowledge hoarding is permitted. All bespoke Check Cases, test seed queries, system maps, and video walkthroughs authored for the client codebase transfer completely to client ownership upon payment completion.",
    },
    {
      question:
        "How are project timeline pauses handled if staging environment access is disrupted?",
      answer:
        "Autonomous exploration requires accessible lower environments. If access tokens expire, sandbox environments fail, or infrastructure lockouts persist beyond five consecutive business days, delivery milestones pause automatically without contractual penalty to the advisory desk.",
    },
  ];

  return (
    <Layout
      title="Terms of Service"
      description="Operating conditions, Master Services Agreement standards, and intellectual property boundaries governing Product Owner in Test Society, LLC."
      keywords={[
        "Terms and Conditions",
        "Master Services Agreement",
        "IP Ownership",
        "Payment Terms",
        "Product Owner in Test",
      ]}
    >
      <div className="homepage-container" id="terms-conditions-page">
        <main role="main" aria-labelledby="terms-headline">
          {/* HERO SECTION */}
          <header className="home-hero-section">
            <span className="home-hero-tag">Commercial &amp; Legal Framework</span>
            <h1 className="home-hero-title" id="terms-headline">
              Terms of Service &amp; Advisory Boundaries
            </h1>
            <p className="home-hero-subtitle">
              Engagements conducted by Product Owner in Test Society, LLC operate in an independent
              advisory and diagnostic capacity. The Product Owner in Test acts as an objective
              interpreter of working software reality rather than a release bottleneck.
            </p>
          </header>

          {/* OPERATIONAL DEMARCATION BAND */}
          <section className="home-contrast-band">
            <div className="home-band-inner">
              <div className="home-section-header">
                <h2>Nature of Advisory: The Non-Gatekeeper Rule</h2>
                <p>
                  While the advisory desk delivers comprehensive functional truth, deployment
                  authorization and product risk acceptance remain the sole responsibility of client
                  leadership.
                </p>
              </div>

              <div className="home-grid-2">
                <article className="home-compare-card home-compare-card--standard">
                  <span className="home-meta-badge home-meta-badge--teal">
                    Advisory &amp; Empirical Review
                  </span>
                  <h3>Included in Engagement Scope</h3>
                  <ul className="home-compare-list">
                    <li>
                      <strong>Empirical Interpreters:</strong> Objective exploration and
                      documentation of working software across UI, API, and database tiers.
                    </li>
                    <li>
                      <strong>Dual-Track Demonstrations:</strong> Findings presented live across
                      technical data flows and commercial user journeys.
                    </li>
                    <li>
                      <strong>Deterministic Evidence:</strong> Discrepancies verified with
                      full-stack telemetry (network cURL, SQL state, and exact reproduction steps).
                    </li>
                  </ul>
                </article>

                <article className="home-compare-card home-compare-card--avoid">
                  <span className="home-meta-badge home-meta-badge--coral">
                    Commercial Boundaries
                  </span>
                  <h3>Explicitly Excluded from Scope</h3>
                  <ul className="home-compare-list">
                    <li>
                      <strong>No Release Gatekeeping:</strong> Never acts as an administrative
                      tollbooth or release blocker. Final deployment authority rests with the
                      client.
                    </li>
                    <li>
                      <strong>No Zero-Defect Guarantees:</strong> Scope guarantees rigorous
                      empirical visibility, not mathematically impossible zero-defect promises.
                    </li>
                    <li>
                      <strong>The Settled Threshold:</strong> Evaluation begins strictly after
                      working, integrated code lands in lower environments. Mid-sprint churn is
                      excluded.
                    </li>
                  </ul>
                </article>
              </div>
            </div>
          </section>

          {/* DUAL-IP MATRIX */}
          <section className="home-curriculum-section">
            <div className="home-section-header">
              <h2>Intellectual Property Demarcation (Dual-IP Framework)</h2>
              <p>
                All Master Services Agreements and Statements of Work separate bespoke client
                deliverables from proprietary methodology assets.
              </p>
            </div>

            <div className="home-switcher-card">
              <div className="home-switcher-bar">
                <span className="home-meta-badge home-meta-badge--navy">
                  Dual-IP Demarcation Matrix
                </span>
              </div>
              <table className="home-matrix-table">
                <thead>
                  <tr>
                    <th>Asset Category</th>
                    <th>Ownership Entity</th>
                    <th>License &amp; Transfer Terms</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>
                        Client Deliverables (Custom Check Cases, Data Wikis, System Maps)
                      </strong>
                    </td>
                    <td>
                      <span className="home-meta-badge home-meta-badge--teal">The Client</span>
                    </td>
                    <td>
                      Full proprietary ownership transfers completely to the client upon receipt of
                      full payment under the relevant SOW.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        Methodology &amp; Frameworks (Type-First Syntax, Core Four, POT Curriculum)
                      </strong>
                    </td>
                    <td>
                      <span className="home-meta-badge home-meta-badge--slate">
                        POT Society, LLC
                      </span>
                    </td>
                    <td>
                      Remains the exclusive property of Product Owner in Test Society, LLC. Client
                      receives a perpetual, non-exclusive internal operating license.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        Pre-existing Tooling, Reusable SQL Recipes &amp; Inspection Scripts
                      </strong>
                    </td>
                    <td>
                      <span className="home-meta-badge home-meta-badge--slate">
                        POT Society, LLC
                      </span>
                    </td>
                    <td>
                      Licensed perpetually to the client for internal maintenance and system
                      interrogation.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* COMMERCIAL TERMS & LIABILITY CARDS */}
          <section className="home-curriculum-section">
            <div className="home-section-header">
              <h2>Commercial Terms &amp; Professional Indemnity</h2>
              <p>
                Standard B2B billing milestones, environment continuity clauses, and liability
                coverage.
              </p>
            </div>

            <div className="home-curriculum-grid">
              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Tier 1 &amp; Tier 2</span>
                </div>
                <h3>Invoicing &amp; Payment Cycles</h3>
                <p className="home-pillar-desc">
                  Fixed-scope <strong>Anveṣaṇa</strong> audits require a 50% mobilization deposit
                  upon execution and 50% upon the Day-28 walkthrough. Ongoing{" "}
                  <strong>Anupālana</strong> retainers bill monthly in advance under Net-15 or
                  Net-30 terms.
                </p>
              </article>

              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Continuity</span>
                </div>
                <h3>Environment Disruption Pauses</h3>
                <p className="home-pillar-desc">
                  Product exploration requires unobstructed staging access. Unresolved
                  infrastructure lockouts or expired credentials lasting greater than 5 consecutive
                  business days pause delivery milestones automatically without penalty.
                </p>
              </article>

              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Indemnity</span>
                </div>
                <h3>Limitation of Liability &amp; Coverage</h3>
                <p className="home-pillar-desc">
                  Cumulative financial liability is limited to total fees received under the
                  applicable SOW. Product Owner in Test Society, LLC maintains Technology E&amp;O,
                  General Liability, and Cyber Liability coverage throughout active contracts.
                </p>
              </article>
            </div>
          </section>

          {/* PRSN UTTAR */}
          <section className="home-curriculum-section">
            <PrsnUttar
              id="terms-inquiry"
              heading="Commercial & Governance Inquiries"
              qaPairs={commercialInquiries}
            />
          </section>

          {/* CORPORATE ENTITY COORDINATES */}
          <section className="home-advisory-card">
            <div className="home-advisory-copy">
              <span className="home-advisory-eyebrow">Corporate Entity Coordinates</span>
              <h2>Product Owner in Test Society, LLC</h2>
              <p>
                Official notices, statements of work, and contract compliance documents are governed
                under the laws of the State of North Carolina and directed to the Legal &amp;
                Commercial Contracts Desk in Charlotte, North Carolina, United States.
              </p>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}

export default memo(TermsConditions);