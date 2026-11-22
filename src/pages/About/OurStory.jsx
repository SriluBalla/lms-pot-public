// src/pages/Public/About/OurStory.jsx
import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import "@styles/main.css";

const BASE = import.meta.env.BASE_URL;

const STORY_PILLARS = [
  {
    badge: "01 • Operational Autonomy",
    title: "Role Paradigm & Autonomy",
    items: [
      {
        lead: "Origin of the SDET:",
        text: "The SDET role was introduced primarily for automation engineering, focusing heavily on developer programming capabilities rather than product-level exploratory discovery.",
      },
      {
        lead: "Product Owner Parity:",
        text: "Modeled after the authority of a business Product Owner (one PO per product, task delegation, and dedicated product focus), the POT role empowers practitioners to spend substantial time testing the software rather than merely verifying ticket criteria.",
      },
      {
        lead: "Operating Outside the Sprint:",
        text: "Confining testing to sprint boards leads to ticket-bound tunnel vision; operating outside the sprint allows the POT to divide the product systematically and evaluate it as a whole.",
      },
      {
        lead: "Whole-Product Custodianship:",
        text: "Evaluating the entire interconnected application simultaneously allows systemic weaknesses to be identified and product quality to be improved.",
      },
      {
        lead: "A Framework Shift, Not a Title Change:",
        text: "Entrenched industry habits do not disappear through simple rebranding; an entirely new operating model is required.",
      },
      {
        lead: "Breaking the Scapegoat Dynamic:",
        text: "Traditional QA is frequently sidelined during development, ignored when raising valid risks, and blamed when production incidents occur despite documented evidence.",
      },
    ],
  },
  {
    badge: "02 • Full-Stack Investigation",
    title: "Technical Access & Exploration",
    items: [
      {
        lead: "Foundational Technical Access:",
        text: "Comprehensive evaluation requires direct access to database tables, API contracts, and source repositories, paired with an understanding of intended business outcomes.",
      },
      {
        lead: "Exploration as the Core Focus:",
        text: "The majority of the POT's capacity is spent actively exploring the runtime application and mapping operational behavior.",
      },
      {
        lead: "Check Cases as Living Blueprints:",
        text: "The POT documents functional reality through reproducible, living Check Cases that serve as the technical manual of the software.",
      },
      {
        lead: "Beyond Acceptance Criteria Checking:",
        text: "Validating ticket-level acceptance criteria may happen organically during exploration, but it is not the primary mission. The POT exists to develop an architectural understanding of the product and safeguard software integrity across the entire application.",
      },
      {
        lead: "Centralized Operational Knowledge:",
        text: "The POT builds and maintains centralized wikis detailing core user flows and reusable test data for dependable future testing.",
      },
      {
        lead: "Navigating AI-Accelerated Velocity:",
        text: "Rapid AI-assisted coding significantly increases the volume of moving parts, requiring an autonomous human to evaluate product reality without slowing developer or product momentum.",
      },
    ],
  },
  {
    badge: "03 • Release Truth & Synergy",
    title: "Settled Threshold & Synergy",
    items: [
      {
        lead: "The Settled Threshold Axiom:",
        text: "The POT evaluates features only after they are built, integrated, and tangible—operating on the physical rule that a baby cannot be weighed before it is born. Evaluation begins only when working software provides verifiable empirical proof across runtime systems.",
      },
      {
        lead: "Synergy Over Bug Hunting:",
        text: "The objective is not fault-finding or padding bug counts; issues, discrepancies, and unhandled states are treated as actionable opportunities for structural improvement.",
      },
      {
        lead: "Constructive Issue Reporting:",
        text: "System enhancements and edge-case gaps are articulated through actionable, root-cause issue logs.",
      },
      {
        lead: "Independent Exploration with Synergy:",
        text: "While the POT conducts deep, autonomous exploratory testing in dedicated focus blocks, the role relies on active collaboration with developers, architects, and product leads to master system context and improve the software.",
      },
      {
        lead: "Full-Stack Demonstrations:",
        text: "The POT conducts deep-dive product demonstrations from the code and APIs to database state and the user interface, presenting observable findings and architecture recommendations.",
      },
      {
        lead: "Holding Up an Empirical Mirror:",
        text: "The POT does not act as a release gatekeeper; instead, they reflect actual runtime truth so leadership and delivery teams can make informed release decisions.",
      },
      {
        lead: "Intent Versus Runtime Reality:",
        text: "While the business Product Owner knows what the product is intended to do, the POT uncovers how the software actually behaves in execution.",
      },
      {
        lead: "Collaborative Product Enhancement:",
        text: "Testing operates through constructive synergy to fortify the product, replacing adversarial, fault-finding interactions.",
      },
    ],
  },
];

