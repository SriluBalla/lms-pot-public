import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import Heading from "@/components/Course/Heading";
import Callout from "@/components/Course/Callout";

const BASE = import.meta.env.BASE_URL;

const HelperKB = () => {
  return (
    <Layout
      title="Testing Helpers & Synthetic Data Workbench | Product Owner in Test"
      heading="Testing Helpers & Synthetic Data Workbench"
      description="Copy-paste SQL queries, cURL templates, DevTools console scripts, sandbox payment cards, synthetic PII personas, and boundary payloads for full-stack product exploration."
      keywords={[
        "Testing Helpers",
        "Synthetic Test Data",
        "SQL Verification Queries",
        "cURL API Templates",
        "Sandbox Credit Cards",
        "Boundary Value Payloads",
        "Product Owner in Test",
      ]}
      image={`${BASE}images/auth/register-banner.png`}
    >
      <div
        className="body__outline"
        id="courses-home"
        aria-label="Testing Helpers Hub"
        data-testid="courses-home"
      >
        <div
          className="main-body"
          role="main"
          aria-labelledby="copy-paste-helpers"
        >
          <Heading
            heading="🧰 Testing Helpers & Copy-Paste Workbench"
            id="copy-paste-helpers"
            dataTestId="heading-copy-paste-helpers"
          />

          <Callout
            type="info"
            title="Practitioner Desk Reference"
            colorClass="lite-blue-r"
            id="helpers-hub-intro"
          >
            Standardized synthetic datasets and diagnostic commands designed for rapid execution across lower environments—eliminating ad-hoc test data invention and keeping real customer PII out of staging systems.
          </Callout>

          {/* =========================================================
              TRACK 1: SYNTHETIC DATA & INPUT PAYLOADS
             ========================================================= */}
          <Heading
            heading="Synthetic Data & Input Payloads"
            headingLevel="h2"
            id="helpers-track-data"
          />
          <hr aria-hidden="true" />

          <HeroSimple
            heading="Personal Data & Global Personas"
            imageHref="/helper-personal-data"
            dataTestId="helper-personal-data"
            imageSrc="images/helpers/KB-PersonalData.png"
            imgAlt="Synthetic personal data, valid and invalid emails, passwords, and regional personas"
            colorClass="helper-course"
          >
            <p>
              Copy-paste valid and malformed email formats, password length boundaries, multi-country valid addresses, regional PII personas, and inbox plus-aliasing patterns for end-to-end registration and profile workflows.
            </p>
          </HeroSimple>

          <HeroSimple
            heading="Sandbox Credit Cards & Payment"
            imageHref="/helper-payments"
            dataTestId="helper-payments"
            imageSrc="images/helpers/KB-Payments.png"
            imgAlt="Luhn-valid sandbox credit cards, gateway decline triggers, and ACH/IBAN data"
            colorClass="helper-course"
          >
            <p>
              Luhn-valid sandbox card numbers across major issuers (Visa, Mastercard, Amex, Discover, JCB, UnionPay), gateway decline triggers, 3D Secure 2 challenge cards, and ACH/SEPA bank identifiers for checkout verification.
            </p>
          </HeroSimple>

          <HeroSimple
            heading="Boundary, Fuzzing & Edge-Case Payloads"
            imageHref="/helper-boundary-payloads"
            dataTestId="helper-boundary-payloads"
            imageSrc="images/helpers/KB-BoundaryPayload.png"
            imgAlt="Exact length markers, multi-byte UTF-8 Unicode, and security sanitization canaries"
            colorClass="helper-course"
          >
            <p>
              End-marked character strings (20 to 1,000 chars), multi-byte UTF-8 and RTL text, invisible whitespace probes, floating-point currency boundaries, and non-destructive XSS, SQL, and CSV formula canaries.
            </p>
          </HeroSimple>

          {/* =========================================================
              TRACK 2: RUNTIME FORENSICS & FULL-STACK INSPECTION
             ========================================================= */}
          <Heading
            heading="Runtime Forensics & Full-Stack Inspection"
            headingLevel="h2"
            id="helpers-track-forensics"
          />
          <hr aria-hidden="true" />

          <HeroSimple
            heading="SQL Queries & Persistence Audits"
            imageHref="/helper-sql-queries"
            dataTestId="helper-sql-queries"
            imageSrc="images/helpers/KB-SQLqueries.png"
            imgAlt="Copy-paste SQL queries for relational joins, duplicate detection, and schema audits"
            colorClass="helper-course"
          >
            <p>
              Copy-paste SQL templates for state lookups, relational joins, orphaned record audits, duplicate row detection, window functions, schema column length checks, and controlled test-data teardown.
            </p>
          </HeroSimple>

          <HeroSimple
            heading="CURL & API / Log Analysis & Debugging"
            imageHref="/helper-api-curl"
            dataTestId="helper-api-curl"
            imageSrc="images/helpers/KB-Logs.png"
            imgAlt="cURL HTTP request templates, jq filters, and tail/grep log debugging commands"
            colorClass="helper-course"
          >
            <p>
              Direct HTTP request templates (GET, POST, PUT, PATCH, DELETE, Bearer Auth), jq payload filters, and real-time tail/grep log correlation commands for isolating backend contract and runtime failures.
            </p>
          </HeroSimple>

          <HeroSimple
            heading="Browser Console & Client State Forensics"
            imageHref="/helper-browser-console"
            dataTestId="helper-browser-console"
            imageSrc="images/helpers/KB-ConsoleLogs.png"
            imgAlt="DevTools console JavaScript snippets for storage, DOM overrides, and timing audits"
            colorClass="helper-course"
          >
            <p>
              DevTools Console snippets for inspecting localStorage and non-HttpOnly cookies, overriding disabled UI controls, auditing broken DOM assets, and measuring W3C navigation and resource latency.
            </p>
          </HeroSimple>

          <hr aria-hidden="true" />
        </div>
      </div>
    </Layout>
  );
};

export default HelperKB;