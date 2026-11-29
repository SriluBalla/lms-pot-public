import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import IsoIllustration from "@components/Iso/IsoIllustration";
import "@styles/main.css";

const CURRICULUM_TRACKS = [
  {
    step: "01 • Foundations",
    variant: "track-foundations",
    title: "Foundations: Why POT?",
    hubPath: "/kb-pot-why",
    desc: "Understand the historical mismatch of manufacturing quality models in software, and how the POT restores autonomous exploration.",
    links: [
      { label: "Manufacturing Origin", to: "/pot-manufacturing-history" },
      { label: "Testing vs Checking", to: "/pot-testing-vs-checking" },
      { label: "QA vs SDET vs POT", to: "/pot-qa-sdet" },
    ],
  },
  {
    step: "02 • Governance",
    variant: "track-governance",
    title: "Role, Boundaries & Governance",
    hubPath: "/kb-product-owner-test",
    desc: "Define the professional boundaries of the role: organizational standardization, data sanctity, and what a POT deliberately does not do.",
    links: [
      { label: "Role Intro", to: "/pot-intro" },
      { label: "Org Standards", to: "/pot-org-responsibilities" },
      { label: "What POT Is Not", to: "/pot-not-pot-responsibilities" },
    ],
  },
  {
    step: "03 • Architecture",
    variant: "track-checkcase",
    title: "Check Case Architecture",
    hubPath: "/kb-check-case",
    desc: "Engineered precision over prose. Author structured, atomic Check Cases that serve as indestructible functional documentation.",
    links: [
      { label: "Core Four", to: "/check-case-elements" },
      { label: "Steps Design", to: "/check-case-steps" },
      { label: "Decoupled Data", to: "/check-case-data" },
    ],
  },
  {
    step: "04 • Testing 360°",
    variant: "track-360",
    title: "Testing 360°",
    hubPath: "/testing-zombie-pass",
    desc: "Expose the illusion of green checks. Investigate network payload seams, database mutations, and unhandled state transitions.",
    links: [
      { label: "Blind Pass", to: "/testing-zombie-pass" },
      { label: "Network Seam", to: "/testing-network-seam" },
      { label: "Database Reality", to: "/testing-database-reality" },
    ],
  },
  {
    step: "05 • Reporting",
    variant: "track-reporting",
    title: "Technical Issue Reporting",
    hubPath: "/kb-technical-issue-required",
    desc: "Eliminate vague bug tickets. Produce reproducible, technical issue reports backed by DevTools logs, cURL traces, and state queries.",
    links: [
      { label: "Search Backlog", to: "/issue-test-search" },
      { label: "Issue Elements", to: "/issue-elements-name" },
      { label: "Triage Matrix", to: "/issue-prioritization-guide" },
    ],
  },
  {
    step: "06 • Toolkits",
    variant: "track-toolkits",
    title: "Practitioner Toolkits",
    hubPath: "/kb-helpers",
    desc: "Ready-to-use scripts, SQL inspection recipes, and browser console commands to interrogate running software independently.",
    links: [
      { label: "SQL Queries", to: "/helper-sql-queries" },
      { label: "Browser JS", to: "/helper-browser-console" },
      { label: "API cURL", to: "/helper-api-curl" },
    ],
  },
];

