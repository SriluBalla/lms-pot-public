import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import Callout from "@components/Course/Callout";
import IsoIllustration from "@components/Iso/IsoIllustration";
import "@styles/main.css";

const DELIVERY_STEPS = [
  {
    step: "Step 01",
    variant: "track-foundations",
    title: "Get Direct Access",
    desc: "Onboard directly to lower environments, code repositories, and sandbox databases. Execution begins the moment running code is testable.",
  },
  {
    step: "Step 02",
    variant: "track-360",
    title: "Explore the Product",
    desc: "Walk through real user journeys without ticket blinders to observe how workflows behave across frontend and backend services.",
  },
  {
    step: "Step 03",
    variant: "track-checkcase",
    title: "Modular System Mapping",
    desc: "Decompose the product into sovereign modules to document live behavior, undocumented side effects, and feature contradictions.",
  },
  {
    step: "Step 04",
    variant: "track-governance",
    title: "Inspect Code & Suggest Checks",
    desc: "Review application logic to pinpoint components and algorithms needing unit test protection while advocating for coding simplicity.",
  },
  {
    step: "Step 05",
    variant: "track-reporting",
    title: "360° Testing & Data Wikis",
    desc: "Build clean test accounts and reusable SQL seed recipes, authoring living Check Cases that verify UI, API contracts, and DB writes together.",
  },
  {
    step: "Step 06",
    variant: "track-toolkits",
    title: "Weekly Live Demos & Handoff",
    desc: "Conduct weekly live demos with engineering and product leads. Every Check Case, dataset, and query is handed over for permanent team ownership.",
  },
];

