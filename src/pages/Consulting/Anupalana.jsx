import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Public/PublicPrsnUttar";
import IsoIllustration from "@components/Iso/IsoIllustration";
import "@styles/main.css";

const ANUPALANA_QA = [
  {
    question: "How can a single POT evaluate an entire multi-service platform without slowing developer velocity?",
    answer:
      "A POT stays completely out of daily sprint ceremonies, backlog grooming, and Jira ticket shuffling. While engineers ship code, the POT explores settled builds across UI, API, and database layers—isolating root causes down to HTTP status codes and database columns before raising actionable findings with the tech lead.",
  },
  {
    question: "Are you going to act as a gatekeeper and block our team from releasing?",
    answer:
      "No. Engineering and product leadership own the ship date. During weekly live walkthroughs, the POT executes workflows live across UI, API, and SQL layers to provide verifiable runtime facts so leadership can make informed release decisions.",
  },
  {
    question: "How do you ensure customer data stays protected during ongoing lower-environment testing?",
    answer:
      "Strict production data sanctity is enforced. Synthetic test datasets, deterministic SQL seeding recipes, and irreversible PII scrubbing protocols ensure no real customer credentials or sensitive records ever enter lower environments.",
  },
  {
    question: "Do you write automated tests in Playwright or only Check Cases?",
    answer:
      "Living Check Cases serve as the permanent functional blueprints written in unambiguous Type-First syntax. Automation is applied selectively to high-value, repetitive regression paths so suites remain fast and reliable rather than rotting into brittle maintenance burdens.",
  },
  {
    question: "Why does the advisory desk decline projects in strict medical or heavily audited environments?",
    answer:
      "POT focuses on full-stack empirical discovery, living Check Cases, and unblocking engineering velocity rather than administering compliance sign-off workflows. Clinical medical devices, GxP pharma systems, or organizations requiring formal QA gatekeeper signatures on every Jira card require conventional compliance administration.",
  },
];

