import React, { memo, useState, useMemo } from "react";
import Layout from "@components/Layout/Layout";
import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import PrintButton from "@components/Button/PrintButton";
import "@styles/main.css";
import "@styles/Perm/Print.css";

const DETAILED_QUESTIONS = [
  {
    id: "surface",
    label: "1. Application Footprint & Architecture",
    options: [
      { text: "Single monolithic web app or unified frontend + single API backend.", tier: "standard" },
      { text: "Multi-tier: Web application + native/hybrid mobile app OR 3+ distinct microservices.", tier: "comprehensive" },
      { text: "Distributed microservice mesh + multi-client portals + external webhooks.", tier: "enterprise" },
    ],
  },
  {
    id: "roles",
    label: "2. User Roles & Permission Boundaries",
    options: [
      { text: "1–2 user roles (e.g., Administrator and Standard Customer).", tier: "standard" },
      { text: "3–5 permission tiers, multi-tenant team workspaces, or invitation workflows.", tier: "comprehensive" },
      { text: "Complex enterprise RBAC, SAML/SSO integrations, or custom permission matrix.", tier: "enterprise" },
    ],
  },
  {
    id: "journeys",
    label: "3. Critical Business User Journeys",
    options: [
      { text: "Up to 3 core journeys (e.g., Onboarding, Core Action, Stripe Checkout).", tier: "standard" },
      { text: "4–8 interconnected business workflows with branching conditional paths.", tier: "comprehensive" },
      { text: "8+ complex multi-system transaction pipelines spanning internal & external services.", tier: "enterprise" },
    ],
  },
  {
    id: "database",
    label: "4. Database Architecture & State Persistence",
    options: [
      { text: "Single primary relational or document database (Postgres, MySQL, Supabase).", tier: "standard" },
      { text: "Primary database + caching layer (Redis) + asynchronous webhook endpoints.", tier: "comprehensive" },
      { text: "Multiple distributed databases, event buses (Kafka, RabbitMQ), or data lakes.", tier: "enterprise" },
    ],
  },
  {
    id: "api_docs",
    label: "5. API Contract & Documentation State",
    options: [
      { text: "Postman collection, OpenAPI/Swagger docs, or clear cURL commands ready.", tier: "standard" },
      { text: "Partially documented APIs; requires network inspect & route extraction.", tier: "comprehensive" },
      { text: "Undocumented legacy endpoints, third-party carrier APIs, or SOAP/RPC services.", tier: "enterprise" },
    ],
  },
  {
    id: "staging_env",
    label: "6. Staging / Lower-Environment Isolation",
    options: [
      { text: "Dedicated staging/sandbox environment with admin access and stable test accounts.", tier: "standard" },
      { text: "Shared lower environment with frequent developer overwrites and unstable seed data.", tier: "comprehensive" },
      { text: "No isolated staging environment; requires auditing against production clones or sandbox mockups.", tier: "enterprise" },
    ],
  },
  {
    id: "test_data",
    label: "7. Test Data Management & Seed Scripts",
    options: [
      { text: "Repeatable SQL seed scripts, fixtures, or dashboard reset buttons exist.", tier: "standard" },
      { text: "Manual test data creation; no standardized seed scripts or database resets.", tier: "comprehensive" },
      { text: "Heavily interdependent data state with sensitive PII requiring automated scrubbing.", tier: "enterprise" },
    ],
  },
  {
    id: "team_structure",
    label: "8. Engineering & QA Team Footprint",
    options: [
      { text: "Founder-led or small centralized engineering team (< 10 engineers).", tier: "standard" },
      { text: "Mid-sized engineering organization (10–35 engineers) facing sprint velocity drag.", tier: "comprehensive" },
      { text: "Offshore delivery centers (GCC) experiencing communication friction and ticket churn.", tier: "enterprise" },
    ],
  },
  {
    id: "regression_pain",
    label: "9. Primary Operational Bottleneck",
    options: [
      { text: "Fear of shipping regressions during live customer demos or pilot launches.", tier: "standard" },
      { text: "Sprint velocity drag: developers spending >25% of time debugging broken environments.", tier: "comprehensive" },
      { text: "Accumulated test debt: hundreds of flaky, brittle UI checks that fail intermittently.", tier: "enterprise" },
    ],
  },
  {
    id: "readout_audience",
    label: "10. Executive Diagnostic Readout Target",
    options: [
      { text: "Technical Founder, CTO, or solo Lead Architect.", tier: "standard" },
      { text: "VP of Engineering + Head of Product + Engineering Team.", tier: "comprehensive" },
      { text: "Enterprise Architecture Board, CPO/CTO, and Offshore QA Practice Leads.", tier: "enterprise" },
    ],
  },
];

