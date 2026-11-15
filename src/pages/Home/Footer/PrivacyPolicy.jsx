import React, { memo } from "react";
import Layout from "@components/Layout/Layout";
import PrsnUttar from "@components/Course/PrsnUttar";
import "@styles/main.css";
import "@styles/Public/Home.css";

function PrivacyPolicy() {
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
      description="Operational privacy standards, zero-retention architecture, and sandbox data hygiene protocols governing Product Owner in Test Society, LLC advisory engagements."
      keywords={[
        "Privacy Policy",
        "Data Sanctity",
        "Zero Retention",
        "PII Scrubbing",
        "Product Owner in Test",
      ]}
    >
      <div className="homepage-container" id="privacy-policy-page">
        <main role="main" aria-labelledby="privacy-headline">
          {/* HERO SECTION */}
          <header className="home-hero-section">
            <span className="home-hero-tag">Data Sanctity &amp; Governance</span>
            <h1 className="home-hero-title" id="privacy-headline">
              Privacy Policy &amp; Zero-Retention Architecture
            </h1>
            <p className="home-hero-subtitle">
              Product integrity exploration requires direct observation of runtime binaries,
              lower-environment databases, and API payloads. Product Owner in Test Society, LLC
              enforces an uncompromising zero-retention posture across every diagnostic audit and
              advisory retainer.
            </p>
          </header>

          {/* 3-PILLAR OPERATING PREMISE */}
          <section className="home-curriculum-section">
            <div className="home-section-header">
              <h2>Core Zero-Retention Safeguards</h2>
              <p>
                All diagnostic exploration executes against synthetic fixtures and scrubbed
                environments. Raw production data is neither required nor accepted.
              </p>
            </div>

            <div className="home-curriculum-grid">
              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Safeguard 01</span>
                </div>
                <h3>Volatile In-Memory Auditing</h3>
                <p className="home-pillar-desc">
                  System analysis, log examination, and state evaluation occur strictly inside
                  volatile memory within client-authorized lower environments (staging, sandbox, or
                  development).
                </p>
              </article>

              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Safeguard 02</span>
                </div>
                <h3>Zero External Data Export</h3>
                <p className="home-pillar-desc">
                  Client records, database dumps, schemas, and payload bodies are never extracted,
                  duplicated, or persisted onto external media or non-client cloud storage.
                </p>
              </article>

              <article className="home-pillar-card">
                <div className="home-card-top-row">
                  <span className="home-track-step">Safeguard 03</span>
                </div>
                <h3>Immediate Credential Revocation</h3>
                <p className="home-pillar-desc">
                  Upon the conclusion of an audit sprint or advisory retainer, all access tokens,
                  SSH credentials, and sandbox database logins are immediately destroyed.
                </p>
              </article>
            </div>
          </section>

          {/* CONTRAST BAND: INDUSTRY VULNERABILITY VS POT STANDARD */}
          <section className="home-contrast-band">
            <div className="home-band-inner">
              <div className="home-section-header">
                <h2>Operational Boundaries: Production Data Sanctity</h2>
                <p>
                  Comparing common staging shortcuts against strict lower-environment hygiene.
                </p>
              </div>

              <div className="home-grid-2">
                <article className="home-compare-card home-compare-card--avoid">
                  <span className="home-meta-badge home-meta-badge--coral">
                    Industry Vulnerability
                  </span>
                  <h3>Raw Production Dumps</h3>
                  <ul className="home-compare-list">
                    <li>Cloning raw production SQL databases into staging tiers for testing.</li>
                    <li>Exposing plain-text credentials, user emails, and financial tokens.</li>
                    <li>Treating internal employee databases as disposable company property.</li>
                    <li>Relying on informal promises to avoid triggering live customer webhooks.</li>
                  </ul>
                </article>

                <article className="home-compare-card home-compare-card--standard">
                  <span className="home-meta-badge home-meta-badge--teal">POT Standard</span>
                  <h3>Production Data Sanctity</h3>
                  <ul className="home-compare-list">
                    <li>
                      Customer production data is forbidden in lower environments without explicit
                      client request.
                    </li>
                    <li>
                      Automated, irreversible data scrubbers execute before data crosses network
                      boundaries.
                    </li>
                    <li>
                      Employee records receive identical legal privacy protection to external
                      clients.
                    </li>
                    <li>
                      Repeatable states are constructed using synthetic seed fixtures and SQL
                      factories.
                    </li>
                  </ul>
                </article>
              </div>
            </div>
          </section>

          {/* PII INGESTION MATRIX */}
          <section className="home-curriculum-section">
            <div className="home-section-header">
              <h2>Production PII Ingestion Boundaries</h2>
              <p>
                Advisory engagements adhere to SOC 2, HIPAA, and GDPR data boundaries. Unmasked
                production PII is strictly prohibited.
              </p>
            </div>

            <div className="home-switcher-card">
              <div className="home-switcher-bar">
                <span className="home-meta-badge home-meta-badge--navy">
                  Data Classification &amp; Ingestion Matrix
                </span>
              </div>
              <table className="home-matrix-table">
                <thead>
                  <tr>
                    <th>Data Classification</th>
                    <th>Environment Tier</th>
                    <th>Access Status</th>
                    <th>Mandatory Operating Procedure</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Synthetic / Seed Data</strong>
                    </td>
                    <td>Staging / Sandbox</td>
                    <td>
                      <span className="home-meta-badge home-meta-badge--teal">Permitted</span>
                    </td>
                    <td>
                      Direct query and state mutation via pre-vetted SQL scripts and UI flows.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Masked / Pseudonymized Records</strong>
                    </td>
                    <td>UAT / Pre-Prod</td>
                    <td>
                      <span className="home-meta-badge home-meta-badge--teal">Permitted</span>
                    </td>
                    <td>
                      Relational foreign-key and transaction verification under salt hashes.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Live Customer PII / Financial Data</strong>
                    </td>
                    <td>Production</td>
                    <td>
                      <span className="home-meta-badge home-meta-badge--coral">
                        Strictly Prohibited
                      </span>
                    </td>
                    <td>
                      Access denied. Client must scrub or sanitize prior to granting lower-tier
                      credentials.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* PORTAL TELEMETRY */}
          <section className="home-curriculum-section">
            <div className="home-section-header">
              <h2>Portal Visitor &amp; Learner Telemetry</h2>
              <p>
                The public academy portal operates as an open-access engineering resource without
                surveillance infrastructure.
              </p>
            </div>

            <div className="home-curriculum-grid">
              <article className="home-pillar-card">
                <h3>Zero Behavioral Tracking</h3>
                <p className="home-pillar-desc">
                  The portal does not deploy cross-site marketing trackers, behavioral pixels, or
                  third-party advertising beacons.
                </p>
              </article>

              <article className="home-pillar-card">
                <h3>Local Browser State</h3>
                <p className="home-pillar-desc">
                  Practice quizzes, assessment answers, and interactive diagnostic checks execute
                  and persist exclusively inside browser LocalStorage and SessionStorage.
                </p>
              </article>

              <article className="home-pillar-card">
                <h3>Dedicated Intake Communication</h3>
                <p className="home-pillar-desc">
                  Direct intake inquiries are utilized solely to coordinate engagement discovery and
                  execute statements of work. Contact data is never brokered or sold.
                </p>
              </article>
            </div>
          </section>

          {/* PRSN UTTAR */}
          <section className="home-curriculum-section">
            <PrsnUttar
              id="privacy-prsn-uttar"
              heading="Data Sanctity Inquiries"
              qaPairs={privacyInquiries}
            />
          </section>

          {/* GOVERNANCE OFFICER COORDINATES */}
          <section className="home-advisory-card">
            <div className="home-advisory-copy">
              <span className="home-advisory-eyebrow">Governance Officer Coordinates</span>
              <h2>Product Owner in Test Society, LLC</h2>
              <p>
                Formal inquiries regarding data sanctity, enterprise security documentation, or
                nondisclosure agreements are directed to the Security &amp; Data Governance Desk in
                Charlotte, North Carolina, United States.
              </p>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}

export default memo(PrivacyPolicy);