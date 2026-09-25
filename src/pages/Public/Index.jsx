// src/pages/Public/Index.jsx
import React from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import HeroRibbon from "@hero/HeroRibbon";
import "@styles/main.css";

const Index = () => {
  const quickHelpers = [
    {
      text: "SQL Queries",
      href: "/course-sql-queries",
      tooltip: "Copy-paste queries for database state validation and verification."
    },
    {
      text: "Browser Console & DevTools",
      href: "/course-browser-console",
      tooltip: "Snippets and techniques for network inspection and client errors."
    },
    {
      text: "cURL & API Snippets",
      href: "/course-api-curl",
      tooltip: "Standardized payloads and cURL templates for backend validation."
    }
  ];

  return (
    <Layout
      title="Product Owner in Test | Academy"
      description="Stop just catching bugs. Learn living product truth, master Check Cases, and drive systemic quality."
      keywords={["Product Owner in Test", "POT", "Check Cases", "QA Architecture", "SPLC"]}
    >
      <div className="body__outline">
        <main className="main-body homepage-container">

          {/* 2. CORE PHILOSOPHY & VISUAL PARADIGM SHIFT */}
          <section className="manifesto-statement-section" aria-labelledby="manifesto-heading">
            <h2 id="manifesto-heading">Our Core Philosophy</h2>
            <p>
              The Product Owner in Test (POT) framework establishes a durable contract between 
              system architecture and product behavior. We author atomic Check Cases and forensic issue 
              reports that anchor engineering around demonstrable truth.
            </p>

            {/* QAvsPOT Visual Anchor */}
            <div className="paradigm-banner-container">
              <img
                src={`${import.meta.env.BASE_URL}images/hero/QAvsPOT.png`}
                alt="Catching Bugs Outdated QA vs Product Owner in Test Driving Strategic Quality"
                className="paradigm-banner-img"
              />
            </div>
          </section>

          {/* 1. WHITESPACE HERO SECTION */}
          <section className="hero-hook-section" aria-labelledby="hero-headline">
            <span className="hero-hook-tag">A Paradigm Shift in Software Quality</span>
            <h1 id="hero-headline" className="hero-hook-title">
              QA is broken. <br />
              It's time for Product Ownership in Testing.
            </h1>
            <p className="hero-hook-subtitle">
              Stop just catching bugs. Learn to document living product truth,
              master Check Cases, and drive strategic quality across UI, API,
              and Database layers.
            </p>
            <div className="hero-hook-actions">
              <Link to="/qa-to-pot" className="button button--primary">
                QA vs POT
              </Link>
              <Link to="/pot-manifesto" className="button button--secondary">
                Read the Manifesto
              </Link>
            </div>
          </section>

          {/* 3. THE ACADEMY CURRICULUM (3 Elevated Pillar Cards) */}
          <section id="curriculum-pillars" className="curriculum-section" aria-labelledby="curriculum-heading">
            <div className="section-header">
              <h2 id="curriculum-heading">The Academy Curriculum</h2>
              <p>Foundational tracks designed for systemic product quality.</p>
            </div>

            <div className="curriculum-grid">

              {/* Card 1: SPLC & The POT Role */}
              <article className="curriculum-card">
                <Link to="/qa-to-pot" className="curriculum-card-title-link">
                  <h3>The POT Role Across the Lifecycle (SPLC)</h3>
                </Link>
                <p>
                  Transition from the manufacturing-era QA model to proactive product
                  stewardship from Genesis through Legacy stages.
                </p>
                <ul className="card-points">
                  <li>SPLC Stage Entry & Discovery</li>
                  <li>Defining Scope, Skills & Scaling</li>
                  <li>Eliminating the Ticket Trap</li>
                </ul>
                <div className="card-links">
                  <Link to="/defining-pot" className="link-button">Role Foundations</Link>
                  <Link to="/check-case-product-life-cycle" className="link-button">SPLC Stages</Link>
                  <Link to="/scope-skills-scaling" className="link-button">SPLC Scaling</Link>
                </div>
              </article>

              {/* Card 2: Check Case Architecture */}
              <article className="curriculum-card">
                <Link to="/kb-check-case" className="curriculum-card-title-link">
                  <h3>Check Case Architecture</h3>
                </Link>
                <p>
                  Engineered precision over prose. Author structured, atomic Check Cases
                  that serve as indestructible product truth.
                </p>
                <ul className="card-points">
                  <li>The Core Four Elements</li>
                  <li>Type-First Step Syntax</li>
                  <li>Navigation vs. Action Mechanics</li>
                </ul>
                <div className="card-links">
                  <Link to="/check-case-intro" className="link-button">Introduction</Link>
                  <Link to="/check-case-elements" className="link-button">The Core Four</Link>
                  <Link to="/check-case-steps" className="link-button">Steps Design</Link>
                  <Link to="/check-case-data" className="link-button">Data Setup</Link>
                  <Link to="/check-case-visual-evidence" className="link-button">Visual Evidence</Link>
                </div>
              </article>

              {/* Card 3: Standardized Technical Reporting */}
              <article className="curriculum-card">
                <Link to="/kb-technical-issue" className="curriculum-card-title-link">
                  <h3>Standardized Technical Reporting</h3>
                </Link>
                <p>
                  Eliminate vague defect tickets. Produce reproducible, forensic
                  issue reports backed by DevTools logs and state queries.
                </p>
                <ul className="card-points">
                  <li>Console & Network Payloads</li>
                  <li>Targeted Screenshot Standards</li>
                  <li>Data & Prerequisite Isolation</li>
                </ul>
                <div className="card-links">
                  <Link to="/issue-test-search" className="link-button">Search Backlog</Link>
                  <Link to="/issue-technical-report" className="link-button">Issue Structure</Link>
                  <Link to="/issue-logs-files" className="link-button">Logs & Payloads</Link>
                  <Link to="/issue-data-prereq" className="link-button">Data Prereqs</Link>
                  <Link to="/issue-prioritization-guide" className="link-button">Triage Matrix</Link>
                </div>
              </article>

            </div>
          </section>

          {/* 4. TECHNICAL QUICK HELPERS STRIP */}
          <section className="quick-helpers-section" aria-label="Technical Reference Sheets">
            <HeroRibbon
              staticText="Technical Quick Helpers:"
              helpers={quickHelpers}
              colorClass="muted-pastel-theme"
            />
          </section>

        </main>
      </div>
    </Layout>
  );
};

export default Index;