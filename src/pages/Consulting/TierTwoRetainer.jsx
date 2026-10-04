import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
// import PrsnUttar from "@components/course/PrsnUttar";
import "@styles/main.css";

function TierTwoRetainer() {
  const retainerFaq = [
    {
      question: "Does the POT act as a release gatekeeper or block deployments?",
      answer:
        "No. Release decisions belong to the business and engineering leadership. The POT never gatekeeps releases or dictates product decisions. Instead, the POT provides objective, demonstrable truth about how the system currently functionsrunning live demos and documenting Check Cases so leadership can make informed, risk-aware go/no-go decisions.",
    },
    {
      question: "How is a Fractional POT different from an embedded QA tester?",
      answer:
        "An embedded QA focuses on granular ticket validation within a sprint, testing isolated user stories to see if acceptance criteria pass. A POT operates independently across the entire product ecosystem. The POT investigates how the running system actually behaves end-to-end, discovering contradictions between different features, auditing data flows across APIs and databases, and curating permanent Check Cases.",
    },
    {
      question: "How do the separate weekly demos work in practice?",
      answer:
        "We host two distinct weekly walkthroughs to respect everyone's domain: (1) The Technical Demo for engineers and architects, demonstrating payload traversals, direct database state changes, and schema interactions; and (2) The Product Demo for PMs and business stakeholders, showcasing newly mapped Check Cases, behavioral discoveries, and overall product readiness.",
    },
    {
      question: "How does the POT handle test data across lower environments?",
      answer:
        "The POT does not police staging environments. Instead, the POT champions clean data practicessuch as scrubbing customer PII when copying production snapshotsand authors high-value, reusable test datasets. Every dataset created by the POT is documented with purpose so any developer or designer can reproduce complex states effortlessly.",
    },
  ];

  return (
    <Layout
      title="Tier 2: Fractional POT Retainer (Anusandhāna) | Product Owner in Test™"
      description="Ongoing fractional product integrity stewardship for scaling multi-service SaaS platforms. Exploring whole-product truth beyond sprint tickets."
      keywords={[
        "Fractional Product Owner in Test",
        "Systems Stewardship",
        "SaaS Regression Architecture",
        "Check Cases",
        "Continuous Exploration",
      ]}
    >
      <div className="page-shell">
        <main className="main-content">
          
          {/* 1. HERO BLOCK */}
          <section className="hero-block text-center" aria-labelledby="tier2-hero-title">
            <span className="badge-tag">Tier 2 Retainer • Systems Stewardship (Anusandhāna)</span>
            <h1 id="tier2-hero-title" className="hero-headline">
              Testing Begins After the Software Is Born
            </h1>
            <p className="lead-text max-w-prose">
              <strong>You cannot weigh a baby before it is born.</strong> In growing multi-service 
              platforms, passing a sprint ticket does not guarantee the product works. The Fractional 
              Product Owner in Test™ provides dedicated, independent product explorationinvestigating 
              how features interact across service boundaries, surfacing contradictions, and safeguarding 
              data sanity without slowing down development velocity.
            </p>

            <div className="notice-banner">
              <strong>Engagement Model:</strong> Fractional Monthly Retainer (10–20 Hours/Week) •{" "}
              <strong>Commitment:</strong> 3-Month Minimum •{" "}
              <strong>Core Rhythm:</strong> Weekly Split Demos (Tech &amp; Product)
            </div>

            <div className="action-row-center">
              <Link to="/consulting/audit-calculator" className="btn-primary">
                Evaluate Scope &amp; Readiness Checklist 🖨️
              </Link>
            </div>
          </section>

          {/* 2. THE OPERATIONAL PHILOSOPHY: HOW THE POT INTERVลูกS */}
          <section className="section-block" aria-labelledby="philosophy-title">
            <header className="section-header">
              <h2 id="philosophy-title" className="section-title">
                The Product Stewardship Reality
              </h2>
              <p className="section-subtitle">
                Quality is a collective engineering responsibility, not a single person&apos;s ticket-checking chore. 
                Here is how the POT operates alongside active product and engineering teams.
              </p>
            </header>

            <div className="grid-2-col">
              <article className="surface-card">
                <h3 className="card-heading">Beyond Acceptance Criteria Checking</h3>
                <p>
                  Acceptance Criteria validation is everyone&apos;s job. The POT does not duplicate 
                  sprint ticket validation. A feature may satisfy every line in an acceptance story 
                  while actively breaking historical workflows, corrupting shared database models, 
                  or contradicting business rules implemented two quarters ago.
                </p>
                <p>
                  The POT investigates <strong>how the entire product works</strong>, keeping an 
                  open, unconstrained mindset toward system behavior rather than checking off isolated boxes.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">Zero Release Gatekeeping</h3>
                <p>
                  A POT is an interpreter of truth, not a roadblock. The POT does not prevent developers 
                  from shipping or tell Product Managers how to manage their priorities. 
                </p>
                <p>
                  By testing working builds, the POT equips leadership with concrete, demonstrable facts. 
                  Go/No-Go decisions remain squarely where they belong: with product leadership 
                  evaluating verifiable system health.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">Reusable Test Data, Not Staging Tyranny</h3>
                <p>
                  The POT does not police lower environments with rigid gatekeeping. Instead, the POT 
                  leads through high-value utilityauthoring and maintaining reusable test datasets 
                  accompanied by clean SQL documentation.
                </p>
                <p>
                  Any test data constructed by the POT serves a clear architectural purpose and is shared 
                  across the team so developers can instantly reproduce complex states.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">Regression Protection Through Pyramid Architecture</h3>
                <p>
                  When new features are added, regression cascades occur at integration boundaries. The POT 
                  does not promote mindless end-to-end automation bloat for every line of code.
                </p>
                <p>
                  Collaborating with Tech Leads, the POT recommends a balanced testing pyramid: targeted 
                  unit checks on critical logic, component tests on core flows, and atomic Check Cases 
                  preserving system-wide integrity.
                </p>
              </article>
            </div>
          </section>

          {/* 3. APPLICATION & PROJECT TYPES */}
          <section className="section-block" aria-labelledby="scope-title">
            <header className="section-header">
              <h2 id="scope-title" className="section-title">
                Target Architectures &amp; System Archetypes
              </h2>
              <p className="section-subtitle">
                Tier 2 is structured for systems whose architectural complexity has outgrown 
                informal QA checks and ad-hoc manual verification.
              </p>
            </header>

            <div className="table-wrapper">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>Architecture Profile</th>
                    <th>Typical Component Topology</th>
                    <th>Structural Regression Hazards</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-bold">Multi-Service SaaS Platforms</td>
                    <td>Decoupled frontends, 3+ backend API services, asynchronous workers, Redis caching layers.</td>
                    <td>Silent webhook retries, payload contract drift, asynchronous race conditions, orphaned database records.</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Multi-Tenant B2B Applications</td>
                    <td>Tenant isolation schemes, complex Role-Based Access Control (RBAC), custom organization settings.</td>
                    <td>Permission leakage across tenant boundaries, unintended inheritance overrides, broken onboarding flows.</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Transaction &amp; Gateway Heavy</td>
                    <td>Integrated third-party payment rails (Stripe, Adyen), messaging hubs (Twilio), external ERPs.</td>
                    <td>Failure to reconcile asynchronous callbacks, double billing under latency, unhandled third-party downtime.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. SHARED GOVERNANCE: UNBLOCKERS & MANDATORY DEMOS */}
          <section className="section-block" aria-labelledby="governance-title">
            <header className="section-header">
              <h2 id="governance-title" className="section-title">
                Operational Commitments: Unblocker &amp; Weekly Demos
              </h2>
              <p className="section-subtitle">
                A fractional engagement succeeds through clear autonomy and mandatory rhythmnot sprint bureaucracy.
              </p>
            </header>

            <div className="grid-2-col">
              <article className="surface-card">
                <h3 className="card-heading">The Dedicated Technical Unblocker</h3>
                <p>
                  To explore deeply without sitting in daily sprint ceremonies, the organization designates 
                  the <strong>Lead Developer or primary application author</strong> as the designated technical partner.
                </p>
                <ul className="bullet-list">
                  <li>
                    <strong>Direct Access Resolution:</strong> Fast resolution of environment crashes, 
                    expired sandbox tokens, and missing schema migrations.
                  </li>
                  <li>
                    <strong>Async Collaboration:</strong> Direct communication through an agreed async channel 
                    (Slack/Teams) with a 2-hour response window for technical blockers.
                  </li>
                  <li>
                    <strong>No Meeting Churn:</strong> The POT does not pull developers into daily status standups.
                  </li>
                </ul>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">Mandatory Weekly Demos (Split by Domain)</h3>
                <p>
                  Written reports hide software truth. Every week, the POT conducts mandatory, 
                  live execution demos tailored to the respective stakeholders:
                </p>
                <ul className="bullet-list">
                  <li>
                    <strong>The Technical Team Demo:</strong> A live look at the data pipeline. We input real 
                    payloads, trace API responses, inspect server logs, and verify exact database commits with developers.
                  </li>
                  <li>
                    <strong>The Product Team Demo:</strong> A live functional walkthrough for Product Managers, 
                    demonstrating newly created Check Cases, edge behaviors, and cross-feature contradictions.
                  </li>
                </ul>
              </article>
            </div>
          </section>

          {/* 5. PRICING & TERMS */}
          <section className="section-block" aria-labelledby="pricing-title">
            <header className="section-header">
              <h2 id="pricing-title" className="section-title">
                Retainer Investment &amp; Terms
              </h2>
            </header>

            <div className="table-wrapper">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>Engagement Bracket</th>
                    <th>Weekly Allocation</th>
                    <th>Monthly Investment</th>
                    <th>Core Focus</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-bold">Standard Systems Retainer</td>
                    <td>10–12 Hours / Week</td>
                    <td className="text-brand font-bold">$4,500 – $6,000 / month</td>
                    <td>Continuous whole-product testing, living Check Cases, weekly dual demos.</td>
                  </tr>
                  <tr>
                    <td className="font-bold">High-Velocity Retainer</td>
                    <td>15–20 Hours / Week</td>
                    <td className="text-brand font-bold">$7,000 – $8,500 / month</td>
                    <td>Multi-service architecture, test data setup wikis, customized pyramid strategy.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="notice-banner mt-2">
              <strong>Retainer Commitment:</strong> Billed monthly on a 3-month initial agreement. 
              Requires direct database read access, lower-environment deployment rights, and an assigned Technical Unblocker.
            </div>

            <div className="action-row-center">
              <Link to="/consulting/audit-calculator" className="btn-primary">
                Determine Your Scope &amp; Print Brief 🖨️
              </Link>
            </div>
          </section>

          {/* 6. FAQ (PRSNUTTAR) */}
          <section className="section-block" aria-labelledby="faq-title">
            <header className="section-header">
              <h2 id="faq-title" className="section-title">
                Frequently Asked Questions
              </h2>
            </header>
            {/* <PrsnUttar items={retainerFaq} /> */}
          </section>

        </main>
      </div>
    </Layout>
  );
}

export default memo(TierTwoRetainer);