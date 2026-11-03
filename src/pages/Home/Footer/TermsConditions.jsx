import React, { memo } from "react";
import Layout from "@components/Layout/Layout";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import "@styles/main.css";

function TermsConditions() {
  const boundaryColumns = [
    {
      title: "Advisory & Empirical Review",
      colorClass: "teal-c",
      content: (
        <ul>
          <li><strong>Empirical Interpreters:</strong> The Product Owner in Test (POT) functions as an objective explorer and documenter of working software reality across UI, API, and database tiers.</li>
          <li><strong>Dual-Track Demonstrations:</strong> Findings are presented live across technical data flows and commercial user journeys to ensure total visibility.</li>
          <li><strong>Deterministic Evidence:</strong> Discrepancies and defect clusters are verified with full-stack telemetry (network cURL, SQL state, and exact reproduction steps).</li>
        </ul>
      ),
    },
    {
      title: "Commercial Operational Boundaries",
      colorClass: "rose-c",
      content: (
        <ul>
          <li><strong>No Release Gatekeeping:</strong> A POT is not an administrative tollbooth, gatekeeper, or release blocker. Final deployment authority rests exclusively with the client.</li>
          <li><strong>Zero Zero-Defect Guarantees:</strong> Guaranteeing zero post-release defects in distributed systems is mathematically impossible; our scope guarantees rigorous empirical visibility.</li>
          <li><strong>The Settled Threshold:</strong> Work begins strictly when working, integrated code is deployed to lower environments. Mid-sprint code churn is excluded.</li>
        </ul>
      ),
    },
  ];

  const ipTableHeaders = ["Asset Category", "Ownership Entity", "License & Transfer Terms"];
  const ipTableAccessors = ["asset", "owner", "terms"];
  const ipTableRows = [
    {
      asset: "Client Deliverables (Custom Check Cases, Data Wikis, System Maps)",
      owner: "The Client",
      terms: "Full proprietary ownership transfers completely to the client upon receipt of full payment under the relevant SOW.",
    },
    {
      asset: "Methodology & Frameworks (Type-First Syntax, Core Four, POT Curriculum)",
      owner: "Product Owner in Test Society, LLC",
      terms: "Remains the exclusive property of Product Owner in Test Society, LLC. Client receives a perpetual, non-exclusive internal operating license.",
    },
    {
      asset: "Pre-existing Tooling, Reusable SQL Recipes & Inspection Scripts",
      owner: "Product Owner in Test Society, LLC",
      terms: "Licensed perpetually to the client for internal maintenance and system interrogation.",
    },
  ];

  const commercialInquiries = [
    {
      question: "Why is release veto power or gatekeeping explicitly excluded from the terms of service?",
      answer: "Gatekeeping establishes an adversarial relationship and converts the testing desk into a scapegoat for business release pressures. The POT provides clear, unvarnished empirical visibility via live demos and Check Cases; go/no-go deployment decisions remain the sole operational prerogative of client leadership.",
    },
    {
      question: "Who retains ownership of the custom Check Cases and test data wikis authored during an engagement?",
      answer: "Under our Dual-IP framework, zero knowledge hoarding is permitted. All bespoke Check Cases, test seed queries, system maps, and video walkthroughs authored for the client codebase transfer completely to client ownership upon payment completion.",
    },
    {
      question: "How are project timeline pauses handled if staging environment access is disrupted?",
      answer: "Autonomous exploration requires accessible lower environments. If access tokens expire, sandbox environments fail, or infrastructure lockouts persist beyond five consecutive business days, delivery milestones pause automatically without contractual penalty to the advisory desk.",
    },
  ];

  return (
    <Layout
      title="Terms of Service"
      heading="Terms of Service"
      description="Operating conditions, Master Services Agreement standards, and intellectual property boundaries governing Product Owner in Test Society, LLC."
      keywords={[
        "Terms and Conditions",
        "Master Services Agreement",
        "IP Ownership",
        "Payment Terms",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline" id="terms-conditions-page">
        <main className="main-body" role="main" aria-labelledby="terms-headline">
          
          <Heading
            id="terms-headline"
            heading="Terms of Service"
            headingLevel="h1"
          />

          {/* SECTION 1: NATURE OF ADVISORY */}
          <CourseContent
            id="nature-of-service"
            heading="Nature of Advisory: The Non-Gatekeeper Rule"
            headingLevel="h2"
            colorClass="lite-blue-r"
          >
            <p>
              Engagements conducted by Product Owner in Test Society, LLC operate in an independent advisory and diagnostic capacity. The Product Owner in Test acts as an objective interpreter of working software reality rather than a release bottleneck.
            </p>
            <p>
              Software systems evolve continuously across distributed network seams and database schemas. While the advisory desk delivers comprehensive functional truth, deployment authorization and product risk acceptance remain the sole responsibility of the client's internal leadership.
            </p>
          </CourseContent>

          <Columns
            id="advisory-boundaries-columns"
            heading="Operational Demarcation: Advisory Authority"
            headingLevel="h3"
            colorClass="lite-blue"
            columns={boundaryColumns}
          />

          <Callout type="tip">
            <strong>The Settled Threshold Standard:</strong> Advisory evaluation begins strictly after working, integrated software is deployed to accessible lower environments. Mid-sprint code churn and speculative ticket drafting prior to deployment are excluded from scope.
          </Callout>

          {/* SECTION 2: INTELLECTUAL PROPERTY */}
          <CourseContent
            id="ip-boundaries"
            heading="Intellectual Property Demarcation (Dual-IP Framework)"
            headingLevel="h2"
            colorClass="blue"
          >
            <p>
              All Master Services Agreements (MSAs) and Statements of Work (SOWs) enforce clear intellectual property boundaries separating bespoke client deliverables from proprietary methodology assets.
            </p>
          </CourseContent>

          <Table
            id="ip-matrix-table"
            heading="Dual-IP Demarcation Matrix"
            headingLevel="h3"
            colorClass="lite-blue-r"
            headers={ipTableHeaders}
            accessors={ipTableAccessors}
            rows={ipTableRows}
          />

          {/* SECTION 3: COMMERCIAL TERMS */}
          <CourseContent
            id="commercial-terms"
            heading="Commercial Invoicing & Payment Terms"
            headingLevel="h2"
            colorClass="lite-blue-r"
          >
            <p>
              Client engagements execute through formal Statements of Work under corporate B2B terms:
            </p>
            <ul>
              <li><strong>Fixed-Scope Audits (Tier 1 Anveṣaṇa):</strong> Diagnostic sprints require a 50% mobilization deposit upon execution prior to scheduling environment ingestion. The remaining 50% is due upon presentation of the Day-28 live executive walkthrough.</li>
              <li><strong>Ongoing Retainers (Tier 2 Anupālana):</strong> Systems stewardship retainers operate on monthly billing cycles payable in advance, structured under Net-15 or Net-30 payment terms depending on credit clearance.</li>
              <li><strong>Environment Disruption &amp; Pauses:</strong> Product exploration requires unobstructed staging access. Unresolved infrastructure lockouts lasting greater than 5 business days pause delivery timelines without penalty to the advisory desk.</li>
            </ul>
          </CourseContent>

          {/* SECTION 4: LIMITATION OF LIABILITY */}
          <CourseContent
            id="liability-limitation"
            heading="Limitation of Liability & Professional Indemnity"
            headingLevel="h2"
            colorClass="blue"
          >
            <p>
              To the maximum extent permitted by applicable law, the cumulative financial liability of Product Owner in Test Society, LLC for any claims arising out of an advisory engagement is limited exclusively to the total fees received under the applicable Statement of Work.
            </p>
            <p>
              Product Owner in Test Society, LLC maintains comprehensive Professional Technology Errors &amp; Omissions (E&amp;O), Commercial General Liability, and Cyber Liability insurance coverage throughout all active client contracts.
            </p>
          </CourseContent>

          {/* SECTION 5: INQUIRIES */}
          <PrsnUttar
            id="terms-inquiry"
            heading="Commercial & Governance Inquiries"
            qaPairs={commercialInquiries}
          />

          {/* SECTION 6: CORPORATE ENTITY COORDINATES */}
          <CourseContent
            id="terms-entity-content"
            heading="Corporate Entity Coordinates"
            headingLevel="h2"
            colorClass="lite-blue-r"
          >
            <p>
              Official notices, statements of work, and contract compliance documents are governed under the laws of the State of North Carolina:
            </p>
            <p>
              <strong>Product Owner in Test Society, LLC</strong><br />
              Attn: Legal &amp; Commercial Contracts Desk<br />
              Charlotte, North Carolina, United States
            </p>
          </CourseContent>

        </main>
      </div>
    </Layout>
  );
}

export default memo(TermsConditions);