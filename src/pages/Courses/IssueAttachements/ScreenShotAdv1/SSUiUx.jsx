import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function UiUxDiscrepancies() {
  const contrastPanels = [
    {
      title: "Subjective Visual Reports (The Weak Practice)",
      colorClass: "rose",
      content: (
        <ul>
          <li>Uses vague, emotional descriptions (&ldquo;the button looks odd&rdquo;, &ldquo;spacing feels off&rdquo;).</li>
          <li>Submits isolated UI crops without design system tokens, CSS metrics, or baseline mock references.</li>
          <li>Obscures the interface with thick freehand markers and overlapping callout arrows.</li>
          <li>Triggers subjective aesthetic debate and delays engineering triage cycles.</li>
        </ul>
      ),
    },
    {
      title: "Token-Calibrated Visual Forensics (The POT™ Standard)",
      colorClass: "teal",
      content: (
        <ul>
          <li>Anchors discrepancies to approved design system tokens, Figma component specs, or platform guidelines.</li>
          <li>Constructs side-by-side or overlay diffs contrasting the live build against the spec.</li>
          <li>States empirical numeric deltas (computed pixels, hex codes, margin units, line-heights).</li>
          <li>Delivers an unassailable record that routes issues directly into engineering resolution.</li>
        </ul>
      ),
    },
  ];

  const categoryHeaders = [
    "Discrepancy Category",
    "Observable Technical Breakdown",
    "Empirical Telemetry Target",
    "Triage & Resolution Value",
  ];

  const categoryAccessors = ["category", "breakdown", "telemetry", "value"];

  const categoryRows = [
    {
      category: <strong>Typography & Leading</strong>,
      breakdown: "Font size regression, line-height clamp, incorrect weight, or unrendered font family.",
      telemetry: "Computed font-size (14px vs 16px), line-height (20px vs 24px), font-weight (400 vs 600).",
      value: "Isolates typography token mapping errors from global theme stylesheet cascade overrides.",
    },
    {
      category: <strong>Spatial Alignment & Grid</strong>,
      breakdown: "Baseline offset between adjacent inputs and buttons; flexbox cross-axis misalignment.",
      telemetry: "Pixel ruler guides, baseline overlays, and DevTools box model alignment metrics.",
      value: "Pinpoints flexbox baseline alignment breakdowns and vertical centering mismatches instantly.",
    },
    {
      category: <strong>Spacing & Container Padding</strong>,
      breakdown: "Container padding collapse, asymmetrical margins, or card content bleeding over borders.",
      telemetry: "DevTools Computed margin/padding box model (e.g., padding: 8px vs spec 16px).",
      value: "Identifies whether layout drift stems from local component CSS or outer layout wrapper rules.",
    },
    {
      category: <strong>Color & Token Palettes</strong>,
      breakdown: "Incorrect brand fill, muted borders, or sub-threshold contrast on interactive controls.",
      telemetry: "Eyedropper hex values (#0A84FF vs #007AFF), CSS custom properties (--color-primary).",
      value: "Prevents brand erosion and surfaces dark mode or high-contrast theme token regression.",
    },
    {
      category: <strong>Interactive & Pseudo-States</strong>,
      breakdown: "Missing hover highlights, dropped focus rings on keyboard tab, stuck active button states.",
      telemetry: "DevTools forced pseudo-states (:hover, :focus-visible, :active) paired with still captures.",
      value: "Proves WCAG accessibility non-conformance and keyboard navigation state traps.",
    },
    {
      category: <strong>Responsive Viewport Bounds</strong>,
      breakdown: "Modal width exceeding narrow viewports, sticky CTA pushed below viewport fold.",
      telemetry: "Measured viewport width (e.g., 640px spec vs 720px rendered at 768px screen width).",
      value: "Exposes fixed-width container anti-patterns that break fluid responsive layouts.",
    },
  ];

  const caseStudyHeaders = [
    "Investigation Scenario",
    "Visual Discrepancy Observed",
    "Empirical Telemetry Captured",
    "Root-Cause Finding & Remediation",
  ];

  const caseStudyAccessors = ["scenario", "discrepancy", "evidence", "outcome"];

  const caseStudyRows = [
    {
      scenario: <strong>Card Typography Token Shift</strong>,
      discrepancy: "Body copy rendered at 14px instead of the 16px specification across catalog items.",
      evidence: "Side-by-side build vs. mock with DevTools Computed tab displaying font-size: 14px bounded in red.",
      outcome: "Global token mapping assigned text-sm instead of text-base; updated design token mapping restored 16px across the layout.",
    },
    {
      scenario: <strong>Form Action Baseline Drift</strong>,
      discrepancy: "Primary submit button text baseline sat 4px higher than adjacent search input text.",
      evidence: "Overlay composite with pixel caliper grid lines showing 4px baseline offset between input and button text.",
      outcome: "Line-height on the button component caused vertical offset; normalized line-height and aligned button flexbox items.",
    },
    {
      scenario: <strong>Brand Primary Color Deviation</strong>,
      discrepancy: "Primary action buttons rendered in #0A84FF instead of approved brand token #007AFF.",
      evidence: "Build screenshot paired with token reference sheet and DevTools eyedropper color swatch inspection.",
      outcome: "Theme variable regression in global CSS stylesheet; restored master token and added a style assertion check.",
    },
    {
      scenario: <strong>Missing Keyboard Focus State</strong>,
      discrepancy: "Tabbing through registration form provided zero visible focus indicators on interactive fields.",
      evidence: "Screen recording and still frame showing focused input with DevTools showing outline: none without fallback styles.",
      outcome: "Global CSS reset suppressed default browser outlines; applied design system focus-visible tokens to restore WCAG compliance.",
    },
    {
      scenario: <strong>Modal Container Viewport Overflow</strong>,
      discrepancy: "Modal container specified at 640px rendered at 720px, pushing the CTA below the fold on tablet screens.",
      evidence: "Side-by-side build vs. mock with measured container dimensions and browser viewport set to 768px.",
      outcome: "Modal container had fixed width: 720px instead of max-width: 640px with width: 100%; updated responsive wrapper rules.",
    },
  ];

  const qaPairs = [
    {
      question: "What distinguishes a genuine UI/UX defect from subjective aesthetic feedback?",
      answer:
        "A genuine UI/UX defect is an empirical, measurable deviation between working software and an approved specification—such as Figma mockups, design system tokens, or WCAG standards. Subjective feedback relies on opinions ('looks off'), whereas a defect cites exact numerical deltas (e.g., padding: 8px vs spec 16px).",
    },
    {
      question: "How should visual evidence be structured when no design mockup exists for a screen?",
      answer:
        "Anchor the evidence to foundational design system tokens, global typography scales, or platform interface standards (such as Material Design or Apple HIG). Annotate the live build with numeric measurements and explain the visual contradiction against neighboring sibling components.",
    },
    {
      question: "Why are numeric values mandatory in UI/UX defect annotations?",
      answer:
        "Numeric values (pixels, rem units, hex colors, contrast ratios) eliminate interpretation bias. Stating 'button is 4px too high' or 'color is #0A84FF instead of #007AFF' tells frontend engineers the exact CSS properties requiring correction in the codebase.",
    },
    {
      question: "How should dynamic micro-interactions and transitions be captured?",
      answer:
        "Capture hover, active, focus, and transition states by using DevTools to force pseudo-classes (:hover, :focus-visible). For animated transitions or layout reflows, pair a short 5-to-10 second video or GIF with a still keyframe highlighting the anomalous state.",
    },
    {
      question: "What visual grammar standard should be applied to UI/UX annotations?",
      answer:
        "Use thin, focused bounding boxes: Red to delineate the defective runtime rendering, Blue to isolate the approved specification or baseline reference, and Green to highlight post-remediation verification. Keep text callouts strictly between 2 to 5 words placed outside the bounding box.",
    },
    {
      question: "Why must the browser address bar and viewport dimensions remain visible in UI captures?",
      answer:
        "The URL bar confirms the exact environment tier (DEV, QA, STAGING), route path, and query parameters, while viewport dimensions prove whether the visual defect is breakpoint-specific or persistent across all screen widths.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="uiux-intro-heading"
        heading="UI/UX Discrepancies: Visual Design Forensics"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="uiux-intro"
        dataTestId="course-content--uiux-intro"
        ariaLabel="UI/UX screenshots overview"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/UI-Annotated.png"
        imageAlt="Annotated UI comparison example showing design discrepancies"
        heading="Visual Verification Against Design Truth"
        headingLevel="h3"
      >
        <p>
          UI/UX discrepancies represent observable deviations where the rendered
          interface departs from approved design specifications, component
          tokens, or established usability standards. While functional bugs
          manifest as broken workflows or unhandled exceptions, visual defects
          manifest as layout drift, spatial misalignments, typographic
          inconsistencies, and missing interactive states.
        </p>

        <p>
          Documentation and design files represent human intent; running
          binaries dictate empirical reality. High-signal issue reporting
          replaces subjective remarks such as &ldquo;the layout feels
          cramped&rdquo; with <strong>measurable, token-calibrated visual
          evidence</strong> anchored directly to design system truth.
        </p>

        <Callout type="warning">
          <strong>The Subjectivity Trap:</strong> Subjective opinions delay defect
          triage. Never log a UI defect stating that an element &ldquo;looks
          unbalanced.&rdquo; Measure the exact pixel offset, inspect the computed
          CSS style in DevTools, and cite the approved design token to turn an
          aesthetic debate into an undeniable technical defect.
        </Callout>
      </CourseContent>

      {/* 3. Core Operational Value */}
      <CourseContent
        id="uiux-why"
        colorClass="lite-blue"
        heading="Operational Value of UI/UX Visual Evidence"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Design System Cohesion:</strong> Prevents visual drift across
            distributed feature squads, preserving brand integrity and visual
            maturity.
          </li>
          <li>
            <strong>Task Friction Reduction:</strong> Exposes baseline
            misalignments, cramped touch targets, and awkward spacing that
            distract users and slow completion rates.
          </li>
          <li>
            <strong>Accessibility &amp; Legal Guardrails:</strong> Surfaces color
            contrast regressions, missing focus indicators, and text clipping
            before they create compliance barriers.
          </li>
          <li>
            <strong>Immediate Engineering Resolution:</strong> Providing exact
            pixel deltas and design token identifiers directs developers to the
            exact CSS rule or component property needing adjustment.
          </li>
        </ul>
      </CourseContent>

      {/* 4. Mental Model / Contrast Panels */}
      <Columns
        id="uiux-evidence-contrast"
        heading="Visual Evidence Paradigms: Subjective Reports vs. Token-Calibrated Forensics"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastPanels}
      />

      {/* 5. Systematic Category Specification Matrix */}
      <Table
        id="table-uiux-categories"
        heading="UI/UX Discrepancy Domains & Diagnostic Targets"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={categoryHeaders}
        accessors={categoryAccessors}
        rows={categoryRows}
      />

      {/* 6. Recommended Forensic Practices */}
      <CourseContent
        id="uiux-best-evidence"
        dataTestId="course-content--uiux-best-evidence"
        ariaLabel="Best practices for UI/UX visual evidence"
        colorClass="lite-blue"
        heading="Forensic Standards: Capturing Actionable UI/UX Evidence"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Construct Side-by-Side Composites:</strong> Place the running
            build directly beside the approved mockup or design system component
            using identical zoom (100%) and viewport scaling.
          </li>
          <li>
            <strong>State Exact Numeric Deltas:</strong> Document numerical
            discrepancies explicitly in the report: font sizes (14px vs 16px),
            hex values (#007AFF vs #0A84FF), or container widths (640px vs 720px).
          </li>
          <li>
            <strong>Inspect Computed Styles in DevTools:</strong> Open the
            Elements &gt; Computed panel to substantiate active CSS properties,
            margin boxes, and overridden inheritance chains.
          </li>
          <li>
            <strong>Force and Capture Dynamic Pseudo-States:</strong> Use
            DevTools to lock <code>:hover</code>, <code>:focus-visible</code>, and{" "}
            <code>:active</code> states to prove whether interactive feedback is
            rendered correctly.
          </li>
          <li>
            <strong>Apply Standardized Visual Grammar:</strong> Frame discrepancies
            with focused rectangular perimeters (<span style={{ color: "red" }}>Red</span>{" "}
            for build defects; <span style={{ color: "blue" }}>Blue</span>{" "}
            for reference mockups) paired with concise 2-to-5 word callouts.
          </li>
          <li>
            <strong>Verify Accessibility Modes:</strong> Capture high-contrast,
            dark mode, and simulated color-deficiency views to verify contrast
            ratios and non-color state cues.
          </li>
        </ul>

        <Callout
          type="tip"
          title="Resolve Debates in One Image"
          compact
          dataTestId="callout--uiux-one-image"
          listItems={[
            "Pairing the live build beside the approved design mockup with exact numeric deltas (pixels, hex tokens) leaves zero room for subjective debate.",
          ]}
        />
      </CourseContent>

      {/* 7. Concrete Case Studies */}
      <CourseContent
        id="uiux-examples"
        dataTestId="course-content--uiux-examples"
        ariaLabel="Case studies of UI/UX discrepancies"
        colorClass="lite-blue-r"
        heading="Empirical Examples &amp; Case Studies"
        headingLevel="h3"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/UIUX-Examples.png"
        imageAlt="Examples of UI/UX issues with annotations"
      >
        <Table
          id="table-uiux-case-studies"
          heading="Diagnostic UI/UX Case Studies"
          headingLevel="h4"
          colorClass="lite-blue"
          headers={caseStudyHeaders}
          accessors={caseStudyAccessors}
          rows={caseStudyRows}
        />
      </CourseContent>

      {/* 8. Operational Pitfalls and Anti-Patterns */}
      <CourseContent
        id="uiux-drawbacks"
        dataTestId="course-content--uiux-drawbacks"
        ariaLabel="Pitfalls to avoid in UI/UX evidence"
        heading="Operational Pitfalls to Avoid"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Subjective Commentary Without Data:</strong> Submitting
            statements like &ldquo;alignment looks broken&rdquo; without
            providing caliper measurements, gridlines, or computed style
            evidence.
          </li>
          <li>
            <strong>Over-Annotation Obscuring Text:</strong> Layering thick arrows,
            high-contrast badges, and freehand markup directly over typography
            and UI borders.
          </li>
          <li>
            <strong>Mismatched Viewport and Zoom Comparisons:</strong> Comparing
            a production build at 125% browser zoom against a design spec
            rendered at 100%, producing false alignment discrepancies.
          </li>
          <li>
            <strong>Cropping Away Structural Context:</strong> Cutting tightly
            around an isolated button while removing section headers, form
            labels, and parent containers.
          </li>
          <li>
            <strong>Ignoring Platform &amp; Engine Quirks:</strong> Failing to note
            client operating systems, display pixel densities (1x vs 2x Retina),
            or browser rendering engines.
          </li>
        </ul>

        <Callout
          type="warning"
          title="Visual Evidence Rule"
          compact
          dataTestId="callout--uiux-pitfalls"
          listItems={[
            "Never obscure the running software with heavy annotations.",
            "Visual markup directs the engineer's eye; the unhidden software state provides the empirical truth.",
          ]}
        />
      </CourseContent>

      {/* 9. Pre-Flight Verification Checklist */}
      <CourseContent
        id="uiux-checklist"
        dataTestId="course-content--uiux-checklist"
        ariaLabel="Pre-flight verification checklist for UI/UX screenshots"
        heading="Pre-Flight Verification Checklist"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Local.png"
        imageAlt="Checklist verification for UI/UX visual evidence"
      >
        <ul>
          <li>
            The defect is categorized by domain (Typography, Alignment, Spacing,
            Color, State, Responsive).
          </li>
          <li>
            Exact numerical values (computed px, hex tokens, margins) are stated
            in the report body.
          </li>
          <li>
            A side-by-side or overlay comparison clearly pairs the live build
            with the approved design baseline.
          </li>
          <li>
            Display zoom is standardized at 100% native scaling across all
            comparison assets.
          </li>
          <li>
            Bounding boxes follow standard visual grammar (<span style={{ color: "red" }}>Red</span>{" "}
            for defect; <span style={{ color: "blue" }}>Blue</span>{" "}
            for baseline reference) with 2-to-5 word callouts.
          </li>
          <li>
            The browser address bar, viewport dimensions, and environment labels
            remain visible in frame.
          </li>
          <li>
            Canonical asset naming is applied:{" "}
            <code>App_Module_Scenario_UIUX_Category_StepN.ext</code>.
          </li>
        </ul>

        <Callout type="info">
          For dynamic UI/UX behaviors—such as tooltip transitions, modal entry
          eases, and hover state animations—pair static annotated keyframes with
          a concise 5-to-10 second screen recording.
        </Callout>
      </CourseContent>

      {/* 10. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-uiux-discrepancies"
        heading="UI/UX Discrepancies: Visual Design Forensics"
        headingLevel="h3"
        data-testid="qacontent--uiux-discrepancies"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(UiUxDiscrepancies);