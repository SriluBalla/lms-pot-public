import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function DatabaseRealityCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-database-reality"
        label="🖨 Print Database Reality & Persistence Checklist"
      />

      <article className="pcs-content" id="cheat-database-reality">
        <CourseContent
          heading="📑 The Database Reality & Persistence Cheat Sheet"
          id="database-reality-cheatsheet"
        >
          <p>
            The user interface is an interpretation; the database table is the enduring truth. 
            Use this cheat sheet as your operational reference to inspect column bounds, uncover orphan records, 
            and accelerate state manipulation through direct SQL audits.
          </p>
        </CourseContent>

        <HeroTable
          heading="🔍 Database Auditing: Do’s & Don’ts"
          id="cheatsheet-db-dodont"
          colorClass="dont"
          headers={["Do", "Don’t"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "Run direct SELECT queries against lower-environment replicas to confirm stored values.",
              col2: "Don’t rely solely on UI search or listing tables as proof of persistence.",
            },
            {
              col1: "Inspect column schema definitions (VARCHAR, INT, TIMESTAMPTZ) for character limits.",
              col2: "Don’t assume client-side input boundaries match backend column thresholds.",
            },
            {
              col1: "Verify child tables after deletes to ensure foreign key cascades left no orphan records.",
              col2: "Don’t assume deleting a parent entity automatically cleans up related data.",
            },
            {
              col1: "Use SQL UPDATE and INSERT scripts to stage complex edge states in seconds.",
              col2: "Don’t waste hours manually clicking through repetitive UI setup forms.",
            },
          ]}
        />

        <HeroTable
          heading="⚙️ Essential SQL Diagnostic Queries"
          id="cheatsheet-sql-queries"
          colorClass="blue"
          headers={["Audit Objective", "Target Query Pattern", "What You Verify"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "Verify Entity Write",
              col2: "SELECT * FROM users WHERE email = 'test@example.com';",
              col3: "Confirms record exists, tenant ID populated, and status flag is active.",
            },
            {
              col1: "Check Column Bounds",
              col2: "SELECT column_name, data_type, character_maximum_length FROM information_schema.columns WHERE table_name = 'profiles';",
              col3: "Detects potential silent truncation risks between UI form fields and schema capacity.",
            },
            {
              col1: "Audit Orphan Records",
              col2: "SELECT id FROM order_items WHERE order_id NOT IN (SELECT id FROM orders);",
              col3: "Uncovers dangling child records resulting from broken foreign key relationships.",
            },
            {
              col1: "Fast State Expiry",
              col2: "UPDATE subscriptions SET status = 'expired', end_date = NOW() - INTERVAL '1 day' WHERE account_id = '123';",
              col3: "Instantly sets an account into an expired edge state without manual waiting.",
            },
          ]}
        />

        <Callout type="tip" title="📌 The Persistence Ground Rule" compact>
          Every test action that modifies state must have an <strong>unambiguous database expectation</strong>. 
          When authoring Check Cases, write: <em>Click button Deactivate User = UI displays Inactive badge AND 
          SQL query verifies `users.is_active = FALSE` and `users.deactivated_at IS NOT NULL`</em>.
        </Callout>

        <PrsnUttar
          heading="Quick Reference: Database Reality"
          headingLevel="h2"
          id="cheatsheet-db-qacontent"
          qaPairs={[
            {
              question: "What is the biggest risk of testing only through the UI?",
              answer:
                "Silent truncation, dropped fields, and incorrect foreign key linkages. The UI can display a success badge while the database silently drops data or leaves orphaned rows that break downstream services.",
            },
            {
              question: "How do I obtain the necessary database access to run audits?",
              answer:
                "Request read-only credentials to the QA or staging database replica during feature intake. Read-only access allows you to inspect tables, schemas, and records without risk of modifying production data.",
            },
            {
              question: "Why is direct SQL manipulation preferred over UI setup?",
              answer:
                "Speed and repeatability. Setting up an expired account or high-volume dataset via the UI can take 20 minutes and is vulnerable to UI changes. A SQL script achieves the identical state in two seconds.",
            },
            {
              question: "How does a POT handle soft-deleted records?",
              answer:
                "Verify both the flag and the side effects: confirm that `is_deleted = TRUE`, that timestamps are recorded, that the record disappears from standard queries, and that unicity constraints allow creating replacement records if intended.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(DatabaseRealityCheatSheet);