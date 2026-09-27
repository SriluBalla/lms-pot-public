import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SSMultiBrowser() {
  return (
    <>
      <hr />

      {/* Intro (h1, default color, image mandatory) */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/SS-Browsers.png`}
        imageAlt="Multi-browser comparison of an issue"
        heading="Multi-Browser Issue Screenshots"
        headingLevel="h1"
        id="multi-browser-issues"
        data-testid="course-content--multi-browser-issues"
      >
        <section
          aria-labelledby="multi-browser-issues"
          data-testid="section--multi-browser-issues"
        >
          <p>
            Multi-browser issues occur when the same feature behaves differently
            across browsers. A button might work in Chrome but fail in Safari,
            or an alignment looks fine in Firefox but breaks in Edge. To
            diagnose these discrepancies, capture{" "}
            <strong>consistent evidence across browsers</strong> and present it
            in a format that makes the differences obvious and actionable.
          </p>

          {/* Why it matters (h3) */}
          <h3 id="multi-browser-why">Why it matters</h3>
          <ul>
            <li>
              <strong>Cross-compatibility:</strong> Users switch between
              browsers daily; broken experiences in one erode trust in the
              product.
            </li>
            <li>
              <strong>Debugging clarity:</strong> Side-by-side evidence
              highlights what is browser-specific versus what is truly
              application logic.
            </li>
            <li>
              <strong>Regression tracking:</strong> Captures provide a baseline
              to confirm that fixes work consistently across future releases.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (h2, green) */}
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices for Multi-Browser Screenshots"
        id="multi-browser-best-practices"
        data-testid="course-content--multi-browser-best-practices"
      >
        <section
          aria-labelledby="multi-browser-best-practices"
          data-testid="section--multi-browser-best-practices"
        >
          <ul>
            <li>
              <strong>Label clearly:</strong> Overlay or caption with the
              browser name and version (e.g., Chrome 128, Safari 17.3).
            </li>
            <li>
              <strong>Keep scale consistent:</strong> Match zoom and viewport
              across captures so reviewers compare like for like.
            </li>
            <li>
              <strong>Use direct comparisons:</strong> Arrange captures side by
              side, in a table, or merged into one panel for instant scanning.
            </li>
            <li>
              <strong>Show one workflow:</strong> Execute the same steps and
              data across browsers; otherwise differences may be false signals.
            </li>
            <li>
              <strong>Attach headers:</strong> Show the browser header bar or
              About dialog to confirm the exact engine and version.
            </li>
          </ul>

          <Callout
            type="tip"
            title="Comparison Tip"
            compact
            dataTestId="callout--multi-browser-tip"
            listItems={[
              "One image with multiple browsers side by side delivers instant clarity—reviewers see the difference without reading extra text.",
            ]}
          />
        </section>
      </CourseContent>

      {/* Examples (h3) — mini case studies */}
      <CourseContent
        heading="Examples for Multi-Browser Screenshots"
        headingLevel="h3"
        colorClass="examples"
        id="multi-browser-examples"
        data-testid="course-content--multi-browser-examples"
        imageSrc={`images/lms/issue/screenshot/MB-Examples.png`}
        imageAlt="Examples of issues across multiple browsers"
      >
        <section
          aria-labelledby="multi-browser-examples"
          data-testid="section--multi-browser-examples"
        >
          <article>
            <h4>1) Button Styling — Chrome vs Safari vs Firefox</h4>
            <p>
              <strong>What happened:</strong> Chrome rendered buttons with
              rounded corners, Safari flattened edges, and Firefox showed
              misaligned padding.
              <br />
              <strong>What was captured:</strong> Side-by-side screenshots of
              the same form with browser headers visible.
              <br />
              <strong>Outcome:</strong> CSS border-radius inheritance handled
              differently; applying explicit style tokens fixed all three.
            </p>
          </article>

          <article>
            <h4>2) Dropdown Menu — Interaction Modes</h4>
            <p>
              <strong>What happened:</strong> Chrome required click, Edge opened
              on hover, Safari did not open at all.
              <br />
              <strong>What was captured:</strong> Three screenshots showing the
              dropdown state across browsers, labeled with versions.
              <br />
              <strong>Outcome:</strong> Event handling varied by engine; adding
              explicit onClick plus ARIA roles aligned behavior.
            </p>
          </article>

          <article>
            <h4>3) Image Rendering — Blurred in Firefox</h4>
            <p>
              <strong>What happened:</strong> Firefox displayed blurred product
              images while Chrome and Edge rendered sharp.
              <br />
              <strong>What was captured:</strong> A 3-panel comparison of the
              same product image in each browser.
              <br />
              <strong>Outcome:</strong> Firefox applied downscaling due to CSS
              sizing; switching to object-fit preserved quality.
            </p>
          </article>

          <article>
            <h4>4) Form Validation — Divergent Feedback</h4>
            <p>
              <strong>What happened:</strong> Chrome showed inline validation,
              Safari displayed a modal alert, Edge ignored the rule.
              <br />
              <strong>What was captured:</strong> Screenshots of the same form
              submission across all three browsers.
              <br />
              <strong>Outcome:</strong> HTML5 validation handled inconsistently;
              adding custom client-side validation ensured uniform UX.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Prasn Uttar (QAContent) — always included */}
      <PrsnUttar
        id="qa-multi-browser"
        heading="Multi-Browser Screenshots"
        data-testid="qacontent--multi-browser"
        qaPairs={[
          {
            question: "What is a multi-browser issue?",
            answer:
              "It’s when the same feature behaves differently across browsers—whether rendering, styling, or interaction.",
          },
          {
            question: "How should I capture them?",
            answer:
              "Use side-by-side or merged screenshots, labeled with browser name and version, keeping zoom and viewport consistent.",
          },
          {
            question: "Why not just attach one screenshot?",
            answer:
              "One environment alone doesn’t prove a cross-browser bug. Showing passing and failing browsers removes doubt.",
          },
          {
            question: "What’s the most common mistake?",
            answer:
              "Using mismatched zoom levels or test data, which exaggerates or hides real differences.",
          },
          {
            question: "How do these screenshots help long-term?",
            answer:
              "They serve as regression evidence—teams can confirm fixes across all browsers during future releases.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSMultiBrowser);