function OurStory() {
  return (
    <Layout
      title="Our Story | Product Owner in Test™"
      description="The genesis, philosophy, and mission of the Product Owner in Test™ framework—founded by Srilu Balla to elevate software testing from passive checking to whole-product custodianship."
      keywords={[
        "About POT",
        "Srilu Balla",
        "Product Owner in Test",
        "Quality Assurance Evolution",
        "Check Cases",
        "Software Integrity",
        "Software Architecture",
      ]}
    >
      <div
        className="homepage-container"
        id="about-us-page"
        data-testid="about-us"
        aria-label="About Product Owner in Test"
      >
        <main role="main" aria-labelledby="about-pot-heading">
          {/* 1. HERO HEADER */}
          <section
            className="home-hero-section"
            aria-labelledby="about-pot-heading"
          >
            <span className="home-hero-tag">
              About &bull; Origin &bull; Whole-Product Custodianship
            </span>

            <h1 id="about-pot-heading" className="home-hero-title">
              Our Story: Product Owner in Test™
            </h1>

            <p className="home-hero-subtitle">
              Founded by <strong>Srilu Balla (Sridevi Balla)</strong> to
              elevate software testing from passive sprint-ticket verification
              to autonomous, whole-product custodianship.
            </p>
          </section>

          {/* 2. FOUNDER & PHILOSOPHY (Tinted Contrast Band) */}
          <section
            className="home-contrast-band"
            id="founder-custodianship"
            data-testid="founder-custodianship"
            aria-labelledby="founder-heading"
          >
            <div className="home-band-inner">
              <div className="home-grid-2">
                <article className="home-pillar-card">
                  <div className="home-card-top-row">
                    <span className="home-track-step">Founder &amp; Architect</span>
                  </div>
                  <h2 id="founder-heading">Srilu Balla (Sridevi Balla)</h2>
                  <p className="home-pillar-desc">
                    The <strong>Product Owner in Test™</strong> framework and
                    academy emerged from over two decades of hands-on technical
                    architecture, systems coaching, and verification across
                    mission-critical enterprise platforms.
                  </p>
                  <p className="home-pillar-desc">
                    Real testing is never about binary <strong>PASS</strong> or{" "}
                    <strong>FAIL</strong> checkmarks. Testing is answering the
                    foundational question:{" "}
                    <em>&ldquo;How does the system actually work?&rdquo;</em>
                  </p>
                  <p className="home-pillar-desc">
                    Having repeatedly demonstrated that direct software
                    manipulation, state crafting, and architectural
                    understanding uncover systemic truth far faster than brittle
                    automation scripts, Srilu established the Product Owner in
                    Test™ framework to share this disciplined methodology with
                    the broader engineering community.
                  </p>

                  <div className="home-form-notice">
                    &ldquo;I love testing software because it is the only
                    discipline that allows me to directly manipulate and explore
                    the product itself. I can see how the system behaves, how it
                    is built, and how it can be improved. Testing is not about
                    finding bugs; it is about understanding the product and
                    ensuring its integrity.&rdquo;
                    <br />
                    <strong>
                      — Srilu Balla, Founder of Product Owner in Test™
                    </strong>
                  </div>
                </article>

                <article className="home-pillar-card">
                  <img
                    src={`${BASE}images/about/Srilu.png`}
                    alt="Srilu Balla (Sridevi Balla), Founder of the Product Owner in Test Framework"
                    className="home-visual-img"
                  />
                  <div className="home-card-footer">
                    <span className="home-form-hint">
                      Sridevi &ldquo;Srilu&rdquo; Balla &bull; Creator of the
                      Product Owner in Test™ Framework &amp; Living Check Cases™
                    </span>
                    <a
                      href="https://www.linkedin.com/in/SriluBalla"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="home-track-explore-link"
                    >
                      Connect on LinkedIn &rarr;
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 3. WHY PRODUCT OWNER IN TEST? */}
          <section
            className="home-curriculum-section"
            id="living-product-custodianship"
            data-testid="living-product-custodianship"
            aria-labelledby="why-pot-heading"
          >
            <header className="home-section-header">
              <span className="home-hero-tag">The Paradigm Shift</span>
              <h2 id="why-pot-heading">Why Product Owner in Test™?</h2>
              <p>
                Dismantling ticket-bound tunnel vision in favor of sovereign
                runtime truth.
              </p>
            </header>

            <div className="home-grid-2">
              <article className="home-compare-card home-compare-card--avoid">
                <div className="home-card-top-row">
                  <span className="home-meta-badge home-meta-badge--coral">
                    Legacy Constraint
                  </span>
                </div>
                <h3>Sprint-Ticket Tunnel Vision</h3>
                <p className="home-pillar-desc">
                  Conventional testing practices confine quality engineers to
                  isolated sprint tickets. Verifying acceptance criteria
                  through the narrow keyhole of a two-week sprint produces acute
                  tunnel vision: buttons may render as requested while dropped
                  database records, corrupted payloads, and broken upstream
                  dependencies go unnoticed.
                </p>
                <p className="home-pillar-desc">
                  Instead of producing durable knowledge, traditional teams
                  generate disposable bug tallies that rot post-release.
                </p>
              </article>

              <article className="home-compare-card home-compare-card--standard">
                <div className="home-card-top-row">
                  <span className="home-meta-badge home-meta-badge--teal">
                    The POT™ Standard
                  </span>
                </div>
                <h3>Whole-Product Custodianship</h3>
                <p className="home-pillar-desc">
                  Rather than acting as downstream bug hunters or release
                  scapegoats, the POT operates with the sovereign product
                  ownership of a business Product Owner—holding custody over
                  runtime software integrity.
                </p>
                <p className="home-pillar-desc">
                  The POT delivers durable{" "}
                  <Link to="/kb-check-case" className="home-track-explore-link">
                    Check Cases
                  </Link>
                  —living blueprints that serve as the definitive source of
                  product truth for developers, architects, and organizational
                  leaders alike.
                </p>
                <div className="home-card-footer">
                  <img
                    src={`${BASE}images/why/HappyPots_Blue.png`}
                    alt="Whole-product custodianship versus ticket-bound isolation"
                    className="home-visual-img"
                  />
                </div>
              </article>
            </div>
          </section>

          {/* 4. THREE FOUNDATIONAL PILLARS */}
          <section
            className="home-curriculum-section"
            id="pillars-pot"
            aria-labelledby="pillars-heading"
          >
            <header className="home-section-header">
              <span className="home-hero-tag">Core Framework Axioms</span>
              <h2 id="pillars-heading">Three Pillars of the POT™ Model</h2>
              <p>
                How autonomous ownership, full-stack access, and the settled
                threshold eliminate release guesswork.
              </p>
            </header>

            <div className="home-curriculum-grid">
              {STORY_PILLARS.map((pillar) => (
                <article key={pillar.title} className="home-pillar-card">
                  <div className="home-card-top-row">
                    <span className="home-track-step">{pillar.badge}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <ul className="home-compare-list">
                    {pillar.items.map((item) => (
                      <li key={item.lead}>
                        <strong>{item.lead}</strong> {item.text}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* 5. DARK NAVY NEXT-STEP CALLOUT */}
          <section
            className="home-advisory-card"
            aria-labelledby="explore-pot-title"
          >
            <div className="home-advisory-copy">
              <span className="home-advisory-eyebrow">Continue Exploring</span>
              <h2 id="explore-pot-title">
                Read the Manifesto or Explore the Curriculum
              </h2>
              <p>
                Dive deeper into the 12 core axioms of the Product Owner in
                Test™ manifesto or start with the open-access foundations track.
              </p>
            </div>

            <div className="home-advisory-actions">
              <Link to="/pot-manifesto" className="home-submit-btn">
                Read the POT™ Manifesto &rarr;
              </Link>
              <div className="home-forensics-strip">
                <Link to="/advisory-council">Advisory Council</Link>
                <span>&bull;</span>
                <Link to="/board-of-trustees">Board of Trustees</Link>
                <span>&bull;</span>
                <Link to="/kb-check-case">Check Case Standard &rarr;</Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}

export default memo(OurStory);