const Index = () => {
  const [artifactMode, setArtifactMode] = useState("pot");
  const containerRef = useRef(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const targets = root.querySelectorAll(".home-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Layout
      title=""
      description="Independent software product audits, Check Case architecture, and full-stack 360° testing advisory for engineering organizations."
      keywords={[
        "Product Owner in Test",
        "POT Consulting",
        "Software Quality Audit",
        "Check Cases",
        "Testing 360",
        "Software Integrity",
      ]}
    >
      <div className="homepage-container" ref={containerRef}>

        {/* 1. TOP VISUAL HOOK (HERO IMAGE PRESERVED) */}
        <section className="home-top-visual-section" aria-label="Visual Paradigm Contrast">
          <span className="home-hero-tag">A Paradigm Shift in Software Quality</span>
          <div className="home-visual-anchor home-visual-anchor--hero">
            <Link to="/why-pot" className="home-visual-link" title="Explore Why: Product Owner in Test">
              <img
                src={`${import.meta.env.BASE_URL}images/hero/QAvsPOT.png`}
                alt="Comparison showing Outdated QA Catching Bugs versus Product Owner in Test Driving Strategic Quality"
                className="home-visual-img"
              />
              <span className="home-hero-live-badge" aria-hidden="true">
                <span className="home-hero-live-dot" />
                Testing 360°: Code • API • Data • UI
              </span>
            </Link>
          </div>
        </section>

        {/* 2. EXECUTIVE & RECRUITER HERO HOOK */}
        <section className="home-hero-section" aria-labelledby="hero-headline">
          <h1 id="hero-headline" className="home-hero-title">
            Know what was actually built. <br />
            Uncover whole-product truth at any stage of product development.
          </h1>
          <p className="home-hero-subtitle">
            Whether software is built in-house, delivered by a third-party vendor, accelerated by AI vibe coding, or running in legacy production, a Product Owner in Test inspects the architecture across UI, API, and database layers to expose requirement gaps, map feature flows, and deliver living Check Cases that help improve the product.
            <br />
            <strong>Finding faults is not the goal. Finding opportunities for improvement is.</strong>
          </p>
          <div className="home-hero-actions">
            <Link to="/consulting/overview" className="button">
              Explore Advisory & Audits
            </Link>
            <Link to="/consulting/project-assessment" className="button">
              Assess Your Product
            </Link>
            <Link to="/pot-manifesto" className="button">
              Read the Manifesto
            </Link>
          </div>
        </section>

        {/* 3. PROMOTED ABOVE THE FOLD: ENTERPRISE ADVISORY & ENGAGEMENT MODELS */}
        <section className="home-advisory-band home-reveal" aria-label="Enterprise Advisory and Audits">
          <div className="home-advisory-card">
            <div className="home-advisory-copy">
              <span className="home-advisory-eyebrow">Enterprise Advisory • Fractional Leadership • Audits</span>
              <h2>Engage a Product Owner in Test Without Adding Sprint Overhead</h2>
              <p>
                Available for fixed-scope 30-Day Logic Audits (Anveṣaṇa), Check Case architecture rollouts, and fractional product quality retainers (Anupālana) for startups and scaling engineering teams.
              </p>
            </div>
            <div className="home-advisory-actions">
              <Link to="/consulting/overview" className="button">
                View Engagement Models
              </Link>
              <div className="home-forensics-strip">
                <Link to="/consulting/project-assessment">Project Intake</Link>
                <span>•</span>
                <Link to="/contact-us">Direct Inquiry</Link>
                <span>•</span>
                <Link to="/kb-product-owner-test">Role Charter</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. EXECUTIVE CONTRAST BAND: WHY INVEST IN A POT? */}
        <section className="home-contrast-band home-reveal" aria-labelledby="contrast-heading">
          <div className="home-band-inner">
            <div className="home-section-header">
              <h2 id="contrast-heading">Why Organizations Replace Traditional QA with a POT</h2>
              <p>
                Uncover whole-product truth • Map living Check Case blueprints • Expose cross-stack risks • Find opportunities for improvement not faults
              </p>
            </div>

            <div className="home-curriculum-grid">
              <article className="home-pillar-card home-pillar-card--iso">
                <div className="home-iso-stage">
                  <IsoIllustration variant="whole-product" />
                </div>
                <h3>Whole Product vs. Isolated Cards</h3>
                <p className="home-pillar-desc">
                  Traditional QA only checks the three bullets on a Jira card. A POT inspects
                  the entire running ecosystem to ensure new code does not quietly break adjacent systems.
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

              <article className="home-pillar-card home-pillar-card--iso">
                <div className="home-iso-stage">
                  <IsoIllustration variant="living-blueprint" />
                </div>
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

              <article className="home-pillar-card home-pillar-card--iso">
                <div className="home-iso-stage">
                  <IsoIllustration variant="advisory-bridge" />
                </div>
                <h3>Advisory Reality vs. Gatekeeping</h3>
                <p className="home-pillar-desc">
                  A POT never acts as a bottleneck tollbooth or a scapegoat. Full-stack
                  live demos give technical and business leaders clear release visibility with eyes wide open.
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
          </div>
        </section>

        {/* 5. INTERACTIVE ARTIFACT SWITCHER (PROOF OF ENGINEERING RIGOR) */}
        <section className="home-artifact-section home-reveal" aria-labelledby="artifact-heading">
          <div className="home-section-header">
            <h2 id="artifact-heading">See the Deliverable Shift in 10 Seconds</h2>
            <p>Compare a fragile sprint test case against an atomic, Type-First Check Case.</p>
          </div>

          <div className="home-switcher-card">
            <div className="home-switcher-bar">
              <div className="home-switcher-tabs" role="tablist" aria-label="Artifact Comparison">
                <button
                  type="button"
                  role="tab"
                  aria-selected={artifactMode === "pot"}
                  className={`home-switch-tab ${artifactMode === "pot" ? "is-active" : ""}`}
                  onClick={() => setArtifactMode("pot")}
                >
                  Living POT Check Case
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={artifactMode === "legacy"}
                  className={`home-switch-tab ${artifactMode === "legacy" ? "is-active" : ""}`}
                  onClick={() => setArtifactMode("legacy")}
                >
                  Traditional Test Case
                </button>
              </div>
              <Link to="/kb-check-case" className="home-switcher-cta">
                Inspect Check Case Standard →
              </Link>
            </div>

            {artifactMode === "pot" ? (
              <div className="home-artifact-body home-artifact-body--pot">
                <div className="home-artifact-meta">
                  <span className="home-meta-badge home-meta-badge--teal">Summary</span>
                  <code>Checkout: Promo Engine / Apply Code: Valid Tier: discounts order total</code>
                </div>
                <div className="home-artifact-nav">
                  <span className="home-meta-badge home-meta-badge--navy">Navigation</span>
                  <span>
                    • Navigate to <code>/checkout/summary</code> with active cart seed (<code>DS-CART-04</code>) <strong>=&gt;</strong> Order summary renders subtotal <code>$120.00</code>
                  </span>
                </div>
                <ol className="home-artifact-steps">
                  <li>
                    Type in field <strong>Promo Code</strong> = <code>SAVE20</code>
                  </li>
                  <li>
                    Click button <strong>Apply</strong>{" "}
                    <span className="home-assert-arrow">=&gt;</span>{" "}
                    UI badge displays <code>- $24.00</code>; <code>POST /api/v1/cart/promo</code> returns <code>200 OK</code>; <code>cart_discounts.applied_code</code> persists <code>'SAVE20'</code>
                  </li>
                </ol>
              </div>
            ) : (
              <div className="home-artifact-body home-artifact-body--legacy">
                <div className="home-artifact-meta">
                  <span className="home-meta-badge home-meta-badge--coral">Ticket Title</span>
                  <code>TC-8841 - JIRA-402 Verify promo code works on Chrome</code>
                </div>
                <div className="home-artifact-nav">
                  <span className="home-meta-badge home-meta-badge--slate">Precondition</span>
                  <span>User must be logged in as testuser1@email.com and have items in cart.</span>
                </div>
                <ol className="home-artifact-steps">
                  <li>Go to checkout page and enter a valid discount code in the box.</li>
                  <li>Click Apply and verify the discount is calculated properly on screen. (No API or DB check)</li>
                </ol>
              </div>
            )}
          </div>
        </section>

        {/* 6. THE OPEN-SOURCE METHODOLOGY & CURRICULUM TRACKS */}
        <section id="curriculum-pillars" className="home-curriculum-section home-reveal" aria-labelledby="curriculum-heading">
          <div className="home-section-header">
            <h2 id="curriculum-heading">The Open-Source POT Standard & Curriculum</h2>
            <p>The complete operational architecture, governance boundaries, and technical diagnostic toolkits.</p>
          </div>

          <div className="home-curriculum-grid">
            {CURRICULUM_TRACKS.map((track) => (
              <article key={track.title} className="home-pillar-card">
                <div className="home-card-top-row">
                  <div className="home-card-iso-badge">
                    <IsoIllustration variant={track.variant} />
                  </div>
                  <span className="home-track-step">{track.step}</span>
                </div>

                <Link to={track.hubPath} className="home-pillar-title-link">
                  <h3>{track.title}</h3>
                </Link>
                <p className="home-pillar-desc">{track.desc}</p>

                <div className="home-card-footer">
                  <div className="home-pillar-links">
                    {track.links.map((item) => (
                      <Link key={item.to} to={item.to} className="home-pill-link">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                  <Link to={track.hubPath} className="home-track-explore-link">
                    Explore Track →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

      </div>
    </Layout>
  );
};

export default Index;