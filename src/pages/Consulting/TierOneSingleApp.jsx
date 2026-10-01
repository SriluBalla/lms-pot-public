import React, { memo } from "react";
import Layout from "@components/Layout/Layout";
import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/Table";
import Callout from "@/components/Course/Callout";
import "@styles/main.css";

function TierOneSingleApp() {
  return (
    <Layout
      title="Tier 1: Product Reality & Foundation Audit (Mūla) | Product Owner in Test™"
      description="A 30-day independent exploratory audit for startups and single-application codebases to map real system truth, uncover Dark Spots, and build durable Check Cases."
      keywords={[
        "Product Owner in Test",
        "Startup Testing",
        "Architecture Audit",
        "Check Cases",
        "Unit and Component Tests",
      ]}
    >
      <div className="body__outline">
        <main className="main-body">

          {/* 1. HERO SECTION */}
          <CourseContent
            id="tier-1-hero"
            heading="Tier 1: Product Reality & Foundation Audit (Mūla)"
            headingLevel="h1"
            colorClass="lite-blue"
          >
            <p className="lead-text">
              <strong>The Software Tells the Truth.</strong> For startups and single-application 
              systems, requirements change daily and Jira tickets rarely match the code. The POT 
              does not validate paper assumptions—we get into the running software, APIs, database, 
              and source code to discover how the product actually behaves and where contradictions exist.
            </p>
          </CourseContent>

          {/* 2. THE TESTING PHILOSOPHY: HOW A POT OPERATES */}
          <HeroColumn
            heading="The POT Testing Reality: Software as the Primary Truth"
            colorClass="lite-blue"
            notes="You cannot weigh a baby before it is born. The POT tests running software, bypassing sprint overhead to discover true system behavior."
            columns={[
              {
                title: "Week 1: Autonomous Intake & Discovery",
                colorClass: "blue",
                content: (
                  <ul>
                    <li>
                      <strong>Direct Layer Access:</strong> Full access to lower environments, 
                      source code repositories, API endpoints, and direct database read connections.
                    </li>
                    <li>
                      <strong>Contextual Discovery:</strong> Deep review of code, pull requests, 
                      ticket history, and technical interviews with the primary application author.
                    </li>
                    <li>
                      <strong>Immediate Flagging:</strong> Ad-hoc, direct issue reporting to the 
                      designated technical liaison: <em>&quot;You see it, you say it.&quot;</em>
                    </li>
                  </ul>
                ),
              },
              {
                title: "Weeks 2–4: Full Product Exploration",
                colorClass: "green-c",
                content: (
                  <ul>
                    <li>
                      <strong>Beyond the AC:</strong> Acceptance criteria checking is everyone&apos;s 
                      job; the POT tests the entire product to uncover what the AC missed or contradicted.
                    </li>
                    <li>
                      <strong>Consistency Across Layers:</strong> Auditing consistency between UI inputs, 
                      backend execution, and persisted database states.
                    </li>
                    <li>
                      <strong>Bugs as a Byproduct:</strong> Defect discovery is an inevitable 
                      byproduct; the primary result is a permanent blueprint of <strong>Check Cases</strong>.
                    </li>
                  </ul>
                ),
              },
            ]}
          />

          {/* 3. 30-DAY DELIVERABLES (WHAT WE ACTUALLY PRODUCE) */}
          <CourseContent
            id="tier-1-deliverables"
            heading="The 30-Day Permanent Deliverables"
            headingLevel="h2"
            
          >
            <p>
              We do not deliver disposable pass/fail QA checklists or temporary test scripts. 
              Over the course of the 30-day audit, the POT delivers tangible architectural assets:
            </p>
            <ul>
              <li>
                <strong>Living Check Cases:</strong> Detailed functional contracts documenting 
                UI, API, and Database behavior for all core application workflows.
              </li>
              <li>
                <strong>Critical Unit Test Recommendations:</strong> Written or recommended unit 
                tests targeting critical, high-risk code snippets and business algorithms.
              </li>
              <li>
                <strong>Component &amp; UI Functional Tests:</strong> Identified test cases covering 
                crucial user journeys, boundary states, and integration points.
              </li>
              <li>
                <strong>Re-Usable Test Data &amp; DB Scripts:</strong> Documented queries and clean 
                data-generation instructions so any developer can reproduce complex system states.
              </li>
            </ul>
          </CourseContent>

          {/* 4. THE MANDATORY DEMOS & UNBLOCKING PROTOCOL */}
          <HeroColumn
            heading="Shared Governance: The Unblocker & The Demos"
            colorClass="lite-blue"
            notes="To maintain high momentum without joining daily standups, Tier 1 relies on two non-negotiable operational commitments."
            columns={[
              {
                title: "1. The Assigned Technical Liaison",
                colorClass: "blue",
                content: (
                  <>
                    <p>
                      <strong>The Primary Developer:</strong> The organization assigns the person who 
                      spent the most time writing the application codebase as the go-to technical partner.
                    </p>
                    <p>
                      <strong>The Unblock Mandate:</strong> When environment outages, database access 
                      restrictions, or critical build breakages occur, this individual is empowered 
                      to resolve blockers promptly to keep the exploratory testing flowing.
                    </p>
                  </>
                ),
              },
              {
                title: "2. The Mandatory Weekly Demos",
                colorClass: "green-c",
                content: (
                  <>
                    <p>
                      <strong>The Tech Team Demo:</strong> A live, code-level execution demonstrating 
                      how data enters the UI, traverses APIs, triggers code logic, and persists in the DB.
                    </p>
                    <p>
                      <strong>The Product Team Demo:</strong> A functional walkthrough showcasing 
                      documented Check Cases, behavioral findings, and product readiness.
                    </p>
                  </>
                ),
              },
            ]}
          />

          {/* 5. PRICING & SCOPE COMPARISON */}
          <CourseContent
            id="tier-1-pricing"
            heading="Investment & Engagement Terms"
            headingLevel="h2"
            colorClass="head-color"
          >
            <p>
              Tier 1 engagements are delivered as a fixed-scope diagnostic sprint with zero 
              hidden hourly fees.
            </p>
          </CourseContent>

          <HeroTable
            heading="Tier 1 Audit Scope & Investment"
            colorClass="lite-blue"
            headers={["Parameter", "Standard Startup Audit", "Comprehensive Single-App"]}
            accessors={["param", "standard", "comprehensive"]}
            rows={[
              {
                param: "Architecture Scope",
                standard: "Single Web Application / Monolith / Single DB",
                comprehensive: "Single App with external third-party integrations & payment APIs",
              },
              {
                param: "Investment Bracket",
                standard: "$6,500 – $8,500 USD (or ₹2,50,000 – ₹3,50,000 INR)",
                comprehensive: "$10,000 – $12,500 USD (or ₹4,00,000 – ₹5,00,000 INR)",
              },
              {
                param: "Duration",
                standard: "30 Calendar Days",
                comprehensive: "30–45 Calendar Days",
              },
              {
                param: "Weekly Rhythm",
                standard: "Mandatory weekly Tech & Product Demos",
                comprehensive: "Mandatory weekly Tech & Product Demos",
              },
              {
                param: "Payment Terms",
                standard: "50% kick-off / 50% upon final Day-30 demonstration",
                comprehensive: "50% kick-off / 50% upon final Day-30 demonstration",
              },
            ]}
          />

          {/* 6. SELF-QUALIFICATION CHECKLIST */}
          <Callout type="info" heading="Tier 1 Readiness Checklist">
            <p>Before initiating a Tier 1 Audit, ensure your organization meets these operational criteria:</p>
            <ul>
              <li>You have running, testable software deployed to a lower/staging environment.</li>
              <li>You can grant direct source code access and read access to the database.</li>
              <li>You can assign the primary author of the application as the designated technical unblocker.</li>
              <li>Your engineering team can attend the mandatory weekly deep-dive technical demo.</li>
            </ul>
          </Callout>

        </main>
      </div>
    </Layout>
  );
}

export default memo(TierOneSingleApp);