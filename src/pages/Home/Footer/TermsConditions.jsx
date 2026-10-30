import React, { memo } from "react";
import Layout from "@components/Layout/Layout";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import "@styles/main.css";

function TermsConditions() {
  return (
    <Layout
      title="Terms of Service & Advisory Operating Terms | Product Owner in Test™"
      description="Operating conditions, Master Services Agreement standards, and intellectual property boundaries governing Product Owner in Test Society, LLC."
      keywords={[
        "Terms and Conditions",
        "Master Services Agreement",
        "IP Ownership",
        "Payment Terms",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline">
        <main className="main-body" role="main" style={{ maxWidth: "1000px", margin: "2rem auto", padding: "0 1.5rem" }}>

          {/* HEADER */}
          <section className="section-block" style={{ marginBottom: "2.5rem" }}>
            <span className="badge-tag" style={{ textTransform: "uppercase", letterSpacing: "1px", fontWeight: "700", color: "#0a8bb7", fontSize: "0.85rem" }}>
              Commercial Governance
            </span>
            <Heading
              id="terms-headline"
              heading="Terms of Service & Advisory Operating Terms"
              headingLevel="h1"
            />
            <p className="lead-text" style={{ fontSize: "1.1rem", color: "#475569", lineHeight: "1.6" }}>
              Standard operating legal terms, intellectual property boundaries, and corporate Master Services Agreement (MSA) frameworks governing engagements with Product Owner in Test Society, LLC.
            </p>
          </section>

          {/* SECTION 1: NATURE OF ADVISORY */}
          <section className="section-block" style={{ marginBottom: "2rem" }}>
            <Heading
              id="nature-of-service"
              heading="Nature of Advisory: The Non-Gatekeeper Rule"
              headingLevel="h2"
            />
            <CourseContent id="nature-content" colorClass="white">
              <p>
                Engagements conducted by Product Owner in Test Society, LLC operate under an advisory and diagnostic capacity:
              </p>
              <ul>
                <li><strong>Empirical Interpreters:</strong> The Product Owner in Test (POT) functions as an objective explorer and documenter of working software reality across UI, API, and database tiers.</li>
                <li><strong>No Release Gatekeeping:</strong> A POT is not an administrative gatekeeper, tollbooth, or release blocker. Final deployment, production promotion, and go/no-go decisions rest exclusively with the client’s internal engineering and product leadership.</li>
                <li><strong>Independent Systems Review:</strong> Advisory activities identify defect clusters, state inconsistencies, and schema discrepancies. Guarantee of zero post-release production defects is mathematically impossible in complex distributed systems; our scope guarantees rigorous empirical visibility and living functional truth.</li>
              </ul>
            </CourseContent>
            <Callout type="note" title="Operational Scope">
              Work begins strictly when working, integrated code is deployed to lower environments. Mid-sprint code churn and speculative ticket drafting prior to deployment are excluded.
            </Callout>
          </section>

          {/* SECTION 2: INTELLECTUAL PROPERTY */}
          <section className="section-block" style={{ marginBottom: "2rem" }}>
            <Heading
              id="ip-boundaries"
              heading="Intellectual Property (The Dual-IP Framework)"
              headingLevel="h2"
            />
            <CourseContent id="ip-content" colorClass="white">
              <p>
                All Master Services Agreements (MSAs) and Statements of Work (SOWs) enforce clear intellectual property boundaries separating client artifacts from proprietary methodologies:
              </p>
            </CourseContent>

            <Table
              id="ip-matrix-table"
              heading="Intellectual Property Demarcation"
              headingLevel="h3"
              colorClass="best-practices"
              headers={["Asset Category", "Ownership Entity", "License & Transfer Terms"]}
              accessors={["asset", "owner", "terms"]}
              rows={[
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
              ]}
            />
          </section>

          {/* SECTION 3: COMMERCIAL TERMS */}
          <section className="section-block" style={{ marginBottom: "2rem" }}>
            <Heading
              id="commercial-terms"
              heading="Commercial Invoicing & Payment Terms"
              headingLevel="h2"
            />
            <CourseContent id="commercial-content" colorClass="white">
              <p>
                Client engagements are executed through formal Statements of Work subject to these standard provisions:
              </p>
              <ul>
                <li><strong>Fixed-Scope Audits (Tier 1 Anveṣaṇa):</strong> Sprints require a 50% mobilization deposit upon execution prior to scheduling environment ingestion. The remaining 50% is due upon presentation of the Day-28 live executive walkthrough.</li>
                <li><strong>Ongoing Retainers (Tier 2 Anupālana):</strong> Retainers operate on monthly billing cycles payable in advance, structured under Net-15 or Net-30 payment terms depending on credit clearance.</li>
                <li><strong>Environment Disruption &amp; Pauses:</strong> Work requires unobstructed staging access. Unresolved infrastructure lockouts lasting greater than 5 business days pause delivery timelines without penalty to the advisory desk.</li>
              </ul>
            </CourseContent>
          </section>

          {/* SECTION 4: LIMITATION OF LIABILITY */}
          <section className="section-block" style={{ marginBottom: "3rem" }}>
            <Heading
              id="liability-limitation"
              heading="Limitation of Liability & Professional Indemnity"
              headingLevel="h2"
            />
            <CourseContent id="liability-content" colorClass="white">
              <p>
                To the maximum extent permitted by applicable law, the cumulative financial liability of Product Owner in Test Society, LLC for any claims arising out of an advisory engagement is limited exclusively to the total fees received under the applicable Statement of Work.
              </p>
              <p>
                Product Owner in Test Society, LLC maintains comprehensive Professional Technology Errors &amp; Omissions (E&amp;O), Commercial General Liability, and Cyber Liability insurance coverage throughout all active client contracts.
              </p>
            </CourseContent>
          </section>

        </main>
      </div>
    </Layout>
  );
}

export default memo(TermsConditions);