function AuditChecklist() {
  const [answers, setAnswers] = useState(() =>
    DETAILED_QUESTIONS.reduce((acc, q) => ({ ...acc, [q.id]: 0 }), {})
  );

  const handleSelect = (qId, optionIdx) => {
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const calculatedResult = useMemo(() => {
    let counts = { standard: 0, comprehensive: 0, enterprise: 0 };
    DETAILED_QUESTIONS.forEach((q) => {
      const selectedOption = q.options[answers[q.id]];
      if (selectedOption) {
        counts[selectedOption.tier] += 1;
      }
    });

    if (counts.enterprise >= 3) {
      return {
        tier: "Enterprise / GCC Bridge Audit",
        price: "$18,000 – $25,000 USD",
        duration: "45–60 Days",
        cases: "45+ Atomic Check Cases + GCC Practice Transformation",
        notes: "Your architectural footprint spans distributed systems or cross-border delivery teams requiring systemic alignment and deep integration mapping.",
      };
    }
    if (counts.comprehensive >= 3) {
      return {
        tier: "Comprehensive SaaS Audit",
        price: "$10,000 – $15,000 USD",
        duration: "30–45 Days",
        cases: "25–40 Atomic Check Cases + API/DB Dark Spot Inspection",
        notes: "Multi-tier architecture and workspace permissions require cross-service state verification and lower-environment stabilization.",
      };
    }
    return {
      tier: "Standard Startup Audit",
      price: "$7,500 Flat (or $6,500 Founding Partner Pilot)",
      duration: "30 Days",
      cases: "15–20 Living Check Cases + Diagnostic Product Map",
      notes: "Ideal fit for focused Seed & Series A SaaS products. Designed to be completely self-contained without slowing down developer velocity.",
    };
  }, [answers]);

  return (
    <Layout
      title="Audit Scope Sizing Checklist & Diagnostic Report | Product Owner in Test™"
      description="Interactive 10-point architectural sizing checklist to assess product dark spots and generate a printable scope recommendation."
      keywords={[
        "Audit Scope Sizing",
        "Architecture Diagnostic",
        "Product Owner in Test",
        "Check Cases",
        "Printable Audit Report",
      ]}
    >
      <div className="body__outline">
        <main className="main-body">
          {/* HEADER */}
          <CourseContent
            id="checklist-hero"
            heading="Product Scope Sizing & Readiness Checklist"
            headingLevel="h1"
            colorClass="lite-blue"
          >
            <p className="lead-text">
              Answer the 10 diagnostic questions below to determine the architectural footprint,
              dark spot risks, and verified tier recommendation for your product.
            </p>
            <Callout type="note">
              No account creation or registration required. Once completed, you can
              directly print or save your diagnostic proposal as a PDF for your leadership team.
            </Callout>
          </CourseContent>

          {/* 10 DIAGNOSTIC QUESTIONS */}
          <CourseContent
            id="checklist-form"
            heading="10-Point Architectural Assessment"
            headingLevel="h2"
            colorClass="course-color"
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", margin: "1.5rem 0" }}>
              {DETAILED_QUESTIONS.map((q) => (
                <div
                  key={q.id}
                  style={{
                    background: "#ffffff",
                    border: "1px solid #cbd5e1",
                    borderRadius: "8px",
                    padding: "1.1rem 1.35rem",
                  }}
                >
                  <h4 style={{ margin: "0 0 0.75rem 0", color: "#0f172a", fontSize: "1.05rem" }}>
                    {q.label}
                  </h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                    {q.options.map((opt, optIdx) => (
                      <label
                        key={optIdx}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.75rem",
                          cursor: "pointer",
                          fontSize: "0.95rem",
                          color: answers[q.id] === optIdx ? "#0a8bb7" : "#475569",
                          fontWeight: answers[q.id] === optIdx ? "600" : "normal",
                        }}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={answers[q.id] === optIdx}
                          onChange={() => handleSelect(q.id, optIdx)}
                          style={{ marginTop: "0.25rem" }}
                        />
                        <span>{opt.text}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CourseContent>

          {/* PRINTABLE REPORT CONTAINER */}
          <CourseContent
            id="report-section"
            heading="Generated Diagnostic & Scope Recommendation"
            headingLevel="h2"
            colorClass="lite-blue"
          >
            <div
              id="audit-printable-report"
              style={{
                padding: "2rem",
                background: "#f8fafc",
                border: "2px solid #0a8bb7",
                borderRadius: "12px",
                color: "#0f172a",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "1rem",
                  borderBottom: "2px solid #e2e8f0",
                  paddingBottom: "1.25rem",
                }}
              >
                <div>
                  <span
                    style={{
                      fontSize: "0.8rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "#0a8bb7",
                      fontWeight: "700",
                    }}
                  >
                    Product Owner in Test™ • Architectural Sizing Brief
                  </span>
                  <h2 style={{ margin: "0.35rem 0 0.5rem 0", color: "#0f172a", fontSize: "1.75rem" }}>
                    {calculatedResult.tier}
                  </h2>
                  <p style={{ margin: 0, color: "#334155", maxWidth: "600px", fontSize: "0.95rem" }}>
                    {calculatedResult.notes}
                  </p>
                </div>

                <div>
                  <PrintButton
                    target="#audit-printable-report"
                    label="🖨️ Print Scope Recommendation"
                  />
                </div>
              </div>

              {/* THREE SPEC CARDS */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "1rem",
                  margin: "1.5rem 0",
                }}
              >
                <div style={{ background: "#ffffff", padding: "1rem", borderRadius: "6px", border: "1px solid #cbd5e1" }}>
                  <div style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: "700" }}>
                    Investment
                  </div>
                  <div style={{ fontSize: "1.1rem", fontWeight: "700", color: "#0a8bb7", marginTop: "0.25rem" }}>
                    {calculatedResult.price}
                  </div>
                </div>
                <div style={{ background: "#ffffff", padding: "1rem", borderRadius: "6px", border: "1px solid #cbd5e1" }}>
                  <div style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: "700" }}>
                    Diagnostic Sprint
                  </div>
                  <div style={{ fontSize: "1.1rem", fontWeight: "700", color: "#0f172a", marginTop: "0.25rem" }}>
                    {calculatedResult.duration}
                  </div>
                </div>
                <div style={{ background: "#ffffff", padding: "1rem", borderRadius: "6px", border: "1px solid #cbd5e1" }}>
                  <div style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: "700" }}>
                    Permanent Deliverables
                  </div>
                  <div style={{ fontSize: "0.95rem", fontWeight: "600", color: "#0f172a", marginTop: "0.25rem" }}>
                    {calculatedResult.cases}
                  </div>
                </div>
              </div>

              {/* AUDIT SUMMARY DATA BREAKDOWN */}
              <div style={{ background: "#ffffff", padding: "1.25rem", borderRadius: "8px", border: "1px solid #cbd5e1" }}>
                <h4 style={{ margin: "0 0 0.75rem 0", color: "#0f172a", fontSize: "1rem" }}>
                  System Architecture Assessment Summary
                </h4>
                <ul style={{ margin: 0, paddingLeft: "1.25rem", fontSize: "0.9rem", color: "#334155", lineHeight: "1.65" }}>
                  {DETAILED_QUESTIONS.map((q) => (
                    <li key={q.id}>
                      <strong>{q.label.split(". ")[1]}:</strong> {q.options[answers[q.id]].text}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CONTACT FOOTER */}
              <div
                style={{
                  marginTop: "1.5rem",
                  paddingTop: "1rem",
                  borderTop: "1px dashed #cbd5e1",
                  fontSize: "0.9rem",
                  color: "#334155",
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                }}
              >
                <div>
                  <strong>Direct Consulting Desk:</strong> (704) 925-2817 &bull; advisory@productownerintest.com
                  <div style={{ fontSize: "0.8rem", color: "#64748b" }}>
                    Product Owner in Test Society, LLC &bull; Charlotte, NC
                  </div>
                </div>
                <div>
                  <a
                    href="mailto:advisory@productownerintest.com?subject=Standard%20Audit%20Scope%20Inquiry"
                    style={{ color: "#0a8bb7", fontWeight: "bold", textDecoration: "none" }}
                  >
                    Submit Scope via Email &rarr;
                  </a>
                </div>
              </div>
            </div>
          </CourseContent>
        </main>
      </div>
    </Layout>
  );
}

export default memo(AuditChecklist);