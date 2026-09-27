import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function UiUxDiscrepancies() {
  return (
    <>
      <hr />

      {/* Intro (h1, course-color default, image mandatory) */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/UI-Annotated.png`}
        imageAlt="Annotated UI comparison example"
        heading="UI/UX Screenshots"
        headingLevel="h1"
        id="uiux-intro"
        data-testid="course-content--uiux-intro"
      >
        <section aria-labelledby="uiux-intro" data-testid="section--uiux-intro">
          <p>
            UI/UX discrepancies are visual or interactive elements that deviate
            from the intended design or the expected user experience. Make the
            differences <strong>unmistakable</strong> so designers and
            developers can act quickly. Anchor evidence to a source of truth
            (mockups, tokens, specs). When no mock exists, annotate precisely
            with expected vs actual values.
          </p>

          {/* Why it matters (h3 inside intro) */}
          <h3 id="uiux-why">Why it matters for UI/UX screenshots</h3>
          <ul>
            <li>
              <strong>Consistency:</strong> Visual drift erodes brand quality
              and trust.
            </li>
            <li>
              <strong>Usability:</strong> Misalignment and spacing errors slow
              users and increase task friction.
            </li>
            <li>
              <strong>Accessibility:</strong> Contrast, size, and state issues
              block users and create legal risk.
            </li>
            <li>
              <strong>Credibility:</strong> Pixel accuracy signals product
              maturity to stakeholders and customers.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (1) — Detection & Categorization */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/UI-Categories.png`}
        imageAlt="Categories of UI/UX"
        heading="Detection & Categorization for UI/UX screenshots"
        id="uiux-best-categorization"
        data-testid="course-content--uiux-best-categorization"
      >
        <section
          aria-labelledby="uiux-best-categorization"
          data-testid="section--uiux-best-categorization"
        >
          <ul>
            <li>
              <strong>Label the discrepancy by category:</strong> Typography,
              Alignment, Spacing, Colors, Icons/Images, Interactive States,
              Component Consistency, Responsive Layout.
            </li>
            <li>
              <strong>Capture the exact region with anchors:</strong> Include
              nearby baselines, grid lines, or component edges to judge
              alignment.
            </li>
            <li>
              <strong>State expected vs actual numerically:</strong> 16px vs
              14px, #007AFF vs #0A84FF, 8px vs 12px padding, 640px vs 720px
              modal width.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (2) — Evidence & Comparison */}
      <CourseContent
        colorClass="best-practices"
        heading="Evidence & Comparison for UI/UX screenshots"
        id="uiux-best-evidence"
        data-testid="course-content--uiux-best-evidence"
      >
        <section
          aria-labelledby="uiux-best-evidence"
          data-testid="section--uiux-best-evidence"
        >
          <ul>
            <li>
              <strong>Side-by-side:</strong> Build vs mock/style guide with
              annotations (<span className="anno-blue">blue</span> = correct,{" "}
              <span className="anno-red">red</span> = incorrect).
            </li>
            <li>
              <strong>Overlay diffs:</strong> Use Figma/Zeplin/Photoshop to
              visualize pixel deltas.
            </li>
            <li>
              <strong>No mock? Annotate the build:</strong> Spell out expected
              vs actual; reference design tokens or platform guidelines.
            </li>
            <li>
              <strong>Measure precisely:</strong> DevTools rulers, grid,
              computed styles for font/spacing/color values.
            </li>
            <li>
              <strong>Capture dynamic states:</strong> Hover, focus, active,
              disabled, transitions (GIF/video).
            </li>
            <li>
              <strong>Compare environments:</strong> Chrome/Firefox/Safari/Edge;
              mobile/tablet/desktop to expose engine or DPI differences.
            </li>
            <li>
              <strong>Check a11y modes:</strong> High contrast and dark mode,
              verify tokens and contrast ratios.
            </li>
          </ul>

          <Callout
            type="tip"
            title="Win the debate in one image"
            compact
            dataTestId="callout--uiux-one-image"
            listItems={[
              "Show build vs mock side-by-side or overlay; include exact deltas (px, tokens, hex) to remove subjectivity.",
            ]}
          />

          <Callout
            type="warning"
            title="Common pitfalls to avoid"
            compact
            dataTestId="callout--uiux-pitfalls"
            listItems={[
              "Subjective language (“feels off”) without measurements.",
              "Heavy shapes/labels that obscure the evidence.",
              "Mismatched states or zoom levels between build and mock.",
            ]}
          />
        </section>
      </CourseContent>

      {/* Examples (h3, examples) — mini case studies */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/UIUX-Examples.png`}
        imageAlt="Examples of UI/UX issues with annotations"
        colorClass="examples"
        heading="Examples for UI/UX screenshots"
        headingLevel="h3"
        id="uiux-examples"
        data-testid="course-content--uiux-examples"
      >
        <section
          aria-labelledby="uiux-examples"
          data-testid="section--uiux-examples"
        >
          <article>
            <h4>1) Font size inconsistency — body text</h4>
            <p>
              <strong>What happened:</strong> Design specified 16px body; build
              rendered 14px on product cards.{" "}
              <strong>What was captured:</strong> Side-by-side build vs mock
              with DevTools showing computed font-size.{" "}
              <strong>Outcome:</strong> Global token mapping was off; updating
              the token restored 16px across the app.
            </p>
          </article>

          <article>
            <h4>2) Button alignment — baseline drift</h4>
            <p>
              <strong>What happened:</strong> Primary button baseline sat +4px
              above adjacent input. <strong>What was captured:</strong> Overlay
              with grid/baseline guides and pixel ruler measurements.{" "}
              <strong>Outcome:</strong> Line-height on the button text caused
              offset; token fix aligned baselines.
            </p>
          </article>

          <article>
            <h4>3) Color mismatch — brand primary</h4>
            <p>
              <strong>What happened:</strong> Primary buttons used #0A84FF vs
              spec #007AFF. <strong>What was captured:</strong> Build vs token
              reference and eyedropper proof. <strong>Outcome:</strong> Theme
              variable regression; restored brand color and added a test to
              guard tokens.
            </p>
          </article>

          <article>
            <h4>4) Missing focus state — accessibility</h4>
            <p>
              <strong>What happened:</strong> Keyboard navigation had no visible
              focus ring. <strong>What was captured:</strong> GIF of tabbing
              through the form with expected ring shown from design system.{" "}
              <strong>Outcome:</strong> Focus style token re-applied; WCAG
              compliance confirmed.
            </p>
          </article>

          <article>
            <h4>5) Modal size deviation — viewport overflow</h4>
            <p>
              <strong>What happened:</strong> Spec 640px modal rendered at
              720px, pushing the CTA below the fold on 768px width.{" "}
              <strong>What was captured:</strong> Build vs mock with measured
              widths and failing breakpoint noted. <strong>Outcome:</strong>{" "}
              Max-width token corrected; CTA visible at target viewport.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Prasna Uttar — QAContent always included; heading auto-prefixed by component */}
      <PrsnUttar
        id="qa-uiux-discrepancies"
        heading="UI/UX Screenshots"
        data-testid="qacontent--uiux-discrepancies"
        qaPairs={[
          {
            question: "What is a UI/UX discrepancy?",
            answer:
              "Any measurable difference between the approved design (mock, tokens, spec) and the build, including typography, spacing, colors, alignment, states, and responsive layout.",
          },
          {
            question: "How do I prove a discrepancy convincingly?",
            answer:
              "Show build vs mock side-by-side or overlay, annotate the exact area, and include numeric expected vs actual (px, tokens, hex, ratios).",
          },
          {
            question: "What if a mockup isn’t available?",
            answer:
              "Reference design tokens or platform guidelines (Material, HIG). Annotate the build with expected vs actual values and rationale.",
          },
          {
            question: "How should I capture dynamic states and animations?",
            answer:
              "Record hover, focus, active, disabled, and transitions. Pair the video/GIF with a still that highlights the key frame and values.",
          },
          {
            question: "How do responsive issues fit here?",
            answer:
              "Capture at the failing width and a nearby passing width. Label the breakpoints to reveal the boundary of failure.",
          },
        ]}
      />
    </>
  );
}

export default memo(UiUxDiscrepancies);
