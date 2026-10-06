import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function DatabaseNeverLies() {
  const realityColumns = [
    {
      title: "The Transient UI Layer (Volatile)",
      colorClass: "red-c",
      content: (
        <ul>
          <li><strong>Memory-Bound State:</strong> React useState, Redux, or Pinia caching values in the browser tab.</li>
          <li><strong>Optimistic Reflection:</strong> The UI updates numbers immediately before backend writes complete.</li>
          <li><strong>Disappears on Refresh:</strong> Hard reload (Ctrl+Shift+R) clears client memory and exposes missing records.</li>
          <li><strong>Masks Data Loss:</strong> A record rendered on screen might have completely bypassed the database.</li>
        </ul>
      ),
    },
    {
      title: "The Persistent SQL Layer (Ground Truth)",
      colorClass: "green-c",
      content: (
        <ul>
          <li><strong>Disk Reality:</strong> Data is written to durable storage within an active transactional commit.</li>
          <li><strong>Relational Proof:</strong> Primary keys, foreign key constraints, and default tenant partitions exist.</li>
          <li><strong>Audit Trail Truth:</strong> Immutable timestamps (`created_at`, `updated_at`, `deleted_at`) verify the write.</li>
          <li><strong>Unyielding Semantics:</strong> If a row does not exist in the table, the business event did not occur.</li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <CourseContent
        heading="The Database Never Lies: Direct SQL Audits"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="database-never-lies"
        imageSrc="images/why/redGreen.png"
        imagePosition="right"
        imageAlt="Direct SQL inspection vs superficial UI checks"
      >
        <p>
          You can fool the browser DOM. You can mock network responses. But you cannot fool a relational database table. The database is the ultimate arbiter of system truth.
        </p>
        <p>
          Most functional testing suffers from surface blindness. A tester inputs a new customer record, sees a table row pop up in the web app, and marks the check as passed. But what actually got persisted? Did the billing address save, or was it dropped because of a schema mismatch? Was the tenant ID populated, or will that record vanish as soon as another organization logs in?
        </p>
        <p>
          A Product Owner in Test does not accept UI confirmation alone. By running targeted read queries (`SELECT`) directly against lower-environment database replicas, you confirm whether data persists accurately down to the column level.
        </p>
      </CourseContent>

      <Columns columns={realityColumns} />

      <Callout variant="warning">
        <strong>The Database Ground Truth Axiom:</strong> The user interface is an interpretation; the database table is the reality. If an action looks successful on screen but leaves no trace in the database, you have certified an illusion.
      </Callout>

      <PrsnUttar
        heading="Real Talk: Direct SQL Audits"
        id="prsn-db-never-lies"
        qaPairs={[
          {
            question: "Why should a tester write SQL queries when the app already has a search and listing screen?",
            answer:
              "App listing screens frequently use cached queries, apply hardcoded filters, or hide database columns that failed to populate. Running a direct `SELECT * FROM table WHERE id = '...'` reveals exact column values, nulls, default fallbacks, and real data types.",
          },
          {
            question: "Is it safe for a tester to query the database directly?",
            answer:
              "Yes, provided you are operating on lower environments (Dev, Test, QA, Staging) with read-only credentials. A POT secures read replica access early to audit tables without risking unintended table locks or data loss.",
          },
        ]}
      />
    </>
  );
}

export default memo(DatabaseNeverLies);