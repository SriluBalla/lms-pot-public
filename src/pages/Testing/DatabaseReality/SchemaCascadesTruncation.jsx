import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function SchemaCascadesTruncation() {
  const failureHeaders = ["Failure Pattern", "UI Manifestation", "Database Reality", "Preventative POT Audit"];
  const failureRows = [
    [
      "Silent Truncation",
      "UI displays a long 60-character business name without error",
      "Database column is `VARCHAR(30)`; database driver truncated the text silently on insert",
      "Query column definitions: `SELECT column_name, character_maximum_length FROM information_schema.columns`",
    ],
    [
      "The Orphan Cascade",
      "User deletes a parent project; project disappears from screen",
      "Child tasks remain in `tasks` table with a dangling `project_id` foreign key",
      "Inspect child tables after deletion: `SELECT * FROM tasks WHERE project_id = 'deleted_id'`",
    ],
    [
      "The Soft-Delete Trap",
      "User clicks 'Archive Item'; item is removed from view",
      "`is_deleted` flag is set to `TRUE`, but the unique index on `slug` still blocks re-creating the same name",
      "Attempt to re-create the archived resource; verify constraint handling across soft-deleted rows",
    ],
    [
      "Timezone Displacement",
      "User books meeting for 2:00 PM EST; confirmation shows 2:00 PM",
      "Timestamp stored in naive string format without UTC offset; shows as 7:00 PM for teammates",
      "Query raw timestamp columns to verify ISO-8601 formatting with proper UTC `timestamptz` storage",
    ],
  ];

  return (
    <>
      <CourseContent
        heading="Foreign Key Cascades & Schema Truncation"
        headingLevel="h2"
        colorClass="blue"
        id="schema-cascades-truncation"
        imageSrc="images/why/bomb.png"
        imagePosition="left"
        imageAlt="Database schema truncation and cascading foreign key failures"
      >
        <p>
          Bugs that live at the persistence layer are rarely loud crashes. They are silent data corruptions that erode user trust over time.
        </p>
        <p>
          Two of the most common persistence failures are <strong>silent truncation</strong> and <strong>broken foreign key cascades</strong>. In silent truncation, databases or ORMs accept long inputs but silently chop off characters beyond the column threshold. On screen, the field looks fine during that session. In the database, the customer&apos;s legal name or address is cut in half.
        </p>
        <p>
          Cascading failures occur when records are removed or archived. If foreign key relationships lack `ON DELETE CASCADE` or consistent soft-delete handling, child records become orphaned ghosts in the system. These ghosts cause periodic reporting discrepancies, broken exports, and system crashes down the road.
        </p>
      </CourseContent>

      <Table
        headers={failureHeaders}
        rows={failureRows}
        caption="Common Persistence Failures and Direct Audit Techniques"
      />

      <Callout variant="danger">
        <strong>The Orphan Record Danger:</strong> Never assume deleting a parent entity cleans up child records. Always inspect associated junction and child tables via SQL to verify that deletes either cascade properly or block cleanly with clear user feedback.
      </Callout>

      <PrsnUttar
        heading="Real Talk: Schema & Cascade Audits"
        id="prsn-schema-cascades"
        qaPairs={[
          {
            question: "Why do some databases silently truncate data instead of throwing an error?",
            answer:
              "Legacy databases and specific SQL modes (like non-strict MySQL configurations) are tuned to convert or chop data to fit column definitions without throwing fatal exceptions. This causes data loss without generating a single line of error logs.",
          },
          {
            question: "How do I audit soft-delete implementations effectively?",
            answer:
              "Query the database directly after deleting a record: `SELECT id, is_deleted, deleted_at FROM table WHERE id = '...'`. Then, verify whether global search, reporting dashboards, and unicity constraints handle the soft-deleted row properly.",
          },
        ]}
      />
    </>
  );
}

export default memo(SchemaCascadesTruncation);