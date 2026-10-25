import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

/**
 * CCVisualStandards.jsx
 * Outlines mandatory highlighting legends, redaction protocols, and naming conventions
 * required for all Check Case visual evidence.
 */
function CCVisualStandards() {
  const highlightingHeaders = [
    "Visual Token / Annotation",
    "POT Semantic Meaning",
    "Operational Rule & Boundary",
  ];
  const highlightingAccessors = ["token", "meaning", "rule"];
  const highlightingRows = [
    {
      token: (
        <span style={{ color: "#2563EB", fontWeight: "bold" }}>
          Blue Boxes / Arrows (#2563EB)
        </span>
      ),
      meaning: "Action / Instructional Context",
      rule: "Directs the executor's eye to the exact DOM element being interacted with (e.g., Click, Type, Select). Defines the physical movement.",
    },
    {
      token: (
        <span style={{ color: "#16A34A", fontWeight: "bold" }}>
          Green Boxes (#16A34A)
        </span>
      ),
      meaning: "Product Truth / Verification State",
      rule: "Bounds the exact data value, layout container, toast message, or state flag that satisfies the functional assertion.",
    },
    {
      token: <strong>Sequential Step Tokens (1, 2, 3)</strong>,
      meaning: "Atomic Order Mapping",
      rule: "Maps visual elements 1:1 to the numbered action steps in the Check Case, maintaining deterministic chronological execution.",
    },
    {
      token: <strong>Perimeter Text Labels (2–5 words)</strong>,
      meaning: "Spatial Context Anchor",
      rule: "Positioned strictly outside the bounding box perimeter. Explains functional purpose without masking underlying typography or layout boundaries.",
    },
    {
      token: <strong>Solid Black Fill Masks</strong>,
      meaning: "Surgical Data Redaction",
      rule: "Obscures PII, auth headers, and customer tokens. Preserves surrounding element boundaries, table headers, and layout structure intact.",
    },
  ];

  const namingSyntaxHeaders = [
    "Address Token",
    "Structural Purpose",
    "Canonical Specification Example",
  ];
  const namingSyntaxAccessors = ["token", "purpose", "example"];
  const namingSyntaxRows = [
    {
      token: <code>App_Module</code>,
      purpose: "Declares application domain and feature subsystem boundary.",
      example: <code>Retail_Checkout</code>,
    },
    {
      token: <code>TestID</code>,
      purpose: "Binds the asset to the canonical functional Check Case coordinate.",
      example: <code>CC042</code>,
    },
    {
      token: <code>Step#</code>,
      purpose: "Identifies precise atomic step sequence within the journey.",
      example: <code>Step03</code>,
    },
    {
      token: <code>Description</code>,
      purpose: "Summarizes the specific functional state delta being asserted.",
      example: <code>TaxRecalculation</code>,
    },
    {
      token: <code>Locale</code>,
      purpose: "Designates I18n/L10n cultural group or language canary target.",
      example: <code>DE-DE (or EN-US, AR-SA)</code>,
    },
  ];

  const qaPairs = [
    {
      question:
        "Why are red bounding boxes and callout arrows strictly prohibited in Check Case visuals?",
      answer:
        "In POT visual typography, Red is reserved exclusively for defect reporting to denote functional breakage and system failure. Check Cases document the verified Golden State of software truth. Utilizing Blue (Action) and Green (Truth) reinforces the architectural baseline standard, preventing cognitive confusion during audit reviews.",
    },
    {
      question:
        "What is the surgical redaction protocol for sensitive customer information and auth tokens?",
      answer:
        "Sensitive customer records, passwords, and bearer tokens must be redacted using solid black bounding masks prior to annotation. Redaction must be surgical: mask dynamic user values while strictly preserving column headers, adjacent form labels, and layout alignments so architectural context remains auditable.",
    },
    {
      question:
        "Why is text annotation inside visual evidence constrained to concise 2-to-5 word perimeter labels?",
      answer:
        "Long narrative annotations obscure visual evidence and duplicate step descriptions. Concise perimeter labels (e.g., 'Assert Subtotal', 'Select Active Role') direct visual focus instantly without concealing CSS padding, font styling, or neighboring DOM elements.",
    },
    {
      question:
        "How does the canonical naming convention accelerate automated checking with Playwright?",
      answer:
        "The standard App_Module_TestID_Step#_Description_Locale syntax acts as a deterministic visual API. When automated Playwright test runs capture visual snapshots or fail assertion checkpoints, CI reporting pipelines automatically map execution failures directly to the baseline Golden State image without manual lookups.",
    },
  ];

  return (
    <>
      <Heading
        heading="Visual Standards: Highlighting & Naming"
        headingLevel="h2"
        id="cc-visual-standards-header"
      />

      <CourseContent
        imageSrc="images/lms/checkcase/visual/CCStandards.png"
        imageAlt="Standardized highlighting legend and canonical naming conventions for Check Case evidence"
        colorClass="lite-blue-r"
        id="standards-intro"
      >
        <p>
          In high-velocity engineering teams, visual ambiguity generates
          operational drag. When screenshots lack standardized markings or
          consistent file naming, team members waste hours interpreting
          informal annotations.
        </p>
        <p>
          To maintain an enterprise-grade functional repository, all Check Case
          visual assets adhere to strict <strong>Highlighting</strong>,{" "}
          <strong>Redaction</strong>, and <strong>Naming</strong> standards.
          Standardized visual evidence functions as a universal language: manual
          practitioners, developers, and automated Playwright runners evaluate
          the system baseline without verbal clarification.
        </p>

        <Callout type="danger">
          <strong>The Traceability Breach:</strong> Visual evidence that lacks
          structured highlighting and canonical naming is unsearchable noise.
          Inconsistent visual documentation degrades the reliability of the
          functional repository and delays defect triage.
        </Callout>
      </CourseContent>

      <Table
        colorClass="lite-blue"
        heading="Mandatory Highlighting Legend: Action vs. Product Truth"

        id="highlighting-legend-table"
        headers={highlightingHeaders}
        accessors={highlightingAccessors}
        rows={highlightingRows}
      />

      <CourseContent
        heading="Descriptive Naming: The Machine-Readable Coordinate"

        id="naming-pattern"
        colorClass="lite-blue-r"
      >
        <p>
          Visual evidence must remain self-describing even when exported from
          test management tooling, emailed across departments, or cataloged
          within CI/CD pipelines. Every asset uses an explicit, machine-parsable
          naming convention.
        </p>

        <Callout type="info">
          <strong>Canonical File Pattern:</strong>
          <br />
          <code>App_Module_TestID_Step#_Description_Locale.ext</code>
          <br />
          <em className="text-sm">
            Example: <code>Retail_Checkout_CC042_Step03_TaxRecalculation_DE-DE.png</code>
          </em>
        </Callout>

        <p>
          This convention provides an immutable functional address. Reviewers
          and automated scripts evaluate the application domain, check identity,
          step sequence, and localization group directly from the asset name
          without opening secondary databases.
        </p>
      </CourseContent>

      <Table
        colorClass="lite-blue"
        heading="File Name Architecture"

        id="naming-syntax-table"
        headers={namingSyntaxHeaders}
        accessors={namingSyntaxAccessors}
        rows={namingSyntaxRows}
      />

      <CourseContent
        heading="Eliminating Fragile Asset Nomenclature"

        id="naming-antipatterns"
        colorClass="lite-blue-r"
      >
        <Callout type="warning">
          <strong>Fragile Asset Anti-Patterns:</strong> Generic machine-generated
          filenames—such as <code>Screenshot_2026-10-25.png</code> or{" "}
          <code>temp_bug_fix.png</code>—obscure test traceability. These files
          cannot be indexed, organized across CI/CD artifacts, or mapped to
          automated Playwright suites.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Visual Standards Architectural"
        id="standards-qa"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(CCVisualStandards);