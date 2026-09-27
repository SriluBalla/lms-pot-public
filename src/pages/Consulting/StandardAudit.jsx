import React, { memo } from "react";
import { Link } from "react-router-dom";
import Layout from "@components/Layout/Layout";
import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Callout from "@/components/Course/Callout";
import "@styles/main.css";

function StandardAudit() {
  const intakeFaq = [
    {
      question: "Why do you require read replica or direct database access?",
      answer:
        "True product verification cannot happen strictly at the UI layer. An application might display a success toast while dropping a critical database column, miscalculating financial state, or failing silent downstream triggers. Checking the database ensures the state persisted matches the product promise.",
    },
    {
      question: "Will this disrupt our engineering team's current sprint velocity?",
      answer:
        "No. We do not participate in daily standups, pull tickets from your active sprint, or demand developer meetings. Outside of one 60-minute kick-off walkthrough with your lead architect, the POT operates completely autonomously.",
    },
    {
      question: "What is the difference between a traditional QA audit and this?",
      answer:
        "Traditional QA audits produce subjective checklists, process questionnaires, and temporary bug tickets. The POT Standard Audit delivers permanent, functional assets: a high-resolution Diagnostic Map of your system and atomic, Type-First Check Cases that your team can run or automate immediately.",
    },
    {
      question: "How does the Founding Partner Pilot work?",
      answer:
        "For our launch cohort, 3 audit slots are offered at $6,500 flat. In exchange, your leadership team commits to a 15-minute video review and permission to publish an anonymized case study on system blind spots resolved.",
    },
  ];

  return (
    <Layout
      title="Standard POT Architecture & Risk Audit | Product Owner in Test™"
      description="An independent 30-day diagnostic sprint for Seed and Series A startups to eliminate dark spots, map real system truth, and anchor release stability."
      keywords={[
        "Product Owner in Test",
        "Architecture Audit",
        "Startup QA Audit",
        "Check Cases",
        "Technical Debt",
      ]}
    >
      <div className="body__outline">
        <main className="main-body">
          {/* HERO */}
          <CourseContent
            id="audit-hero"
            heading="Know Your System As It Actually Exists"
            headingLevel="h1"
            colorClass="lite-blue"
          >
            <p className="lead-text">
              <strong>The 30-Day POT Architecture & Risk Audit:</strong> A fixed-scope,
              founder-led diagnostic sprint designed for Seed and Series A SaaS teams.
              We bypass sprint backlogs to inspect your actual software truth across
              UI, API payloads, and database layers before you scale.
            </p>

            <Callout type="info">
              <strong>Standard Investment:</strong> $7,500 Flat (or <strong>$6,500 Pilot</strong> for
              the first 3 startups in exchange for a verified case study review) •{" "}
              <strong>Timeline:</strong> 30 Days • <strong>Delivery:</strong> 15–20 Living Check Cases + Diagnostic Product Map
            </Callout>

            <div style={{ textAlign: "center", margin: "1.75rem 0 0.5rem" }}>
              <Link
                to="/consulting/audit-calculator"
                className="button"
                style={{
                  display: "inline-block",
                  padding: "0.85rem 2.25rem",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  textDecoration: "none",
                }}
              >
                Launch Self-Sizing Audit Checklist & Report 🖨️
              </Link>
            </div>
          </CourseContent>

          {/* PREREQUISITES */}
          <CourseContent
            id="audit-prerequisites"
            heading="1️⃣ What We Need From You (The Autonomous Contract)"
            headingLevel="h2"
            colorClass="course-color"
          >
            <p>
              To deliver diagnostic product truth within 30 days without slowing down your
              engineers, we operate under a strict autonomy contract. We require access—not meetings.
            </p>

            <HeroColumn
              id="prereq-columns"
              heading="Upfront Access Requirements"
              columns={[
                {
                  title: "Environment & Schema Access",
                  colorClass: "blue-c",
                  content: (
                    <ul>
                      <li>
                        <strong>Lower-Environment Access:</strong> Dedicated staging/sandbox URL
                        with administrative credentials.
                      </li>
                      <li>
                        <strong>Database Read Access:</strong> Direct read replica or sandbox DB
                        connection (PostgreSQL, MySQL, Supabase) to verify state persistence.
                      </li>
                      <li>
                        <strong>Seed/Preset Scripts:</strong> Any existing SQL dumps, fixtures,
                        or staging account reset instructions.
                      </li>
                    </ul>
                  ),
                },
                {
                  title: "Technical Specifications & Time",
                  colorClass: "green-c",
                  content: (
                    <ul>
                      <li>
                        <strong>API Contracts:</strong> OpenAPI/Swagger spec, Postman collection,
                        or cURL endpoints for core transactions.
                      </li>
                      <li>
                        <strong>One 60-Minute Walkthrough:</strong> A single kick-off discussion
                        with your Tech Lead or Architect on critical user journeys.
                      </li>
                      <li>
                        <strong>Zero Sprint Overhead:</strong> We do not join Jira standups,
                        ticket groomings, or interrupt developers.
                      </li>
                    </ul>
                  ),
                },
              ]}
            />
          </CourseContent>

          {/* DELIVERABLES */}
          <CourseContent
            id="audit-deliverables"
            heading="2️⃣ What You Receive (Day-30 Handover)"
            headingLevel="h2"
            colorClass="course-color"
          >
            <HeroColumn
              id="deliverables-columns"
              heading="Your Permanent Audit Assets"
              columns={[
                {
                  title: "1. The Diagnostic Product Map",
                  colorClass: "blue-c",
                  content: (
                    <p>
                      A structural blueprint mapping <em>Pages → Elements → Flows → Functions</em>[cite: 10].
                      Exposes all system <strong>Dark Spots</strong>—untested corners, silent failure
                      modes, and integration vulnerabilities.
                    </p>
                  ),
                },
                {
                  title: "2. 15–20 Living Check Cases",
                  colorClass: "green-c",
                  content: (
                    <p>
                      Standardized, atomic <strong>Type-First Check Cases</strong> covering your core
                      journeys[cite: 5]. Each check integrates navigation breadcrumbs with UI, API, and DB
                      assertions—immediately automatable without clarification[cite: 3, 6].
                    </p>
                  ),
                },
                {
                  title: "3. Data Sanctity & State Report",
                  colorClass: "purple-c",
                  content: (
                    <p>
                      A forensic audit of your staging test data, seed scripts, and SQL presets.
                      Eliminates the "it passed on my machine" staging drift that breaks releases.
                    </p>
                  ),
                },
                {
                  title: "4. Live Executive Readiness Demo",
                  colorClass: "blue-c",
                  content: (
                    <p>
                      A 60-minute stakeholder session where we demonstrate the system as it
                      actually behaves under load, edge cases, and unexpected inputs—giving you a clear
                      go/no-go roadmap[cite: 12].
                    </p>
                  ),
                },
              ]}
            />
          </CourseContent>

          {/* PRICING */}
          <CourseContent
            id="audit-pricing"
            heading="3️⃣ Transparent Investment & Pilot Registration"
            headingLevel="h2"
            colorClass="lite-blue"
          >
            <HeroTable
              heading="Engagement Terms"
              colorClass="lite-blue"
              headers={["Plan", "Investment", "Terms", "Deliverable Focus"]}
              accessors={["plan", "investment", "terms", "focus"]}
              rows={[
                {
                  plan: "Founding Partner Pilot (3 Slots)",
                  investment: "$6,500 Flat",
                  terms: "50% kick-off / 50% on demo",
                  focus: "Single core web app + 15 Check Cases + Verified Case Study Review",
                },
                {
                  plan: "Standard Startup Audit",
                  investment: "$7,500 Flat",
                  terms: "50% kick-off / 50% on demo",
                  focus: "Single core web app + 15–20 Check Cases + Full Diagnostic Map",
                },
                {
                  plan: "Comprehensive SaaS Audit",
                  investment: "$12,500 Flat",
                  terms: "50% kick-off / 50% on demo",
                  focus: "Web + API + Async Workflows + 30–45 Check Cases",
                },
              ]}
            />

            <div style={{ textAlign: "center", margin: "2.5rem 0" }}>
              <Link
                to="/consulting/audit-calculator"
                className="button"
                style={{
                  display: "inline-block",
                  padding: "0.85rem 2.25rem",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  textDecoration: "none",
                }}
              >
                Determine Your Scope & Print Proposal 🖨️
              </Link>
            </div>
          </CourseContent>

          {/* FAQ */}
          <CourseContent
            id="audit-faq"
            heading="Frequently Asked Questions"
            headingLevel="h2"
            colorClass="course-color"
          >
            <PrsnUttar items={intakeFaq} />
          </CourseContent>
        </main>
      </div>
    </Layout>
  );
}

export default memo(StandardAudit);