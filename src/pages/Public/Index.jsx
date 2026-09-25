// src/pages/Public/Index.jsx
import React from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import HeroColumn from "@hero/HeroColumn";
import PrsnUttar from "@hero/PrsnUttar";
import HeroRibbon from "@hero/HeroRibbon";
import "@styles/main.css";

const Index = () => {
  // 1. Paradigm Shift Data: Legacy QA vs. POT
  const qaMindset = {
    title: "Outdated QA Mindset",
    items: [
      "Ticket-level execution trapped in isolated sprint boundaries.",
      "Reactive bug hunting focused solely on passing or failing criteria.",
      "Vague 'step bloat' test cases that become documentation debt.",
      "Excluded from architectural decisions and treated as a final gatekeeper."
    ]
  };

  const potMindset = {
    title: "Product Owner in Test (POT)",
    items: [
      "Holistic product ownership assessing UX, API, and database layers.",
      "Living product truth documented through atomic, structured Check Cases.",
      "Decoupled data criteria, Type-First syntax, and disciplined navigation.",
      "Strategic system partner identifying failure modes and architectural gaps."
    ]
  };

  // 2. POT Lexicon Q&A Data
  const lexiconItems = [
    {
      question: "What is the difference between a Check Case and a Test Case?",
      answer:
        "Traditional test cases are often bloated, narrative-driven steps that couple transient test data with basic UI clicks. A Check Case is an atomic, durable blueprint of product truth. It strictly separates navigation from execution, defines state explicitly, and serves as living product documentation rather than sprint scrap."
    },
    {
      question: "Why do we distinguish Testing from Checking?",
      answer:
        "Testing is an open-ended, human exploration to discover how a product behaves, scales, and handles edge conditions. Checking is the binary confirmation of known criteria (pass/fail). POT elevates human engineers to explore the software ecosystem while automating deterministic checks."
    },
    {
      question: "Why is test data decoupled from execution steps?",
      answer:
        "Embedding hardcoded data directly into steps makes documentation brittle and introduces maintenance debt. In the POT methodology, data criteria and system prerequisites are isolated, ensuring cases remain repeatable across environments without rewriting step logic."
    }
  ];

  // 3. Technical Quick Helpers Data
  const quickHelpers = [
    {
      text: "SQL Queries",
      href: "#/course-sql-queries",
      tooltip: "Copy-paste queries for database state validation and verification."
    },
    {
      text: "Browser Console & DevTools",
      href: "#/course-browser-console",
      tooltip: "Snippets and techniques for network inspection and client errors."
    },
    {
      text: "cURL & API Snippets",
      href: "#/course-api-curl",
      tooltip: "Standardized payloads and cURL templates for backend validation."
    }
  ];

  return (
    <Layout
      title="Product Owner in Test™ | Academy"
      description="Stop just catching bugs. Learn living product truth, master Check Cases, and drive systemic quality."
      keywords={["Product Owner in Test", "POT", "Check Cases", "QA Architecture", "SPLC"]}
    >
      <div className="body__outline">
        <main className="main-body homepage-container">

          {/* SECTION 1: THE HERO HOOK */}
          <section className="hero-hook-section" aria-labelledby="hero-headline">
            <div className="hero-hook-content">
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
                <a href="#curriculum-pillars" className="button button--primary">
                  Explore Curriculum
                </a>
                <Link to="/pot-manifesto" className="button button--secondary">
                  Read the Manifesto
                </Link>
              </div>
            </div>
          </section>

          {/* SECTION 2: THE PARADIGM SHIFT */}
          <section className="paradigm-shift-section" aria-labelledby="paradigm-heading">
            <div className="section-header">
              <h2 id="paradigm-heading">The Paradigm Shift</h2>
              <p>Reclaiming the strategic identity of testing in modern engineering teams.</p>
            </div>
            <HeroColumn
              leftColumn={qaMindset}
              rightColumn={potMindset}
              colorClass="lite-blue-r"
            />
          </section>

          {/* SECTION 3: THE ACADEMY CURRICULUM (3 PILLARS) */}
          <section id="curriculum-pillars" className="curriculum-section" aria-labelledby="curriculum-heading">
            <div className="section-header">
              <h2 id="curriculum-heading">The Academy Curriculum</h2>
              <p>Three foundational tracks designed for systemic product quality.</p>
            </div>

            <div className="curriculum-grid">
              {/* Pillar 1 */}
              <article className="curriculum-card">
                <div className="card-badge">Pillar 01</div>
                <h3>The POT Role Across the Lifecycle (SPLC)</h3>
                <p>
                  Transitioning from the manufacturing-era QA model to proactive product
                  stewardship from Genesis through Legacy stages.
                </p>
                <ul className="card-points">
                  <li>SPLC Stage Entry & Discovery</li>
                  <li>Defining Scope, Skills & Scaling</li>
                  <li>Eliminating the Ticket Trap</li>
                </ul>
                <div className="card-links">
                  <Link to="/defining-pot" className="link-button">Role Foundations</Link>
                  <Link to="/scope-skills-scaling" className="link-button">SPLC Scaling</Link>
                </div>
              </article>

              {/* Pillar 2 */}
              <article className="curriculum-card">
                <div className="card-badge">Pillar 02</div>
                <h3>Check Case Architecture</h3>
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
                </div>
              </article>

              {/* Pillar 3 */}
              <article className="curriculum-card">
                <div className="card-badge">Pillar 03</div>
                <h3>Standardized Technical Reporting</h3>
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
                  <Link to="/issue-technical-report" className="link-button">Issue Structure</Link>
                  <Link to="/issue-logs-files" className="link-button">Logs & Payloads</Link>
                  <Link to="/issue-data-prereq" className="link-button">Data Prereqs</Link>
                </div>
              </article>
            </div>
          </section>

          {/* SECTION 4: THE POT LEXICON */}
          <section className="lexicon-section" aria-labelledby="lexicon-heading">
            <div className="section-header">
              <h2 id="lexicon-heading">The POT Lexicon</h2>
              <p>Clarifying the technical standards and language of modern product testing.</p>
            </div>
            <PrsnUttar items={lexiconItems} />
          </section>

          {/* SECTION 5: TECHNICAL QUICK HELPERS STRIP */}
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