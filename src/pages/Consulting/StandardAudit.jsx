import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import PrsnUttar from "@components/Course/PrsnUttar";
import "@styles/main.css";

function StandardAudit() {
  const intakeFaq = [
    {
      question: "Why do you require read replica or direct database access?",
      answer:
        "True product verification cannot happen strictly at the UI layer. An application might display a success toast while dropping a critical database column, miscalculating financial state, or failing silent downstream triggers. Checking the database ensures the state persisted matches the product promise.",
    },
    {
      question: "Will this disrupt our engineering team's current sprint velocity?",
      answer:
        "No. We do not participate in daily standups, pull tickets from your active sprint, or demand developer meetings. Outside of one 60-minute kick-off walkthrough with your lead architect, the POT operates completely autonomously.",
    },
    {
      question: "What is the difference between a traditional QA audit and this?",
      answer:
        "Traditional QA audits produce subjective checklists, process questionnaires, and temporary bug tickets. The POT Standard Audit delivers permanent, functional assets: a high-resolution Diagnostic Map of your system and atomic, Type-First Check Cases that your team can run or automate immediately.",
    },
    {
      question: "How does the Founding Partner Pilot work?",
      answer:
        "For our launch cohort, 3 audit slots are offered at $6,500 flat. In exchange, your leadership team commits to a 15-minute video review and permission to publish an anonymized case study on system blind spots resolved.",
    },
  ];

  return (
    <Layout
      title="Standard POT Architecture & Risk Audit | Product Owner in Test™"
      description="An independent 30-day diagnostic sprint for Seed and Series A startups to eliminate dark spots, map real system truth, and anchor release stability."
      keywords={[
        "Product Owner in Test",
        "Architecture Audit",
        "Startup QA Audit",
        "Check Cases",
        "Technical Debt",
      ]}
    >
      <div className="page-shell">
        <main className="main-content">
          
          {/* 1. HERO HOOK */}
          <section className="hero-block text-center" aria-labelledby="audit-hero-title">
            <span className="badge-tag">Fixed Scope • 30-Day Diagnostic Sprint</span>
            <h1 id="audit-hero-title" className="hero-headline">
              Know Your System As It Actually Exists
            </h1>
            <p className="lead-text max-w-prose">
              <strong>The 30-Day POT Architecture & Risk Audit:</strong> A fixed-scope,
              founder-led diagnostic sprint designed for Seed and Series A SaaS teams.
              We bypass sprint backlogs to inspect your actual software truth across
              UI, API payloads, and database layers before you scale.
            </p>

            <div className="notice-banner">
              <strong>Standard Investment:</strong> $7,500 Flat (or <strong>$6,500 Pilot</strong> for
              the first 3 startups in exchange for a verified case study review) •{" "}
              <strong>Timeline:</strong> 30 Days • <strong>Delivery:</strong> 15–20 Living Check Cases + Diagnostic Product Map
            </div>

            <div className="action-row-center">
              <Link to="/consulting/audit-calculator" className="btn-primary">
                Determine Your Scope & Print Proposal 🖨️
              </Link>
            </div>
          </section>

          {/* 2. PREREQUISITES */}
          <section className="section-block" aria-labelledby="prereq-title">
            <header className="section-header">
              <h2 id="prereq-title" className="section-title">
                1️⃣ What We Need From You (The Autonomous Contract)
              </h2>
              <p className="section-subtitle">
                To deliver diagnostic product truth within 30 days without slowing down your
                engineers, we operate under a strict autonomy contract. We require access—not meetings.
              </p>
            </header>

            <div className="grid-2-col">
              <article className="surface-card">
                <h3 className="card-heading">Environment & Schema Access</h3>
                <ul className="bullet-list">
                  <li>
                    <strong>Lower-Environment Access:</strong> Dedicated staging/sandbox URL
                    with administrative credentials.
                  </li>
                  <li>
                    <strong>Database Read Access:</strong> Direct read replica or sandbox DB
                    connection (PostgreSQL, MySQL, Supabase) to verify state persistence.
                  </li>
                  <li>
                    <strong>Seed/Preset Scripts:</strong> Any existing SQL dumps, fixtures,
                    or staging account reset instructions.
                  </li>
                </ul>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">Technical Specifications & Time</h3>
                <ul className="bullet-list">
                  <li>
                    <strong>API Contracts:</strong> OpenAPI/Swagger spec, Postman collection,
                    or cURL endpoints for core transactions.
                  </li>
                  <li>
                    <strong>One 60-Minute Walkthrough:</strong> A single kick-off discussion
                    with your Tech Lead or Architect on critical user journeys.
                  </li>
                  <li>
                    <strong>Zero Sprint Overhead:</strong> We do not join Jira standups,
                    ticket groomings, or interrupt developers.
                  </li>
                </ul>
              </article>
            </div>
          </section>

          {/* 3. DELIVERABLES */}
          <section className="section-block" aria-labelledby="deliverables-title">
            <header className="section-header">
              <h2 id="deliverables-title" className="section-title">
                2️⃣ What You Receive (Day-30 Handover)
              </h2>
              <p className="section-subtitle">
                Permanent, functional assets handed over at the conclusion of the diagnostic sprint.
              </p>
            </header>

            <div className="grid-2-col">
              <article className="surface-card">
                <h3 className="card-heading">1. The Diagnostic Product Map</h3>
                <p>
                  A structural blueprint mapping <em>Pages → Elements → Flows → Functions</em>.
                  Exposes all system <strong>Dark Spots</strong>—untested corners, silent failure
                  modes, and integration vulnerabilities.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">2. 15–20 Living Check Cases</h3>
                <p>
                  Standardized, atomic <strong>Type-First Check Cases</strong> covering your core
                  journeys. Each check integrates navigation breadcrumbs with UI, API, and DB
                  assertions—immediately automatable without clarification.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">3. Data Sanctity & State Report</h3>
                <p>
                  A forensic audit of your staging test data, seed scripts, and SQL presets.
                  Eliminates the "it passed on my machine" staging drift that breaks releases.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">4. Live Executive Readiness Demo</h3>
                <p>
                  A 60-minute stakeholder session where we demonstrate the system as it
                  actually behaves under load, edge cases, and unexpected inputs—giving you a clear
                  go/no-go roadmap.
                </p>
              </article>
            </div>
          </section>

          {/* 4. PRICING TABLE */}
          <section className="section-block" aria-labelledby="pricing-title">
            <header className="section-header">
              <h2 id="pricing-title" className="section-title">
                3️⃣ Transparent Investment & Pilot Registration
              </h2>
            </header>

            <div className="table-wrapper">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Investment</th>
                    <th>Terms</th>
                    <th>Deliverable Focus</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-bold">Founding Partner Pilot (3 Slots)</td>
                    <td className="text-brand font-bold">$6,500 Flat</td>
                    <td>50% kick-off / 50% on demo</td>
                    <td>Single core web app + 15 Check Cases + Verified Case Study Review</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Standard Startup Audit</td>
                    <td className="text-brand font-bold">$7,500 Flat</td>
                    <td>50% kick-off / 50% on demo</td>
                    <td>Single core web app + 15–20 Check Cases + Full Diagnostic Map</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Comprehensive SaaS Audit</td>
                    <td className="text-brand font-bold">$12,500 Flat</td>
                    <td>50% kick-off / 50% on demo</td>
                    <td>Web + API + Async Workflows + 30–45 Check Cases</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="action-row-center">
              <Link to="/consulting/audit-calculator" className="btn-primary">
                Determine Your Scope & Print Proposal 🖨️
              </Link>
            </div>
          </section>

          {/* 5. PRSN UTTAR (Unchanged Component) */}
          <PrsnUttar
            id="audit-faq"
            heading="Frequently Asked Questions"
            colorClass="prsn"
            qaPairs={intakeFaq}
          />

        </main>
      </div>
    </Layout>
  );
}

export default memo(StandardAudit);