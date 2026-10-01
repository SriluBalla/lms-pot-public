import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import "@styles/main.css";

function ConsultingOverview() {
  return (
    <Layout
      title="Consulting Models & Systems Architecture | Product Owner in Test™"
      description="An architectural breakdown of software topologies, project challenges, and product integrity across our three consulting tiers."
      keywords={[
        "Product Owner in Test",
        "Systems Architecture",
        "Software Topologies",
        "Dark Spot Discovery",
        "Product Integrity",
        "GCC Enablement",
      ]}
    >
      <div className="page-shell">
        <main className="main-content">

          {/* 1. STRUCTURAL OPENING */}
          <section className="hero-block" aria-labelledby="overview-title">
            <span className="badge-tag">Architectural Taxonomy • Systems Thinking</span>
            <h1 id="overview-title" className="hero-headline">
              Software Does Not Fail in Tickets. It Fails at the Seams.
            </h1>
            <p className="lead-text max-w-prose">
              In conventional development environments, quality assurance is reduced to isolated, 
              sprint-level ticket validation. A feature card moves across a Jira board, a scripted 
              assertion returns green, and the build is declared production-ready. Yet critical systems 
              continue to break at release. True testing is not pass/fail script verification; it is the 
              investigation of how an integrated system behaves, degrades, mutates data, and scales 
              under actual operating conditions.
            </p>
          </section>

          {/* 2. THE THREE ENGAGEMENT PROFILES */}
          <section className="section-block" aria-labelledby="tiers-overview-title">
            <header className="section-header">
              <h2 id="tiers-overview-title" className="section-title">
                Three Operational Tiers
              </h2>
              <p className="section-subtitle">
                Software challenges mutate as systems expand. We structure our advisory engagements 
                around the precise architectural surface area and organizational mechanics of your product.
              </p>
            </header>

            <div className="grid-3-col">
              
              {/* TIER 1 */}
              <article className="surface-card">
                <span className="tier-label">Tier 1</span>
                <h3 className="card-heading">Single Applications &amp; Startups</h3>
                <p className="card-desc">
                  Focused diagnostic evaluation for single-app codebases, unified backends, and early-stage 
                  SaaS products entering market launch or major scale.
                </p>
                <div className="spec-subblock">
                  <strong>Architectural Scope:</strong>
                  <p>Monoliths, single SPA/SSR frontends, unified REST/GraphQL APIs, single relational databases.</p>
                </div>
                <div className="spec-subblock">
                  <strong>Primary Structural Risk:</strong>
                  <p>Invisible scope, staging data drift, lack of baseline documentation, and single-point transaction failures.</p>
                </div>
                <div className="card-action">
                  <Link to="/consulting/tier-1" className="link-arrow">
                    Examine Tier 1 Deep-Dive &rarr;
                  </Link>
                </div>
              </article>

              {/* TIER 2 */}
              <article className="surface-card">
                <span className="tier-label">Tier 2</span>
                <h3 className="card-heading">Multi-System Retainers</h3>
                <p className="card-desc">
                  Ongoing product logic stewardship and quality architecture for expanding systems 
                  with active sprint cadences and interconnected services.
                </p>
                <div className="spec-subblock">
                  <strong>Architectural Scope:</strong>
                  <p>Microservices, asynchronous task queues, third-party payment/webhook gateways, multi-tenant RBAC.</p>
                </div>
                <div className="spec-subblock">
                  <strong>Primary Structural Risk:</strong>
                  <p>Regression cascades across service boundaries, ambiguous Acceptance Criteria, and unverified data persistence.</p>
                </div>
                <div className="card-action">
                  <Link to="/consulting/tier-2" className="link-arrow">
                    Examine Tier 2 Deep-Dive &rarr;
                  </Link>
                </div>
              </article>

              {/* TIER 3 */}
              <article className="surface-card">
                <span className="tier-label">Tier 3</span>
                <h3 className="card-heading">Distributed &amp; Offshore GCCs</h3>
                <p className="card-desc">
                  Practice transformation and capability enablement for global delivery organizations 
                  bridging onshore product leadership with offshore engineering centers.
                </p>
                <div className="spec-subblock">
                  <strong>Architectural Scope:</strong>
                  <p>Enterprise service meshes, distributed data pipelines, multi-region cloud infrastructures, legacy-modern hybrid systems.</p>
                </div>
                <div className="spec-subblock">
                  <strong>Primary Structural Risk:</strong>
                  <p>The "Ticket-Checking Trap," communication latency across time zones, brittle automation debt, and disconnected quality metrics.</p>
                </div>
                <div className="card-action">
                  <Link to="/consulting/tier-3" className="link-arrow">
                    Examine Tier 3 Deep-Dive &rarr;
                  </Link>
                </div>
              </article>

            </div>
          </section>

          {/* 3. SOFTWARE ARCHITECTURAL TAXONOMY & PRODUCT CHALLENGES */}
          <section className="section-block" aria-labelledby="archetypes-title">
            <header className="section-header">
              <h2 id="archetypes-title" className="section-title">
                Software Topologies &amp; Engineering Realities
              </h2>
              <p className="section-subtitle">
                Product integrity is bounded by how an application is assembled. Every architecture 
                exposes distinct failure surfaces that unit tests and scripted manual checks overlook.
              </p>
            </header>

            <div className="table-wrapper">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>Topology Type</th>
                    <th>Structural Anatomy</th>
                    <th>Core Project &amp; Product Challenges</th>
                    <th>Where Failure Hides</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-bold">Monolithic &amp; Unified SaaS</td>
                    <td>Single codebase, shared in-memory runtime, unified relational database (Postgres/MySQL).</td>
                    <td>Rapid feature accumulation leads to tightly coupled internal dependencies and unmapped side effects.</td>
                    <td>Hidden database triggers, cascading state mutations across unrelated pages, schema alterations breaking older flows.</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Decoupled Microservice Mesh</td>
                    <td>Multiple containerized services communicating over REST, gRPC, or message brokers (Kafka/RabbitMQ).</td>
                    <td>Independent deployment pipelines mean contracts evolve asynchronously without unified end-to-end verification.</td>
                    <td>Silent webhook retries, eventual consistency lags, dropped payloads between intermediate worker queues, orphan database rows.</td>
                  </tr>
                  <tr>
                    <td className="font-bold">Distributed Multi-Tenant Enterprise</td>
                    <td>Federated identity (SSO/SAML), isolated tenant partition schemas, extensive legacy integrations.</td>
                    <td>Complex permission matrices, cross-border development handoffs, disparate institutional knowledge silos.</td>
                    <td>Permission leakage across tenant workspaces, localization truncation, timeout handling on third-party carrier connections.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. ANATOMY OF SYSTEM FAILURE & HISTORICAL PRECEDENTS */}
          <section className="section-block" aria-labelledby="failure-anatomy-title">
            <header className="section-header">
              <h2 id="failure-anatomy-title" className="section-title">
                The Layers of Systemic Risk
              </h2>
              <p className="section-subtitle">
                Software verification requires inspecting all four operational tiers simultaneously. 
                Focusing exclusively on the UI creates a dangerous illusion of health.
              </p>
            </header>

            <div className="grid-2-col">
              <article className="surface-card">
                <h3 className="card-heading">1. Presentation &amp; Hydration Layer</h3>
                <p>
                  Browser caching, asynchronous state stores (Redux, Zustand), and responsive CSS execution 
                  can mask catastrophic backend failures. A form may display a green confirmation toast 
                  despite the underlying network request timing out or returning an unhandled error state.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">2. API &amp; Payload Contracts</h3>
                <p>
                  Endpoints frequently accept malformed data or return misleading status codes (such as a 
                  <code>200 OK</code> enclosing a partial system failure). Without schema assertion and contract 
                  governance, breaking changes propagate silently into production.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">3. State Persistence &amp; Database Sanctity</h3>
                <p>
                  The true measure of a transaction is what commits to disk. Dropped columns, non-enforced 
                  foreign-key constraints, race conditions in concurrent writes, and unsafe staging data 
                  practices degrade system reliability over time.
                </p>
              </article>

              <article className="surface-card">
                <h3 className="card-heading">4. Asynchronous &amp; Third-Party Services</h3>
                <p>
                  Modern applications delegate critical business logic to payment providers, identity systems, 
                  and SMS/email gateways. When these services degrade or alter response structures, internal 
                  retry mechanisms can trigger duplicate billing, infinite loops, or resource starvation.
                </p>
              </article>
            </div>

            {/* CASE STUDIES OF SYSTEMIC FAILURE */}
            <div className="spec-callout-banner">
              <h4 className="spec-callout-title">The Cost of Verifying Assumptions Instead of Reality</h4>
              <p className="spec-callout-desc">
                Catastrophic software failures throughout industry history highlight the peril of checking isolated requirements rather than inspecting holistic integration:
              </p>
              <ul className="bullet-list">
                <li>
                  <strong>CrowdStrike (2024):</strong> Valid code executed invalid configuration data because integration gates relied on unit validation rather than deep runtime state verification.
                </li>
                <li>
                  <strong>NASA Mars Polar Lander (1999):</strong> Multiple subsystems operated correctly in isolation, but false touchdown signals generated by deploying legs went unhandled by system software.
                </li>
                <li>
                  <strong>Tesla CyberTruck Armor Glass (2019):</strong> Base impacts verified the material, but prior door impacts compromised structural integrity before the public demonstration.
                </li>
              </ul>
            </div>
          </section>

          {/* 5. PREREQUISITES, UNBLOCKING PROTOCOL & DEMO SLA */}
          <section className="section-block" aria-labelledby="governance-title">
            <header className="section-header">
              <h2 id="governance-title" className="section-title">
                The Operational Contract for Deep Verification
              </h2>
              <p className="section-subtitle">
                To evaluate an application without slowing down ongoing development, our advisory 
                operates under explicit autonomy protocols and non-negotiable operational commitments.
              </p>
            </header>

            <div className="grid-2-col">
              
              {/* UNBLOCKING PROTOCOL */}
              <article className="surface-card">
                <h3 className="card-heading">The Dedicated Unblocking Protocol</h3>
                <p>
                  Autonomous testing requires unimpeded exploration. In every engagement model, the client 
                  organization designates a specific, authorized <strong>Primary Technical Liaison</strong> 
                  (Lead Architect, Engineering Manager, or Technical Founder).
                </p>
                <ul className="bullet-list">
                  <li>
                    <strong>Designated Authority:</strong> A single point of contact with administrative rights to provision credentials, resolve environment outages, and clarify system intent.
                  </li>
                  <li>
                    <strong>SLA-Backed Momentum:</strong> When an environmental blocker, invalid schema state, or broken build halts investigation, the liaison acknowledges and unblocks within agreed timeframes.
                  </li>
                  <li>
                    <strong>Zero Standup Overhead:</strong> We do not join daily Jira ceremonies, groom sprint backlogs, or pull engineers into status meetings.
                  </li>
                </ul>
              </article>

              {/* MANDATORY LIVE DEMO SLA */}
              <article className="surface-card">
                <h3 className="card-heading">The Mandatory Weekly Live Product Demo</h3>
                <p>
                  Status reports and executive summaries hide software reality. Every engagement incorporates 
                  a <strong>Mandatory Weekly Live Demo</strong> conducted directly on running environments.
                </p>
                <ul className="bullet-list">
                  <li>
                    <strong>Live Execution:</strong> The Product Owner in Test executes critical journeys live before engineering leads and product decision-makers.
                  </li>
                  <li>
                    <strong>Inspection Across Layers:</strong> Every action is demonstrated alongside network requests, server logs, and resulting database mutations.
                  </li>
                  <li>
                    <strong>Real Product Health:</strong> The demo forces total alignment across product, design, and engineering—eliminating subjective debates about ticket status.
                  </li>
                </ul>
              </article>

            </div>

            {/* DIRECT ACCESS CONTRACT */}
            <div className="surface-card mt-2">
              <h3 className="card-heading">Upfront Technical Inputs Required</h3>
              <p>
                Independent verification cannot operate through a locked black-box UI. We require direct access to the layers where software truth resides:
              </p>
              <div className="grid-3-col mt-1">
                <div>
                  <strong>1. Lower Environment</strong>
                  <p className="text-small">Dedicated staging/sandbox environment running active builds with admin credentials.</p>
                </div>
                <div>
                  <strong>2. Database Read Write Access</strong>
                  <p className="text-small">Read, write and manioulate replica or direct sandbox connection (PostgreSQL, MySQL, Supabase) to verify data persistence.</p>
                </div>
                <div>
                  <strong>3. API Contracts &amp; Code</strong>
                  <p className="text-small">OpenAPI/Swagger specs, Postman collections, and repository read access for direct logic inspection.</p>
                </div>
              </div>
            </div>

          </section>

        </main>
      </div>
    </Layout>
  );
}

export default memo(ConsultingOverview);