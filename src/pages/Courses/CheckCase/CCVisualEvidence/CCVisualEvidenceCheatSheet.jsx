import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

/**
 * CCVisualEvidenceCheatSheet.jsx
 * High-density executive reference for Check Case Visual Evidence.
 * Codifies verification layers, annotation tokens, canonical naming, and readiness gating.
 */
function CCVisualEvidenceCheatSheet() {
  const verificationLayersHeaders = [
    "Verification Layer",
    "Diagnostic Objective",
    "Observable Evidence Standard",
  ];
  const verificationLayersAccessors = ["layer", "objective", "standard"];
  const verificationLayersRows = [
    {
      layer: <strong>Page / UI Only</strong>,
      objective: "Asserts visual layout, component styling, and viewport adaptation.",
      standard:
        "Tokens for color hex, typography, margin alignment, and responsive breakpoints (375px to 1440px).",
    },
    {
      layer: <strong>DevTools Telemetry</strong>,
      objective: "Surfaces hidden client execution signals and API contracts.",
      standard:
        "Clean console logs (zero uncaught exceptions) and Network payload verification (HTTP 200/201).",
    },
    {
      layer: <strong>Multi-App / System Parity</strong>,
      objective: "Validates synchronization across distinct entry portals.",
      standard:
        "Side-by-side verification: Admin configuration toggle vs. resulting end-user permission state.",
    },
    {
      layer: <strong>Data Persistence</strong>,
      objective: "Confirms presentation transactions committed to backend storage.",
      standard:
        "Targeted SQL query results displaying inserted or mutated database table rows.",
    },
  ];

  const highlightingColumns = [
    {
      title: "Instructional Movement (How)",
      colorClass: "lite-blue",
      content: (
        <ul>
          <li>
            <strong>Blue Bounding Boxes / Arrows (#2563EB):</strong> Isolates the exact element undergoing physical interaction (Click, Type, Toggle).
          </li>
          <li>
            <strong>Sequential Step Numbers (1, 2, 3):</strong> Maps visual elements 1:1 to the numbered action steps in the Check Case.
          </li>
          <li>
            <strong>Spatial Anchors:</strong> Retains visible breadcrumbs, headers, and relative DOM positions for orientation.
          </li>
        </ul>
      ),
    },
    {
      title: "Product Truth (What)",
      colorClass: "green-c",
      content: (
        <ul>
          <li>
            <strong>Green Bounding Boxes (#16A34A):</strong> Directs visual focus to the exact field, banner, or total asserting successful completion.
          </li>
          <li>
            <strong>Perimeter Text Labels:</strong> Concise 2–5 word markers placed outside element boundaries to prevent text occlusion.
          </li>
          <li>
            <strong>Prohibition of Red:</strong> Red is strictly reserved for defect tickets; Check Cases model only the pristine Golden State.
          </li>
        </ul>
      ),
    },
  ];

  const namingReferenceHeaders = [
    "Coordinate Token",
    "Operational Requirement",
    "Canonical Specification Example",
  ];
  const namingReferenceAccessors = ["token", "requirement", "example"];
  const namingReferenceRows = [
    {
      token: <code>App_Module</code>,
      requirement: "Identifies application system and functional boundary.",
      example: <code>Retail_Checkout</code>,
    },
    {
      token: <code>TestID</code>,
      requirement: "Binds asset directly to canonical Check Case coordinate.",
      example: <code>CC105</code>,
    },
    {
      token: <code>Step#</code>,
      requirement: "Preserves exact chronological sequence in the journey.",
      example: <code>Step02</code>,
    },
    {
      token: <code>Description</code>,
      requirement: "States observable state delta or action target.",
      example: <code>VerifyTaxRecalculation</code>,
    },
    {
      token: <code>Locale</code>,
      requirement: "Specifies I18n/L10n canary group or language tag.",
      example: <code>DE-DE (or EN-US, AR-SA)</code>,
    },
  ];

  const qaPairs = [
    {
      question:
        "Why must Check Case visual evidence strictly exclude red annotations?",
      answer:
        "Red is reserved exclusively for defect tickets to highlight failure states. Check Cases establish the authoritative Golden State of working software. Using Blue for interaction movement and Green for expected truth prevents cognitive ambiguity during architectural audits.",
    },
    {
      question:
        "How does visual evidence eliminate the occurrence of a 'Blind Pass'?",
      answer:
        "A Blind Pass occurs when the UI renders a green success toast while underlying API calls fail with HTTP 500 errors or database transactions roll back. Integrating DevTools and SQL snapshots validates full-stack integrity, ensuring frontend displays are confirmed by persistent backend reality.",
    },
    {
      question:
        "Why is canonical asset naming required for Playwright automation teams?",
      answer:
        "The App_Module_TestID_Step#_Description_Locale pattern functions as a deterministic visual API. When automated Playwright suites execute visual regression assertions, failures map directly to baseline Golden State images without manual asset searches.",
    },
    {
      question:
        "What is the operational standard for surgical redaction in visual evidence?",
      answer:
        "PII, passwords, and authorization tokens must be masked using solid black fill boxes. Redaction must be surgical: dynamic personal values are masked while column headers, field borders, and adjacent layout landmarks remain completely intact.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-visual-evidence"
        label="Print Visual Evidence Cheat Sheet"
      />

      <article
        className="pcs-content"
        id="cheat-visual-evidence"
        aria-labelledby="visual-evidence-cheat-sheet"
      >
        <Heading
          heading="Visual Evidence in Check Cases Cheat Sheet"
          headingLevel="h2"
          id="visual-evidence-cheat-sheet"
        />

        <CourseContent
          colorClass="lite-blue-r"
          id="visual-evidence-overview"
        >
          <p>
            Visual evidence in Check Cases constitutes an immutable{" "}
            <strong>Functional Blueprint</strong>. Unlike reactive defect
            screenshots, these assets define the <strong>Golden State</strong> of
            the system. They eliminate ambiguity across distributed teams and
            serve as direct locator and assertion specifications for Playwright
            automation engineers.
          </p>
        </CourseContent>

        <section aria-labelledby="visual-categories-title">
          <Table
            heading="Verification Layers: Multi-Tier Inspection"
            headingLevel="h3"
            id="visual-categories-table"
            colorClass="lite-blue"
            headers={verificationLayersHeaders}
            accessors={verificationLayersAccessors}
            rows={verificationLayersRows}
          />
        </section>

        <section aria-labelledby="visual-legend-title" className="mt-8">
          <Columns
            heading="Mandatory Highlighting Legend: Movement vs. Truth"
            headingLevel="h3"
            id="visual-legend-columns"
            colorClass="lite-blue"
            columns={highlightingColumns}
          />
        </section>

        <section aria-labelledby="naming-pattern-title" className="mt-8">
          <Table
            heading="Canonical Naming Architecture: The Functional Coordinate"
            headingLevel="h3"
            id="naming-pattern-table"
            colorClass="lite-blue-r"
            headers={namingReferenceHeaders}
            accessors={namingReferenceAccessors}
            rows={namingReferenceRows}
          />
        </section>

        <CourseContent
          colorClass="lite-blue-r"
          heading="Final Readiness Audit Checklist"
          headingLevel="h3"
          id="visual-final-checklist"
        >
          <ul>
            <li>
              <strong>Highlighting Standards:</strong> Blue (#2563EB) applied strictly for user actions; Green (#16A34A) applied strictly for verified truth. Red is prohibited.
            </li>
            <li>
              <strong>Identity Correlation:</strong> Concrete Entity IDs (Order ID, UUID) are visible to support direct server log tracing.
            </li>
            <li>
              <strong>Environmental Anchors:</strong> Address bar URL, host environment badge (DEV, QA, STG), and system landmarks are preserved without over-cropping.
            </li>
            <li>
              <strong>Surgical Redaction:</strong> PII and bearer tokens are obscured with solid black fills while surrounding UI labels and grid structures remain visible.
            </li>
            <li>
              <strong>Global Wiki Alignment:</strong> Localized views match approved baseline benchmarks for text expansion (German) and bidirectional mirroring (Arabic).
            </li>
            <li>
              <strong>Full-Stack Evidence:</strong> DevTools network status (200/201) and SQL query snapshots accompany all truth-critical transaction steps.
            </li>
          </ul>
        </CourseContent>

        <Callout type="tip">
          <strong>The Golden State Axiom:</strong> A Check Case is an authoritative functional contract. If an engineer with zero prior feature familiarity can execute the journey and verify multi-tier truth using only the visual blueprints, the case is certified POT Ready.
        </Callout>

        <PrsnUttar
          heading="Visual Evidence in Check Cases"
          id="qa-visual-standards"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(CCVisualEvidenceCheatSheet);