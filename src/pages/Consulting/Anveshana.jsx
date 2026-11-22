import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Public/PublicPrsnUttar";
import IsoIllustration from "@components/Iso/IsoIllustration";
import "@styles/main.css";

const ANVESHANA_QA = [
  {
    question: "Why do you refuse to promise a fixed count of Check Cases or bug tickets upfront?",
    answer:
      "Promising artifact counts before touching a running build is guesswork. During Week 1, the POT enters the staging environment, reviews code, inspects database tables, and traces core journeys. Grounded estimates of living Check Cases and data wikis are delivered at the end of Week 1 based on real system shape.",
  },
  {
    question: "Why does the POT wait for deployed builds instead of testing early during sprint development?",
    answer:
      "You cannot weigh a baby before it is born. Inspecting code on volatile feature branches wastes effort verifying temporary logic that changes hours later. Waiting until integrated code settles in a real test environment ensures feedback is grounded in tangible software where APIs answer and tables accept writes.",
  },
  {
    question: "Why is write access to our lower-environment database required?",
    answer:
      "Surface UI checks cannot confirm disk persistence. Direct read and write access in a dedicated staging or sandbox database enables verification of relational integrity, audit timestamps, and repeatable synthetic seed datasets.",
  },
  {
    question: "How does the commercial engagement work on paper?",
    answer:
      "Engagements are billed as an all-inclusive corporate B2B agreement with Product Owner in Test Society, LLC (Charlotte, NC)—50% at kickoff and 50% upon the final Day-28 demo. Senior systems advisory is delivered on a single invoice with zero payroll taxes, benefits overhead, or recruiting fees.",
  },
];

function Anveshana() {
  return (
    <Layout
      title="Anveṣaṇa: 4-Week Product Foundational Audit | POT™ Consulting"
      description="A focused 4-week diagnostic audit and empirical architecture review for a single core product."
      keywords={[
        "Anveshana",
        "Product Foundational Audit",
        "4-Week Software Audit",
        "Product Owner in Test",
        "Check Cases",
      ]}
    >
      <div className="homepage-container">

        {/* 1. HERO + ISOMETRIC DIAGNOSTIC STAGE */}
        <section className="home-hero-section" aria-labelledby="anveshana-title">
          <span className="home-hero-tag">Focused Evaluation • 4-Week Audit</span>
          <div style={{ maxWidth: "420px", margin: "0 auto 1.5rem auto" }}>
            <div className="home-iso-stage" style={{ height: "180px", marginBottom: 0 }}>
              <IsoIllustration variant="anveshana-audit" />
            </div>
          </div>

          <h1 id="anveshana-title" className="home-hero-title">
            Anveṣaṇa: Product Foundational Audit &amp; Advice
          </h1>
          <p className="home-hero-subtitle">
            A dedicated 4-week diagnostic sprint for a single core product—built for applications gearing up for release, systems with many moving parts that have outgrown team clarity, or engineering groups too close to the code to explore it objectively.
          </p>
          <div className="home-hero-actions">
            <Link to="/consulting/project-assessment" className="button">
              Assess Fit for Anveṣaṇa
            </Link>
            <Link to="/consulting/overview" className="home-btn home-btn--secondary">
              &larr; Back to Consulting Overview
            </Link>
          </div>
        </section>

        {/* 2. SCOPE, DELIVERABLES & UNBLOCKING CONTRACT */}
        <section className="home-contrast-band" aria-labelledby="anveshana-scope-heading">
          <div className="home-band-inner">
            <div className="home-section-header">
              <h2 id="anveshana-scope-heading">Audit Scope &amp; Day-28 Handoff</h2>
              <p>Four intensive weeks converting runtime ambiguity into permanent engineering artifacts.</p>
            </div>

            <div className="home-curriculum-grid">
              <article className="home-pillar-card">
                <span className="home-track-step" style={{ width: "fit-content", marginBottom: "0.85rem" }}>Fit Indicators</span>
                <h3>When to Choose Anveṣaṇa</h3>
                <ul className="home-artifact-steps" style={{ marginLeft: "1.1rem", color: "#475569", fontSize: "0.93rem" }}>
                  <li>Preparing for a major release and needing independent full-stack verification.</li>
                  <li>Many moving parts exist and cross-service state has never been audited end-to-end.</li>
                  <li>Development is complete, but the team needs objective stress exploration before launch.</li>
                  <li>A recent release exposed blind spots and leadership wants a realistic 28-day POT trial.</li>
                </ul>
              </article>

              <article className="home-pillar-card">
                <span className="home-track-step" style={{ width: "fit-content", marginBottom: "0.85rem" }}>Artifacts</span>
                <h3>What Gets Delivered</h3>
                <ul className="home-artifact-steps" style={{ marginLeft: "1.1rem", color: "#475569", fontSize: "0.93rem" }}>
                  <li>A diagnostic system map documenting how the running product works today.</li>
                  <li>Living Check Cases scoped and built after the Week 1 observation buffer.</li>
                  <li>Reusable test data setup recipes and verified SQL inspection queries.</li>
                  <li>Recommended unit and component checks for critical code paths.</li>
                  <li>Weekly live demos culminating in a complete Day-28 team handoff.</li>
                </ul>
              </article>

              <article className="home-pillar-card">
                <span className="home-track-step" style={{ width: "fit-content", marginBottom: "0.85rem" }}>Prerequisites</span>
                <h3>Access &amp; Urgent Unblocking</h3>
                <ul className="home-artifact-steps" style={{ marginLeft: "1.1rem", color: "#475569", fontSize: "0.93rem" }}>
                  <li>Stable lower environment URL with admin credentials and repository read access.</li>
                  <li>Direct database read/write access in staging/sandbox plus Swagger/API specs.</li>
                  <li>Assigned technical liaison—any environment blocker is escalated urgently so the 4-week sprint keeps moving.</li>
                  <li>Zero daily Jira ceremony overhead; weekly live demos with tech and product leads.</li>
                </ul>
              </article>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <Callout type="info">
                <strong>Commercial Investment ($15,000 – $18,000 USD):</strong> Flat corporate B2B engagement with{" "}
                <strong>Product Owner in Test Society, LLC</strong> (50% kickoff / 50% on final Day-28 demo). All overhead, Professional E&amp;O, Commercial General Liability, and Cyber coverage included.
              </Callout>
            </div>
          </div>
        </section>

        {/* 3. INQUIRY DIALOGUE */}
        <section className="home-curriculum-section" aria-label="Anveshana Questions">
          <PrsnUttar
            id="anveshana-inquiry"
            heading="Anveṣaṇa: Product Foundational Audit"
            qaPairs={ANVESHANA_QA}
          />
        </section>

        {/* 4. DIAGNOSTIC CTA */}
        <section aria-label="Diagnostic CTA">
          <div className="home-advisory-card">
            <div className="home-advisory-copy">
              <span className="home-advisory-eyebrow">Ready to Scope Your Audit?</span>
              <h2>Run the Self-Paced Product Integrity Diagnostic</h2>
              <p>
                Confirm whether a 4-week <strong>Anveṣaṇa</strong> audit or an ongoing <strong>Anupālana</strong> retainer best matches your release timeline and architecture.
              </p>
            </div>
            <div className="home-advisory-actions">
              <Link to="/consulting/project-assessment" className="button">
                Open Product Integrity Diagnostic &rarr;
              </Link>
              <div className="home-forensics-strip">
                <span>Compare:</span>
                <Link to="/consulting/anupalana">Anupālana Retainer</Link>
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

export default memo(Anveshana);