import React, { memo } from "react";
import Layout from "@components/Layout/Layout";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import "@styles/main.css";

function PrivacyPolicy() {
  return (
    <Layout
      title="Privacy Policy & Data Sanctity Protocols | Product Owner in Test™"
      description="Operational privacy standards, zero-retention architecture, and sandbox data hygiene protocols governing Product Owner in Test Society, LLC advisory engagements."
      keywords={[
        "Privacy Policy",
        "Data Sanctity",
        "Zero Retention",
        "PII Scrubbing",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline">
        <main className="main-body" role="main" style={{ maxWidth: "1000px", margin: "2rem auto", padding: "0 1.5rem" }}>
          
          {/* HEADER */}
          <section className="section-block" style={{ marginBottom: "2.5rem" }}>
            <span className="badge-tag" style={{ textTransform: "uppercase", letterSpacing: "1px", fontWeight: "700", color: "#0a8bb7", fontSize: "0.85rem" }}>
              Enterprise Data Governance
            </span>
            <Heading
              id="privacy-headline"
              heading="Privacy Policy & Data Sanctity Protocols"
              headingLevel="h1"
            />
            <p className="lead-text" style={{ fontSize: "1.1rem", color: "#475569", lineHeight: "1.6" }}>
              Operational standards governing data handling, infrastructure isolation, and the complete non-retention of client systems data by Product Owner in Test Society, LLC.
            </p>
          </section>

          {/* SECTION 1: CORE OPERATING PREMISE */}
          <section className="section-block" style={{ marginBottom: "2rem" }}>
            <Heading
              id="zero-retention-premise"
              heading="The Zero-Retention Architecture"
              headingLevel="h2"
            />
            <CourseContent id="zero-retention-content" colorClass="white">
              <p>
                Product integrity exploration requires direct observation of runtime binaries, lower-environment staging databases, and API network payloads. Product Owner in Test Society, LLC enforces an uncompromising zero-retention posture across all diagnostic audits and advisory retainers:
              </p>
              <ul>
                <li><strong>Volatile In-Memory Auditing:</strong> System analysis, log examination, and state evaluation occur strictly inside memory within client-authorized lower environments (staging, sandbox, or development).</li>
                <li><strong>No External Data Export:</strong> Client records, database dumps, schemas, and payload bodies are never extracted, duplicated, or persisted onto physical external media or non-client cloud storage.</li>
                <li><strong>Immediate Credential Revocation:</strong> Upon the conclusion of an audit sprint or advisory retainer, all access tokens, SSH credentials, and sandbox database logins are immediately destroyed.</li>
              </ul>
            </CourseContent>
            <Callout type="tip" title="Ephemeral State Exploration">
              All diagnostic exploration is designed to execute against synthetic fixtures and scrubbed environments. Raw production data is neither required nor accepted.
            </Callout>
          </section>

          {/* SECTION 2: PII PROTOCOL */}
          <section className="section-block" style={{ marginBottom: "2rem" }}>
            <Heading
              id="pii-sanctity"
              heading="Production Personally Identifiable Information (PII) Prohibition"
              headingLevel="h2"
            />
            <CourseContent id="pii-content" colorClass="white">
              <p>
                Engagements maintain strict adherence to enterprise security and regulatory statutes (including SOC 2, HIPAA, and GDPR). Under no circumstance does the advisory desk accept access to unmasked, plain-text production Personally Identifiable Information:
              </p>
            </CourseContent>

            <Table
              id="data-handling-matrix"
              heading="Data Classification & Ingestion Boundaries"
              headingLevel="h3"
              colorClass="course-color"
              headers={["Data Classification", "Environment Tier", "Access Status", "Mandatory Operating Procedure"]}
              accessors={["classification", "tier", "status", "procedure"]}
              rows={[
                {
                  classification: "Synthetic / Seed Data",
                  tier: "Staging / Sandbox",
                  status: "Permitted",
                  procedure: "Direct query and state mutation via pre-vetted SQL scripts and UI flows.",
                },
                {
                  classification: "Masked / Pseudonymized Records",
                  tier: "UAT / Pre-Prod",
                  status: "Permitted",
                  procedure: "Relational foreign-key and transaction verification under salt hashes.",
                },
                {
                  classification: "Live Customer PII / Financial Data",
                  tier: "Production",
                  status: "Strictly Prohibited",
                  procedure: "Access denied. Client must scrub or sanitize prior to granting lower-tier credentials.",
                },
              ]}
            />
          </section>

          {/* SECTION 3: PORTAL VISITOR PRIVACY */}
          <section className="section-block" style={{ marginBottom: "2rem" }}>
            <Heading
              id="portal-privacy"
              heading="Portal Visitor & Learner Telemetry"
              headingLevel="h2"
            />
            <CourseContent id="portal-privacy-content" colorClass="white">
              <p>
                The public academy portal operates as an open-access engineering resource:
              </p>
              <ul>
                <li><strong>Zero Behavioral Tracking:</strong> The portal does not deploy invasive cross-site marketing trackers, behavioral pixels, or advertising beacons.</li>
                <li><strong>Local Browser State:</strong> Practice quizzes, assessment answers, and interactive diagnostic checks execute and persist exclusively inside browser LocalStorage and SessionStorage. Telemetry is not sent to remote servers.</li>
                <li><strong>Dedicated Contact Communication:</strong> Direct intake inquiries transmitted to <code>advisory@productownerintest.com</code> are utilized solely to coordinate engagement discovery and execute contractual statements of work. Data is never brokered or sold.</li>
              </ul>
            </CourseContent>
          </section>

          {/* SECTION 4: INQUIRIES */}
          <section className="section-block" style={{ marginBottom: "3rem" }}>
            <Heading
              id="privacy-contact"
              heading="Governance Officer Coordinates"
              headingLevel="h2"
            />
            <CourseContent id="privacy-officer-content" colorClass="white">
              <p>
                Formal inquiries regarding data sanctity, enterprise security documentation, or nondisclosure execution are directed to:
              </p>
              <div style={{ background: "#f8fafc", padding: "1.25rem", borderRadius: "6px", border: "1px solid #e2e8f0", marginTop: "1rem" }}>
                <strong>Product Owner in Test Society, LLC</strong><br />
                Attn: Security &amp; Data Governance Desk<br />
                Charlotte, North Carolina, United States<br />
                Email: <code>advisory@productownerintest.com</code>
              </div>
            </CourseContent>
          </section>

        </main>
      </div>
    </Layout>
  );
}

export default memo(PrivacyPolicy);