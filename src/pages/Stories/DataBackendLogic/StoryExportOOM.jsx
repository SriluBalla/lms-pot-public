import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";

function StoryExportOOM() {
  return (
    <article className="story-module" id="story-export-oom">
      <Heading
        heading="DataPulse : Analytics Reporting : Memory Allocation Crash on Large CSV Export"
        headingLevel="h2"
        id="export-oom-heading"
      />

      <CourseContent
        imageSrc="images/story/ExportOOM.png"
        imagePosition="right"
        colorClass="purple-r"
        imageAlt="Server memory spike triggering Out Of Memory container crash on export"
      >
        <p>
          An analytics platform added an "Export to CSV" button to its activity reporting dashboard. 
          The acceptance criteria were straightforward: clicking the button downloads a CSV file containing 
          all ledger entries matching the active date filters.
        </p>
        <p>
          In lower environments, testing was fast and clean. The QA engineer opened an account containing 40 sample 
          rows, clicked "Export to CSV," and downloaded a 3KB spreadsheet in under 200 milliseconds. Automated 
          Playwright checks verified the download file event, asserted that the header row matched the column names, 
          and passed the ticket.
        </p>
        <p>
          In production, an enterprise client requested a full yearly export containing 650,000 transaction records. 
          The Node.js backend endpoint executed a standard <code>SELECT *</code> query, loaded all 650,000 rows into a 
          single contiguous in-memory JavaScript array, and iterated over the array to build a multi-megabyte string.
        </p>
        <p>
          The memory heap shot past the container's 512MB RAM limit in seconds. The Linux kernel triggered an 
          Out-Of-Memory (OOM) kill, terminating the container process immediately. Because the container was part 
          of a shared API cluster, the crash interrupted active checkout sessions, user logins, and webhook workers 
          across unrelated accounts.
        </p>
      </CourseContent>

      <Callout type="danger" compact>
        <p>
          <strong>Root Cause:</strong> Loading unbounded database query results into an in-memory application heap 
          rather than streaming rows sequentially from the database cursor directly through the HTTP response socket.
        </p>
      </Callout>

      <Callout type="warning" compact>
        <p>
          <strong>Missed Opportunity:</strong> Verifying export features only against toy datasets in staging instead 
          of evaluating memory usage curves and backpressure against enterprise volume profiles.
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
              <><strong>Toy Data Testing:</strong> Verified functionality using dozens of manually populated test rows.</>,
              <><strong>File Format Focus:</strong> Checked that the downloaded spreadsheet had correct CSV delimiters and column names.</>,
              <><strong>Resource Blindness:</strong> Never observed backend container CPU and RAM telemetry during file generation.</>,
            ],
          },
          {
            title: "POT Testing 360°",
            colorClass: "green-c",
            itemsAs: "ul",
            items: [
              <><strong>The Settled Threshold:</strong> Assesses file generation against production-scale datasets seeded directly into test databases.</>,
              <><strong>Streaming Pipeline Audit:</strong> Verifies the backend uses database cursors and chunked HTTP transfer encoding without bloating memory heaps.</>,
              <><strong>The Release Demo:</strong> Demonstrates a 500,000-row export with live container memory monitoring displayed side-by-side, proving flat RAM consumption.</>,
            ],
          },
        ]}
      />

      <PrsnUttar
        id="prsn-export-oom"
        heading="The In-Memory Trap"
        colorClass="prsn"
        qaPairs={[
          {
            question: "Why is loading records into an in-memory array so dangerous for large exports?",
            answer:
              "In languages like JavaScript or Python, an in-memory object takes several times more memory than its raw database representation. Loading hundreds of thousands of records simultaneously exhausts the container's memory ceiling, causing the host operating system to terminate the process without warning.",
          },
          {
            question: "How does a POT test for memory leaks on data-heavy features?",
            answer:
              "A POT doesn't just look at the browser download prompt. During exploratory testing, the POT opens container metrics (like Docker stats or CloudWatch metrics) and triggers large exports to verify that RAM usage remains flat via streaming pipelines instead of spiking until the container dies.",
          },
        ]}
      />
    </article>
  );
}

export default memo(StoryExportOOM);