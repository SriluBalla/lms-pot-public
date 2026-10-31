// src/pages/LMS/IssueEvidence/SSHighlight.jsx
import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSHighlight() {
  const contrastPanels = [
    {
      title: "Chaotic Freehand Markup (The Weak Habit)",
      colorClass: "rose",
      content: (
        <ul>
          <li>Uses random, shifting marker colors (yellow, purple, red) without an operational legend.</li>
          <li>Draws thick, crossing arrows directly over form inputs, numerical readouts, and error strings.</li>
          <li>Outlines entire full-screen windows for isolated button or label defects.</li>
          <li>Writes long conversational sentences inside the image, obscuring system state.</li>
        </ul>
      ),
    },
    {
      title: "Standardized Visual Grammar (The POT™ Standard)",
      colorClass: "teal",
      content: (
        <ul>
          <li>Applies strict semantic color grammar: Red (defect), Blue (context/baseline), Green (expected/verified).</li>
          <li>Keeps vector arrows short, non-overlapping, and direct from trigger to symptom.</li>
          <li>Encloses only localized target components with crisp 3–5px bounding perimeters.</li>
          <li>Restricts in-frame labels to 2–5 word callouts positioned strictly outside bounding perimeters.</li>
        </ul>
      ),
    },
  ];

  const visualGrammarHeaders = [
    "Visual Token / Annotation",
    "Semantic Role & Purpose",
    "Operational Boundary Rule",
    "Diagnostic Triage Value",
  ];

  const visualGrammarAccessors = ["token", "role", "rule", "value"];

  const visualGrammarRows = [
    {
      token: (
        <span style={{ color: "#DC2626", fontWeight: "bold" }}>
          🟥 Red Bounding Boxes
        </span>
      ),
      role: "Defect / Problem Area",
      rule: "Enclose only the specific failing element, layout collision, or unhandled runtime error. Never box the full screen.",
      value: "Directs engineering focus instantly to the component failure without spatial ambiguity.",
    },
    {
      token: (
        <span style={{ color: "#2563EB", fontWeight: "bold" }}>
          🟦 Blue Bounding Boxes
        </span>
      ),
      role: "Context / Valid Baseline",
      rule: "Highlight valid reference totals, environment tier banners (DEV, QA, PROD), or active feature toggles.",
      value: "Proves baseline state and environmental conditions adjacent to the defect.",
    },
    {
      token: (
        <span style={{ color: "#16A34A", fontWeight: "bold" }}>
          🟩 Green Bounding Boxes
        </span>
      ),
      role: "Expected / Verified State",
      rule: "Demarcate post-remediation verification runs or contractual baseline acceptance criteria.",
      value: "Establishes definitive visual contrast between broken runs and resolved Golden State behavior.",
    },
    {
      token: (
        <span style={{ color: "#DC2626", fontWeight: "bold" }}>
          ➡️ Red Directional Vectors
        </span>
      ),
      role: "Causal Failure Trigger",
      rule: "Connect the specific triggering user action (button click, toggle) directly to the resulting runtime error.",
      value: "Illustrates cause-and-effect mechanics across the interface without speculative text.",
    },
    {
      token: (
        <span style={{ color: "#16A34A", fontWeight: "bold" }}>
          ➡️ Green Directional Vectors
        </span>
      ),
      role: "Remediation Workflow",
      rule: "Map successful resolution paths, corrected state transitions, or patched configuration flows.",
      value: "Guides code reviewers along the validated fix progression.",
    },
    {
      token: <strong>🏷️ Perimeter Text Labels</strong>,
      role: "Concise Spatial Callout",
      rule: "Strictly 2 to 5 words placed outside the bounding perimeter. Never overlay active form text or UI controls.",
      value: "Delivers instant scannability while keeping underlying runtime data 100% visible.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is a standardized visual grammar mandatory in issue screenshots?",
      answer:
        "When visual markup adheres to a predictable color and geometry standard across an organization, reviewers comprehend defects in seconds. Random colors, uncalibrated shapes, and inconsistent styling force engineers to decipher the markup before they can evaluate the system defect.",
    },
    {
      question: "Why should red bounding boxes never enclose the entire application window?",
      answer:
        "Boxing the entire screen canvas destroys diagnostic focus. A bounding box must pinpoint the specific failing component, layout collision, or error dialog. Environmental identity is established by keeping browser chrome and URL bars visible, not by drawing a screen-wide box.",
    },
    {
      question: "How should multiple related defects appearing within a single screenshot be annotated?",
      answer:
        "Apply sequential numbered index markers (①, ②, ③ or Step 1, Step 2, Step 3) adjacent to each red bounding box. Reference each numbered marker chronologically in the written reproduction steps to maintain complete alignment between text and visual evidence.",
    },
    {
      question: "Where should annotation callout labels be positioned relative to UI elements?",
      answer:
        "Position labels immediately outside the bounding perimeter using clean, unobtrusive pointer lines. Annotations must never sit directly atop input values, table headers, currency numbers, or error strings, as concealing raw system data prevents root-cause diagnosis.",
    },
    {
      question: "Why are blue bounding boxes used alongside red boxes in defect reports?",
      answer:
        "Blue provides contextual contrast. When an invoice calculation fails, bounding the incorrect subtotal in Red while bounding the valid line item total in Blue provides immediate empirical proof of the mathematical discrepancy without requiring paragraphs of explanation.",
    },
    {
      question: "How should sensitive customer records or authentication tokens be redacted?",
      answer:
        "Use surgical solid neutral or black fill masks directly over dynamic values (passwords, JWTs, credit card numbers, personal identifiers). Keep adjacent field labels, table headers, and layout borders visible so structural context remains verifiable.",
    },
    {
      question: "What is the primary governing rule for visual screenshot markup?",
      answer:
        "Annotations guide visual focus; the running application provides the undeniable empirical proof. Markup must isolate and clarify runtime reality without concealing the underlying software canvas.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="highlighting-guidelines-heading"
        heading="Highlighting Issues in Screenshots: Visual Evidence Grammar"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="highlighting-guidelines"
        dataTestId="highlighting-guidelines"
        ariaLabel="Guidelines for highlighting issues in screenshots"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-RedBox.png"
        imageAlt="Standardized visual highlighting legend for screenshot issue evidence"
        heading="Visual Verification Through Standardized Grammar"
        headingLevel="h3"
      >
        <p>
          High-velocity defect triage depends on an unambiguous, predictable
          visual grammar. When screenshots and issue captures employ arbitrary
          markup styles, triage squads waste valuable time deciphering informal
          markings rather than isolating runtime root causes.
        </p>

        <p>
          Documentation and bug summaries reflect human assumptions; running
          binaries dictate empirical system truth. Standardizing on precise
          geometric perimeters, semantic color tokens, and concise perimeter
          labels transforms subjective screenshots into undeniable, self-explanatory
          forensic evidence.
        </p>

        <ul>
          <li>
            <span className="anno-red">Red Bounding Boxes:</span> Pinpoint the
            failing element, clipped container, or unhandled runtime exception.
          </li>
          <li>
            <span className="anno-blue">Blue Bounding Boxes:</span> Frame
            environmental context, valid reference benchmarks, or prerequisite state.
          </li>
          <li>
            <span className="anno-green">Green Bounding Boxes:</span> Delineate
            contractual expected behavior or verified post-remediation states.
          </li>
          <li>
            <span className="anno-red">Red Directional Vectors:</span> Map
            cause-and-effect sequences from user interaction directly to failure.
          </li>
          <li>
            <span className="anno-green">Green Directional Vectors:</span> Trace
            remediation workflows and corrected state transitions.
          </li>
          <li>
            <span className="anno-gray">Concise Callout Labels:</span> 2 to 5 words
            positioned strictly outside bounding borders without obscuring text.
          </li>
        </ul>

        <Callout type="warning">
          <strong>Data Sanitization Protocol:</strong> Redact Personally
          Identifiable Information (PII), customer identifiers, session bearer
          tokens, and credentials before attaching visual evidence. Mask dynamic
          data values using clean neutral fills while preserving structural field
          labels and surrounding containers.
        </Callout>
      </CourseContent>

      {/* 3. Mental Model / Contrast Panels */}
      <Columns
        id="highlighting-contrast"
        heading="Visual Evidence Paradigms: Chaotic Markup vs. Standardized Grammar"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastPanels}
      />

      {/* 4. Visual Grammar Specification Matrix */}
      <HeroTable
        id="table-visual-grammar"
        heading="POT™ Visual Markup Specification Matrix"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={visualGrammarHeaders}
        accessors={visualGrammarAccessors}
        rows={visualGrammarRows}
      />

      {/* 5. Red Bounding Boxes: Problem Areas */}
      <CourseContent
        id="red-boxes"
        dataTestId="red-boxes"
        ariaLabel="Red boxes - problem areas"
        heading="Red Bounding Boxes: Localized Defect Isolation"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-RedBox.png"
        imageAlt="Example red box isolating an overlapping action button in a form"
      >
        <p>
          Red bounding perimeters demarcate the precise interface component or
          container boundary exhibiting unhandled errors, structural collisions,
          or calculation discrepancies:
        </p>

        <ul>
          <li>
            <strong>Container Collision:</strong> Action buttons overlapping input
            fields or layout borders across narrow viewport breakpoints.
          </li>
          <li>
            <strong>String Truncation:</strong> Text labels clipped mid-word or
            bleeding outside fixed-width card boundaries.
          </li>
          <li>
            <strong>Calculation Discrepancies:</strong> Invoice subtotals or tax
            figures conflicting with verified itemized line amounts.
          </li>
          <li>
            <strong>Unpopulated State:</strong> Mandatory fields failing to render
            values post-submission without triggering validation feedback.
          </li>
          <li>
            <strong>Async Stalls:</strong> Infinite loading spinners or empty
            placeholder boxes persisting after API transaction completion.
          </li>
          <li>
            <strong>Accessibility Collapses:</strong> Text tokens dropping below
            minimum WCAG AA contrast thresholds against active background fills.
          </li>
        </ul>

        <p>
          Bounding boxes must remain strictly localized to the target component.
          Enclosing an entire window canvas destroys diagnostic focus. When an
          interface exhibits multiple isolated defects, sequence each failure
          numerically (①, ②, ③) rather than stacking nested boxes.
        </p>

        <Callout type="tip">
          If an interface requires multiple distinct focal highlights, split the
          evidence into an ordered sequence (Frame A, Frame B, Frame C) and
          reference each label directly within the written reproduction steps.
        </Callout>
      </CourseContent>

      {/* 6. Red Boxes Specification Table */}
      <HeroTable
        heading="Red Boxes: Operational Do vs. Don't"
        headingLevel="h4"
        colorClass="dont"
        id="table-red-boxes"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Enclose only the specific failing element or localized container.</li>
                <li>Number multiple issues on the same screen sequentially (①, ②, ③).</li>
                <li>Maintain high stroke contrast against both light and dark theme surfaces.</li>
                <li>Keep stroke weights between 3px and 5px with 4px to 8px internal padding.</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Outline the entire screen canvas for an isolated component failure.</li>
                <li>Use red markup to identify valid references or setup state (use blue).</li>
                <li>Stack overlapping red boxes that create visual noise and obscure layout lines.</li>
                <li>Draw thick freehand circles that conceal nearby typography and UI borders.</li>
              </ul>
            ),
          },
        ]}
      />

      {/* 7. Blue Bounding Boxes: Context & Setup Anchors */}
      <CourseContent
        id="blue-boxes"
        dataTestId="blue-boxes"
        ariaLabel="Blue boxes - correct or setup context"
        heading="Blue Bounding Boxes: Environmental & Baseline Anchors"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-BlueBox.png"
        imageAlt="Example blue box highlighting valid total adjacent to red subtotal defect"
      >
        <p>
          Blue bounding perimeters provide visual anchoring around valid baseline
          values, configuration parameters, or environmental markers that validate
          execution preconditions:
        </p>

        <ul>
          <li>
            <strong>Baseline Benchmarks:</strong> Blue bounding around a valid
            summary total alongside a red box isolating an invalid subtotal calculation.
          </li>
          <li>
            <strong>Environment Markers:</strong> Isolating tenant identifiers,
            feature flag toggles, or deployment tier banners (DEV, QA, STAGE).
          </li>
          <li>
            <strong>Temporal Anchors:</strong> Framing server timestamps, network
            sync indicators, or timezone markers during time-sensitive evaluations.
          </li>
        </ul>

        <p>
          Strictly demarcating the failure (Red) from the surrounding operational
          baseline (Blue) removes ambiguity, allowing triage engineers to
          cross-reference expected inputs with broken runtime outputs at a single glance.
        </p>

        <Callout type="tip">
          Keep labels short (2–5 words). If more explanation is needed, document it
          in the ticket reproduction steps adjacent to the image reference.
        </Callout>
      </CourseContent>

      {/* 8. Blue Boxes Specification Table */}
      <HeroTable
        heading="Blue Boxes: Operational Do vs. Don't"
        headingLevel="h4"
        colorClass="dont"
        id="table-blue-boxes"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Highlight valid baseline reference data adjacent to the defective component.</li>
                <li>Frame system state markers such as environment tags and feature toggles.</li>
                <li>Isolate timestamp and timezone telemetry during time-sensitive investigations.</li>
                <li>Maintain clear geometric separation between blue context and red defect boxes.</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Use blue bounding to indicate defective runtime components (reserve red).</li>
                <li>Clutter the canvas with excessive, unnecessary contextual markers.</li>
                <li>Combine blue and red bounding perimeters on identical small visual elements.</li>
                <li>Box broad whitespace areas that do not anchor state or identity.</li>
              </ul>
            ),
          },
        ]}
      />

      {/* 9. Red Directional Vectors: Causal Sequences */}
      <CourseContent
        id="red-arrows"
        dataTestId="red-arrows"
        ariaLabel="Red arrows - cause and effect"
        heading="Red Directional Vectors: Causal Failure Sequences"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-RedArrow.png"
        imageAlt="Example red arrow connecting button click to unhandled inline error"
      >
        <p>
          Red directional vectors directly connect a specific user interaction or
          asynchronous trigger to its resulting runtime failure:
        </p>

        <ul>
          <li>
            <strong>Validation Failures:</strong> Connecting a form submission action
            directly to an unhandled inline exception prompt.
          </li>
          <li>
            <strong>Routing Breaks:</strong> Connecting a specific breadcrumb or menu
            selection to an incorrect landing route or 404 page.
          </li>
          <li>
            <strong>Asynchronous Exception Triggers:</strong> Connecting an interactive
            control to a persistent error banner or console log trace.
          </li>
          <li>
            <strong>Network Timeouts:</strong> Linking an on-click API trigger directly
            to an unhandled gateway timeout toast.
          </li>
        </ul>

        <p>
          Establishing explicit visual vectors guides the reviewer&apos;s eye directly
          through the execution flow, communicating the failure mechanism without
          requiring speculative narrative paragraphs.
        </p>

        <Callout type="tip">
          Mirror the visual sequence in written steps: &ldquo;Action A → Trigger B →
          Failure C&rdquo;. Label sequential assets (Frame A, Frame B, Frame C) and
          reference them in the ticket description.
        </Callout>
      </CourseContent>

      {/* 10. Red Arrows Specification Table */}
      <HeroTable
        heading="Red Arrows: Operational Do vs. Don't"
        headingLevel="h4"
        colorClass="dont"
        id="table-red-arrows"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Connect the exact user action to the resulting runtime symptom.</li>
                <li>Keep vector paths short, direct, and unobstructed.</li>
                <li>Restrict vectors to a single deterministic causal step per arrow.</li>
                <li>Position arrowheads cleanly outside target element borders.</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Add ornamental arrows without explicit cause-and-effect relationships.</li>
                <li>Cross multiple vector paths in ways that obscure underlying interface controls.</li>
                <li>Point toward elements or outcomes outside the visible capture boundary.</li>
                <li>Use zigzagging or curved freehand arrows that create visual confusion.</li>
              </ul>
            ),
          },
        ]}
      />

      {/* 11. Green Bounding Boxes & Directional Vectors */}
      <CourseContent
        id="green-markup"
        dataTestId="green-markup"
        ariaLabel="Green boxes and arrows - expected and verified states"
        heading="Green Markup: Expected Behavior &amp; Verified Remediation"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-GreenBox.png"
        imageAlt="Example green box highlighting corrected subtotal after engineering fix"
      >
        <p>
          Green bounding perimeters and directional vectors delineate contractual
          expected behavior, acceptance criteria baselines, or post-remediation
          verification runs:
        </p>

        <ul>
          <li>
            <strong>Before vs. After Comparisons:</strong> Red bounding over the
            initial calculation breakdown paired with green bounding over the
            remediated ledger state.
          </li>
          <li>
            <strong>Remediation Workflows:</strong> Green directional vectors
            guiding the eye through corrected configuration or deployment steps.
          </li>
          <li>
            <strong>Design System Conformance:</strong> Framing typography and
            padding tokens that satisfy design system specifications post-patch.
          </li>
        </ul>

        <HeroTable
          heading="Green Markup: Operational Do vs. Don't"
          headingLevel="h4"
          colorClass="dont"
          id="table-green-markup"
          headers={["Do ✅", "Don’t ❌"]}
          accessors={["do", "dont"]}
          rows={[
            {
              do: (
                <ul>
                  <li>Highlight verified post-fix behavior or contractual expected states.</li>
                  <li>Pair with initial red-boxed defect captures to provide empirical contrast.</li>
                  <li>Clearly label comparative panels as Before and After.</li>
                </ul>
              ),
              dont: (
                <ul>
                  <li>Use green markup to indicate unresolved failures or active defects.</li>
                  <li>Apply green and red strokes simultaneously across the same UI container.</li>
                  <li>Display post-fix results without preserving baseline failure evidence.</li>
                </ul>
              ),
            },
          ]}
        />
      </CourseContent>

      {/* 12. Annotation Typography & Layout Standards */}
      <CourseContent
        id="annotation-text"
        dataTestId="annotation-text"
        ariaLabel="Annotation text guidelines"
        heading="Annotation Typography and Geometry Standards"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-AnnoText.png"
        imageAlt="Annotation Text describing issue"
      >
        <ul>
          <li>
            <strong>String Length:</strong> Maintain short annotations strictly
            between 2 to 5 words. Use concise nouns and system descriptors rather
            than full conversational sentences. Concise labels such as{" "}
            <code>Wrong Subtotal</code> or <code>Null Identifier</code> allow
            faster scanning than verbose phrasing.
          </li>
          <li>
            <strong>Spatial Placement:</strong> Position textual labels strictly
            outside the perimeter of bounding boxes and vector arrows. Avoid
            overlaying text directly atop UI inputs, field headers, or error traces.
          </li>
          <li>
            <strong>Visual Uniformity:</strong> Standardize font families, stroke
            weights (3–5px), and color tokens across all evidence assets to
            preserve professional credibility.
          </li>
          <li>
            <strong>Lexical Precision:</strong> Use objective system terms understood
            across engineering, product, and architecture teams. Avoid subjective
            jargon like &ldquo;broken&rdquo; or &ldquo;glitchy&rdquo;.
          </li>
          <li>
            <strong>Legibility and Contrast:</strong> Ensure annotation strings
            satisfy WCAG AA contrast thresholds against underlying canvases.
          </li>
          <li>
            <strong>Deterministic Sequencing:</strong> When an interface exhibits
            multiple related failure points, apply sequential index markers (①, ②, ③
            or A, B, C) and reference each marker directly within the issue execution steps.
          </li>
        </ul>

        <Callout type="tip">
          Maintain stroke weights between 3px and 5px with 4px to 8px internal
          padding. Ensure visual annotations retain crisp legibility when scaled
          to 75% zoom and during print preview rendering.
        </Callout>
      </CourseContent>

      {/* 13. Pre-Flight Highlighting Checklist */}
      <CourseContent
        id="highlighting-checklist"
        dataTestId="highlighting-checklist"
        ariaLabel="Pre-flight verification checklist for highlighting"
        heading="Highlighting Pre-Flight Verification Checklist"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Local.png"
        imageAlt="Checklist verification for screenshot highlighting standards"
      >
        <ul>
          <li>
            Defects are enclosed in <span className="anno-red">Red</span> boxes
            localized to the failing component without boxing the entire window.
          </li>
          <li>
            Baseline references or environment markers use{" "}
            <span className="anno-blue">Blue</span> bounding perimeters.
          </li>
          <li>
            Directional vectors connect user interactions directly to visible
            runtime symptoms without crossing paths.
          </li>
          <li>
            Callout labels are concise (2 to 5 words) and positioned outside
            bounding borders.
          </li>
          <li>
            All underlying text, currency values, error codes, and field labels
            remain unobstructed.
          </li>
          <li>
            Multiple defects on a single screen are indexed sequentially (①, ②, ③)
            and cited in the written reproduction steps.
          </li>
          <li>
            Personally Identifiable Information (PII) and credentials are masked
            with solid neutral fills.
          </li>
        </ul>

        <Callout type="info">
          <strong>The Ground Truth Axiom:</strong> Visual markup directs the
          engineer&apos;s eye; the unhidden, running software provides the
          empirical truth.
        </Callout>
      </CourseContent>

      {/* 14. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="annotation-text-qa"
        dataTestId="annotation-text-qa"
        ariaLabel="Questions and answers about highlighting and annotation in screenshots"
        heading="Highlighting Issues in Screenshots: Practitioner Inquiries"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SSHighlight);