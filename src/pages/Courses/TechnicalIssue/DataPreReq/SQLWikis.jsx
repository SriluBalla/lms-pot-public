import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SQLWikis() {
  return (
    <>
      <hr />
      <CourseContent
        imageSrc={`images/lms/issue/prereq/Data-SQL.png`}
        imageAlt="Using SQL to provide reproducible test data"
        heading="⛁ SQL Queries for Test Data"
        id="data-sql-steps"
      >
        <p>
          When the issue depends on backend state, include a{" "}
          <strong>read-only SQL query</strong> with{" "}
          <strong>step-by-step instructions</strong> so anyone can fetch the
          exact records needed to reproduce and verify the defect. This removes
          guesswork and makes re-tests fast.
        </p>

        <p>
          <strong>What to include with your SQL:</strong>
        </p>
        <ul>
          <li>
            <strong>Environment &amp; database</strong> (e.g., <code>QA</code>,{" "}
            <code>staging</code>, DB name/schema).
          </li>
          <li>
            <strong>Parameter or locator</strong> (email, ID, order number) and
            where it came from.
          </li>
          <li>
            <strong>Expected columns</strong> and{" "}
            <strong>expected row count</strong> (e.g., “1 row”).
          </li>
          <li>
            <strong>Exact run steps</strong> (connect → run → export → attach),
            with a safe, copyable query.
          </li>
          <li>
            <strong>Exported result</strong> (CSV/TXT) attached to the ticket
            with timestamp.
          </li>
        </ul>
      </CourseContent>

      <HeroTable
        heading="SQL Templates — Typical Needs"
        id="data-sql-templates"
        colorClass="course-color"
        headers={["Goal", "Template", "Notes"]}
        accessors={["goal", "template", "notes"]}
        rows={[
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
            notes:
              "Expect 1 row. If multiple, include created_at to disambiguate.",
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
            notes: "Attach CSV and reference specific order ID in steps.",
          },
          {
            goal: "Check duplicate records",
            template: (
              <code>
                SELECT email, COUNT(*) as cnt
                <br />
                FROM users
                <br />
                GROUP BY email
                <br />
                HAVING COUNT(*) &gt; 1;
              </code>
            ),
            notes: "If duplicates found, export list for dev triage.",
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
            notes: "Run immediately after the UI action; include timestamp.",
          },
        ]}
      />

      <IssueExample
        heading="Example — Order Mismatch Repro with SQL"
        headingLevel="h4"
        labels={{ evidence: "SQL / Results:", why: "Why It Matters:" }}
        symptom={
          <>
            Dashboard shows latest order total $1,000, but user sees $975 after
            refresh.
          </>
        }
        evidence={[
          <>
            Users:{" "}
            <code>
              SELECT id, email FROM users WHERE email='qa_user01@example.com';
            </code>
          </>,
          <>
            Orders:{" "}
            <code>
              SELECT id, total, created_at FROM orders WHERE user_id=123 ORDER
              BY created_at DESC LIMIT 1;
            </code>
          </>,
        ]}
        why={
          <>
            Proves discrepancy is not UI rounding — latest persisted order total
            differs from dashboard aggregate.
          </>
        }
        attach={
          <>
            {" "}
            <code>user_lookup.csv</code>, <code>latest_order.csv</code>{" "}
            (exported at 2025-09-03 10:32 ET){" "}
          </>
        }
        issueTitle={
          <>
            “Dashboard total mismatch vs persisted order total for
            qa_user01@example.com.”
          </>
        }
      />

      <Callout
        type="tip"
        title="Best Practices for Database Queries"
        listItems={[
          "Use a read-only role — never mutate data from the ticket.",
          "Add timestamp & timezone to your result notes for log alignment.",
          "Export results as CSV/TXT; avoid screenshots of query grids.",
          "Limit to necessary columns and redact PII if sharing broadly.",
          "If access is restricted, request a developer/DBA screenshot of the query output.",
        ]}
      />

      <PrsnUttar
        heading="SQL Queries as Test Data"
        id="qa-data-sql"
        qaPairs={[
          {
            question:
              "Why include a read-only SQL snippet instead of a verbal description?",
            answer:
              "A SQL query removes ambiguity and ensures the defect is reproducible. Anyone can run the same query to fetch the exact records and validate the behavior.",
          },
          {
            question: "What details must be included with SQL evidence?",
            answer:
              "Environment and database/schema, the locator used (such as email or ID), expected columns and row count, step-by-step run instructions, and an exported CSV/TXT with timestamp and timezone.",
          },
          {
            question: "How can SQL evidence be shared safely?",
            answer:
              "Run queries in read-only mode, restrict results to necessary columns, redact PII or secrets, and prefer CSV/TXT exports over screenshots whenever possible.",
          },
          {
            question: "What role do timestamps play in SQL evidence?",
            answer:
              "Timestamps with timezone allow SQL results to be correlated with logs, HAR captures, and API traces, enabling engineers to trace persistence or failure paths.",
          },
          {
            question: "What if multiple rows appear when only one is expected?",
            answer:
              "Document the discrepancy in the issue. Attach the full CSV, state the expected row count, and provide an additional query or filter to distinguish duplicates.",
          },
          {
            question:
              "Where should complex or reusable datasets be documented?",
            answer:
              "Maintain curated datasets in wikis or Check Cases. Reference them from tickets to ensure consistency and avoid duplication.",
          },
          {
            question:
              "How should SQL evidence be handled without direct DB access?",
            answer:
              "Request a developer or DBA to provide an export or screenshot with timestamps, or supplement the ticket with API/HAR captures and correlation IDs to allow backend traceability.",
          },
        ]}
      />

      <hr />

      {/* ===============================
   SECTION: Test Data in Wikis
   =============================== */}
      <CourseContent
        imageSrc={`images/lms/issue/prereq/Data-Wikis.png`}
        imageAlt="Test data maintained in wikis"
        heading="📚 Test Data in Wikis — Shared & Organized"
        id="data-wikis"
      >
        <p>
          Some test data is <strong>too complex</strong> or{" "}
          <strong>too frequently reused</strong> to live inside a single ticket.
          In these cases, it should be{" "}
          <strong>created, documented, and maintained in Wikis</strong>. This
          ensures everyone on the team has access to consistent, up-to-date test
          data without reinventing it each time.
        </p>

        <p>
          <strong>Why Wikis for Test Data?</strong>
        </p>
        <ul>
          <li>
            <strong>Centralized reference:</strong> One source of truth for test
            accounts, sample records, or system setup instructions.
          </li>
          <li>
            <strong>Reusable across tests:</strong> Same dataset can support
            multiple scenarios (e.g., payment users, expired coupons, admin
            accounts).
          </li>
          <li>
            <strong>Easy updates:</strong> When environments or schemas change,
            update once in the wiki instead of editing dozens of tickets.
          </li>
          <li>
            <strong>Onboarding &amp; knowledge transfer:</strong> New team
            members can immediately run tests with prepared data.
          </li>
        </ul>

        <p>
          <strong>How to Set Up &amp; Document Test Data in Wikis:</strong>
        </p>
        <ul>
          <li>
            <strong>Create data sets:</strong> Generate accounts, sample orders,
            or seeded records in the environment.
          </li>
          <li>
            <strong>Document creation steps:</strong> List SQL queries, API
            calls, or UI steps used to create the data.
          </li>
          <li>
            <strong>Organize by category:</strong> Separate by feature (Login,
            Cart, Payments, Admin) or by user role (Guest, Registered, System
            Admin).
          </li>
          <li>
            <strong>Track environment differences:</strong> Note if data lives
            in QA vs Staging vs Production.
          </li>
          <li>
            <strong>Update regularly:</strong> Data and environment may change
            several times during execution — document changes and date them in
            the wiki.
          </li>
          <li>
            <strong>Link from tickets:</strong> Instead of writing long data
            setups in every issue, link directly to the wiki section.
          </li>
        </ul>

        <p>
          <strong>Tools to Use:</strong>
        </p>
        <ul>
          <li>
            <strong>Confluence / Notion / Wiki.js:</strong> For structured
            pages, tables, and links.
          </li>
          <li>
            <strong>Markdown repos (GitHub/GitLab):</strong> For
            version-controlled test data docs.
          </li>
          <li>
            <strong>Google Sheets / Airtable:</strong> For lightweight,
            filterable test data tables.
          </li>
          <li>
            <strong>SQL/ETL scripts:</strong> Store sample queries in wikis with
            snippets for reuse.
          </li>
        </ul>
      </CourseContent>

      <Callout
        type="tip"
        title="Best Practices for Test Data Management"
        listItems={[
          "Keep data environment-tagged (QA, Staging, Prod) so readers know where it works.",
          "Use tables in wikis for accounts, roles, and IDs — easier to scan quickly.",
          "Always include setup + cleanup instructions (create, reset, delete).",
          "Date-stamp updates so teams know when data was last refreshed.",
          "Cross-link to Check Cases that depend on the dataset.",
        ]}
      />

      <PrsnUttar
        heading="Test Data as Wikis"
        id="qa-data-wikis"
        qaPairs={[
          {
            question: "Why store test data in a wiki instead of tickets?",
            answer:
              "Some data is too complex or reused across multiple scenarios. A wiki centralizes the source of truth, reduces duplication, and ensures teams always have the latest version.",
          },
          {
            question: "What benefits do wikis provide for test data?",
            answer:
              "They enable reuse across tests, simplify onboarding, make updates easier, and prevent scattered or outdated references.",
          },
          {
            question: "How should wiki data be organized?",
            answer:
              "Group data by feature (Login, Cart, Payments) or role (Guest, Admin). Separate by environment (QA, Staging, Production) and clearly mark differences.",
          },
          {
            question:
              "What should be included when documenting test data in a wiki?",
            answer:
              "Creation steps (SQL queries, API calls, UI flows), sample accounts or seeded records, environment notes, and date-stamped updates to show freshness.",
          },
          {
            question:
              "Which tools are suitable for maintaining test data wikis?",
            answer:
              "Confluence, Notion, or Wiki.js for structured pages; Markdown repos (GitHub/GitLab) for version control; Google Sheets or Airtable for lightweight tables.",
          },
          {
            question: "How should tickets reference wiki data?",
            answer:
              "Link directly to the relevant wiki section rather than duplicating setup steps. This keeps tickets concise while ensuring traceability and consistency.",
          },
        ]}
      />
    </>
  );
}

export default memo(SQLWikis);
