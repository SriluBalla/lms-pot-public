import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSHighlight() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="highlighting-guidelines-heading"
        heading="Highlighting Issues in Screenshots"
        headingLevel="h2"
      />

      {/* 2. Visual Grammar Overview */}
      <CourseContent
        id="highlighting-guidelines"
        dataTestId="highlighting-guidelines"
        ariaLabel="Guidelines for highlighting issues in screenshots"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <p>
          Disciplined issue evidence relies on an unambiguous, standardized visual grammar. When visual annotations follow uniform conventions, reviewers immediately comprehend the root failure without deciphering arbitrary markup.
        </p>

        <ul>
          <li>
            <span className="anno-red">Red Bounding Boxes:</span> Pinpoint the defective element, misaligned container, or unhandled runtime failure.
          </li>
          <li>
            <span className="anno-blue">Blue Bounding Boxes:</span> Establish environmental context, valid reference benchmarks, or prerequisite state.
          </li>
          <li>
            <span className="anno-green">Green Bounding Boxes:</span> Demonstrate expected system behavior or post-remediation verification.
          </li>
          <li>
            <span className="anno-red">Red Directional Vectors (Arrows):</span> Map cause-and-effect sequences triggering an anomaly.
          </li>
          <li>
            <span className="anno-green">Green Directional Vectors (Arrows):</span> Trace remediation workflows and corrected state transitions.
          </li>
          <li>
            <span className="anno-gray">Concise Callout Labels:</span> 2 to 5 words placed strictly adjacent to boundary perimeters rather than over underlying text.
          </li>
        </ul>

        <Callout type="info">
          <strong>Annotation Standard:</strong> Red designates the defect or trigger; Blue isolates context and prerequisites; Green highlights the verified or expected state. Pair color coding with concise textual descriptors and distinct geometrical contours to maintain legibility in monochrome prints, high-contrast displays, and dark mode.
        </Callout>

        <Callout type="warning">
          Sanitize Personally Identifiable Information (PII), customer identities, session credentials, and bearer tokens before publishing visual evidence.
        </Callout>
      </CourseContent>

      {/* 3. Red Bounding Boxes */}
      <CourseContent
        id="red-boxes"
        dataTestId="red-boxes"
        ariaLabel="Red boxes - problem areas"
        heading="Red Boxes: Problem Areas"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-RedBox.png"
        imageAlt="Example red box highlighting a misaligned button in a form"
      >
        <p>
          Red bounding perimeters demarcate the precise interface component or viewport boundary exhibiting unhandled errors, structural collisions, or computational anomalies:
        </p>

        <ul>
          <li>
            <strong>Element Collision:</strong> An action button overlapping input fields across responsive breakpoints.
          </li>
          <li>
            <strong>Container Truncation:</strong> Text strings bleeding outside allocated cards or table cells.
          </li>
          <li>
            <strong>Data Mismatch:</strong> Calculated invoice subtotals diverging from individual line items.
          </li>
          <li>
            <strong>Unpopulated State:</strong> Mandatory fields remaining null post-submission without inline validation prompts.
          </li>
          <li>
            <strong>Stalled Async States:</strong> Persistent skeleton placeholders or endless loading spinners.
          </li>
          <li>
            <strong>Accessibility Deficiencies:</strong> Foreground typography failing minimum contrast ratios against background elements.
          </li>
        </ul>

        <p>
          Bounding boxes must remain strictly localized around defective elements. Enclosing an entire screen canvas destroys diagnostic focus. When an interface contains multiple isolated anomalies, sequence each failure numerically (Step 1, Step 2, Step 3) rather than stacking nested boxes. Stroke lines must maintain adequate contrast against both dark and light theme surfaces.
        </p>

        <Callout type="tip">
          When an issue report requires multiple distinct visual focal points, split the capture into an ordered sequence (Frame A, Frame B, Frame C) and cross-reference each label directly within the written reproduction steps.
        </Callout>
      </CourseContent>

      {/* 4. Red Boxes Specification Matrix */}
      <HeroTable
        heading="Red Boxes: Specification Matrix"
        headingLevel="h4"
        colorClass="dont"
        id="table-red-boxes"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Enclose only the specific failing element or localized container</li>
                <li>Sequence multiple distinct defects with numerical index markers</li>
                <li>Verify stroke contrast against the underlying background tokens</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Outline the entire viewport for an isolated component failure</li>
                <li>Use red markup to identify valid references or setup state (use blue)</li>
                <li>Stack overlapping red boxes that obscure nearby visual context</li>
              </ul>
            ),
          },
        ]}
      />

      {/* 5. Blue Bounding Boxes */}
      <CourseContent
        id="blue-boxes"
        dataTestId="blue-boxes"
        ariaLabel="Blue boxes - context or correct reference"
        heading="Blue Boxes: Context and State Anchors"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-BlueBox.png"
        imageAlt="Example blue box highlighting correct total as reference"
      >
        <p>
          Blue bounding perimeters provide visual anchoring around valid baseline values, configuration parameters, or environmental markers that validate the execution context:
        </p>

        <ul>
          <li>
            <strong>Baseline Benchmarks:</strong> Blue bounding around a valid summary total alongside a red box isolating an invalid subtotal calculation.
          </li>
          <li>
            <strong>Environment Markers:</strong> Isolating tenant identifiers, feature flag toggles, or deployment tier banners (DEV, QA, STAGE).
          </li>
          <li>
            <strong>Temporal Anchors:</strong> Framing server timestamps, network sync indicators, or timezone markers during time-sensitive evaluations.
          </li>
        </ul>

        <p>
          Strictly demarcating the failure (Red) from the surrounding operational baseline (Blue) removes ambiguity, allowing triage engineers to cross-reference expected inputs with broken runtime outputs at a glance.
        </p>
      </CourseContent>

      {/* 6. Blue Boxes Specification Matrix */}
      <HeroTable
        heading="Blue Boxes: Specification Matrix"
        headingLevel="h4"
        id="table-blue-boxes"
        colorClass="dont"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Highlight valid baseline reference data adjacent to the defective component</li>
                <li>Frame system state markers such as environment tags and feature toggles</li>
                <li>Isolate timestamp and timezone telemetry during time-sensitive investigations</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Use blue bounding to indicate defective runtime components (reserve red)</li>
                <li>Clutter the canvas with excessive, unnecessary contextual markers</li>
                <li>Combine blue and red bounding perimeters on identical small visual elements</li>
              </ul>
            ),
          },
        ]}
      />

      {/* 7. Red Directional Vectors */}
      <CourseContent
        id="red-arrows"
        dataTestId="red-arrows"
        ariaLabel="Red arrows - cause and effect"
        heading="Red Arrows: Causal Defect Sequences"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-RedArrow.png"
        imageAlt="Example red arrow connecting button click to error message"
      >
        <p>
          Red directional vectors directly connect a specific user action or asynchronous event to its resulting runtime failure:
        </p>

        <ul>
          <li>
            <strong>Validation Failures:</strong> Connecting a form submission action directly to an unhandled inline exception prompt.
          </li>
          <li>
            <strong>Routing Breaks:</strong> Connecting a specific breadcrumb or menu selection to an incorrect landing route.
          </li>
          <li>
            <strong>Asynchronous Exception Triggers:</strong> Connecting an interactive control to a persistent error banner or console log trace.
          </li>
          <li>
            <strong>Network Timeouts:</strong> Linking an on-click API trigger directly to an unhandled gateway timeout dialog.
          </li>
        </ul>

        <p>
          Establishing explicit visual vectors guides the reviewer&apos;s eye directly through the execution flow, communicating the failure mechanism without requiring speculative paragraphs.
        </p>
      </CourseContent>

      {/* 8. Red Arrows Specification Matrix */}
      <HeroTable
        heading="Red Arrows: Specification Matrix"
        headingLevel="h4"
        id="table-red-arrows"
        colorClass="dont"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Connect the exact user action to the resulting runtime symptom</li>
                <li>Keep vector paths short, direct, and unobstructed</li>
                <li>Restrict vectors to a single deterministic causal step per arrow</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Add ornamental arrows without explicit cause-and-effect relationships</li>
                <li>Cross multiple vector paths in ways that obscure underlying interface controls</li>
                <li>Point toward elements or outcomes outside the visible capture boundary</li>
              </ul>
            ),
          },
        ]}
      />

      {/* 9. Green Bounding Boxes */}
      <CourseContent
        id="green-boxes"
        dataTestId="green-boxes"
        ariaLabel="Green boxes - expected or resolved state"
        heading="Green Boxes: Expected and Verified States"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-GreenBox.png"
        imageAlt="Example green box highlighting corrected subtotal after fix"
      >
        <p>
          Green bounding perimeters delineate expected functional behavior, acceptance criteria references, or post-remediation verification runs:
        </p>

        <ul>
          <li>
            <strong>Before vs. After Comparisons:</strong> Red bounding over the initial calculation breakdown paired with green bounding over the remediated ledger state.
          </li>
          <li>
            <strong>Accessibility Remediation:</strong> Framing compliant typography after updated color palette tokens are deployed.
          </li>
          <li>
            <strong>Copy and Schema Verification:</strong> Framing corrected numerical formatting or sanitized string data following an engineering patch.
          </li>
        </ul>
      </CourseContent>

      {/* 10. Green Boxes Specification Matrix */}
      <HeroTable
        heading="Green Boxes: Specification Matrix"
        headingLevel="h4"
        id="table-green-boxes"
        colorClass="dont"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Highlight verified post-fix behavior or contractual expected states</li>
                <li>Pair with initial red-boxed defect captures to provide empirical contrast</li>
                <li>Clearly label comparative panels as Before and After</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Use green markup to indicate unresolved failures or anomalies</li>
                <li>Apply green and red strokes simultaneously across the same UI container</li>
                <li>Display post-fix results without preserving baseline failure evidence</li>
              </ul>
            ),
          },
        ]}
      />

      {/* 11. Green Directional Vectors */}
      <CourseContent
        id="green-arrows"
        dataTestId="green-arrows"
        ariaLabel="Green arrows - resolution flow"
        heading="Green Arrows: Remediation Workflows"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-GreenArrow.png"
        imageAlt="Example green arrow connecting action to corrected behavior"
      >
        <p>
          Green directional vectors illustrate successful remediation paths, guiding the engineering eye through the corrected execution workflow:
        </p>

        <ul>
          <li>
            <strong>Configuration Adjustments:</strong> Toggling an updated environment flag resulting in corrected component behavior.
          </li>
          <li>
            <strong>Payload Rectification:</strong> Supplying valid payload attributes leading to expected HTTP 200 persistence.
          </li>
          <li>
            <strong>Deployment Verification:</strong> Promoting release hotfix tags resulting in verified exception removal.
          </li>
        </ul>
      </CourseContent>

      {/* 12. Annotation Text Standards */}
      <CourseContent
        id="annotation-text"
        dataTestId="annotation-text"
        ariaLabel="Annotation text guidelines"
        heading="Annotation Typography and Geometry"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-AnnoText.png"
        imageAlt="Annotation Text describing issue"
      >
        <ul>
          <li>
            <strong>String Length:</strong> Maintain short annotations strictly between 2 to 5 words. Use concise nouns and system descriptors rather than full conversational sentences. Concise labels such as <code>Wrong Subtotal</code> or <code>Null Identifier</code> allow faster scanning than verbose phrasing like &ldquo;This subtotal is calculated incorrectly.&rdquo;
          </li>
          <li>
            <strong>Spatial Placement:</strong> Position textual labels strictly outside the perimeter of bounding boxes and vector arrows. Avoid overlaying text directly atop UI inputs, field headers, or error traces to prevent obscuring critical diagnostic details.
          </li>
          <li>
            <strong>Visual Uniformity:</strong> Apply consistent typography, font weights, stroke dimensions, and color schemes across all evidence assets. Uniform styling reinforces professional credibility and eliminates ambiguity over whether graphical styling variations carry structural meaning.
          </li>
          <li>
            <strong>Lexical Precision:</strong> Use clear, objective terminology understood across development, product, and architectural teams. Avoid subjective jargon or localized shorthand that obscures system reality.
          </li>
          <li>
            <strong>Legibility and Contrast:</strong> Ensure annotation strings satisfy WCAG AA contrast thresholds against underlying canvases. Avoid low-contrast pairings (such as red text on red container backgrounds) that wash out across monitors or in high-ambient lighting.
          </li>
          <li>
            <strong>Deterministic Sequencing:</strong> When an interface exhibits multiple related failure points, apply sequential index markers (①, ②, ③ or A, B, C) and reference each marker directly within the issue execution steps.
          </li>
        </ul>
      </CourseContent>

      {/* 13. Annotation Anti-Patterns */}
      <CourseContent
        id="annotation-text-drawbacks"
        dataTestId="annotation-text-drawbacks"
        ariaLabel="Drawbacks of annotation text in screenshots"
        heading="Annotation Anti-Patterns and Visual Pitfalls"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-AnnoBad.png"
        imageAlt="Example showing poor annotation practices on screenshots"
      >
        <ul>
          <li>
            <strong>Excessive Verbosity:</strong> Embedding paragraph-length narrative blocks inside images clutters the canvas. Comprehensive explanations belong in written issue steps, not within image pixels.
          </li>
          <li>
            <strong>Occluding System Data:</strong> Placing labels directly over form values, status codes, or input fields hides the very evidence required for root-cause triage.
          </li>
          <li>
            <strong>Stylistic Inconsistency:</strong> Mixing conflicting font families, arbitrary stroke widths, or random colors introduces visual noise and degrades document clarity.
          </li>
          <li>
            <strong>Superfluous Over-Annotation:</strong> Flagging unrelated interface regions dilutes focus away from the core system contradiction.
          </li>
          <li>
            <strong>Subjective Terminology:</strong> Using vague labels like &ldquo;broken&rdquo; or &ldquo;bad&rdquo; fails to state the defect. Annotations must specify the exact failure (e.g., <code>Total Mismatch</code>).
          </li>
          <li>
            <strong>Obstructed Placement:</strong> Squeezing callouts into tiny corner margins or overlapping multiple arrow tails creates illegible visual clutter.
          </li>
          <li>
            <strong>Detached Step References:</strong> Annotations that fail to correspond with the step sequence in the issue tracker force engineers to cross-reference evidence blindly.
          </li>
        </ul>

        <Callout type="tip">
          Maintain stroke weights between 3px and 5px with 4px to 8px internal padding. Ensure visual annotations retain crisp legibility when scaled to 75% zoom and during print preview rendering.
        </Callout>
      </CourseContent>

      {/* 14. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="annotation-text-qa"
        dataTestId="annotation-text-qa"
        ariaLabel="Questions and answers about highlighting and annotation in screenshots"
        heading="Highlighting Issues in Screenshots"
        headingLevel="h3"
        qaPairs={[
          {
            question: "Why should annotation text strings be restricted to short phrases?",
            answer:
              "Short 2-to-5 word labels scan rapidly and avoid occluding surrounding interface telemetry. Exhaustive narrative explanations belong within the structured reproduction steps in the ticket body.",
          },
          {
            question: "Where should annotation text and pointers be positioned on the image?",
            answer:
              "Position labels immediately outside bounding box perimeters, utilizing clean, unobtrusive pointer lines where necessary. Annotations must never overlay data values, labels, or error codes.",
          },
          {
            question: "Why is graphical consistency critical across evidence captures?",
            answer:
              "Standardized stroke widths, color tokens, and font styles eliminate ambiguity, ensuring reviewers evaluate system behavior rather than wondering if styling discrepancies convey diagnostic meaning.",
          },
          {
            question: "What terminology anti-patterns occur most frequently in screenshot callouts?",
            answer:
              "Subjective expressions such as 'broken', 'wrong', or 'doesn't work.' Professional evidence applies descriptive system terms such as 'Subtotal Mismatch', 'Unbound Token', or 'HTTP 500 On Submit.'",
          },
          {
            question: "Should every visible anomaly in a screenshot receive an annotation?",
            answer:
              "No. Annotations must guide visual triage directly toward the primary defect. Unrelated cosmetic anomalies should either be documented in separate issues or left unmarked to prevent diagnostic distraction.",
          },
          {
            question: "How should multiple related defects appearing within a single screenshot be organized?",
            answer:
              "Apply ordered index badges (①, ②, ③ or A, B, C) directly adjacent to each defective element, referencing each alphanumeric token sequentially in the written reproduction steps.",
          },
          {
            question: "How is visual accessibility preserved across annotated assets?",
            answer:
              "Enforce WCAG AA contrast standards between annotation strokes and underlying interface components, avoid color-only signifiers by pairing borders with explicit text tags, and verify legibility across high-DPI scaling tiers.",
          },
          {
            question: "What primary axiom governs visual evidence markup?",
            answer:
              "Visual markup must isolate and clarify empirical truth without concealing the running interface. Annotations direct the engineer's eye; the running software remains the undeniable evidence.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSHighlight);