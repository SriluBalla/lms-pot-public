import React, { memo } from "react";
import Layout from "@components/Layout/Layout";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";
import Callout from "@components/Course/Callout";
import "@styles/main.css";

function FAQ() {
  // Category 1: Executive & Consulting Procurement
  const consultingFaq = [
    {
      question: "Why does the advisory engagement forbid test case quotas or upfront bug guarantees?",
      answer:
        "Estimating arbitrary ticket quantities before inspecting the running binaries produces fictional paperwork. During Week 1, the POT explores actual system architecture, tests environment routes, and reviews database schemas. Empirical scoping ranges for living Check Cases and seed data wikis are delivered exclusively after this observational baseline is established.",
    },
    {
      question: "How does engaging a POT differ from hiring a traditional QA contractor or SDET firm?",
      answer:
        "Traditional QA and SDETs operate within isolated sprint ceremonies, verifying narrow acceptance criteria on Jira cards or maintaining fragile UI test scripts. A POT functions parallel to sprint churn, exploring whole-system integrity across UI, APIs, and databases, eliminating feature contradictions, authoring living functional documentation, and conducting weekly 360° runtime demos.",
    },
    {
      question: "Why is direct lower-environment database access an absolute prerequisite?",
      answer:
        "Software truth resides on disk, not on browser glass. Verifying data sanity, validating foreign key constraints, setting up repeatable test fixtures, and confirming transaction commits require direct database credentials in staging or sandbox environments. A POT does not audit through locked black-box user interfaces.",
    },
    {
      question: "How is an engagement structured commercially from a procurement standpoint?",
      answer:
        "Engagements execute as a clean corporate business-to-business agreement with Product Owner in Test Society, LLC (Charlotte, NC). Organizations acquire senior systems stewardship with zero employer payroll tax withholdings, zero benefits administration, and zero headcount overhead. Technology E&O, Cyber Liability, and Commercial General Liability are maintained directly.",
    },
    {
      question: "What happens to the Check Cases and data wikis when the consulting contract ends?",
      answer:
        "Zero knowledge hoarding is an operational mandate. Upon payment completion, all custom Check Cases, seed SQL recipes, modular maps, and demo recordings belong entirely to the client. The internal engineering team is trained to maintain and execute the living baseline autonomously.",
    },
  ];

  // Category 2: Academic & Methodological Foundations
  const academyFaq = [
    {
      question: "What is the core distinction between Testing and Checking?",
      answer:
        "Checking is deterministic and binary (pass/fail). Automation only checks known parameters. Testing is open-ended exploration, empirical inquiry, and discovering unknown system behavior. Only human practitioners test; algorithms check.",
    },
    {
      question: "What is a Check Case and why not call it a Test Case?",
      answer:
        "Traditional test cases are disposable, prose-heavy tickets that rot in Jira once sprints close. Check Cases are structured, type-first functional contracts that document running system reality across navigation, actions, decoupled data, and observable multi-tier results.",
    },
    {
      question: "What is the Settled Threshold rule?",
      answer:
        "You cannot weigh a baby before it is born. Functional verification begins only when integrated code is deployed and functioning in an accessible lower environment. Verifying fluctuating code mid-sprint is a waste of engineering resources.",
    },
    {
      question: "What is the 'Blind Pass' phenomenon?",
      answer:
        "A system failure mode where a web form displays an optimistic green success alert, but the network request silently drops or the database transaction fails to commit. A POT validates all three layers before certifying an outcome.",
    },
  ];

  return (
    <Layout
      title="Frequently Addressed Inquiries | Product Owner in Test™"
      description="Procurement guidelines, advisory prerequisites, and foundational engineering principles of the Product Owner in Test framework."
      keywords={[
        "POT FAQ",
        "PrsnUttar",
        "Quality Advisory",
        "Check Cases",
        "Software Integrity",
      ]}
    >
      <div className="body__outline">
        <main className="main-body" role="main" style={{ maxWidth: "1000px", margin: "2rem auto", padding: "0 1.5rem" }}>
          
          {/* HEADER */}
          <section className="section-block" style={{ marginBottom: "2.5rem" }}>
            <span className="badge-tag" style={{ textTransform: "uppercase", letterSpacing: "1px", fontWeight: "700", color: "#0a8bb7", fontSize: "0.85rem" }}>
              Inquiry &amp; Verification
            </span>
            <Heading
              id="faq-headline"
              heading="Frequently Addressed Operational Inquiries"
              headingLevel="h1"
            />
            <p className="lead-text" style={{ fontSize: "1.1rem", color: "#475569", lineHeight: "1.6" }}>
              Pragmatic explanations addressing corporate procurement prerequisites, operational boundaries, and the foundational principles of Product Ownership in Testing.
            </p>
          </section>

          {/* CATEGORY 1: CONSULTING & PROCUREMENT */}
          <section className="section-block" style={{ marginBottom: "3rem" }}>
            <PrsnUttar
              id="consulting-procurement-faq"
              heading="Corporate Advisory & Procurement Inquiries"
              headingLevel="h2"
              colorClass="prsn"
              qaPairs={consultingFaq}
            />
          </section>

          {/* CALLOUT TRANSITION */}
          <div style={{ margin: "2.5rem 0" }}>
            <Callout type="tip" title="Autonomous Systems Stewardship">
              Engagements avoid sprint overhead and administrative ceremonies to focus directly on working binaries, database state, and production release readiness.
            </Callout>
          </div>

          {/* CATEGORY 2: THE ACADEMY & METHODOLOGY */}
          <section className="section-block" style={{ marginBottom: "3rem" }}>
            <PrsnUttar
              id="academy-principles-faq"
              heading="Methodological & Framework Inquiries"
              headingLevel="h2"
              colorClass="best-practices"
              qaPairs={academyFaq}
            />
          </section>

        </main>
      </div>
    </Layout>
  );
}

export default memo(FAQ);