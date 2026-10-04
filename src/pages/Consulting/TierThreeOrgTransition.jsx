import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
// import PrsnUttar from "@components/course/PrsnUttar";
import "@styles/main.css";

function TierThreeOrgTransition() {
  const transformationFaq = [
    {
      question: "Why focus on 'Check Architecture' instead of adding more automation scripts?",
      answer:
        "Mindlessly adding automated checks for every single line of code creates brittle, high-maintenance test bloat that slows down deployments. We guide the engineering and QA team toward a pragmatic testing pyramidprioritizing essential unit checks on core logic, component tests on key flows, and atomic Check Cases where they protect business value.",
    },
    {
      question: "How do we transition offshore QA teams away from the 'Ticket-Checking Trap'?",
      answer:
        "Offshore teams are traditionally trained to wait for tickets and mechanically check Acceptance Criteria (AC). We shift their mindset to independent exploration: investigating how the product actually works across the UI, API, and database, authoring standardized Type-First Check Cases, and identifying contradictions across user stories.",
    },
    {
      question: "How does the POT handle cross-border communication friction between US and GCC teams?",
      answer:
        "Friction occurs when teams rely on process status reports rather than demonstrable product truth. By establishing standardized Check Cases, clear DB seed scripts, and mandatory weekly live demos, onshore product leaders and offshore delivery teams look at the exact same running software behavior rather than debating ticket interpretations.",
    },
    {
      question: "What is required from our organization's leadership during this engagement?",
      answer:
        "Leadership must commit to breaking the status-quo 'ticket factory' model. We require an assigned Technical Liaison (the primary system author or tech lead) to unblock environment issues, as well as mandatory participation in the weekly split technical and product demos.",
    },
  ];

  return (
    <Layout
      title="Tier 3: Product Mindset & Check Transformation (Pariśuddhi) | Product Owner in Test™"
      description="Practice modernization for distributed engineering teams and offshore GCCs. Transforming passive ticket-checkers into self-sufficient quality investigators."
      keywords={[
        "Offshore QA Transformation",
        "GCC Enablement",
        "Check Architecture",
        "Product Owner in Test",
        "Testing Pyramid",
        "Type-First Check Cases",
      ]}
    >
      <div className="page-shell">
        <main className="main-content">

          {/* 1. HERO BLOCK */}
          <section className="hero-block text-center" aria-labelledby="tier3-hero-title">
            <span className="badge-tag">Tier 3 Enablement • Mindset &amp; Architecture (Pariśuddhi)</span>
            <h1 id="tier3-hero-title" className="hero-headline">
              Product Truth Over Process Status
            </h1>
            <p className="lead-text max-w-prose">
              <strong>Acceptance Criteria checking is not testing.</strong> When distributed enterprises 
              and offshore Global Capability Centers (GCCs) rely on ticket status rather than working software truth, 
              quality degrades into a ritual of green checkmarks and broken production releases. 
              We modernize testing practices by transforming passive script-checkers into self-sufficient 
              investigators of system behavior.
            </p>

            <div className="notice-banner">
              <strong>Engagement Model:</strong> Enterprise Enablement &amp; Architecture Sprints •{" "}
              <strong>Target:</strong> Cross-Border Teams &amp; GCC Hubs •{" "}
              <strong>Core Rhythm:</strong> Weekly Split Demos (Tech &amp; Product)
            </div>

            <div className="action-row-center">
              <Link to="/consulting/audit-calculator" className="btn-primary">
                Assess Team Sizing &amp; Readiness 🖨️
              </Link>
            </div>
          </section>

          {/* 2. THE TRANSFORMATION PHILOSOPHY */}
          <section className="section-block" aria-labelledby="philosophy-title">
            <header className="section-header">
              <h2 id="philosophy-title" className="section-title">
                The Shift in Organizational Thinking
              </h2>
              <p className="section-subtitle">
                Moving beyond the Agile ticket factory. How the POT reframes quality across 
                distributed engineering cultures.
              </p>
            </header>

            <div className="grid-2-col">
              <article className="surface-card">
                <h3 className="card-heading">Escaping the &quot;Ticket-Checking Trap&quot;</h3>
                <p>
                  Offshore testers are often trained to wait for someone to tell them what to test 
                  and how to test it. They execute linear steps, check off acceptance criteria, and log 
                  surface-level defects.
                </p>
                <p>
                  We train teams to explore independently: inspecting the application as a whole, 
                  understanding the architectural &quot;why&quot; behind features, and deciding what needs 
                  testing based on deep system knowledge rather than ticket boundaries.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">Product Truth vs. Process Status</h3>
                <p>
                  When organizations value process over reality, an &quot;in-progress&quot; or &quot;done&quot; status 
                  on a Jira board is accepted at face value. Yet features frequently pass acceptance criteria 
                  while actively contradicting the wider product logic.
                </p>
                <p>
                  We replace ephemeral status updates with independent, demonstrable product truth: 
                  how the software actually runs, where flows conflict, and how data persists across environments.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">Value-Driven Testing Pyramid</h3>
                <p>
                  We do not believe in mindlessly writing automated checks for every single line of code. 
                  Bloated test suites become brittle liabilities that developers eventually ignore or disable.
                </p>
                <p>
                  Collaborating directly with Tech Leads, we architect a customized testing pyramid: targeted 
                  unit checks on core algorithms, component tests for vital flows, and maintainable, 
                  atomic Check Cases where they safeguard core business value.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">The Check Case Standard</h3>
                <p>
                  Traditional test cases are vague and person-dependent. A test written by one engineer 
                  is often indecipherable to another.
                </p>
                <p>
                  We institutionalize standardized Check Cases that integrate UI navigation with direct 
                  API payloads and database queries. Anyone who reads the case can execute it, verify the 
                  persisted state, and identify the root cause without guesswork.
                </p>
              </article>
            </div>
          </section>

          {/* 3. APPLICATION & TEAM ARCHETYPES */}
          <section className="section-block" aria-labelledby="scope-title">
            <header className="section-header">
              <h2 id="scope-title" className="section-title">
                Target Ecosystems &amp; Organizational Footprints
              </h2>
              <p className="section-subtitle">
                Tier 3 is built for enterprise organizations navigating cross-border handoffs, 
                distributed development centers, and accumulated quality debt.
              </p>
            </header>

            <div className="table-wrapper">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>Organization Archetype</th>
                    <th>Structural Delivery Topology</th>
                    <th>Core Friction &amp; Breakdown Point</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-bold">US Headquarters + India GCC Hub</td>
                    <td>US Product Management and Architecture paired with offshore delivery and QA teams in Bengaluru, Hyderabad, or Pune.</td>
                    <td>Context lost in translation across time zones; tickets passed on paper while integrated user flows break in production.</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Multi-Vendor IT Delivery</td>
                    <td>Distributed vendors building separate microservices or frontend modules under tight deadlines.</td>
                    <td>Absence of end-to-end system ownership; &quot;works on my machine&quot; finger-pointing during release integration.</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Enterprises with Brittle Automation Debt</td>
                    <td>Legacy systems with massive, flaky UI-heavy test suites that run for hours and fail intermittently.</td>
                    <td>Engineers spend 30%+ of their sprint diagnosing false-positive test failures rather than building features.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. SHARED GOVERNANCE: UNBLOCKERS & MANDATORY DEMOS */}
          <section className="section-block" aria-labelledby="governance-title">
            <header className="section-header">
              <h2 id="governance-title" className="section-title">
                Shared Governance: The Technical Partner &amp; Split Demos
              </h2>
              <p className="section-subtitle">
                Transformation requires direct access and transparent communication across all time zones.
              </p>
            </header>

            <div className="grid-2-col">
              <article className="surface-card">
                <h3 className="card-heading">The Designated Technical Liaison</h3>
                <p>
                  To eliminate cross-border blockers, the organization designates the primary system author 
                  or Lead Architect as the direct technical partner.
                </p>
                <ul className="bullet-list">
                  <li>
                    <strong>SLA-Backed Unblocking:</strong> Resolution of lower-environment access, 
                    VPN configurations, database read replica permissions, and broken builds within 1 business day.
                  </li>
                  <li>
                    <strong>Zero Meeting Bureaucracy:</strong> We do not attend ceremonial daily standups 
                    or drag teams into status grooming sessions.
                  </li>
                  <li>
                    <strong>Direct Architectural Input:</strong> Regular calibration with Tech Leads 
                    on the customized testing pyramid and refactoring needs.
                  </li>
                </ul>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">Mandatory Weekly Demos (Split by Audience)</h3>
                <p>
                  We replace written status reports with live demonstrations of running software:
                </p>
                <ul className="bullet-list">
                  <li>
                    <strong>The Tech Team Demo:</strong> A live examination of the pipeline. We show how data 
                    enters through UI forms, executes across APIs, triggers backend code, and mutates database tables.
                  </li>
                  <li>
                    <strong>The Product Team Demo:</strong> A functional walkthrough for Product Managers 
                    demonstrating Check Cases, behavioral discoveries, usability observations, and feature contradictions.
                  </li>
                </ul>
              </article>
            </div>
          </section>

          {/* 5. PRICING & TRANSFORMATION ENGAGEMENT TERMS */}
          <section className="section-block" aria-labelledby="pricing-title">
            <header className="section-header">
              <h2 id="pricing-title" className="section-title">
                Enablement Scope &amp; Investment
              </h2>
            </header>

            <div className="table-wrapper">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>Engagement Bracket</th>
                    <th>Duration &amp; Format</th>
                    <th>Investment Range</th>
                    <th>Transformation Scope</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-bold">GCC Team Enablement Sprint</td>
                    <td>4–6 Weeks (Hands-on Workshops + Pair Testing)</td>
                    <td className="text-brand font-bold">$15,000 – $20,000 USD</td>
                    <td>Check Case methodology rollout, forensic DevTools/API training, testing pyramid calibration.</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Enterprise Quality Architecture Modernization</td>
                    <td>8–12 Weeks (Full Cross-Border Program)</td>
                    <td className="text-brand font-bold">$22,000 – $30,000 USD</td>
                    <td>End-to-end product mapping, automation suite pruning, lower-environment data sanctity standards.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="notice-banner mt-2">
              <strong>Global Capability Note:</strong> For US organizations operating GCCs in India, engagements 
              are billed stateside under standard US rates, bridging domestic product leadership with offshore engineering delivery.
            </div>

            <div className="action-row-center">
              <Link to="/consulting/audit-calculator" className="btn-primary">
                Determine Scope &amp; Generate Sizing Brief 🖨️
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
            {/* <PrsnUttar items={transformationFaq} /> */}
          </section>

        </main>
      </div>
    </Layout>
  );
}

export default memo(TierThreeOrgTransition);