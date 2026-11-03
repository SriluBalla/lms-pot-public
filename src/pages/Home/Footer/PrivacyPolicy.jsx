import React, { memo } from "react";
import Layout from "@components/Layout/Layout";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import "@styles/main.css";

function PrivacyPolicy() {
  const contrastPanels = [
    {
      title: "Industry Vulnerability: Production Dumps",
      colorClass: "rose",
      content: (
        <ul>
          <li>Cloning raw production SQL databases into staging tiers for testing.</li>
          <li>Exposing plain-text credentials, user emails, and financial tokens.</li>
          <li>Treating internal employee databases as disposable company property.</li>
          <li>Relying on informal promises to avoid triggering live customer webhooks.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Production Data Sanctity",
      colorClass: "teal",
      content: (
        <ul>
          <li>Customer production data is forbidden in lower environments without explicit client request.</li>
          <li>Automated, irreversible data scrubbers execute before data crosses network boundaries.</li>
          <li>Employee records receive identical legal privacy protection to external clients.</li>
          <li>Repeatable states are constructed using synthetic seed fixtures and SQL factories.</li>
        </ul>
      ),
    },
  ];

  const privacyInquiries = [
    {
      question: "Why does the advisory desk refuse access to live production databases during audits?",
      answer:
        "Production databases contain live customer PII, unmasked credentials, and active financial records. Testing against production creates unnecessary enterprise liability and risks accidental data mutation. System truth is verified by running scrubbed replicas or synthetic test seeds in dedicated lower environments.",
    },
    {
      question: "How does the POT explore edge cases without accessing raw customer records?",
      answer:
        "Software anomalies exist within data shapes and relational states (such as null character sets, boundary limits, or past-due flags), not the personal identities of customers. The POT constructs deterministic SQL seed scripts that reproduce the exact data state synthetically.",
    },
    {
      question: "What happens to access tokens, credentials, and staging database logins upon audit completion?",
      answer:
        "All credentials, SSH certificates, and sandbox database tokens are destroyed immediately upon delivery of the final executive demonstration and walkthrough. Zero access artifacts or client data snapshots are retained.",
    },
  ];

  return (
    <Layout
      title="Privacy Policy"
      heading="Privacy Policy"
      description="Operational privacy standards, zero-retention architecture, and sandbox data hygiene protocols governing Product Owner in Test Society, LLC advisory engagements."
      keywords={[
        "Privacy Policy",
        "Data Sanctity",
        "Zero Retention",
        "PII Scrubbing",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline" id="privacy-policy-page">
        <main className="main-body" role="main" aria-labelledby="privacy-headline">
          
          <Heading
            id="privacy-headline"
            heading="Privacy Policy"
            headingLevel="h1"
          />

          {/* SECTION 1: CORE OPERATING PREMISE */}
          <CourseContent
            id="zero-retention-content"
            heading="The Zero-Retention Architecture"
            headingLevel="h2"
            colorClass="lite-blue-r"
          >
            <p>
              Product integrity exploration requires direct observation of runtime binaries, lower-environment staging databases, and API network payloads. Product Owner in Test Society, LLC enforces an uncompromising zero-retention posture across all diagnostic audits and advisory retainers:
            </p>
            <ul>
              <li><strong>Volatile In-Memory Auditing:</strong> System analysis, log examination, and state evaluation occur strictly inside volatile memory within client-authorized lower environments (staging, sandbox, or development).</li>
              <li><strong>No External Data Export:</strong> Client records, database dumps, schemas, and payload bodies are never extracted, duplicated, or persisted onto physical external media or non-client cloud storage.</li>
              <li><strong>Immediate Credential Revocation:</strong> Upon the conclusion of an audit sprint or advisory retainer, all access tokens, SSH credentials, and sandbox database logins are immediately destroyed.</li>
            </ul>
          </CourseContent>

          <Callout type="tip">
            <strong>Ephemeral State Exploration:</strong> All diagnostic exploration is designed to execute against synthetic fixtures and scrubbed environments. Raw production data is neither required nor accepted.
          </Callout>

          {/* SECTION 2: COMPARATIVE BREAKDOWN */}
          <Columns
            id="data-sanctity-comparison"
            heading="Operational Boundaries: Production Data Sanctity"
            headingLevel="h2"
            colorClass="lite-blue"
            columns={contrastPanels}
          />

          {/* SECTION 3: PII INGESTION BOUNDARIES */}
          <CourseContent
            id="pii-content"
            heading="Production PII Ingestion Boundaries"
            headingLevel="h2"
            colorClass="blue"
          >
            <p>
              Advisory engagements maintain strict adherence to enterprise security and regulatory statutes (including SOC 2, HIPAA, and GDPR). Under no circumstance does the advisory desk accept access to unmasked, plain-text production Personally Identifiable Information:
            </p>
          </CourseContent>

          <Table
            id="data-handling-matrix"
            heading="Data Classification & Ingestion Matrix"
            headingLevel="h3"
            colorClass="lite-blue-r"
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

          {/* SECTION 4: PORTAL TELEMETRY */}
          <CourseContent
            id="portal-privacy-content"
            heading="Portal Visitor & Learner Telemetry"
            headingLevel="h2"
            colorClass="lite-blue-r"
          >
            <p>
              The public academy portal operates as an open-access engineering resource:
            </p>
            <ul>
              <li><strong>Zero Behavioral Tracking:</strong> The portal does not deploy invasive cross-site marketing trackers, behavioral pixels, or third-party advertising beacons.</li>
              <li><strong>Local Browser State:</strong> Practice quizzes, assessment answers, and interactive diagnostic checks execute and persist exclusively inside browser LocalStorage and SessionStorage. Telemetry is not sent to remote servers.</li>
              <li><strong>Dedicated Intake Communication:</strong> Direct intake inquiries are utilized solely to coordinate engagement discovery and execute contractual statements of work. Contact data is never brokered or sold.</li>
            </ul>
          </CourseContent>

          {/* SECTION 5: INQUIRIES & PRINCIPLES */}
          <PrsnUttar
            id="privacy-prsn-uttar"
            heading="Data Sanctity Inquiries"
            qaPairs={privacyInquiries}
          />

          {/* SECTION 6: GOVERNANCE COORDINATES */}
          <CourseContent
            id="privacy-officer-content"
            heading="Governance Officer Coordinates"
            headingLevel="h2"
            colorClass="blue"
          >
            <p>
              Formal inquiries regarding data sanctity, enterprise security documentation, or nondisclosure agreements are directed to the advisory desk:
            </p>
            <p>
              <strong>Product Owner in Test Society, LLC</strong><br />
              Attn: Security &amp; Data Governance Desk<br />
              Charlotte, North Carolina, United States
            </p>
          </CourseContent>

        </main>
      </div>
    </Layout>
  );
}

export default memo(PrivacyPolicy);