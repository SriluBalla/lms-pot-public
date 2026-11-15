import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import PrsnUttar from "@components/Course/PrsnUttar";
import "@styles/main.css";
import "@styles/Public/Home.css";

function FAQ() {
  // Category 1: Systems Stewardship, Autonomy & AI Utilization
  const operationalFaq = [
    {
      question:
        "Why does a POT work parallel to engineering instead of embedding directly inside the two-week Scrum sprint?",
      answer:
        "Embedding testers inside sprint pods forces allegiance to sprint velocity burndown quotas and ticket-closing pressure. When performance is judged on clearing cards, testers face immediate pressure to rubber-stamp broken features. Operating independently allows unhurried, whole-system exploration across UI, network payloads, and database commits without sprint bureaucracy.",
    },
    {
      question:
        "Why is testing forbidden until code reaches the Settled Threshold in a lower environment?",
      answer:
        "You cannot weigh a baby before it is born. Code churns every two hours mid-sprint; chasing local branches burns engineering time verifying fluid assumptions that will be rewritten tomorrow. Product managers and engineers are given full autonomy to build and iterate. Deep testing begins only when integrated software lands tangibly in a stable test environment.",
    },
    {
      question:
        "How should a POT use AI to review codebases and recommend checks?",
      answer:
        "Feeding raw repository branches, PR diffs, and database schemas into an LLM allows rapid architectural mapping. AI excels at highlighting unhandled edge branches, tracing complex database relationships, and recommending targeted unit or integration checks across service boundaries. This arms the POT with immediate technical literacy before touching the application.",
    },
    {
      question:
        "Can a POT use AI to generate Check Cases, and why is direct authoring preferred?",
      answer:
        "A POT is permitted to prompt AI for initial Check Case drafts, but doing so often proves slower and more tedious than direct authoring. AI models hallucinate non-existent UI locators and cannot observe runtime network boundaries or database commits. Documenting Check Cases directly while interacting with running software produces far faster, 100% accurate Type-First functional contracts.",
    },
    {
      question:
        "How does a POT uncover a 'Silent False Pass' that automated checks miss?",
      answer:
        "A Silent False Pass occurs when an interface shows a green success toast while the backend API returns a masked error or the database quietly drops the record. A POT conducts 360° inspection: validating the UI presentation, inspecting HTTP status codes and payloads in DevTools, and running direct SQL queries to confirm data landed cleanly on disk.",
    },
  ];

  // Category 2: Deliverables, Artifacts & Project Delivery
  const deliveryFaq = [
    {
      question:
        "If bug counts are not the primary goal, what is the core asset delivered by a POT?",
      answer:
        "Bugs are an inevitable byproduct of exploration, not the purpose of the role. The primary asset is the living Check Case library—permanent, environment-agnostic blueprints of software truth written in Type-First syntax. Paired with SQL seed wikis, these contracts serve as the definitive functional manual for developers, stakeholders, and automation scripts.",
    },
    {
      question:
        "What is the difference between human Testing and automated Checking?",
      answer:
        "Testing is an open-ended human empirical inquiry asking how software actually behaves under stress, edge inputs, and architectural contradictions. Checking is binary, deterministic verification of known assertions (pass/fail). Automation tools like Playwright only check; only humans test.",
    },
    {
      question:
        "How does a POT deliver and demonstrate software health without acting as a release gatekeeper?",
      answer:
        "The POT avoids holding a veto tollbooth over deployments. Delivery is achieved through bi-directional demos: a technical walkthrough showing API contracts and database records to engineers, and an end-to-end journey walkthrough to business leaders. Clear risk profiles and system contradictions are presented so the business Product Owner and Tech Lead make an informed go/no-go decision collaboratively.",
    },
    {
      question:
        "How does a POT recommend and balance automated checks across the pyramid?",
      answer:
        "Rather than scripting brittle, bloated UI checks for every line of code, the POT partners with engineering to recommend targeted unit and component checks for critical business logic and API contracts. Playwright is reserved strictly for high-value user journeys, keeping the regression harness lean, durable, and free of flaky maintenance debt.",
    },
    {
      question:
        "Why must test data be decoupled from Check Case steps into dedicated data wikis?",
      answer:
        "Hardcoding user IDs, emails, and environment URLs directly into test steps causes documentation to rot whenever environments refresh or credentials rotate. Check Cases document pure functional logic and state transitions, while reusable SQL seed queries and criteria-driven records reside in centralized data wikis for the whole team to use.",
    },
  ];

  return (
    <Layout
      title="Frequently Addressed Questions"
      description="Foundational principles, delivery mechanics, and AI practices of the Product Owner in Test framework."
      keywords={[
        "POT FAQ",
        "PrsnUttar",
        "Check Cases",
        "Software Integrity",
        "Testing vs Checking",
      ]}
    >
      <div className="homepage-container">
        <main role="main" aria-labelledby="faq-headline">
          {/* HERO HEADER */}
          <header className="home-hero-section">
            <span className="home-hero-tag">Inquiry and Verification</span>
            <h1 className="home-hero-title" id="faq-headline">
              Frequently Addressed Questions
            </h1>
            <p className="home-hero-subtitle">
              Foundational principles, delivery mechanics, and AI practices governing the Product
              Owner in Test™ framework.
            </p>
          </header>

          {/* 3-PILLAR QUICK ORIENTATION */}
          <section className="home-curriculum-section">
            <div className="home-curriculum-grid">
              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Principle 01</span>
                </div>
                <h3>Living Product Blueprints</h3>
                <p className="home-pillar-desc">
                  Ephemeral bug hunting is replaced with permanent functional truth written in
                  Type-First Check Cases and decoupled SQL seed wikis.
                </p>
              </article>

              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Principle 02</span>
                </div>
                <h3>360° Stack Verification</h3>
                <p className="home-pillar-desc">
                  While algorithms check known parameters, the POT explores system reality across
                  UI presentation, network payloads, and database commits.
                </p>
              </article>

              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Principle 03</span>
                </div>
                <h3>Settled Threshold Autonomy</h3>
                <p className="home-pillar-desc">
                  Engineers iterate freely during mid-sprint churn; deep empirical exploration
                  begins once integrated software lands cleanly in lower tiers.
                </p>
              </article>
            </div>
          </section>

          {/* CATEGORY 1: SYSTEMS STEWARDSHIP & AI */}
          <section className="home-curriculum-section">
            <PrsnUttar
              id="operational-ai-faq"
              heading="Operational Principles, Autonomy & AI Utilization"
              qaPairs={operationalFaq}
            />
          </section>

          {/* CATEGORY 2: DELIVERABLES & DEMOS */}
          <section className="home-curriculum-section">
            <PrsnUttar
              id="delivery-artifacts-faq"
              heading="Project Delivery, Demos & Artifacts"
              qaPairs={deliveryFaq}
            />
          </section>

          {/* BOTTOM ADVISORY & CONTACT BANNER */}
          <section className="home-advisory-card">
            <div className="home-advisory-copy">
              <span className="home-advisory-eyebrow">Direct Inquiry</span>
              <h2>Have a Specific Architectural or Curriculum Question?</h2>
              <p>
                Explore our advisory engagement tiers or send a direct question to our desk to
                discuss rolling out POT practices across your product team.
              </p>
            </div>
            <div className="home-advisory-actions">
              <Link to="/consulting" className="home-btn home-btn--secondary">
                Explore Consulting
              </Link>
              <div className="home-forensics-strip">
                <span>Need direct support?</span>
                <Link to="/contact-us">Contact the Advisory Desk →</Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}

export default memo(FAQ);