function ConsultingOverview() {
  return (
    <Layout
      title="Consulting Overview | Product Owner in Test"
      description="How and Why to engage an independent Product Owner in Test to establish empirical software integrity."
      keywords={[
        "Product Owner in Test",
        "Consulting Overview",
        "Anveshana Audit",
        "Anupalana Retainer",
        "Check Cases",
        "Testing 360",
      ]}
    >
      <div className="homepage-container">

        {/* 1. HERO HOOK */}
        <section className="home-hero-section" aria-labelledby="consulting-overview-title">
          <span className="home-hero-tag">Empirical Advisory • Systems Thinking</span>
          <h1 id="consulting-overview-title" className="home-hero-title">
            Tickets describe human expectations. <br />
            Running software tells the real story.
          </h1>
          <p className="home-hero-subtitle">
            An independent Product Owner in Test steps outside sprint ceremonies and backlog debates to inspect running builds, API contracts, and database persistence—revealing where features collide and what needs protection before release.
          </p>
          <div className="home-hero-actions">
            <Link to="/consulting/anveshana" className="button">
              Anveṣaṇa (4-Week Audit)
            </Link>
            <Link to="/consulting/anupalana" className="home-btn home-btn--secondary">
              Anupālana (Integrity Retainer)
            </Link>
            <Link to="/consulting/project-assessment" className="button">
              Fit Diagnostic
            </Link>
          </div>

          <div style={{ maxWidth: "820px", margin: "2rem auto 0 auto", textAlign: "left" }}>
            <Callout type="info">
              <strong>New to the framework?</strong> Review{" "}
              <Link to="/qa-to-pot" className="home-track-explore-link">
                QA vs. Product Owner in Test
              </Link>
              , explore{" "}
              <Link to="/pot-intro" className="home-track-explore-link">
                Defining the POT Role
              </Link>
              , or read the{" "}
              <Link to="/pot-manifesto" className="home-track-explore-link">
                POT Manifesto
              </Link>.
            </Callout>
          </div>
        </section>

        {/* 2. THE TWO ENGAGEMENT PATHWAYS (TINTED BAND) */}
        <section className="home-contrast-band" aria-labelledby="plans-heading">
          <div className="home-band-inner">
            <div className="home-section-header">
              <h2 id="plans-heading">Advisory Engagement Plans</h2>
              <p>Two structured models—whether a system needs a focused 4-week diagnostic or continuous multi-service stewardship.</p>
            </div>

            <div className="home-curriculum-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))" }}>
              {/* Tier 1 Gateway */}
              <article className="home-pillar-card">
                <div className="home-iso-stage">
                  <IsoIllustration variant="anveshana-audit" />
                </div>
                <div className="home-card-top-row" style={{ marginBottom: "0.75rem" }}>
                  <span className="home-track-step">Focused Evaluation • 4 Weeks</span>
                  <strong style={{ color: "#040327", fontSize: "0.95rem" }}>$15k – $18k USD</strong>
                </div>
                <h3>Anveṣaṇa: Foundational Audit &amp; Advice</h3>
                <p className="home-pillar-desc">
                  A dedicated 4-week diagnostic sprint for a single core product gearing up for release, outgrowing team clarity, or uncovering blind spots after launch.
                </p>
                <div className="home-card-footer">
                  <Link to="/consulting/anveshana" className="button" style={{ textAlign: "center" }}>
                    Explore Anveṣaṇa Details &rarr;
                  </Link>
                </div>
              </article>

              {/* Tier 2 Gateway */}
              <article className="home-pillar-card">
                <div className="home-iso-stage">
                  <IsoIllustration variant="anupalana-retainer" />
                </div>
                <div className="home-card-top-row" style={{ marginBottom: "0.75rem" }}>
                  <span className="home-track-step">Systems Retainer • 3–6 Months</span>
                  <strong style={{ color: "#040327", fontSize: "0.95rem" }}>$12k – $15k / mo</strong>
                </div>
                <h3>Anupālana: Product Integrity Retainer</h3>
                <p className="home-pillar-desc">
                  Ongoing whole-product custody for complex, multi-service platforms shipping on active sprint cadences—protecting regression boundaries and data sanity.
                </p>
                <div className="home-card-footer">
                  <Link to="/consulting/anupalana" className="button" style={{ textAlign: "center" }}>
                    Explore Anupālana Details &rarr;
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 3. WHAT WE ACTUALLY DO: THE 6-STEP DELIVERY ENGINE */}
        <section className="home-curriculum-section" aria-labelledby="engine-heading">
          <div className="home-section-header">
            <h2 id="engine-heading">What We Actually Do</h2>
            <p>A hands-on operational sequence focused on running binaries rather than meeting overhead.</p>
          </div>

          <div className="home-curriculum-grid">
            {DELIVERY_STEPS.map((item) => (
              <article key={item.step} className="home-pillar-card">
                <div className="home-card-top-row">
                  <div className="home-card-iso-badge">
                    <IsoIllustration variant={item.variant} />
                  </div>
                  <span className="home-track-step">{item.step}</span>
                </div>
                <h3>{item.title}</h3>
                <p className="home-pillar-desc" style={{ marginBottom: 0 }}>
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. GROUND RULES OF ENGAGEMENT */}
        <section className="home-contrast-band" aria-labelledby="rules-heading">
          <div className="home-band-inner">
            <div className="home-section-header">
              <h2 id="rules-heading">The Ground Rules of Engagement</h2>
              <p>Clear operational boundaries that keep advisory honest, practical, and permanently owned by your team.</p>
            </div>

            <div className="home-curriculum-grid">
              <article className="home-pillar-card">
                <span className="home-track-step" style={{ width: "fit-content", marginBottom: "0.85rem" }}>Rule 01</span>
                <h3>The 1-Week Observation Buffer</h3>
                <p className="home-pillar-desc" style={{ marginBottom: 0 }}>
                  Fixed counts of Check Cases or issues are never promised before inspecting live software. Week 1 establishes access and architecture clarity; concrete scoping follows at the end of Week 1.
                </p>
              </article>

              <article className="home-pillar-card">
                <span className="home-track-step" style={{ width: "fit-content", marginBottom: "0.85rem" }}>Rule 02</span>
                <h3>Zero Knowledge Hoarding</h3>
                <p className="home-pillar-desc" style={{ marginBottom: 0 }}>
                  Every Check Case, SQL seed recipe, test account setup, and recorded live demo is handed over completely. Your team owns the functional baseline permanently.
                </p>
              </article>

              <article className="home-pillar-card">
                <span className="home-track-step" style={{ width: "fit-content", marginBottom: "0.85rem" }}>Rule 03</span>
                <h3>Objective Advice, Not Gatekeeping</h3>
                <p className="home-pillar-desc" style={{ marginBottom: 0 }}>
                  A POT is an interpreter of runtime truth across UI, API, and database layers—never a release tollbooth. Deployment decisions remain 100% with engineering and product leadership.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 5. ARCHITECTURAL FIT DIAGNOSTIC CALLOUT */}
        <section aria-label="Product Integrity Diagnostic">
          <div className="home-advisory-card">
            <div className="home-advisory-copy">
              <span className="home-advisory-eyebrow">Systemic Self-Assessment</span>
              <h2>Not Sure Which Engagement Fits Your Architecture?</h2>
              <p>
                Take the self-paced Product Integrity Diagnostic to map data persistence, environment drift, and API synchronization—receiving a tailored match between <strong>Anveṣaṇa</strong> and <strong>Anupālana</strong> with zero data stored unless submitted.
              </p>
            </div>
            <div className="home-advisory-actions">
              <Link to="/consulting/project-assessment" className="button">
                Open Product Integrity Diagnostic &rarr;
              </Link>
            </div>
          </div>
        </section>

      </div>
    </Layout>
  );
}

export default memo(ConsultingOverview);