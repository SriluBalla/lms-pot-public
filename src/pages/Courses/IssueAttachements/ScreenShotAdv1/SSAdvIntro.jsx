import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSAdvancedIntro() {
  const contrastColumns = [
    {
      title: "Basic Static Screenshots",
      colorClass: "rose",
      content: (
        <ul>
          <li>Captures an isolated, single-viewport crop of a localized symptom.</li>
          <li>Lacks runtime environmental markers, responsive state, or cross-service tracing.</li>
          <li>Struggles to convey multi-step progression, layout reflows, or timing bugs.</li>
          <li>Forces engineering into speculative clarification and exploratory back-and-forth.</li>
        </ul>
      ),
    },
    {
      title: "POT Advanced Visual Forensics",
      colorClass: "teal",
      content: (
        <ul>
          <li>Delivers multi-frame sequential state transitions (Before, Trigger, Aftermath).</li>
          <li>Anchors failure evidence to viewport breakpoints, browser engines, and route telemetry.</li>
          <li>Pairs UI breakdowns with DevTools console exceptions and API contract rejections.</li>
          <li>Establishes an undeniable, self-explanatory narrative across systems and devices.</li>
        </ul>
      ),
    },
  ];

  const advancedTechniqueHeaders = [
    "Forensic Scenario",
    "Diagnostic Failure Mode",
    "Advanced Visual Strategy",
    "Engineering Value",
  ];

  const advancedTechniqueAccessors = ["scenario", "failure", "strategy", "value"];

  const advancedTechniqueRows = [
    {
      scenario: <strong>Sequential & Transition Flows</strong>,
      failure: "Step-bound state drops, multi-page wizard state resets, or unhandled form redirects.",
      strategy: "Chronological multi-panel collage (Step 1 → Step 2 → Step 3) with focused bounding perimeters.",
      value: "Maps state corruption across views without forcing developers to step through a live session blind.",
    },
    {
      scenario: <strong>Engine & Breakpoint Divergence</strong>,
      failure: "Flexbox/grid layout collapse, typography wrapping, or overlapping tap targets.",
      strategy: "Side-by-side comparative views anchored with identical viewport widths and device tags.",
      value: "Pinpoints CSS rendering differences between WebKit, Blink, and Gecko engines instantly.",
    },
    {
      scenario: <strong>Cross-Application Seams</strong>,
      failure: "Third-party SSO authentication drops, webhook synchronization delays, or payment gateways.",
      strategy: "Composite captures showing the originating UI action beside secondary admin or provider consoles.",
      value: "Demonstrates integration failure points across distributed service boundaries.",
    },
    {
      scenario: <strong>Design Token & Sub-Pixel Drifts</strong>,
      failure: "Spacing token mismatches, inconsistent border radii, or contrast ratio regressions.",
      strategy: "Pixel-caliper annotations and color-picker inspection panels highlighting token deviations.",
      value: "Accelerates design system reconciliation without subjective aesthetic debate.",
    },
    {
      scenario: <strong>Transient & Dynamic Artifacts</strong>,
      failure: "Sub-second layout shudder, loading spinner lockups, or disappearing toast notices.",
      strategy: "Extracted high-density keyframes capturing initial, peak-glitch, and unmounted recovery states.",
      value: "Freezes ephemeral DOM glitches that static single-frame captures fail to document.",
    },
    {
      scenario: <strong>Localization & Accessibility</strong>,
      failure: "String overflow in German/Finnish locales, RTL mirror inversion breaks, or missing focus rings.",
      strategy: "Comparative locale captures with bounding boxes isolating container clipping and layout shifts.",
      value: "Validates internationalization (I18n) and accessibility (a11y) conformance at scale.",
    },
  ];

  const qaPairs = [
    {
      question: "When does a single static screenshot fail to provide sufficient diagnostic signal?",
      answer:
        "Single-frame captures fail whenever a defect is rooted in sequence, state transition, responsive layout shifts, or multi-service dependencies. A single image shows that a screen is broken, but cannot demonstrate what action initiated the failure, what data payload was rejected, or whether the defect is isolated to a specific rendering engine.",
    },
    {
      question: "Why are side-by-side comparative captures preferred over separate ticket attachments?",
      answer:
        "Attaching disjointed screenshots forces reviewers to toggle back and forth between separate files to spot differences. A unified side-by-side composite presents the control baseline and the defect in the same visual plane, instantly revealing discrepancies in responsive wrapping, CSS styling tokens, or engine-level rendering.",
    },
    {
      question: "How should cross-application dependencies be documented visually without creating clutter?",
      answer:
        "Construct an aligned composite capture displaying the user interaction on the left and the downstream administrative dashboard, webhook payload, or database console on the right. Standardized directional vectors connecting the UI trigger to the backend system outcome make the integration seam failure self-evident.",
    },
    {
      question: "How does advanced visual evidence support internationalization (I18n) and localization (L10n) triage?",
      answer:
        "Localized test scenarios frequently expose string expansion overflows, broken Right-to-Left (RTL) mirroring, and corrupt character encodings. Advanced captures isolate the localized text boundary alongside the English reference, proving container truncation or directional layout collapse across locales.",
    },
    {
      question: "What distinction separates a visual defect capture from a Check Case 'Golden State' blueprint?",
      answer:
        "Defect visual evidence is forensic proof documenting a runtime breakdown under specific boundary conditions. A Check Case visual blueprint defines the immutable 'Golden State'—the verified, production-grade baseline of working software against which all future releases and automation assertions are evaluated.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="screenshots-adv-intro-heading"
        heading="Advanced Visual Forensics: Beyond Static Captures"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="screenshots-adv-intro"
        dataTestId="screenshots-adv-intro"
        ariaLabel="Advanced Screenshots Introduction"
        colorClass="lite-blue-r"
        imageSrc="images/lms/issue/screenshot/SSAdv.png"
        imagePosition="right"
        imageAlt="Screenshots for various complex scenarios"
      >
        <p>
          Advanced screenshot techniques extend beyond basic single-element captures and routine bounding boxes. Complex system contradictions—such as multi-page workflow regressions, browser-specific layout breakdowns, cross-service synchronization gaps, dynamic animation shudder, mobile breakpoint reflows, and internationalization anomalies—demand structured visual narratives.
        </p>

        <p>
          When an isolated static image cannot convey the complete failure mechanism, advanced forensic visual methods provide an unambiguous, structured record. Rather than describing multi-tiered failures through lengthy written paragraphs, these techniques deliver empirical evidence that aligns developers, systems architects, and product leads around undeniable runtime truth.
        </p>

        <Callout type="note">
          Complex failures require structured visual contrast: sequential step progressions, side-by-side engine matrices, and annotated integration seams. The objective is to eliminate triage guesswork by delivering an authoritative, self-explanatory record of system behavior.
        </Callout>
      </CourseContent>

      {/* 3. High-Density Mental Model / Contrast Panels */}
      <Columns
        id="adv-screenshots-comparison"
        heading="Visual Evidence Paradigms: Superficial Captures vs. Forensic Telemetry"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      {/* 4. Core Axiom / Operational Rule of Thumb */}
      <Callout type="warning">
        <strong>The Forensic Continuity Rule:</strong> If a defect spans multiple user actions, viewports, or system boundaries, never rely on a disconnected single image. Structure visual evidence as a continuous causal sequence where every frame establishes the execution context and the resulting system state.
      </Callout>

      {/* 5. Systematic Specification Matrix */}
      <Table
        id="adv-screenshot-scenarios-table"
        heading="Advanced Capture Methodologies & Diagnostic Targets"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={advancedTechniqueHeaders}
        accessors={advancedTechniqueAccessors}
        rows={advancedTechniqueRows}
      />

      {/* 6. Systematic Operational Competencies */}
      <CourseContent
        id="adv-screenshots-competencies"
        dataTestId="adv-screenshots-competencies"
        ariaLabel="Core Competencies in Advanced Visual Reporting"
        heading="Core Competencies in Advanced Visual Forensics"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ol>
          <li>
            <strong>Chronological Multi-State Sequences:</strong> Structuring captures into logical chronological progressions (State 1 → Trigger → State 2) and clear Before/After verification panels.
          </li>
          <li>
            <strong>Cross-Browser & Multi-Device Matrices:</strong> Isolating browser engine divergence and responsive breakpoint collisions with explicit viewport and OS markers.
          </li>
          <li>
            <strong>Cross-Application Integration Narratives:</strong> Constructing multi-tier evidence that pairs customer-facing interface triggers with downstream administrative consoles and webhook payloads.
          </li>
          <li>
            <strong>Design System & Token Discrepancies:</strong> Documenting sub-pixel misalignments, container margin collapses, typographic scale breaks, and color contrast failures with caliper annotations.
          </li>
          <li>
            <strong>Dynamic & Transient State Forensics:</strong> Extracting keyframes from fleeting visual glitches, DOM flicker, and race conditions, paired with scoped recordings.
          </li>
          <li>
            <strong>Internationalization & Accessibility Conformance:</strong> Documenting string expansion clipping, Right-to-Left (RTL) mirror inversions, missing accessibility focus indicators, and strict PII sanitation.
          </li>
        </ol>
      </CourseContent>

      {/* 7. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="adv-screenshots-qa"
        heading="Advanced Visual Forensics: Deep-Dive Inquiries"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SSAdvancedIntro);