import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function DataInIssue() {
  const embeddingBenefitsHeaders = ["Role", "Benefit"];
  const embeddingBenefitsAccessors = ["col1", "col2"];
  const embeddingBenefitsRows = [
    {
      col1: "Product Team",
      col2: "Evaluates immediate operational blast radius, user impact, and severity without scheduling clarification syncs.",
    },
    {
      col1: "Developer",
      col2: "Acquires actionable payloads, database keys, and credentials to debug immediately without guesswork.",
    },
    {
      col1: "Reporter",
      col2: "Eliminates the burden of recalling ephemeral configuration steps months later during release verification.",
    },
    {
      col1: "Independent Tester",
      col2: "Validates fixes autonomously without tribal knowledge transfers or engineering hand-holding.",
    },
  ];

  const dataProvisionHeaders = [
    "Method",
    "When to Use",
    "How to Collect",
    "Examples",
  ];
  const dataProvisionAccessors = ["method", "when", "collect", "examples"];
  const dataProvisionRows = [
    {
      method: "Inline String Literal",
      when: "Discrete, non-sensitive field inputs and specific boundary values",
      collect: "Embed directly within the numbered action step",
      examples: "Coupon = 'EXPIRED2026'; SKU = 'ITEM-8812'",
    },
    {
      method: "API / REST Payload",
      when: "Asynchronous requests, service-layer failures, or microservice payloads",
      collect: "Extract cURL or JSON request/response body from DevTools Network panel",
      examples: "{ 'orderId': 9021, 'status': 'PENDING' }",
    },
    {
      method: "SQL State Query",
      when: "Backend record validation or proving relational corruption",
      collect: "Execute read-only SELECT query against the staging database replica",
      examples: "SELECT status, balance FROM accounts WHERE id = 4521;",
    },
    {
      method: "Check Case Reference",
      when: "Reproducing against established, standardized user journeys",
      collect: "Link the canonical Check Case ID from the living product suite",
      examples: "Check Case #142: Cart with 3 items and expired coupon",
    },
    {
      method: "Product Data Sheet / Wiki",
      when: "Complex multi-role personas, external sandbox credentials, or large datasets",
      collect: "Reference the centralized, environment-tagged living data wiki",
      examples: "Wiki: Sandbox Payment Gateway Test Cards & KYC Personas",
    },
  ];

  const multiTierActionStepsHeaders = [
    "Step",
    "Layer / Action",
    "Input Data",
    "Observable Result",
  ];
  const multiTierActionStepsAccessors = ["step", "action", "data", "expected"];
  const multiTierActionStepsRows = [
    {
      step: "Prereq",
      action: "State Construction",
      data: "Env: Staging | Account: 94812",
      expected: "1 expired coupon assigned, Cart balance: $120.00",
    },
    {
      step: "1",
      action: "Type in field 'Coupon Code'",
      data: "Coupon Field: 'EXPIRED2026'",
      expected: "Input reflects entered string without UI layout collapse",
    },
    {
      step: "2",
      action: "Click button 'Apply Code' (POST /api/v1/cart/apply)",
      data: "{ 'code': 'EXPIRED2026', 'cartId': 'C-8812' }",
      expected: "API returns 400 Bad Request; UI displays 'Coupon expired'",
    },
    {
      step: "3",
      action: "Database Inspection (SQL)",
      data: "SELECT discount_amt FROM carts WHERE id = 'C-8812';",
      expected: "discount_amt persists at 0.00 without writing NULL",
    },
  ];

  const profileUpdateHeaders = [
    "Step",
    "Action Movement",
    "Input Data",
    "Integrated Observable Truth",
  ];
  const profileUpdateAccessors = ["step", "action", "data", "expected"];
  const profileUpdateRows = [
    {
      step: "1",
      action: "Navigate to Profile Settings",
      data: "User Account: 48291",
      expected: "Profile view loads with existing record attributes",
    },
    {
      step: "2",
      action: "Type in field 'Phone Number'",
      data: "Value: '555-999-8888'",
      expected: "Input masks numeric string to standard regional format",
    },
    {
      step: "3",
      action: "Click button 'Save Changes'",
      data: "Payload: PATCH /api/v1/users/48291",
      expected: "API responds with 200 OK; UI renders 'Saved' confirmation banner",
    },
    {
      step: "4",
      action: "Execute SQL Persistence Verification",
      data: "SELECT phone FROM users WHERE id = 48291;",
      expected: "Database column returns '5559998888' matching payload",
    },
  ];

  const qaPairs = [
    {
      question: "What differentiates concrete test data from vague placeholders?",
      answer: "Concrete test data provides selectable, executable strings, valid relational keys, and exact state flags. Placeholders such as 'valid account' or 'admin user' describe conceptual categories without supplying runnable inputs, forcing downstream engineers to guess configurations.",
    },
    {
      question: "Where should extensive payloads or large bulk datasets reside?",
      answer: "Keep individual issue tickets focused and lightweight. Inline only the minimum reproduction coordinates and keys directly in the action steps. Large payloads, JSON arrays, and extensive multi-tenant setups belong in attached files or the centralized Product Data Sheet.",
    },
    {
      question: "How is customer privacy maintained when reporting issues using production-like data?",
      answer: "Production Data Sanctity is strictly enforced. Live customer PII, raw passwords, authentication tokens, and payment secrets must never enter tickets. Data must be irreversibly scrubbed, synthetic test personas utilized, or database extracts masked before attachment.",
    },
    {
      question: "How does an issue reporter make data verifiable across the engineering pod?",
      answer: "Every dataset must be anchored with exact server-side timestamps, timezone offsets, build commits, and target environment tiers. Accompany inputs with verifiable payload contracts and SQL queries so engineers can inspect persistence directly on disk.",
    },
    {
      question: "How is shared test data prevented from rotting over time?",
      answer: "Tag shared datasets with explicit environment tiers and expiration schedules. Pair shared accounts with automated reset migrations or SQL setup scripts, and map static fixtures to living Check Cases rather than loose tickets.",
    },
    {
      question: "Why is a screenshot of data insufficient for issue reproduction?",
      answer: "Screenshots cannot be copied and pasted, introducing transcription errors during triage. Furthermore, images conceal invisible runtime attributes such as whitespace padding, character encodings, authorization headers, and raw database GUIDs.",
    },
  ];

  return (
    <>
      <Heading
        heading="Data in Issue Tickets"
        headingLevel="h2"
        id="data-in-issue-heading"
      />

      <CourseContent
        id="test-data-in-tickets"
        colorClass="lite-blue-r"
        data-testid="course-content-test-data"
      >
        <p>
          Providing <strong>test data</strong> or direct references to its
          source inside an issue ticket ensures clarity, execution speed, and
          reproducibility across the product lifecycle. A ticket containing
          embedded data becomes a <strong>single source of truth</strong> for
          every engineer, tester, and product owner evaluating the defect.
        </p>
        <p>
          Without embedded test data, development teams rely on assumptions,
          speculation, or fragmented conversations across Slack threads. Over
          time, unrecorded configuration states fade, making it difficult to
          reproduce defects, isolate root causes, or validate fixes.
        </p>
      </CourseContent>

      <Table
        heading="Why Embedding Test Data Matters"
        
        id="embedding-test-data"
        colorClass="green"
        data-testid="table-embedding-benefits"
        headers={embeddingBenefitsHeaders}
        accessors={embeddingBenefitsAccessors}
        rows={embeddingBenefitsRows}
      />

      <Table
        heading="Ways to Provide Data in an Issue"
        id="data-provision"
        colorClass="lite-blue-r"
        data-testid="table-data-provision"
        headers={dataProvisionHeaders}
        accessors={dataProvisionAccessors}
        rows={dataProvisionRows}
      />

      <Callout
        type="tip"
        title="Best Practices for Providing Data"
        id="callout-data-best-practices"
        data-testid="callout-data-best-practices"
        listItems={[
          "Always provide ready-to-use inputs so engineering teams can reproduce failures immediately.",
          "Maintain centralized wikis with curated datasets to ensure testing consistency across team members.",
          "For database checks, include runnable queries alongside expected result snippets to guide verification.",
          "Keep sensitive data masked; production customer PII must never be entered into issue tickets.",
        ]}
      />

      <CourseContent
        colorClass="red"
        heading="What is NOT Test Data"
        
        id="data-not-test-data"
        imagePosition="left"
        data-testid="course-content-not-test-data"
      >
        <p>
          Placeholders like <strong>“valid account”</strong>,{" "}
          <strong>“invalid credentials”</strong>, or{" "}
          <strong>“system admin”</strong> are <strong>not test data</strong>.
          These describe abstract categories rather than concrete, reproducible
          inputs. They fail to provide downstream engineers with executable
          values.
        </p>
        <p>
          A single screenshot or video containing text values is also{" "}
          <strong>not sufficient</strong>. Test data must exist as selectable,
          copy-pasteable text directly associated with the relevant action
          steps.
        </p>

        <p>
          <strong>Why vague placeholders degrade issue reports:</strong>
        </p>
        <ul>
          <li>
            <strong>Ambiguous State:</strong> A &quot;valid account&quot; can
            indicate a free tier, an enterprise tenant, or a suspended user—each
            branching into different execution paths.
          </li>
          <li>
            <strong>Reproduction Bottlenecks:</strong> Developers must interrupt
            investigations to manufacture test accounts, often failing to
            recreate the exact edge condition.
          </li>
          <li>
            <strong>Clarification Drag:</strong> Leads to repetitive
            back-and-forth inquiries regarding IDs, roles, or missing payloads.
          </li>
        </ul>

        <Callout
          type="note"
          title="Rule of Thumb"
          id="callout-rule-of-thumb"
          data-testid="callout-rule-of-thumb"
        >
          <p>
            If reproducing an issue requires an engineer to invent their own
            test data or seek setup clarification, the report is incomplete.
          </p>
        </Callout>
      </CourseContent>

      <CourseContent
        imageSrc="images/lms/issue/prereq/Data-InSteps.png"
        imageAlt="Test data listed in action steps"
        heading="Test Data in Action Steps"
        id="data-in-action-steps"
        colorClass="lite-blue-r"
        
        data-testid="course-content-data-action-steps"
      >
        <p>
          The most effective way to document data is{" "}
          <strong>directly inside the action steps</strong> of an issue report
          or Check Case. Data can also reside in a{" "}
          <strong>dedicated table within the ticket</strong>, or reference a
          centralized Product Data Sheet when handling extensive datasets. The
          requirement is proximity and direct copy-paste execution.
        </p>

        <p>This approach works best when:</p>
        <ul>
          <li>
            The test data is <strong>simple and self-contained</strong> (e.g., a
            username, coupon code, or product ID).
          </li>
          <li>
            The data is <strong>specific to the steps being tested</strong> and
            does not require multi-table configuration.
          </li>
          <li>
            The issue must be <strong>immediately reproducible</strong> by anyone
            reading it without auxiliary research.
          </li>
        </ul>

        <p>Operational benefits:</p>
        <ul>
          <li>
            Developers and testers can <strong>copy and paste values</strong>{" "}
            directly into the target system, eliminating manual entry typos.
          </li>
          <li>
            Reduces ambiguity concerning <strong>which record set</strong> to
            use, anchoring the data directly to each step.
          </li>
          <li>
            Maintains the issue report as a <strong>self-sufficient artifact</strong>{" "}
            where all required parameters are immediately available.
          </li>
        </ul>
      </CourseContent>

      <Table
        heading="Test Data Listed in Action Steps"
        
        id="data-action-steps"
        colorClass="green"
        data-testid="table-action-steps"
        headers={multiTierActionStepsHeaders}
        accessors={multiTierActionStepsAccessors}
        rows={multiTierActionStepsRows}
      />

      <Table
        heading="Example: Profile Update with Inline Test Data"
        id="data-profile-update"
        colorClass="lite-blue-r"
        data-testid="table-profile-update"
        headers={profileUpdateHeaders}
        accessors={profileUpdateAccessors}
        rows={profileUpdateRows}
      />

      <Callout
        type="tip"
        title="Best Practices for Test Data in Steps"
        id="callout-steps-data-practices"
        data-testid="callout-steps-data-practices"
        listItems={[
          "Embed test values directly in the action steps for scannability and copy-paste execution.",
          "Link action steps to living Check Cases where test data standards are formally defined.",
          "Combine UI verification with API payload and database state checks to confirm end-to-end persistence.",
          "Avoid hardcoding real customer records; rely exclusively on synthetic or pre-seeded test datasets.",
        ]}
      />

      <PrsnUttar
        heading="Data in Issue Tickets"
        id="qa-intro-data"
        data-testid="qa-section-data"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(DataInIssue);