function Anupalana() {
  return (
    <Layout
      title="Anupālana: The Product Integrity Retainer | POT™ Consulting"
      description="Ongoing whole-product stewardship, living Check Case evolution, and regression custody for active engineering teams."
      keywords={[
        "Anupalana",
        "Product Integrity Retainer",
        "Continuous Testing 360",
        "Product Owner in Test",
        "Living Check Cases",
      ]}
    >
      <div className="homepage-container">

        {/* 1. HERO + ISOMETRIC STEWARDSHIP STAGE */}
        <section className="home-hero-section" aria-labelledby="anupalana-title">
          <span className="home-hero-tag">Systems Retainer • 3–6 Month Engagement</span>
          <div style={{ maxWidth: "420px", margin: "0 auto 1.5rem auto" }}>
            <div className="home-iso-stage" style={{ height: "180px", marginBottom: 0 }}>
              <IsoIllustration variant="anupalana-retainer" />
            </div>
          </div>

          <h1 id="anupalana-title" className="home-hero-title">
            Anupālana: The Product Integrity Retainer
          </h1>
          <p className="home-hero-subtitle">
            Ongoing whole-product stewardship for complex, multi-service platforms shipping on active sprint cadences—delivering continuous empirical exploration, living Check Case expansion, and lower-environment data sanity without slowing developers down.
          </p>
          <div className="home-hero-actions">
            <Link to="/consulting/project-assessment" className="button">
              Assess Fit for Anupālana
            </Link>
            <Link to="/consulting/overview" className="home-btn home-btn--secondary">
              &larr; Back to Consulting Overview
            </Link>
          </div>
        </section>

        {/* 2. FIT, STEWARDSHIP SCOPE & AUTONOMOUS CADENCE */}
        <section className="home-contrast-band" aria-labelledby="anupalana-scope-heading">
          <div className="home-band-inner">
            <div className="home-section-header">
              <h2 id="anupalana-scope-heading">Ongoing Stewardship &amp; Autonomous Cadence</h2>
              <p>Continuous full-stack custody release after release—zero ceremony drag.</p>
            </div>

            <div className="home-curriculum-grid">
              <article className="home-pillar-card">
                <span className="home-track-step" style={{ width: "fit-content", marginBottom: "0.85rem" }}>Fit Indicators</span>
                <h3>When to Choose Anupālana</h3>
                <ul className="home-artifact-steps" style={{ marginLeft: "1.1rem", color: "#475569", fontSize: "0.93rem" }}>
                  <li>Multi-service or multi-product systems experiencing recurring regression surprises.</li>
                  <li>Fast-shipping engineering teams where nobody owns whole-product integrity across pods.</li>
                  <li>Architectures with asynchronous workers, webhooks, or multi-tenant RBAC boundaries.</li>
                  <li>Lower environments suffering from frequent test data drift and broken seed states.</li>
                </ul>
              </article>

              <article className="home-pillar-card">
                <span className="home-track-step" style={{ width: "fit-content", marginBottom: "0.85rem" }}>Custody Scope</span>
                <h3>Ongoing Stewardship</h3>
                <ul className="home-artifact-steps" style={{ marginLeft: "1.1rem", color: "#475569", fontSize: "0.93rem" }}>
                  <li>Continuous exploratory testing of newly settled workflows across UI, API, and SQL.</li>
                  <li>Expanding and updating your living Check Case library release by release.</li>
                  <li>Maintaining reusable synthetic test datasets and clean SQL seeding wikis.</li>
                  <li>Collaborating with tech leads on testing pyramid balance to prevent automation bloat.</li>
                  <li>Mandatory weekly live walkthroughs for technical and product stakeholders.</li>
                </ul>
              </article>

              <article className="home-pillar-card">
                <span className="home-track-step" style={{ width: "fit-content", marginBottom: "0.85rem" }}>Operations</span>
                <h3>Autonomous Pivot &amp; Access</h3>
                <ul className="home-artifact-steps" style={{ marginLeft: "1.1rem", color: "#475569", fontSize: "0.93rem" }}>
                  <li>If one service or flow is blocked, the POT autonomously pivots to inspect adjacent modules while unblocking takes place.</li>
                  <li>Requires stable staging URL, DB read/write credentials, repo read access, and a technical liaison.</li>
                  <li>Zero attendance at daily Jira standups, sprint grooming, or story-point estimation.</li>
                </ul>
              </article>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <Callout type="info">
                <strong>Commercial Investment ($12,000 – $15,000 USD / Month):</strong> Predictable monthly B2B retainer with{" "}
                <strong>Product Owner in Test Society, LLC</strong> (3-month initial commitment). All overhead, Professional E&amp;O, Commercial General Liability, and Cyber coverage included.
              </Callout>
            </div>
          </div>
        </section>

        {/* 3. INQUIRY DIALOGUE */}
        <section className="home-curriculum-section" aria-label="Anupalana Questions">
          <PrsnUttar
            id="anupalana-inquiry"
            heading="Anupālana: The Product Integrity Retainer"
            qaPairs={ANUPALANA_QA}
          />
        </section>

        {/* 4. DIAGNOSTIC CTA */}
        <section aria-label="Diagnostic CTA">
          <div className="home-advisory-card">
            <div className="home-advisory-copy">
              <span className="home-advisory-eyebrow">Evaluate Your System Maturity</span>
              <h2>Run the Self-Paced Product Integrity Diagnostic</h2>
              <p>
                Map your release cadence, service boundaries, and environment stability to confirm whether <strong>Anupālana</strong> or a 4-week <strong>Anveṣaṇa</strong> audit fits best.
              </p>
            </div>
            <div className="home-advisory-actions">
              <Link to="/consulting/project-assessment" className="button">
                Open Product Integrity Diagnostic &rarr;
              </Link>
              <div className="home-forensics-strip">
                <span>Compare:</span>
                <Link to="/consulting/anveshana">Anveṣaṇa 4-Week Audit</Link>
                <span>•</span>
                <Link to="/consulting/overview">Consulting Overview</Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </Layout>
  );
}

export default memo(Anupalana);