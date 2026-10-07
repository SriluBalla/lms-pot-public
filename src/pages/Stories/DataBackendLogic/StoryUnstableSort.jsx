import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryUnstableSort() {
  return (
    <article className="story-module" id="story-unstable-sort">
      <Heading
        heading="Apex Logistics : Shipment Ledger : Duplicate Timestamps Trigger Ghost Row Pagination"
        headingLevel="h2"
        id="unstable-sort-heading"
      />

      <CourseContent
        imageSrc="images/story/PaginationGhost.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Paginated table showing duplicated rows jumping between pages"
      >
        <p>
          The logistics warehouse needed an audit ledger to review incoming freight receipts. 
          The acceptance criteria specified standard offset pagination: 50 records per page, 
          sorted by <code>created_at DESC</code> so operators would always see the newest shipments first.
        </p>
        <p>
          In staging, QA populated the database by clicking "Create Shipment" manually once every few seconds. 
          They clicked through Page 1, Page 2, and Page 3. Every row appeared sequentially, the record counts matched, 
          and the automated Playwright checks completed green.
        </p>
        <p>
          In production, bulk EDI integrations ingested 400 manifests simultaneously in an automated batch. 
          All 400 rows shared the exact same sub-second timestamp (<code>2026-10-06 14:00:00.000</code>). 
          Because PostgreSQL and MySQL do not guarantee deterministic row order when sorting keys contain identical 
          values, the query planner executed an arbitrary sort based on physical disk block reads.
        </p>
        <p>
          When an auditor loaded Page 1, the database returned 50 records. When they clicked Page 2, an arbitrary disk 
          shuffle re-evaluated the tie-breakers. Twelve records from Page 1 reappeared on Page 2, while fourteen 
          critical shipments were skipped completely and never rendered on screen.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Relational database non-deterministic sort tie-breaking on paginated queries 
          lacking a secondary unique primary key column (e.g., <code>ORDER BY created_at DESC, id DESC</code>).
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Populating test records manually with unique timestamps instead of 
          testing pagination against bulk batch inserts sharing identical creation times.
        </p>
      </Callout>

      <Columns
        heading="The Forensic Divergence"
        headingLevel="h3"
        columns={[
          {
            title: "QA Checking",
            colorClass: "red-c",
            itemsAs: "ul",
            items: [
              <><strong>Manual Seeding:</strong> Created test shipments individually with distinct timestamps spaced seconds apart.</>,
              <><strong>UI Surface Verification:</strong> Confirmed pagination buttons incremented page queries (<code>?page=2</code>) without cross-checking row IDs across pages.</>,
              <><strong>Ticket Silo:</strong> Passed the criteria because Page 2 returned 50 items as requested.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Tests the assembled ledger against bulk batch database dumps matching live EDI ingestion patterns.</>,
              <><strong>Determinism Audit:</strong> Compares row ID arrays between consecutive paginated queries to assert zero duplicate and zero skipped IDs.</>,
              <><strong>The Release Demo:</strong> Demonstrates paginated traversals on identical-timestamp datasets live, demanding composite tie-breakers before deployment.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-unstable-sort"
        heading="The Ghost Pagination"
        colorClass="prsn"
        qaPairs={[
          {
            question: "If a database column is indexed, isn't the sort order automatically consistent?",
            answer:
              "No. An index only groups matching values together. If 200 records share the exact same timestamp, the database engine returns them in whichever order physical storage pages happen to return from memory or disk. Without an explicit tie-breaker like the auto-incrementing ID, the database is free to shuffle those 200 rows differently on every query.",
          },
          {
            question: "How does a POT catch pagination bugs during exploratory testing?",
            answer:
              "A POT never tests pagination on five hand-crafted records. At the Settled Threshold, the POT seeds hundreds of records with identical timestamps using direct SQL scripts, navigates between pages, and audits the payload IDs across network responses to ensure records neither repeat nor disappear.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryUnstableSort);