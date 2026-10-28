import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import "@styles/main.css";
import "@styles/Public/Consulting.css";

function Consulting() {
    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const bookmarks = [
        {
            id: "pot-engine",
            title: "What We Do: The 6-Step POT Engine",
            idx: "01",
        },
        {
            id: "tier-1-anveshana",
            title: "Anveṣaṇa: Product Foundational Audit & Advice",
            idx: "02",
        },
        {
            id: "tier-2-anupalana",
            title: "Anupālana: The Product Integrity Retainer",
            idx: "03",
        },
        {
            id: "fit-diagnostic",
            title: "Find Your Match: Architectural Assessment",
            idx: "04",
        },
        {
            id: "ground-rules",
            title: "Ground Rules: Observation Buffer & Zero Hoarding",
            idx: "05",
        },
        {
            id: "access-contract",
            title: "What We Need to Succeed (The Access Contract)",
            idx: "06",
        },
        {
            id: "consulting-dialogue",
            title: "Frequently Discussed Realities (PrsnUttar)",
            idx: "07",
        },
    ];

    const intakeQuestions = [
        {
            question:
                "How is bringing in a POT different from hiring an embedded QA contractor or SDET?",
            answer:
                "An embedded QA usually sits in your sprint meetings, verifies acceptance criteria on Jira cards, or debugs flaky UI scripts. A POT stays out of ceremony drag, looks at the whole product as it runs, checks whether different features conflict with each other, and builds permanent, reusable Check Cases and test data recipes your team keeps forever.",
        },
        {
            question:
                "Can a single POT really evaluate our entire platform without slowing down developer velocity?",
            answer:
                "Yes, because a POT doesn't get pulled into daily sprint ceremonies, backlog groomings, or Jira card shuffling. While developers build, the POT explores the running application across the full stack, traces data persistence, and isolates root causes down to network status codes and database columns before raising them with the tech lead.",
        },

        {
            question:
                "Are you going to act as a gatekeeper and block our team from releasing?",
            answer:
                "No. You and your engineering leadership own the ship date. The POT is here to run the system, trace payloads down to disk, and show you empirical truth during weekly live demos. You get verifiable facts so your team can make informed risk decisions.",
        },

        {
            question:
                "Why is write access to our lower-environment database required?",
            answer:
                "True testing cannot happen just through the browser UI. The POT needs to verify that whatever gets entered actually persists properly to disk, check relational integrity, and set up repeatable test datasets. That work requires direct read and write access in a dedicated staging or sandbox database.",
        },
        {
            question:
                "How does the commercial engagement work on paper?",
            answer:
                "Engagements are billed as an all-inclusive, corporate business-to-business agreement with Product Owner in Test Society, LLC. You get senior systems advisory on a single invoice without payroll taxes, benefits overhead, or recruiting fees. All commercial liability, professional technology E&O, and cyber protections are managed directly by our desk.",
        },
        {
            question:
                "Why does the POT wait for deployed builds instead of testing early during sprint development?",
            answer:
                "Because you cannot weigh a baby before it is born. Testing code on local branches that change every two hours wastes hours verifying temporary logic that gets thrown away by lunchtime. Waiting until integrated code lands in a real test environment ensures feedback is grounded in tangible software where APIs answer, tables accept writes, and complete workflows run end-to-end.",
        },

        {
            question:
                "What happens if our features or product requirements change mid-engagement?",
            answer:
                "Requirements tickets reflect human expectations, but working software shows empirical behavior. If the product team pivots a workflow or rewrites a feature, the POT doesn't debate the Jira card—we inspect the newly deployed build, map how the live software changed, and update the Check Case library so your documentation always matches runtime reality.",
        },
        {
            question:
                "Do you write automated tests in Playwright or only manual Check Cases?",
            answer:
                "Check Cases are the permanent functional blueprints of how your product operates, written in unambiguous Type-First syntax that anyone—human or runner—can execute. Automation is applied strategically to high-value, repetitive regression paths so tests don't rot into bloated, brittle suites that developers end up disabling six months later.",
        },
        {
            question:
                "How do you ensure our customer data stays protected during lower-environment testing?",
            answer:
                "The POT adheres to strict production data sanctity. We champion synthetic test datasets, structured SQL seeding recipes, and irreversible PII scrubbing protocols when database snapshots are brought into lower tiers, ensuring no real customer credentials or sensitive records are ever exposed.",
        },
        {
            question:
                "Why do you refuse to promise a fixed count of test cases or bug tickets upfront?",
            answer:
                "Because promising numbers before touching the running build is pure guesswork. During Week 1, the POT gets into your staging environment, reviews code, inspects database tables, and traces core journeys. Only after that initial observation period do we provide a grounded estimate of living Check Cases and test data wikis based on actual product shape.",
        },
        {
            question:
                "Why can't our team just read your final report instead of attending the weekly live demos?",
            answer:
                "Static reports and slide decks hide software reality behind green percentages and bullet points. During the weekly live demo, the POT executes actual workflows live—tracing inputs from the UI, through API payloads, down to exact table rows. It puts product managers, engineering leads, and stakeholders on the same page looking at real software truth.",
        },
    ];

    return (
        <Layout
            title="Consulting Overview | Product Owner in Test™"
            description="How and Why to hire a Product Owner in Test to improve your product."
            keywords={[
                "Product Owner in Test",
                "Consulting Overview",
                "Anveshana Audit",
                "Anupalana Retainer",
                "Check Cases",
                "System Truth",
            ]}
        >
            <div className="consulting-page">
                <main>

                    {/* 1. HERO HOOK */}
                    <section className="consulting-hero" aria-labelledby="consulting-overview-title">
                        <span className="consulting-hero-tag">Consulting Overview</span>
                        <span className="consulting-hero-tag">Empirical Advisory</span>
                        <span className="consulting-hero-tag">Systems Thinking</span>

                        <h1 id="consulting-overview-title" className="consulting-hero-title">
                            Consulting Overview
                        </h1>
                        <p className="consulting-lead-text">
                            <strong>How and Why to hire a Product Owner in Test to improve your product.</strong>
                        </p>
                        <p className="consulting-lead-text">
                            Tickets and acceptance criteria describe human expectations, but the running
                            software tells the real story. We step outside sprint ceremonies and backlog debates
                            to get hands-on with your running builds, APIs, and databases. We discover how your
                            application actually functions, where features collide, and what needs protection before you ship.
                        </p>

                        {/* Bookmark Index (Manifesto Layout) */}
                        <div className="consulting-bookmark-container">
                            <Callout type="info">
                                <strong>Need a primer on the framework?</strong> Learn about the core philosophy in{" "}
                                <Link to="/qa-to-pot" className="consulting-inline-link">
                                    QA vs. Product Owner in Test
                                </Link>
                                , review our{" "}
                                <Link to="/pot-intro" className="consulting-inline-link">
                                    Defining the POT Role
                                </Link>{" "}
                                course, or read our foundational{" "}
                                <Link to="/pot-manifesto" className="consulting-inline-link">
                                    POT Manifesto
                                </Link>.
                            </Callout>
                            <div className="consulting-bookmark-list">
                                {bookmarks.map((bm) => (
                                    <button
                                        key={bm.id}
                                        type="button"
                                        onClick={() => scrollToSection(bm.id)}
                                        className="consulting-bookmark-btn"
                                    >
                                        <span className="consulting-bookmark-idx">{bm.idx}</span>
                                        <span className="consulting-bookmark-text">{bm.title}</span>
                                        <span className="consulting-bookmark-arrow">&darr;</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* 2. THE 6-STEP OPERATIONAL FLOW */}
                    <section className="consulting-section" id="pot-engine" aria-labelledby="process-title">
                        <header className="consulting-section-header">
                            <span className="consulting-hero-tag">Step-by-Step Delivery</span>
                            <h2 id="process-title" className="consulting-section-title">
                                What We Actually Do
                            </h2>
                            <p className="consulting-section-subtitle">
                                A straightforward, hands-on engagement model focused on working software rather than meeting overhead.
                            </p>
                        </header>

                        <div className="consulting-grid-3">
                            <article className="consulting-card">
                                <span className="tier-badge">Step 01</span>
                                <h3 className="card-heading">Get Direct Access</h3>
                                <p className="consulting-spec-block">
                                    We onboard directly to your lower environment, code repositories, and sandbox database.
                                    No waiting around—we start as soon as running code is testable.
                                </p>
                            </article>

                            <article className="consulting-card">
                                <span className="tier-badge">Step 02</span>
                                <h3 className="card-heading">Explore the Product</h3>
                                <p className="consulting-spec-block">
                                    We walk through real user journeys without ticket blinders. We discover what happens
                                    when real workflows run across your frontend and backend services.
                                </p>
                            </article>

                            <article className="consulting-card">
                                <span className="tier-badge">Step 03</span>
                                <h3 className="card-heading">Modular System Mapping</h3>
                                <p className="consulting-spec-block">
                                    We break down the product into sovereign modules to document how it works today,
                                    highlighting undocumented behaviors, hidden flaws, and feature contradictions.
                                </p>
                            </article>

                            <article className="consulting-card">
                                <span className="tier-badge">Step 04</span>
                                <h3 className="card-heading">Inspect Code &amp; Suggest Checks</h3>
                                <p className="consulting-spec-block">
                                    We review application logic to find components and algorithms needing unit test protection,
                                    advocate for coding consistency, and suggest where things can be simplified.
                                </p>
                            </article>

                            <article className="consulting-card">
                                <span className="tier-badge">Step 05</span>
                                <h3 className="card-heading">360° Testing &amp; Data Wikis</h3>
                                <p className="consulting-spec-block">
                                    We set up clean test accounts and reusable seed data recipes, authoring living{" "}
                                    <Link to="/check-case-intro" className="consulting-inline-link">
                                        Check Cases
                                    </Link>{" "}
                                    that verify interface behavior, API contracts, and database records together.
                                </p>
                            </article>

                            <article className="consulting-card">
                                <span className="tier-badge">Step 06</span>
                                <h3 className="card-heading">Weekly Live Demos &amp; Handoff</h3>
                                <p className="consulting-spec-block">
                                    We run weekly live demos with your engineering and product leads. Every finding,
                                    dataset, and Check Case is handed over for your team to run and own permanently.
                                </p>
                            </article>
                        </div>
                    </section>

                    {/* 3. THE TWO ADVISORY TIERS */}
                    <section className="consulting-section" aria-labelledby="tiers-title">
                        <header className="consulting-section-header">
                            <span className="consulting-hero-tag">Operational Scope</span>
                            <h2 id="tiers-title" className="consulting-section-title">
                                Advisory Engagement Plans
                            </h2>
                            <p className="consulting-section-subtitle">
                                Two clear options depending on whether you need a fast diagnostic sprint or sustained product stewardship.
                            </p>
                        </header>

                        <div className="consulting-grid-2">

                            {/* TIER 1: ANVESHANA */}
                            <article className="consulting-card consulting-card--featured" id="tier-1-anveshana">
                                <div className="tier-card-meta">
                                    <span className="tier-badge">Focused Evaluation</span>
                                    <span className="tier-duration">4-Week Sprint</span>
                                </div>
                                <h3 className="tier-heading">
                                    Product Foundational Audit &amp; Advice (Anveṣaṇa)
                                </h3>
                                <p className="tier-summary">
                                    A dedicated 4-week trial sprint for a single core product. Perfect for an application
                                    gearing up for release, a system with many moving parts that has outgrown team clarity,
                                    or an engineering group that feels too close to the code to explore it objectively.
                                </p>

                                <div className="consulting-spec-block">
                                    <strong>When to Choose This:</strong>
                                    <ul className="consulting-checklist">
                                        <li>Preparing for a major release and needing independent verification.</li>
                                        <li>Many moving parts exist and nobody has verified cross-service state.</li>
                                        <li>Development is complete, but the team feels inadequate to stress the build.</li>
                                        <li>A recent launch revealed dark spots and you want to try the POT framework realistically.</li>
                                    </ul>
                                </div>

                                <div className="consulting-spec-block">
                                    <strong>What Gets Delivered:</strong>
                                    <ul className="consulting-checklist">
                                        <li>A diagnostic map showing how the product actually works today.</li>
                                        <li>Living Check Cases scoped and built after Week 1 observation.</li>
                                        <li>Reusable test data setup recipes and SQL documentation.</li>
                                        <li>Recommended unit and component checks for critical code paths.</li>
                                        <li>Weekly live demos followed by a complete Day-28 team handoff.</li>
                                    </ul>
                                </div>

                                <div className="consulting-spec-block">
                                    <strong>Unblocking Commitment:</strong>
                                    <p>
                                        Because this is an intensive 4-week sprint, any access or environment blockage
                                        is escalated urgently so exploration keeps moving.
                                    </p>
                                </div>

                                <div className="tier-pricing-box">
                                    <div className="tier-price-amount">$15,000 – $18,000 USD</div>
                                    <div className="tier-price-detail">
                                        Flat B2B investment • 50% kick-off / 50% on final demo. All overhead included.
                                    </div>
                                </div>


                            </article>

                            {/* TIER 2: ANUPALANA */}
                            <article className="consulting-card consulting-card--featured" id="tier-2-anupalana">
                                <div className="tier-card-meta">
                                    <span className="tier-badge">Systems Retainer</span>
                                    <span className="tier-duration">3–6 Month Retainer</span>
                                </div>
                                <h3 className="tier-heading">
                                    The Product Integrity Retainer (Anupālana)
                                </h3>
                                <p className="tier-summary">
                                    Ongoing whole-product stewardship for complex, multi-service platforms or teams
                                    shipping on active sprint cadences. We provide continuous exploration, protect regression
                                    boundaries, and look after data sanity without slowing developers down.
                                </p>

                                <div className="consulting-spec-block">
                                    <strong>When to Choose This:</strong>
                                    <ul className="consulting-checklist">
                                        <li>Multi-service or multi-product systems experiencing regression surprises.</li>
                                        <li>Teams shipping features quickly where nobody owns whole-product integrity.</li>
                                        <li>Complex architectures with asynchronous jobs, webhooks, or multi-tenant RBAC.</li>
                                        <li>Lower environments suffering from frequent test data drift and broken states.</li>
                                    </ul>
                                </div>

                                <div className="consulting-spec-block">
                                    <strong>Ongoing Stewardship Scope:</strong>
                                    <ul className="consulting-checklist">
                                        <li>Continuous exploratory testing of new workflows as code settles.</li>
                                        <li>Expanding and updating your living Check Case library release by release.</li>
                                        <li>Maintaining reusable test datasets and documenting clean SQL recipes.</li>
                                        <li>Collaborating with tech leads on testing pyramid balance to avoid automation bloat.</li>
                                        <li>Mandatory weekly live walkthroughs for both technical and product teams.</li>
                                    </ul>
                                </div>

                                <div className="consulting-spec-block">
                                    <strong>Unblocking Commitment:</strong>
                                    <p>
                                        With ongoing retainer engagements, if one flow or service is blocked, the POT
                                        autonomously pivots to inspect other components while unblocking takes place.
                                    </p>
                                </div>

                                <div className="tier-pricing-box">
                                    <div className="tier-price-amount">$15,000 USD / month</div>
                                    <div className="tier-price-detail">
                                        Predictable monthly billing • 3-month initial commitment. All overhead included.
                                    </div>
                                </div>

                            </article>

                        </div>
                    </section>

                    {/* 4. THE QUESTIONNAIRE BRIDGE */}
                    <section className="consulting-section" id="fit-diagnostic" aria-labelledby="diagnostic-title">
                        <div className="consulting-desk-card" style={{ textAlign: "left" }}>
                            <span className="tier-badge">Systemic Self-Assessment</span>
                            <h2 id="diagnostic-title" className="consulting-section-title" style={{ marginTop: "0.5rem" }}>
                                Not Sure Which Engagement Fits Your Architecture?
                            </h2>
                            <p className="consulting-lead-text" style={{ fontSize: "1.05rem", margin: "0.5rem 0 1rem 0" }}>
                                Modern systems fail across seams—data persistence, environment drift, API synchronization, and team silos. Take our self-paced Product Integrity Diagnostic to map your system's current maturity and receive a suggested match between <strong>Anveṣaṇa</strong> and <strong>Anupālana</strong>.
                            </p>

                            <Callout type="info">
                                <strong>Answer at Your Own Pace:</strong> None of the questions are required. Jump directly to the technical or operational areas that matter most to your team today. You can answer five questions or fifty—the diagnostic scores your selections dynamically without cognitive exhaustion.
                            </Callout>

                            <div style={{ marginTop: "1rem" }}>
                                <Callout type="note">
                                    <strong>Zero Data Retention Disclaimer:</strong> We respect the confidentiality of your architecture. We do not collect, track, or save your answers to any remote database. Your diagnostic brief exists purely in your local browser session. To save your findings, generate a printout or PDF and bring it directly to your consultation.
                                </Callout>
                            </div>

                            <div style={{ marginTop: "1.5rem" }}>
                                <Link
                                    to="/consulting/project-details"
                                    className="tier-action-button"
                                    style={{ display: "inline-block", width: "auto", padding: "0.85rem 2rem" }}
                                >
                                    Open Product Integrity Diagnostic &rarr;
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* 5. GROUND RULES & EXPECTATIONS */}
                    <section className="consulting-section" id="ground-rules" aria-labelledby="ground-rules-title">
                        <header className="consulting-section-header">
                            <span className="consulting-hero-tag">Working Principles</span>
                            <h2 id="ground-rules-title" className="consulting-section-title">
                                The Ground Rules of Engagement
                            </h2>
                            <p className="consulting-section-subtitle">
                                Clear expectations that keep our work honest, practical, and useful for your team.
                            </p>
                        </header>

                        <div className="consulting-grid-3">
                            <article className="consulting-card">
                                <h3 className="card-heading">The 1-Week Observation Buffer</h3>
                                <p className="consulting-spec-block">
                                    We never promise a fixed count of test cases or bug tickets before we see the software.
                                    Week 1 is dedicated to getting access, reviewing architecture, and observing the system.
                                    Concrete scoping numbers are provided at the end of Week 1 based on real system needs.
                                </p>
                            </article>

                            <article className="consulting-card">
                                <h3 className="card-heading">Zero Knowledge Hoarding</h3>
                                <p className="consulting-spec-block">
                                    We do not hide steps in private notebooks. Every Check Case, SQL query, test account
                                    recipe, and recorded live demo is handed over completely. Your team owns the baseline
                                    and can run or automate it anytime without us.
                                </p>
                            </article>

                            <article className="consulting-card">
                                <h3 className="card-heading">Objective Advice, Not Gatekeeping</h3>
                                <p className="consulting-spec-block">
                                    A POT is an interpreter of working software truth, not a bottleneck. We present what
                                    the system actually does across interface, API, and database layers. Final deployment
                                    and release decisions remain 100% with your leadership.
                                </p>
                            </article>
                        </div>
                    </section>

                    {/* 6. PREREQUISITES & THE ACCESS CONTRACT */}
                    <section className="consulting-section" id="access-contract" aria-labelledby="contract-title">
                        <header className="consulting-section-header">
                            <span className="consulting-hero-tag">The Autonomous Contract</span>
                            <h2 id="contract-title" className="consulting-section-title">
                                What We Need to Succeed
                            </h2>
                            <p className="consulting-section-subtitle">
                                To work quickly without pulling your developers into daily status meetings, we need access—not ceremonies.
                            </p>
                        </header>

                        <div className="consulting-grid-2">
                            <article className="consulting-card">
                                <h3 className="card-heading">Technical Access</h3>
                                <ul className="consulting-checklist">
                                    <li><strong>Dedicated Lower Environment:</strong> A stable staging or sandbox URL with admin credentials.</li>
                                    <li><strong>Database Read &amp; Write Access:</strong> Direct credentials (Postgres, MySQL, Supabase, etc.) to verify persistence and create test data.</li>
                                    <li><strong>API Contracts &amp; Code:</strong> Swagger/Postman specs and repository read access for direct logic review.</li>
                                    <li><strong>Test Data Guidance:</strong> Initial context on what data is needed and how accounts are structured.</li>
                                </ul>
                            </article>

                            <article className="consulting-card">
                                <h3 className="card-heading">Team Collaboration</h3>
                                <ul className="consulting-checklist">
                                    <li><strong>Assigned Technical Liaison:</strong> A lead developer or application author available to clear environment blockers.</li>
                                    <li><strong>Zero Sprint Overhead:</strong> We do not attend your daily Jira standups, sprint grooming, or estimation meetings.</li>
                                    <li><strong>Weekly Live Demos:</strong> Dedicated attendance from tech and product leads to review running software behavior together.</li>
                                </ul>
                            </article>
                        </div>

                        <div style={{ marginTop: "1.5rem" }}>
                            <Callout type="note">
                                <strong>Straightforward Corporate Billing:</strong> Engagements are contracted directly with{" "}
                                <strong>Product Owner in Test Society, LLC</strong> (Charlotte, NC). One all-inclusive business invoice
                                with zero payroll tax overhead, benefits administration, or agency fees. Professional E&amp;O, Commercial
                                General Liability, and Cyber coverage are held directly by our desk.
                            </Callout>
                        </div>
                    </section>

                    {/* 7. INQUIRY DIALOGUE (PRSNUTTAR) */}
                    <section className="consulting-section" id="consulting-dialogue">
                        <PrsnUttar
                            id="consulting-inquiry"
                            heading="Why you need a Product Owner in Test"
                            colorClass="prsn"
                            qaPairs={intakeQuestions}
                        />
                    </section>

                    {/* 8. DESK CONTACT (CONNECT TO CONTACT-US)
                    <section className="consulting-section" aria-labelledby="contact-desk">
                        <div className="consulting-desk-card">
                            <span className="tier-badge">Advisory Inquiries</span>
                            <h2 id="contact-desk" className="consulting-section-title" style={{ marginTop: "0.5rem" }}>
                                Ready to Discuss Your Product?
                            </h2>
                            <p className="consulting-section-subtitle" style={{ margin: "0 auto 1.5rem auto" }}>
                                Every engagement begins with an informal 45-minute architectural walkthrough to talk about
                                your current builds, environment stability, and release milestones.
                            </p>

                            <div style={{ marginTop: "1.25rem" }}>
                                <Link
                                    to="/contact-us"
                                    className="tier-action-button"
                                    style={{ display: "inline-block", width: "auto", padding: "0.85rem 2.5rem" }}
                                >
                                    Get in Touch with the Advisory Desk &rarr;
                                </Link>
                            </div>
                            <div className="desk-subline" style={{ marginTop: "1.25rem" }}>
                                Product Owner in Test Society, LLC &bull; Charlotte, NC
                            </div>
                        </div>
                    </section> */}

                </main>
            </div>
        </Layout>
    );
}

export default memo(Consulting);