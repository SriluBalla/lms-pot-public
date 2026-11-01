import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import IssueExample from "@components/Course/IssueExample";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SQLWikis() {
  const sqlTemplatesHeaders = ["Goal", "Template", "Notes"];
  const sqlTemplatesAccessors = ["goal", "template", "notes"];
  const sqlTemplatesRows = [
    {
      goal: "Find user by email",
      template: (
        <code>
          SELECT id, email, role, status, updated_at
          <br />
          FROM users
          <br />
          WHERE email = 'qa_user01@example.com';
        </code>
      ),
      notes: "Expects 1 row. Include created_at if duplicate rows exist.",
    },
    {
      goal: "Latest orders for a user",
      template: (
        <code>
          SELECT id, total, status, created_at
          <br />
          FROM orders
          <br />
          WHERE user_id = 123
          <br />
          ORDER BY created_at DESC LIMIT 5;
        </code>
      ),
      notes: "Attach the query result export and reference the target order ID in steps.",
    },
    {
      goal: "Check duplicate records",
      template: (
        <code>
          SELECT email, COUNT(*) AS cnt
          <br />
          FROM users
          <br />
          GROUP BY email
          <br />
          HAVING COUNT(*) &gt; 1;
        </code>
      ),
      notes: "Exports the duplicate result set for triage and schema constraint review.",
    },
    {
      goal: "Verify persistence after action",
      template: (
        <code>
          /* After UI updates phone */
          <br />
          SELECT phone, updated_at
          <br />
          FROM users
          <br />
          WHERE id = 123;
        </code>
      ),
      notes: "Execute immediately after UI mutation; align execution timestamp with log traces.",
    },
  ];

  const qaSqlPairs = [
    {
      question: "Why provide a read-only SQL query instead of describing data in text?",
      answer: "A SQL query removes ambiguity and ensures the failure is deterministic. Any engineer can run the exact query to isolate matching records and inspect column state without guesswork.",
    },
    {
      question: "What technical parameters must accompany database evidence?",
      answer: "Specify the environment tier, database name or schema, locator keys (such as email or GUID), expected column list, expected row count, and exported machine-readable results with timezone-stamped execution times.",
    },
    {
      question: "How is database evidence handled safely across shared systems?",
      answer: "Run queries using strictly read-only credentials against lower-environment replicas. Restrict queries to necessary columns, mask customer PII, and attach structured CSV or text exports instead of console screenshots.",
    },
    {
      question: "Why are server-aligned timestamps essential in SQL evidence?",
      answer: "Server timestamps allow database records to be correlated directly with network HAR logs, worker queue tasks, and application server telemetry, confirming write paths and persistence timing.",
    },
    {
      question: "How should multiple returned records be documented when only one is expected?",
      answer: "Record the row count discrepancy in the ticket. Attach the full CSV export, document the expected uniqueness constraint, and provide a refined query with timestamp filters to expose the duplicate state.",
    },
    {
      question: "Where should large or reusable datasets be maintained?",
      answer: "Maintain persistent datasets in centralized Product Data Sheets or wikis. Check cases and issue reports link to these living sources to prevent data rotting and duplication.",
    },
    {
      question: "How can database validation occur when direct database access is restricted?",
      answer: "Request an authorized read-only export or output snippet from an engineer or DBA, or supply the correlation ID and API transaction payload so backend engineers can trace persistence paths in logs.",
    },
  ];

  const qaWikiPairs = [
    {
      question: "Why store test data in a wiki or Product Data Sheet instead of tickets?",
      answer: "Complex multi-tenant setups and shared credentials decay quickly when hardcoded into individual tickets. A centralized document establishes a single source of truth, eliminates seed rot, and keeps tickets lightweight.",
    },
    {
      question: "What operational advantages do centralized test data documents provide?",
      answer: "They support consistent multi-scenario execution, accelerate team onboarding, simplify schema updates across environments, and prevent test runners from colliding on identical accounts.",
    },
    {
      question: "How should test data in wikis be structured?",
      answer: "Organize records by application module (Authentication, Cart, Billing) and user role. Label data by environment tier (QA, Staging, Production sandbox) and document expiration dates.",
    },
    {
      question: "What elements are required when documenting datasets in a wiki?",
      answer: "State generation steps (SQL seeds, API requests, admin workflows), credential sets, environment boundaries, and revision timestamps to indicate dataset freshness.",
    },
    {
      question: "Which tools are suitable for maintaining shared test datasets?",
      answer: "Version-controlled Markdown repositories for schema-aligned datasets, internal wikis for role and persona catalogues, and structured tables for quick filtering and lookup.",
    },
    {
      question: "How should issue reports and check cases reference wiki data?",
      answer: "Reference the specific section or anchor link in the Product Data Sheet rather than duplicating setup steps. This preserves test immutability while maintaining full execution traceability.",
    },
  ];

  return (
    <>
      <Heading
        heading="SQL Queries and Data Wikis in Issue Evidence"
        headingLevel="h2"
        id="sql-wikis-heading"
      />

      <CourseContent
      colorClass="lite-blue-r"
        imageSrc="images/lms/issue/prereq/Data-SQL.png"
        imageAlt="Using SQL to provide reproducible test data"
        heading="SQL Queries for Test Data and Persistence Verification"
        id="data-sql-steps"
      >
        <p>
          When an issue depends on backend state, providing a{" "}
          <strong>read-only SQL query</strong> with{" "}
          <strong>step-by-step execution instructions</strong> enables engineers
          to fetch the exact records needed to reproduce and verify the defect.
          Direct SQL audits bypass client-side caching illusions and inspect
          persistence ground truth.
        </p>

        <p>
          <strong>Required metadata for SQL evidence:</strong>
        </p>
        <ul>
          <li>
            <strong>Environment &amp; Database:</strong> Specify the target tier
            (e.g., <code>QA</code>, <code>Staging</code>) alongside the database name and schema.
          </li>
          <li>
            <strong>Locator Key:</strong> Record the parameter (email, user GUID,
            order number) and its origin.
          </li>
          <li>
            <strong>Expected Schema &amp; Row Count:</strong> Note expected columns
            and the anticipated row volume (e.g., <em>“exactly 1 row”</em>).
          </li>
          <li>
            <strong>Execution Path:</strong> Provide clean, read-only SQL queries
            ready for execution.
          </li>
          <li>
            <strong>Exported Output:</strong> Attach structured CSV or TXT results
            with an explicit server timestamp.
          </li>
        </ul>
      </CourseContent>

      <Table
        heading="SQL Templates for Common Persistence Checks"
        
        id="data-sql-templates"
        colorClass="lite-blue"
        headers={sqlTemplatesHeaders}
        accessors={sqlTemplatesAccessors}
        rows={sqlTemplatesRows}
      />

      <IssueExample
        heading="Order Total Persistence Mismatch"
        
        labels={{ evidence: "SQL Evidence:", why: "Diagnostic Value:" }}
        symptom={
          <>
            Dashboard displays latest order total as $1,000.00, but refreshing the
            view renders $975.00.
          </>
        }
        evidence={[
          <>
            Account Lookup:{" "}
            <code>
              SELECT id, email FROM users WHERE email = 'qa_user01@example.com';
            </code>
          </>,
          <>
            Order Record:{" "}
            <code>
              SELECT id, total, created_at FROM orders WHERE user_id = 123 ORDER BY created_at DESC LIMIT 1;
            </code>
          </>,
        ]}
        why={
          <>
            Demonstrates the discrepancy originates at the storage layer rather than
            front-end rounding: the persisted order row stores $975.00 while the dashboard
            reads a stale aggregation.
          </>
        }
        attach={
          <>
            <code>user_lookup.csv</code>, <code>latest_order.csv</code> (exported at 2026-10-31 10:32 EDT)
          </>
        }
        issueTitle={
          <>
            Billing: Orders: Dashboard summary reflects $1,000.00 while orders table persists $975.00 for user 123
          </>
        }
        expectedActual={{
          expected: (
            <>
              Dashboard summary and persisted database order row both reflect $1,000.00.
            </>
          ),
          actual: (
            <>
              Dashboard renders $1,000.00 while direct SQL query confirms orders table committed $975.00.
            </>
          ),
        }}
      />

      <Callout
        type="tip"
        title="Best Practices for Database Evidence"
        id="callout-db-best-practices"
        listItems={[
          "Execute queries strictly with read-only permissions on lower-environment replicas.",
          "Record timestamps with timezone offsets to correlate records with application server logs.",
          "Export query results to structured CSV or TXT files rather than taking screenshots of database consoles.",
          "Limit SELECT statements to essential columns and scrub sensitive customer data or credentials.",
          "When direct database access is restricted, coordinate with backend engineers to capture query outputs with timestamps.",
        ]}
      />

      <PrsnUttar
        heading="SQL Queries for Test Data and Persistence Verification"
        
        id="qa-data-sql"
        qaPairs={qaSqlPairs}
      />

      <CourseContent
        imageSrc="images/lms/issue/prereq/Data-Wikis.png"
        imageAlt="Test data maintained in wikis"
        heading="Decoupling Shared Datasets into Centralized Wikis"
        
        colorClass="lite-blue-r"
        
        id="data-wikis"
      >
        <p>
          Complex datasets and shared credentials degrade quickly when duplicated
          across multiple individual tickets. Datasets requiring reuse across
          entire feature sets belong in{" "}
          <strong>centralized Product Data Sheets and wikis</strong>. This
          guarantees engineering pods operate against verified, synchronized test
          states without rebuilding setups from scratch.
        </p>

        <p>
          <strong>Operational advantages of centralized data wikis:</strong>
        </p>
        <ul>
          <li>
            <strong>Single Source of Truth:</strong> Centralizes accounts, entity
            IDs, and system setup parameters in an auditable repository.
          </li>
          <li>
            <strong>Cross-Scenario Reusability:</strong> Standardized accounts and
            records support multiple user flows across development cycles.
          </li>
          <li>
            <strong>Efficient Maintenance:</strong> When schemas or environments
            change, updating the central wiki updates the test suite without
            rewriting historical tickets.
          </li>
          <li>
            <strong>Streamlined Onboarding:</strong> New team members execute
            validations immediately using pre-seeded, verified records.
          </li>
        </ul>

        <p>
          <strong>Standardizing test data documentation:</strong>
        </p>
        <ul>
          <li>
            <strong>Define State Conditions:</strong> Document generation steps
            via SQL scripts, API calls, or setup flows.
          </li>
          <li>
            <strong>Group by Domain and Role:</strong> Organize data by feature
            module (e.g., Checkout, Authentication, Subscriptions) and actor claims.
          </li>
          <li>
            <strong>Isolate Environments:</strong> Label records explicitly by
            environment tier (DEV, QA, Staging).
          </li>
          <li>
            <strong>Maintain Freshness Timestamps:</strong> Date-stamp record updates
            to detect expired seeds or retired accounts.
          </li>
          <li>
            <strong>Reference via Links:</strong> Link tickets directly to the
            corresponding wiki section instead of embedding redundant setup blocks.
          </li>
        </ul>
      </CourseContent>

      <Callout
        type="tip"
        title="Best Practices for Test Data Management"
        id="callout-wiki-best-practices"
        listItems={[
          "Tag datasets with target environments (QA, Staging) to prevent cross-tier confusion.",
          "Use structured tabular layouts for roles, accounts, and entity IDs for fast scanning.",
          "Include explicit setup, reset, and teardown instructions for complex states.",
          "Date-stamp updates to maintain visibility into record lifecycle and schema compatibility.",
          "Link living Check Cases directly to the corresponding dataset sections.",
        ]}
      />

      <PrsnUttar
        heading="Decoupling Shared Datasets into Centralized Wikis"
        id="qa-data-wikis"
        colorClass="lite-blue"
        qaPairs={qaWikiPairs}
      />
    </>
  );
}

export default memo(SQLWikis);