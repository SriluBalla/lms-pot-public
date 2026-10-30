import React from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import "@styles/main.css";

const Index = () => {
  return (
    <Layout
      title="Product Owner in Test Academy"
      description="Stop just catching bugs. Learn living product truth, master Check Cases, and drive systemic quality."
      keywords={["Product Owner in Test", "POT", "Check Cases", "QA Architecture", "Software Integrity"]}
    >
      <div className="homepage-container">

        {/* 1. TOP VISUAL HOOK */}
        <section className="home-top-visual-section" aria-label="Visual Paradigm Contrast">
          <span className="home-hero-tag">A Paradigm Shift in Software Quality</span>
          <div className="home-visual-anchor">
            <Link to="/why" className="home-visual-link" title="Explore Why: Product Owner in Test">
              <img
                src={`${import.meta.env.BASE_URL}images/hero/QAvsPOT.png`}
                alt="Comparison showing Outdated QA Catching Bugs versus Product Owner in Test Driving Strategic Quality"
                className="home-visual-img"
              />
            </Link>
          </div>
        </section>

        {/* 2. THE HOOK: QA IS BROKEN */}
        <section className="home-hero-section" aria-labelledby="hero-headline">
          <h1 id="hero-headline" className="home-hero-title">
            QA is confined to tickets and sprints. <br />
            The Product Owner in Test restores ownership of the complete system through Testing.
          </h1>
          <p className="home-hero-subtitle">
            The Product Owner in Test maintains an independent, hands-off posture during design and development, allowing product and engineering teams the freedom to innovate and build without friction. Once software is deployed, the POT explores the running system across all architectural layers to uncover functional truth, empowering teams to make informed decisions on how to improve the product based on empirical reality before going to production.
          </p>
          <div className="home-hero-actions">
            <Link to="/qa-to-pot" className="button">
              Compare QA vs. POT
            </Link>
            <Link to="/pot-manifesto" className="home-btn home-btn--secondary">
              Read the Manifesto
            </Link>
            <Link to="/consulting/overview" className="button">
              Advisory & Audits
            </Link>
          </div>
        </section>

        {/* 3. EXECUTIVE CONTRAST: WHY INVEST IN A POT? */}
        <section className="home-contrast-section" aria-labelledby="contrast-heading">
          <div className="home-section-header">
            <h2 id="contrast-heading">Why Invest in a POT Instead of Traditional QA?</h2>
            <p>Moving beyond the assembly-line inspection trap to proactive system custody.</p>
          </div>

          <div className="home-curriculum-grid">
            <article className="home-pillar-card">
              <h3>Whole Product vs. Isolated Cards</h3>
              <p className="home-pillar-desc">
                Traditional QA only checks the three bullets on a Jira card. A POT inspects
                the entire running ecosystem to ensure new code doesn't quietly break adjacent systems.
              </p>
              <div className="home-pillar-links">
                <Link to="/pot-software-unique" className="home-pill-link">
                  Software vs Manufacturing
                </Link>
                <Link to="/pot-qa-sdet" className="home-pill-link">
                  The QA & SDET Bubbles
                </Link>
              </div>
            </article>

            <article className="home-pillar-card">
              <h3>Living Blueprints vs. Rotting Tests</h3>
              <p className="home-pillar-desc">
                Disposable test cases are abandoned once sprints close. A POT authors
                living Check Cases—durable, type-first operating manuals that remain accurate for years.
              </p>
              <div className="home-pillar-links">
                <Link to="/pot-testing-vs-checking" className="home-pill-link">
                  Testing vs. Checking
                </Link>
                <Link to="/kb-check-case" className="home-pill-link">
                  Check Case Blueprints
                </Link>
              </div>
            </article>

            <article className="home-pillar-card">
              <h3>Advisory Reality vs. Gatekeeping</h3>
              <p className="home-pillar-desc">
                A POT never acts as a bottleneck tollbooth or a scapegoat. They run full-stack
                live demos so technical and business leaders make release decisions with eyes wide open.
              </p>
              <div className="home-pillar-links">
                <Link to="/pot-not-pot-responsibilities" className="home-pill-link">
                  What a POT Is Not
                </Link>
                <Link to="/pot-product-responsibilities" className="home-pill-link">
                  Product Responsibilities
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* 4. THE ACADEMY CURRICULUM */}
        <section id="curriculum-pillars" className="home-curriculum-section" aria-labelledby="curriculum-heading">
          <div className="home-section-header">
            <h2 id="curriculum-heading">The Core Curriculum Tracks</h2>
            <p>Master the frameworks, operational boundaries, and technical forensic tools.</p>
          </div>

          <div className="home-curriculum-grid">

            {/* Track 1: Foundations & Why POT */}
            <article className="home-pillar-card">
              <Link to="/kb-pot-why" className="home-pillar-title-link">
                <h3>Foundations: Why POT?</h3>
              </Link>
              <p className="home-pillar-desc">
                Understand the historical mismatch of manufacturing quality models in software,
                and how the POT restores autonomous exploration.
              </p>
              <ul className="card-points">
                <li>Manufacturing History & The QC Hand-Me-Down</li>
                <li>Why Software Is Not Mass Production</li>
                <li>Human Testing vs. Algorithmic Checking</li>
              </ul>
              <div className="home-pillar-links">
                <Link to="/pot-manufacturing-history" className="home-pill-link">
                  Manufacturing Origin
                </Link>
                <Link to="/pot-software-unique" className="home-pill-link">
                  Software Uniqueness
                </Link>
                <Link to="/pot-testing-vs-checking" className="home-pill-link">
                  Testing vs Checking
                </Link>
                <Link to="/pot-qa-sdet" className="home-pill-link">
                  QA vs SDET vs POT
                </Link>
              </div>
            </article>

            {/* Track 2: The POT Role & Responsibilities */}
            <article className="home-pillar-card">
              <Link to="/kb-product-owner-test" className="home-pillar-title-link">
                <h3>Role, Boundaries & Governance</h3>
              </Link>
              <p className="home-pillar-desc">
                Define the professional boundaries of the role: organizational standardization,
                data sanctity, and what a POT deliberately does not do.
              </p>
              <ul className="card-points">
                <li>Production Data Sanctity & Zero PII</li>
                <li>Live Full-Stack Release Demos</li>
                <li>The 7 Operational Non-Responsibilities</li>
              </ul>
              <div className="home-pillar-links">
                <Link to="/pot-intro" className="home-pill-link">
                  Role Intro
                </Link>
                <Link to="/pot-org-responsibilities" className="home-pill-link">
                  Org Standards
                </Link>
                <Link to="/pot-product-responsibilities" className="home-pill-link">
                  Product Duties
                </Link>
                <Link to="/pot-not-pot-responsibilities" className="home-pill-link">
                  What POT Is Not
                </Link>
              </div>
            </article>

            {/* Track 3: Check Case Architecture */}
            <article className="home-pillar-card">
              <Link to="/kb-check-case" className="home-pillar-title-link">
                <h3>Check Case Architecture</h3>
              </Link>
              <p className="home-pillar-desc">
                Engineered precision over prose. Author structured, atomic Check Cases
                that serve as indestructible functional documentation.
              </p>
              <ul className="card-points">
                <li>The Core Four Elements</li>
                <li>Type-First Step Syntax</li>
                <li>Decoupled Data Wiki Strategies</li>
              </ul>
              <div className="home-pillar-links">
                <Link to="/check-case-intro" className="home-pill-link">
                  Intro
                </Link>
                <Link to="/check-case-elements" className="home-pill-link">
                  Core Four
                </Link>
                <Link to="/check-case-steps" className="home-pill-link">
                  Steps Design
                </Link>
                <Link to="/check-case-data" className="home-pill-link">
                  Decoupled Data
                </Link>
                <Link to="/check-case-visual-evidence" className="home-pill-link">
                  Visual Evidence
                </Link>
              </div>
            </article>

            {/* Track 4: Testing 360° Forensics */}
            <article className="home-pillar-card">
              <Link to="/testing-zombie-pass" className="home-pillar-title-link">
                <h3>Testing 360°</h3>
              </Link>
              <p className="home-pillar-desc">
                Expose the illusion of green checks. Investigate network payload seams,
                database mutations, and unhandled state transitions.
              </p>
              <ul className="card-points">
                <li>The "Blind Pass" (Green UI, Dropped DB Writes)</li>
                <li>Network Seams & Masked Payloads</li>
                <li>Validating Relational Database Reality</li>
              </ul>
              <div className="home-pillar-links">
                <Link to="/testing-zombie-pass" className="home-pill-link">
                  Blind Pass
                </Link>
                <Link to="/testing-network-seam" className="home-pill-link">
                  Network limits
                </Link>
                <Link to="/testing-database-reality" className="home-pill-link">
                  Database Reality
                </Link>
                <Link to="/testing-identity-session" className="home-pill-link">
                  Identity & Session
                </Link>
              </div>
            </article>

            {/* Track 5: Standardized Technical Reporting */}
            <article className="home-pillar-card">
              <Link to="/kb-technical-issue" className="home-pillar-title-link">
                <h3>Technical Issue Reporting</h3>
              </Link>
              <p className="home-pillar-desc">
                Eliminate vague bug tickets. Produce reproducible, forensic
                issue reports backed by DevTools logs, cURL traces, and state queries.
              </p>
              <ul className="card-points">
                <li>Issues as Structural Opportunities</li>
                <li>Network Logs & Console Diagnostics</li>
                <li>Objective Triage & Prioritization</li>
              </ul>
              <div className="home-pillar-links">
                <Link to="/issue-test-search" className="home-pill-link">
                  Search Backlog
                </Link>
                <Link to="/issue-technical-report" className="home-pill-link">
                  Issue Anatomy
                </Link>
                <Link to="/issue-logs-files" className="home-pill-link">
                  Logs & Payloads
                </Link>
                <Link to="/issue-data-prereq" className="home-pill-link">
                  Data Prereqs
                </Link>
                <Link to="/issue-prioritization-guide" className="home-pill-link">
                  Triage Matrix
                </Link>
              </div>
            </article>

            {/* Track 6: Practitioner Helpers & Toolkits */}
            <article className="home-pillar-card">
              <Link to="/kb-helpers" className="home-pillar-title-link">
                <h3>Practitioner Toolkits</h3>
              </Link>
              <p className="home-pillar-desc">
                Ready-to-use scripts, SQL inspection recipes, and browser console commands
                to interrogate running software independently.
              </p>
              <ul className="card-points">
                <li>Reusable SQL Exploration Queries</li>
                <li>Browser JS Console Diagnostic Snippets</li>
                <li>cURL Terminal Command Templates</li>
              </ul>
              <div className="home-pillar-links">
                <Link to="/helper-sql-queries" className="home-pill-link">
                  SQL Queries
                </Link>
                <Link to="/helper-browser-console" className="home-pill-link">
                  Browser JS
                </Link>
                <Link to="/helper-api-curl" className="home-pill-link">
                  API cURL
                </Link>
              </div>
            </article>

          </div>
        </section>

      </div>
    </Layout>
  );
};

export default Index;