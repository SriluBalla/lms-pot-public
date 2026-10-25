import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

/**
 * CCVisualTypes.jsx
 * Defines the diagnostic categories of visual evidence used in Check Cases.
 * Bridges presentation layouts, frontend network telemetry, and persistent database integrity.
 */
function CCVisualTypes() {
  const visualPillarsHeaders = [
    "Evidence Type",
    "Diagnostic Objective",
    "Empirical Verification Criteria",
  ];
  const visualPillarsAccessors = ["type", "purpose", "elements"];
  const visualPillarsRows = [
    {
      type: <strong>Page / UI Only</strong>,
      purpose:
        "Establishes the visual Golden State baseline for layout, spacing, typography, and accessibility.",
      elements: (
        <ul>
          <li>
            <strong>Layout &amp; Spacing:</strong> Validating element alignment, margin tokens, and zero text overlap or clipping.
          </li>
          <li>
            <strong>Design System Parity:</strong> Confirming rendered DOM elements adhere to design tokens (color hex values, font weights, SVG icons).
          </li>
          <li>
            <strong>Responsive Viewports:</strong> Documenting behavior across standard breakpoints (375px mobile, 768px tablet, 1440px desktop).
          </li>
          <li>
            <strong>Accessibility Indicators:</strong> Verifying visual focus rings, non-color status cues, and text contrast compliance.
          </li>
        </ul>
      ),
    },
    {
      type: <strong>DevTools Telemetry</strong>,
      purpose:
        "Transforms hidden browser execution signals into concrete technical verification.",
      elements: (
        <ul>
          <li>
            <strong>Network Handshake:</strong> Confirming UI actions trigger the expected API requests with HTTP 200/201 status codes.
          </li>
          <li>
            <strong>Console Cleanliness:</strong> Verifying zero unhandled exceptions, runtime warnings, or CORS rejection logs.
          </li>
          <li>
            <strong>Computed CSS &amp; DOM State:</strong> Inspecting the Elements panel to verify active classes, aria attributes, or style overrides.
          </li>
          <li>
            <strong>Resource Integrity:</strong> Auditing asset waterfalls to prevent broken CDN links, font drops, or 404 images.
          </li>
        </ul>
      ),
    },
    {
      type: <strong>Multi-App / System Parity</strong>,
      purpose:
        "Validates systemic data consistency and state synchronization across decoupled entry points.",
      elements: (
        <ul>
          <li>
            <strong>Role Configuration Parity:</strong> Side-by-side verification of administrative toggles versus end-user permissions.
          </li>
          <li>
            <strong>Cross-Engine Rendering:</strong> Comparing WebKit (Safari), Chromium (Chrome/Edge), and Gecko (Firefox) layout engines.
          </li>
          <li>
            <strong>Asynchronous Synchronization:</strong> Verifying that mutations initiated on mobile clients propagate to web portals.
          </li>
        </ul>
      ),
    },
    {
      type: <strong>Data Persistence</strong>,
      purpose:
        "Empirical proof that client interactions successfully commit to backend datastores.",
      elements: (
        <ul>
          <li>
            <strong>SQL Query Results:</strong> Database record extracts confirming primary keys, foreign keys, and expected column mutations.
          </li>
          <li>
            <strong>Payload Verification:</strong> Synchronized JSON request/response bodies correlating with displayed UI entity IDs.
          </li>
          <li>
            <strong>Audit &amp; Event Streams:</strong> Verification of ledger entries, transactional timestamps, and downstream message queues.
          </li>
        </ul>
      ),
    },
  ];

  const workflowColumns = [
    {
      title: "Static State Snapshots",
      colorClass: "lite-blue",
      content: (
        <ul>
          <li>
            <strong>Destination Focus:</strong> Captures the terminal, settled state of an interface or modal.
          </li>
          <li>
            <strong>Visual Layout:</strong> Evaluates typographic hierarchy, element alignment, and design tokens at a discrete point in time.
          </li>
          <li>
            <strong>Passive States:</strong> Validates empty states, persistent error banners, and static component mounts.
          </li>
        </ul>
      ),
    },
    {
      title: "Workflow Sequence Collages",
      colorClass: "green-c",
      content: (
        <ul>
          <li>
            <strong>Operational Journey:</strong> Captures state progression (State A &rarr; State B &rarr; State C) across user journeys.
          </li>
          <li>
            <strong>Causal Verification:</strong> Visually correlates an administrative configuration action to its runtime downstream effect.
          </li>
          <li>
            <strong>Entity Continuity:</strong> Traces unique entity markers (e.g., Order ID, Customer UUID) through sequential multi-system views.
          </li>
        </ul>
      ),
    },
  ];

  const qaPairs = [
    {
      question:
        "Why is Multi-App verification classified as an architectural evidence type rather than a test run setting?",
      answer:
        "Modern enterprise architectures rely on distributed microservices and separated portals. An administrative mutation performed in a back-office portal must propagate cleanly to consumer-facing applications. Multi-app evidence captures this cross-system handshake, proving integrated system health rather than isolated component functionality.",
    },
    {
      question:
        "Is database persistence evidence required for every individual Check Case?",
      answer:
        "Persistence evidence is mandatory for truth-critical checkpoints—including financial ledger transactions, user permission updates, order checkouts, and state changes governed by relational constraints. Cosmetic UI verifications rely on Page/UI snapshots, reserving database evidence for operations involving backend mutations.",
    },
    {
      question:
        "How does DevTools telemetry eliminate the risk of a 'Blind Pass'?",
      answer:
        "A Blind Pass occurs when an interface renders a green 'Success' notification while underlying network calls fail with HTTP 500 errors or unhandled script rejections. Capturing DevTools network payloads and console logs alongside the UI proves full-stack stability, confirming that the front-end display is supported by a healthy backend response.",
    },
    {
      question:
        "How does categorizing visual evidence accelerate automated checking in Playwright?",
      answer:
        "Categorization separates locator identification from assertion mapping. Automation engineers reference Page/UI snapshots to extract stable selectors and DOM hierarchy, while using DevTools and Data Persistence artifacts to script deterministic API response assertions and database queries.",
    },
  ];

  return (
    <>
      <Heading
        heading="The Verification Layers: Choosing the Right Lens"
        headingLevel="h2"
        id="cc-visual-types-header"
      />

      <CourseContent
        imageSrc="images/lms/checkcase/visual/visualTypes.png"
        imageAlt="Categories of Check Case visual evidence across technical verification layers"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Diagnostic Depth Beyond Pixel Layouts"
        headingLevel="h3"
        id="visual-categories-intro"
      >
        <p>
          In the POT architectural framework, visual artifacts are never
          treated as generic attachments. Instead, every visual asset is
          classified by the specific <strong>verification layer</strong> it
          empirically evaluates.
        </p>
        <p>
          Superficial verification captures a button simply to confirm its
          existence on the screen. The Product Owner in Test documents visual
          evidence to prove that the button interaction triggered a healthy
          network contract, executed backend mutations, and maintained design
          compliance across target viewports. Choosing the appropriate evidence
          layer ensures engineering teams audit root causes directly within
          their technical domain.
        </p>

        <Callout type="info">
          <strong>Signal Isolation:</strong> Structural categorization separates
          cosmetic presentation concerns (UI) from network telemetry (DevTools)
          and datastore integrity (Persistence), eliminating noise and accelerating
          defect triage.
        </Callout>
      </CourseContent>

      <Table
        colorClass="course-color"
        heading="The Four Pillars of Visual Evidence"
        headingLevel="h3"
        id="visual-types-table-expanded"
        headers={visualPillarsHeaders}
        accessors={visualPillarsAccessors}
        rows={visualPillarsRows}
      />

      <Columns
        heading="Static Snapshots vs. Workflow Sequences"
        headingLevel="h3"
        id="workflow-vs-static"
        colorClass="lite-blue"
        columns={workflowColumns}
      />

      <PrsnUttar
        heading="Visual Evidence Selection"
        id="visual-types-qa"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(CCVisualTypes);