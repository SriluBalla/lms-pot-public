import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import PrintButton from "@components/Button/PrintButton";
import "@styles/Perm/Print.css";
import { memo } from "react";

function DataCheatsheet() {
  const testDataHeaders = ["Do", "Don’t"];
  const testDataAccessors = ["col1", "col2"];
  const testDataRows = [
    {
      col1: "Supply copy-pasteable, selectable string literals (IDs, payloads, query parameters).",
      col2: "Do not rely on static screenshots or videos to communicate test data values.",
    },
    {
      col1: "Specify explicit data criteria (role permissions, account ledger balance, expiration offsets).",
      col2: "Do not use vague placeholders like 'valid account', 'admin user', or 'invalid data'.",
    },
    {
      col1: "Maintain large, reusable, multi-tenant datasets in a centralized Product Data Sheet or wiki.",
      col2: "Do not scatter configuration notes and credentials across Slack threads or personal notes.",
    },
    {
      col1: "Provide read-only SQL queries or API payloads with expected persisted column values.",
      col2: "Do not assume database state without verification or execute mutating scripts directly from tickets.",
    },
    {
      col1: "Enforce Production Data Sanctity: use synthetic, masked, or scrubbed seed records.",
      col2: "Do not paste live customer PII, raw passwords, or unmasked authentication secrets into tickets.",
    },
  ];

  const preconditionsHeaders = ["Do", "Don’t"];
  const preconditionsAccessors = ["col1", "col2"];
  const preconditionsRows = [
    {
      col1: "Actively construct required states via preceding steps, SQL locators, or API seed scripts.",
      col2: "Do not write passive starting wishes like 'User must be logged in as an Admin'.",
    },
    {
      col1: "Use chronological step sequencing where yesterday's verified pass becomes today's setup.",
      col2: "Do not duplicate repetitive registration or checkout steps inside every isolated check.",
    },
    {
      col1: "Document environment-specific tier markers (DEV, QA, Staging) and configuration flags.",
      col2: "Do not assume permissions, third-party sandboxes, or database seeds match across tiers.",
    },
    {
      col1: "State the responsible escalation contact and documentation link if state setup is restricted.",
      col2: "Do not leave an unexecutable starting state unexplained when permissions are locked.",
    },
    {
      col1: "Mark unknown preconditions explicitly as 'Data Setup Unknown' and investigate the data pipeline.",
      col2: "Do not guess configurations or silently bypass unverified system states.",
    },
  ];

  const qaPairs = [
    {
      question: "Why are passive prerequisites eliminated in high-quality test documentation?",
      answer: "Passive statements like 'User is an Admin' or 'Account balance > $500' leave execution to chance. When shared accounts cycle passwords, staging databases perform nightly resets, or permissions drift, execution halts. Conditions must be actively constructed, queried via deterministic SQL locators, or linked to verified fixtures.",
    },
    {
      question: "What differentiates concrete test data from placeholder categories?",
      answer: "Concrete test data supplies exact, copy-pasteable inputs and explicit criteria (such as status = 'ACTIVE' and role_id = 1). Placeholders like 'valid account' describe abstract categories without providing runnable inputs, forcing downstream engineers to guess configurations.",
    },
    {
      question: "Where should extensive payloads and shared environment accounts reside?",
      answer: "Keep individual issue tickets and Check Cases lightweight. Embed only the minimum reproduction values and entity keys directly in the action steps. Large payloads, JSON arrays, and multi-tenant credentials belong in centralized, environment-tagged Product Data Sheets.",
    },
    {
      question: "How do screenshots and machine-readable text interact in technical evidence?",
      answer: "Screenshots define visual context, rendering alignment, and UI anchors. Text values provide copy-pasteable accuracy for IDs, URLs, and payloads. Relying on an image alone causes transcription typos and conceals runtime metadata like whitespace, tokens, and response headers.",
    },
    {
      question: "What is the single operational rule for test data and prerequisite management?",
      answer: "Decouple transient data from immutable functional logic. Keep executable variables centralized in living Product Data Sheets or structured step tables so that an environment rebuild, credential cycle, or schema change requires updating one source of truth rather than hundreds of individual tests.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-data-prereq"
        label="Print Data and Prerequisites Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-data-prereq">
        <Heading
          heading="Data & Prerequisites Cheat Sheet"
          headingLevel="h2"
          id="data-prereq-cheatsheet-heading"
        />

        <CourseContent
          heading="Data & Preconditions Operational Blueprint"
          id="data-prereq-cheatsheet"
          colorClass="lite-blue-r"
          
          imageSrc="images/lms/issue/prereq/Data-Overview.png"
          imageAlt="Data and Prerequisites Architecture"
          data-testid="course-content-cheatsheet-intro"
        >
          <p>
            Deterministic data and explicit state construction represent the{" "}
            <strong>foundation of reproducible system validation</strong>.
            Without verified records and concrete starting criteria, even the
            most rigorous execution steps collapse into guesswork.
          </p>
          <p>
            This executive cheat sheet codifies the professional standards,
            anti-patterns, and core rules for managing test data, database state,
            and preconditions across engineering pods.
          </p>
        </CourseContent>

        <Table
          heading="Test Data: Standards & Anti-Patterns"
          id="cheatsheet-testdata"
          colorClass="red"
          data-testid="table-cheatsheet-testdata"
          headers={testDataHeaders}
          accessors={testDataAccessors}
          rows={testDataRows}
        />

        <Table
          heading="Preconditions & Starting States: Standards & Anti-Patterns"
          id="cheatsheet-prereq"
          colorClass="red"
          data-testid="table-cheatsheet-prereq"
          headers={preconditionsHeaders}
          accessors={preconditionsAccessors}
          rows={preconditionsRows}
        />

        <Callout
          type="tip"
          title="The Centralized Source of Truth"
          id="callout-centralized-truth"
          data-testid="callout-centralized-truth"
        >
          <p>
            <strong>Decouple volatile variables from functional logic:</strong> Keep
            test data criteria and environment configurations centralized in a
            living Product Data Sheet. Capturing state construction once in an
            auditable repository preserves team velocity and eliminates
            recurring tribal knowledge taxes across the entire product lifecycle.
          </p>
        </Callout>

        <PrsnUttar
          heading="Data & Prerequisites Cheat Sheet"
          id="cheatsheet-qacontent"
          data-testid="qa-cheatsheet-data"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(DataCheatsheet);