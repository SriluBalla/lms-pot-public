import React from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import "@styles/Main.css";

const Index = () => {
  return (
    <Layout
      title="Product Owner in Test Academy"
      description="Stop just catching bugs. Learn living product truth, master Check Cases, and drive systemic quality."
      keywords={["Product Owner in Test", "POT", "Check Cases", "QA Architecture", "SPLC"]}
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
            QA is broken. <br />
            It's time for Product Ownership in Testing.
          </h1>
          <p className="home-hero-subtitle">
            Stop just catching bugs. Learn to document living product truth,
            master Check Cases, and drive strategic quality across UI, API,
            and Database layers.
          </p>
          <div className="home-hero-actions">
            <Link to="/qa-to-pot" className="home-btn home-btn--primary">
              QA vs POT
            </Link>
            <Link to="/pot-manifesto" className="home-btn home-btn--secondary">
              Read the Manifesto
            </Link>
          </div>
        </section>

        {/* 3. THE ACADEMY CURRICULUM */}
        <section id="curriculum-pillars" className="home-curriculum-section" aria-labelledby="curriculum-heading">
          <div className="home-section-header">
            <h2 id="curriculum-heading">The Academy Curriculum</h2>
            <p>Foundational tracks designed for systemic product quality.</p>
          </div>

          <div className="home-curriculum-grid">

            {/* Track 1: SPLC & The POT Role */}
            <article className="home-pillar-card">
              <Link to="/qa-to-pot" className="home-pillar-title-link">
                <h3>The POT Role Across the Lifecycle (SPLC)</h3>
              </Link>
              <p className="home-pillar-desc">
                Transition from the manufacturing-era QA model to proactive product
                stewardship from Genesis through Legacy stages.
              </p>
              <ul className="card-points">
                <li>SPLC Stage Entry & Discovery</li>
                <li>Defining Scope, Skills & Scaling</li>
                <li>Eliminating the Ticket Trap</li>
              </ul>
              <div className="home-pillar-links">
                <Link to="/defining-pot" className="home-pill-link">
                  Foundations
                </Link>
                <Link to="/core-responsibilities" className="home-pill-link">
                  Core Duties
                </Link>
                <Link to="/check-case-product-life-cycle" className="home-pill-link">
                  SPLC Stages
                </Link>
                <Link to="/scope-skills-scaling" className="home-pill-link">
                  Scaling
                </Link>
              </div>
            </article>

            {/* Track 2: Check Case Architecture */}
            <article className="home-pillar-card">
              <Link to="/kb-check-case" className="home-pillar-title-link">
                <h3>Check Case Architecture</h3>
              </Link>
              <p className="home-pillar-desc">
                Engineered precision over prose. Author structured, atomic Check Cases
                that serve as indestructible product truth.
              </p>
              <ul className="card-points">
                <li>The Core Four Elements</li>
                <li>Type-First Step Syntax</li>
                <li>Navigation vs. Action Mechanics</li>
              </ul>
              <div className="home-pillar-links">
                <Link to="/check-case-intro" className="home-pill-link">
                  Intro
                </Link>
                <Link to="/check-case-elements" className="home-pill-link">
                  The Core Four
                </Link>
                <Link to="/check-case-steps" className="home-pill-link">
                  Steps Design
                </Link>
                <Link to="/check-case-data" className="home-pill-link">
                  Decoupled Data
                </Link>
                <Link to="/check-case-visual-evidence" className="home-pill-link">
                  Evidence
                </Link>
              </div>
            </article>

            {/* Track 3: Standardized Technical Reporting */}
            <article className="home-pillar-card">
              <Link to="/kb-technical-issue" className="home-pillar-title-link">
                <h3>Standardized Technical Reporting</h3>
              </Link>
              <p className="home-pillar-desc">
                Eliminate vague defect tickets. Produce reproducible, forensic
                issue reports backed by DevTools logs and state queries.
              </p>
              <ul className="card-points">
                <li>Console & Network Payloads</li>
                <li>Targeted Screenshot Standards</li>
                <li>Data & Prerequisite Isolation</li>
              </ul>
              <div className="home-pillar-links">
                <Link to="/issue-test-search" className="home-pill-link">
                  Search Backlog
                </Link>
                <Link to="/issue-technical-report" className="home-pill-link">
                  Issue Structure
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

          </div>
        </section>

      </div>
    </Layout>
  );
};

export default Index;