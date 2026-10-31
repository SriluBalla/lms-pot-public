import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function DataInIssue() {
  return (
    <>
      {/* 1. Core Concept - Standard Info with Image (lite-blue-r) */}
      <CourseContent
        heading="📊 Data & Prerequisites in Issue Tickets"
        id="test-data-in-tickets"
        colorClass="lite-blue-r"
        imageSrc={`${BASE}images/lms/issue/prereq/Data-Overview.png`}
        imageAlt="Overview of test data and prerequisites in issue tracking"
        data-testid="course-content-test-data"
      >
        <p>
          Providing exact <strong>test data</strong>, explicit{" "}
          <strong>system prerequisites</strong>, and necessary technical
          attachments directly inside the ticket is the most effective way to
          ensure issue clarity, eliminate reproduction friction, and establish a{" "}
          <strong>single source of truth</strong> across engineering pods.
        </p>
        <p>
          Without embedded data and starting states, developers and testers
          waste hours guessing configurations, running into stale cache traps,
          or chasing clarification questions across Slack and Jira.
        </p>
      </CourseContent>

      {/* 2. Dos / Recommended Benefits (Green) */}
      <HeroTable
        heading="Why Embedding Test Data & Prerequisites Matters"
        id="embedding-test-data"
        colorClass="green"
        data-testid="table-embedding-benefits"
        headers={["Role", "Benefit"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "Product Team",
            col2: "Understands immediate scope, user impact, and severity without scheduling a call.",
          },
          {
            col1: "Developer",
            col2: "Possesses actionable payloads, queries, and credentials to debug immediately without guesswork.",
          },
          {
            col1: "Reporter",
            col2: "Does not have to remember ephemeral setup steps months later during release verification.",
          },
          {
            col1: "New / External Tester",
            col2: "Can independently verify and validate fixes without hand-holding or knowledge transfers.",
          },
        ]}
      />

      {/* 3. System Prerequisites (Alternated back to lite-blue) */}
      <CourseContent
        heading="⚙️ Defining System Prerequisites & Starting State"
        id="issue-prerequisites"
        colorClass="lite-blue"
        data-testid="course-content-prerequisites"
      >
        <p>
          A bug cannot be reliably reproduced without knowing the exact state
          the system was in before the first step was executed. Every technical
          issue must explicitly define its prerequisites prior to the action
          steps.
        </p>
      </CourseContent>

      {/* 4. Prerequisite Reference Table (Alternated to lite-blue) */}
      <HeroTable
        heading="Essential Prerequisite Categories"
        id="prerequisite-categories"
        colorClass="lite-blue"
        data-testid="table-prerequisites"
        headers={["Category", "Why It Matters", "Actionable Example"]}
        accessors={["category", "why", "example"]}
        rows={[
          {
            category: "Environment & Build",
            why: "Prevents testing against obsolete code or misconfigured tiers.",
            example: "Env: Staging-US | Branch: release/2.4.1 | Commit: 8a4f91c",
          },
          {
            category: "User Role & Permissions",
            why: "Features execute completely different authorization logic depending on assigned claims.",
            example: "Role: Store Manager (Claims: can_void_sale, can_refund_cash = FALSE)",
          },
          {
            category: "Pre-existing State / Seed Data",
            why: "Ensures the entity exists with precise attributes before transaction initiation.",
            example: "Account ID: 94812 (Must have 1 active subscription and 0 saved cards)",
          },
          {
            category: "Feature Flags & Configs",
            why: "Confirms whether backend microservices or UI toggles are turned on.",
            example: "LaunchDarkly Flag: 'checkout-v2-experiment' = TRUE",
          },
        ]}
      />

      {/* 5. Recommended Best Practice Checklist (Green) */}
      <Callout
        type="tip"
        title="Prerequisite Best Practices"
        colorClass="green"
        id="callout-prereq-checklist"
        data-testid="callout-prereq-checklist"
        listItems={[
          "Always state the starting URL/screen and device/browser environment.",
          "List any dependencies (e.g., third-party webhooks running, mock servers enabled).",
          "Ensure test accounts are pre-seeded and not modified mid-reproduction.",
        ]}
      />

      {/* 6. Pitfalls / Bad Practices / Drawbacks (Red) */}
      <CourseContent
        colorClass="red"
        heading="🚫 What is NOT Test Data"
        id="data-not-test-data"
        data-testid="course-content-not-test-data"
      >
        <p>
          Generic placeholders like <strong>“valid account”</strong>,{" "}
          <strong>“invalid credentials”</strong>, or{" "}
          <strong>“admin user”</strong> are <strong>not test data</strong>. They
          represent generic concepts rather than actionable, reproducible inputs.
        </p>
        <p>
          Attaching a standalone screenshot or video that happens to display
          text values is also <strong>not sufficient</strong>. Test data must
          be readable, copy-pasteable, and directly associated with the action
          steps.
        </p>

        <p>
          <strong>Why vague data causes issues:</strong>
        </p>
        <ul>
          <li>
            <strong>Ambiguous State:</strong> A "valid account" can mean a
            free tier, an enterprise tenant, or a suspended account.
          </li>
          <li>
            <strong>Reproducibility Bottleneck:</strong> Developers must stop
            debugging to fabricate accounts, often failing to recreate edge cases.
          </li>
          <li>
            <strong>Wasted Back-and-Forth:</strong> Results in communication delays
            such as "What user ID did you use?" or "Which payload was rejected?"
          </li>
        </ul>

        <Callout
          type="note"
          title="Rule of Thumb"
          compact
          colorClass="red"
          id="callout-rule-of-thumb"
          data-testid="callout-rule-of-thumb"
        >
          <p>
            If someone must invent their own test data or ask clarification
            questions to reproduce your defect, the ticket is incomplete.
          </p>
        </Callout>
      </CourseContent>

      {/* 7. Action Steps with Image (lite-blue-r) */}
      <CourseContent
        imageSrc={`${BASE}images/lms/issue/prereq/Data-InSteps.png`}
        imageAlt="Test data embedded in action steps"
        heading="🧪 Test Data & Traceability in Action Steps"
        id="data-in-action-steps"
        colorClass="lite-blue-r"
        data-testid="course-content-data-action-steps"
      >
        <p>
          The most effective way to provide data is{" "}
          <strong>directly inside the action steps</strong> of an issue report
          or check case. You can also place data in a dedicated section or
          table within the same ticket, or link to a wiki when it is large. The
          key is proximity and copy-paste-ability.
        </p>
      </CourseContent>

      {/* 8. Verified Action Steps Table (Green - Recommended format) */}
      <HeroTable
        heading="Example: Multi-Tier Defect Action Steps"
        id="data-action-steps"
        colorClass="green"
        data-testid="table-action-steps"
        headers={["Step", "Layer / Action", "Input Data", "Expected vs Actual"]}
        accessors={["step", "action", "data", "expected"]}
        rows={[
          {
            step: "Prereq",
            action: "System State",
            data: "Env: Staging | User: test_buyer_04",
            expected: "Account has 1 expired coupon, Cart balance: $120.00",
          },
          {
            step: "1",
            action: "UI Input",
            data: "Coupon Field: 'EXPIRED2026'",
            expected: "Coupon applies without crashing UI",
          },
          {
            step: "2",
            action: "API Payload (POST /api/v1/cart/apply)",
            data: "{ 'code': 'EXPIRED2026', 'cartId': 'C-8812' }",
            expected: "Returns 400 Bad Request; Actually returned 500 Internal Error",
          },
          {
            step: "3",
            action: "DB Verification (SQL)",
            data: "SELECT discount_amt FROM carts WHERE id='C-8812';",
            expected: "discount_amt = 0.00 (Actual: DB wrote NULL)",
          },
        ]}
      />

      {/* 9. Data Supply Methods (Alternated to lite-blue) */}
      <HeroTable
        heading="Methods for Supplying Test Data in Issues"
        id="data-provision"
        colorClass="lite-blue"
        data-testid="table-data-provision"
        headers={["Method", "When to Use", "How to Collect", "Examples"]}
        accessors={["method", "when", "collect", "examples"]}
        rows={[
          {
            method: "String / Inline Data",
            when: "Simple inputs and field-level values",
            collect: "Direct copy-paste in step table",
            examples: "SKU = 'PROD-8841'; DiscountCode = 'FALL2026'",
          },
          {
            method: "JSON / REST Payloads",
            when: "API requests, webhook events, microservice communication",
            collect: "Network DevTools / Postman export",
            examples: "{ 'orderId': 9021, 'paymentStatus': 'PENDING' }",
          },
          {
            method: "SQL Query / Output",
            when: "Backend state verification or data validation",
            collect: "Read-only SELECT query or CSV snippet",
            examples: "SELECT status, balance FROM accounts WHERE id = 4521;",
          },
          {
            method: "Curated Check Cases",
            when: "Reproducing standardized business domain flows",
            collect: "Link to mapped Check Case / System Mind Map",
            examples: "Check Case #104: Split-Tender Order with InRiver Attribute Sync",
          },
          {
            method: "Wikis / Test Datasets",
            when: "Large, evergreen, or multi-tenant test suites",
            collect: "Maintain living datasets tagged by environment",
            examples: "Wiki: Sandbox Payment Gateway Test Cards & KYC Personas",
          },
        ]}
      />

      {/* 10. Compliance Guidance (Green) */}
      <Callout
        type="tip"
        title="Sanitization & Compliance Rule"
        colorClass="green"
        id="callout-sanitization-rule"
        data-testid="callout-sanitization-rule"
        listItems={[
          "Never paste real production customer PII (credit cards, SSNs, real passwords).",
          "Scrub or mask production database extracts before attaching them.",
          "Use environment-safe test seeds and read-only queries.",
        ]}
      />

      {/* 11. FAQ Section (lite-blue) */}
      <PrsnUttar
        heading="FAQ: Test Data, Prerequisites, and Issue Attachments"
        id="qa-intro-data"
        colorClass="lite-blue"
        data-testid="qa-section-data"
        qaPairs={[
          {
            question: "How do prerequisites differ from step 1 of an issue?",
            answer:
              "Prerequisites define the static environment, configuration, and state required before any actions occur (e.g., user roles, feature flags, seed records). Step 1 is the first active transaction or user interaction.",
          },
          {
            question: "What technical attachments should accompany test data?",
            answer:
              "Pair your input data with console log snippets, network HAR/cURL files for API payloads, and query execution results (e.g., CSV/JSON dumps of the affected table rows).",
          },
          {
            question: "Where should large datasets or payloads live?",
            answer:
              "Inline the primary IDs and minimum reproduction values directly in the ticket steps. For larger arrays, payloads, or database dumps, attach text/JSON files or link to team wiki datasets.",
          },
          {
            question: "How do we prevent shared test data from rotting or expiring?",
            answer:
              "Tag datasets with target environments and timestamps. Include automated reset or rollback scripts, and cross-reference relevant Check Cases to maintain consistency.",
          },
          {
            question: "Why isn't a screenshot of data sufficient?",
            answer:
              "Screenshots cannot be copied and pasted, leading to manual transcription typos. They also fail to reveal non-visible metadata such as white spaces, payload headers, or underlying database IDs.",
          },
        ]}
      />
    </>
  );
}

export default memo(DataInIssue);