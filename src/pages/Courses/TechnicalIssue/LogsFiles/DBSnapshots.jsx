import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function DBSnapshots() {
  return (
    <>
      <hr />
      <CourseContent
        imageSrc={`images/lms/issue/fileslogs/DB-Snapshot.png`}
        colorClass="lite-blue-r"
        imageAlt="Database snapshot and queries for persistence validation"
        heading="DB Snapshots / Queries: Validates Persistence State"
        headingLevel="h2"
        id="db-snapshots-queries"
      >
        <p>
          Sometimes an issue isn’t just UI—it’s whether the{" "}
          <strong>data was correctly written, updated, or deleted</strong>. DB
          snapshots or query results validate persistence and expose silent
          failures.
        </p>

        <h4>Why DB Snapshots / Queries Matter</h4>
        <ul>
          <li>Verify if UI actions actually commit data to the database.</li>
          <li>
            Highlight discrepancies between displayed data and stored records.
          </li>
          <li>Prove data loss, duplication, or corruption.</li>
          <li>Enable trace through ETL pipelines or replication delays.</li>
        </ul>

        <h4>Attach DB Queries When…</h4>
        <ul>
          <li>Records appear in UI but not in DB (phantom/ghost entries).</li>
          <li>Deletions in UI don’t remove records from persistence.</li>
          <li>Data sync between environments is inconsistent.</li>
          <li>
            Critical values (balances, permissions) don’t match system of
            record.
          </li>
        </ul>

        <IssueExample
          heading="Example Scenario 1 — User Profile Not Saved"
          headingLevel="h4"
          labels={{ evidence: "DB Query:", why: "Why It Matters:" }}
          symptom={<>User updates phone number → UI shows success.</>}
          evidence={
            <>
              {" "}
              <code>SELECT phone FROM users WHERE id=123;</code> still shows the
              old number.{" "}
            </>
          }
          impact={<>User believes data saved, but persistence failed.</>}
          why={<>Query proves the update never reached the database.</>}
          attach={
            <>
              <code>profile_update.png</code> + <code>db_query_result.csv</code>
            </>
          }
          issueTitle={
            <>“Profile update shows success in UI but DB not updated.”</>
          }
        />

        <IssueExample
          heading="Example Scenario 2 — Duplicate Orders"
          headingLevel="h4"
          labels={{ evidence: "DB Query:", why: "Why It Matters:" }}
          symptom={
            <>User submits an order once, but backend shows two entries.</>
          }
          evidence={
            <>
              <code>
                SELECT * FROM orders WHERE user_id=456 ORDER BY created_at DESC;
              </code>{" "}
              returns 2 identical rows within milliseconds.
            </>
          }
          impact={<>Financial risk; incorrect billing/shipping.</>}
          why={<>Snapshot validates duplicate insertion.</>}
          attach={
            <>
              <code>order_ui.png</code> + <code>order_query_results.csv</code>
            </>
          }
          issueTitle={
            <>“Duplicate order records created in DB for single user action.”</>
          }
        />

        <Callout
          type="tip"
          title="Best Practices for Database Evidence"
          listItems={[
            "Always timestamp queries to align with reported issue time.",
            "Use read-only access when running queries.",
            "Export query results to .csv or .txt (avoid screenshots).",
            "Highlight before vs after snapshots for clarity.",
            "If DB access is restricted, request a developer/DBA screenshot with output.",
          ]}
        />

        <p>
          DB queries are the <strong>truth serum</strong> for persistence
          issues.
        </p>
      </CourseContent>
      <HeroTable
        heading="UI vs DB Snapshots: Why Persistence Validation Matters"
        id="db-snapshot-vs-ui"
        colorClass="lite-blue-r"
        headers={["UI Action", "DB Snapshot Result", "Why It Matters"]}
        accessors={["col1", "col2", "col3"]}
        rows={[
          {
            col1: "User updates phone (sees success)",
            col2: "DB still shows old phone",
            col3: "Confirms no persistence → silent data loss",
          },
          {
            col1: "User deletes a record in UI",
            col2: "DB shows record still active",
            col3: "UI-only removal; backend never deleted",
          },
          {
            col1: "User places one order",
            col2: "DB reveals two identical rows",
            col3: "Duplicate persistence → financial/compliance risk",
          },
          {
            col1: "Dashboard shows total balance = $1,000",
            col2: "DB sum shows $975",
            col3: "Mismatch between system of record and UI",
          },
        ]}
      />
      // …
      <PrsnUttar
        heading="Attaching Files and Logs to Issues"
        id="qa-db-snapshots"
        qaPairs={[
          {
            question:
              "When should I pull a DB snapshot versus relying on UI evidence?",
            answer:
              "Any time the symptom suggests persistence problems—missing/duplicate records, totals that don’t add up, or actions that ‘succeed’ in the UI but don’t change stored data. The DB is the source of truth.",
          },
          {
            question: "How do I make DB evidence reproducible and safe?",
            answer:
              "Use read-only queries, include timestamp + environment + app version, and export the results to CSV/TXT. Redact PII and secrets. Avoid screenshots of query tools unless access prevents exports.",
          },
          {
            question: "What’s the minimum bundle for a persistence bug?",
            answer:
              "A timestamped UI screenshot, a read-only query result showing the stored state, and (if relevant) a related network HAR or correlation/request ID. This lets engineering trace the exact write path.",
          },
          {
            question: "Why capture before/after snapshots?",
            answer:
              "They isolate the write event. Showing state just before the action and just after proves whether the change reached the DB or was lost in transit, retries, or validation.",
          },
          {
            question: "What if I don’t have DB access?",
            answer:
              "Request a developer/DBA screenshot or exported result with timestamps, or pair your ticket with backend logs that reference the same correlation/request ID from your failing call.",
          },
          {
            question: "How do DB snapshots align with other artifacts?",
            answer:
              "Use the same timestamp window across UI screenshots, HAR, logs, and DB outputs. Cross-referencing by time and request ID removes guesswork and speeds triage.",
          },
        ]}
      />
    </>
  );
}

export default memo(DBSnapshots);
