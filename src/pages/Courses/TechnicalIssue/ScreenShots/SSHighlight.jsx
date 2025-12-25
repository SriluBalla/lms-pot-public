// src/pages/LMS/IssueEvidence/SSHighlight.jsx
import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

function SSHighlight() {
  return (
    <>
      {/* Highlighting Guidelines Overview */}
      <hr />
      <CourseContent
        id="highlighting-guidelines"
        dataTestId="highlighting-guidelines"
        ariaLabel="Guidelines for highlighting issues in screenshots"
        heading="Highlighting Issues in Screenshots"
        headingLevel="h1"
      >
        <section aria-labelledby="highlighting-guidelines">
          <p>
            Use a <strong>consistent visual language</strong> so reviewers can
            grasp the problem at a glance. Apply these conventions in
            screenshots and annotated evidence:
          </p>
          <ul>
            <li>
              <span className="anno-red">Red Boxes</span> → Problem or defect
            </li>
            <li>
              <span className="anno-blue">Blue Boxes</span> → Correct/setup
              context
            </li>
            <li>
              <span className="anno-green">Green Boxes</span> → Expected or
              resolved behavior after a fix
            </li>
            <li>
              <span className="anno-red">Red Arrows</span> → Cause → effect for
              how the issue is created
            </li>
            <li>
              <span className="anno-green">Green Arrows</span> → Cause → effect
              for how the issue is resolved
            </li>
            <li>
              <span className="anno-gray">Short annotation text</span> → 2–5
              words, outside the box edge where possible
            </li>
          </ul>

          <Callout type="info" title="Annotation Legend">
            <ul>
              <li>
                <strong>Red = Problem</strong> (broken element, defect trigger)
              </li>
              <li>
                <strong>Blue = Context</strong> (correct reference, setup, env)
              </li>
              <li>
                <strong>Green = Fix</strong> (expected or resolved state)
              </li>
            </ul>
            <p>
              Pair color with labels/shapes so meaning remains clear in dark
              mode, print, or for color-blind readers.
            </p>
          </Callout>
          <Callout type="warning" compact>
            Always redact personal or sensitive data (emails, tokens, customer
            IDs) before sharing screenshots.
          </Callout>
        </section>
      </CourseContent>

      {/* Red Boxes — explanation with image */}
      <CourseContent
        id="red-boxes"
        dataTestId="red-boxes"
        ariaLabel="Red boxes — problem areas"
        heading={<span className="anno-red">Red Boxes — Problem Areas</span>}
        headingLevel="h2"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-RedBox.png`}
        imageAlt="Example red box highlighting a misaligned button in a form"
        imagePosition="right"
      >
        <section aria-labelledby="red-boxes">
          <p>
            Use red to enclose the exact element or region that is incorrect,
            broken, or unexpected.
          </p>
          <ul>
            <li>
              <strong>Overlap:</strong> Button covering part of a form field
            </li>
            <li>
              <strong>Text bleed:</strong> Labels spilling out of their
              container
            </li>
            <li>
              <strong>Wrong data:</strong> Subtotal not matching line items
            </li>
            <li>
              <strong>Incomplete data:</strong> Required field left blank after
              submission
            </li>
            <li>
              <strong>Loading issues:</strong> Persistent placeholders or blanks
            </li>
            <li>
              <strong>Accessibility:</strong> Low-contrast text or missing alt
              text
            </li>
          </ul>

          <h3>Tips</h3>
          <ul>
            <li>
              <strong>Be precise:</strong> Enclose only the relevant area
            </li>
            <li>
              <strong>Disambiguate multiples:</strong> Number issues (Step 1,
              Step 2, Step 3) instead of stacking boxes
            </li>
            <li>
              <strong>Keep contrast:</strong> Pick a red stroke visible on any
              background
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Red Boxes — Do vs Don't */}
      <HeroTable
        heading={<span className="anno-red">Red Boxes — Dos Don'ts</span>}
        colorClass="dont"
        id="table-red-boxes"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Box only the defective element/region</li>
                <li>Number multiple issues sequentially</li>
                <li>Ensure red remains visible on the background</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Outline the entire screen for a small problem</li>
                <li>Use red to mark correct/reference areas (use blue)</li>
                <li>Stack overlapping red boxes that clutter the image</li>
              </ul>
            ),
          },
        ]}
      />
      <CourseContent id="red-boxes-extra" dataTestId="red-boxes-extra">
        <Callout type="tip" compact>
          If one screenshot feels crowded, split into a short sequence (A, B, C)
          and reference each by label in the ticket.
        </Callout>
      </CourseContent>

      {/* Blue Boxes */}
      <CourseContent
        id="blue-boxes"
        dataTestId="blue-boxes"
        ariaLabel="Blue boxes — context or correct reference"
        heading={<span className="anno-blue">Blue Boxes — Context</span>}
        headingLevel="h2"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-BlueBox.png`}
        imageAlt="Example blue box highlighting correct total as reference"
        imagePosition="right"
      >
        <section aria-labelledby="blue-boxes">
          <p>
            Use blue to provide contrast around <strong>correct</strong> values
            or <strong>setup/expected</strong> elements that help explain the
            scenario.
          </p>
          <ul>
            <li>
              <strong>Correct reference:</strong> Blue around the correct Total,
              red around the incorrect Subtotal
            </li>
            <li>
              <strong>Setup artifacts:</strong> Feature flags, env banners, or
              toggles
            </li>
            <li>
              <strong>Contextual anchors:</strong> Date/time or time-zone for
              time-sensitive issues
            </li>
          </ul>
          <p>
            This separation (red = problem, blue = context) reduces ambiguity
            and makes your narrative self-evident.
          </p>
        </section>
      </CourseContent>

      <HeroTable
        heading={<span className="anno-blue">Blue Boxes — Dos Don'ts</span>}
        id="table-blue-boxes"
        colorClass="dont"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Mark correct references near the broken item</li>
                <li>Box setup elements (env banners, flags, toggles)</li>
                <li>
                  Include anchors like date/time for time-sensitive issues
                </li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Use blue to mark the defective element (that’s red)</li>
                <li>Overcrowd the screen with multiple blue boxes</li>
                <li>Mix blue and red on the same tiny region</li>
              </ul>
            ),
          },
        ]}
      />

      {/* Red Arrows */}
      <CourseContent
        id="red-arrows"
        dataTestId="red-arrows"
        ariaLabel="Red arrows — cause and effect"
        heading={<span className="anno-red">Red Arrows — Cause → Effect</span>}
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-RedArrow.png`}
        imageAlt="Example red arrow connecting button click to error message"
      >
        <section aria-labelledby="red-arrows">
          <p>
            Use red arrows to connect the action that triggers the problem to
            the visible outcome.
          </p>
          <ul>
            <li>
              <strong>Form validation:</strong> Submit → inline error
            </li>
            <li>
              <strong>Navigation break:</strong> Menu link → wrong page
            </li>
            <li>
              <strong>Console/API failure:</strong> Control → error toast or
              trace
            </li>
            <li>
              <strong>Timeout:</strong> “Fetch Data” → “Request Timed Out”
            </li>
          </ul>

          <h3>Why it works</h3>
          <ul>
            <li>
              <strong>Clarity:</strong> Cause/effect without long explanations
            </li>
            <li>
              <strong>Focus:</strong> Guides the eye along the defect path
            </li>
          </ul>
        </section>
      </CourseContent>

      <HeroTable
        heading={<span className="anno-red">Red Arrows — Dos Don'ts</span>}
        id="table-red-arrows"
        colorClass="dont"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Connect user action to the visible failure</li>
                <li>Keep arrow paths short and clear</li>
                <li>Use one arrow per causal step in sequence</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Decorate the screen without a clear cause/effect pair</li>
                <li>Cross arrows that create noise</li>
                <li>Point to outcomes not visible on screen</li>
              </ul>
            ),
          },
        ]}
      />

      {/* Green Boxes */}
      <CourseContent
        id="green-boxes"
        dataTestId="green-boxes"
        ariaLabel="Green boxes — expected or resolved state"
        heading={<span className="anno-green">Green Boxes — Resolved</span>}
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-GreenBox.png`}
        imageAlt="Example green box highlighting corrected subtotal after fix"
      >
        <section aria-labelledby="green-boxes">
          <p>
            Use green to showcase the <strong>expected</strong> state or the{" "}
            <strong>post-fix</strong> result. Helps reviewers compare broken vs
            correct outcomes.
          </p>
          <ul>
            <li>
              <strong>Before vs After:</strong> Red on broken subtotal; green on
              corrected total
            </li>
            <li>
              <strong>Accessibility fix:</strong> Green around improved contrast
              text
            </li>
            <li>
              <strong>Content fix:</strong> Green on corrected copy or numbers
            </li>
          </ul>
        </section>
      </CourseContent>

      <HeroTable
        heading={<span className="anno-green">Green Boxes — Dos Don'ts</span>}
        id="table-green-boxes"
        colorClass="dont"
        headers={["Do ✅", "Don’t ❌"]}
        accessors={["do", "dont"]}
        rows={[
          {
            do: (
              <ul>
                <li>Use green for expected/resolved state</li>
                <li>Pair with original red-boxed error for contrast</li>
                <li>Label panels clearly (Before / After)</li>
              </ul>
            ),
            dont: (
              <ul>
                <li>Use green to mark problems</li>
                <li>Mix green with red on same small element</li>
                <li>Show only “After” without the “Before”</li>
              </ul>
            ),
          },
        ]}
      />

      {/* Green Arrows */}
      <CourseContent
        id="green-arrows"
        dataTestId="green-arrows"
        ariaLabel="Green arrows — resolution flow"
        heading={<span className="anno-green">Green Arrows — Resolution</span>}
        headingLevel="h2"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-GreenArrow.png`}
        imageAlt="Example green arrow connecting action to corrected behavior"
        imagePosition="right"
      >
        <section aria-labelledby="green-arrows">
          <p>
            Use green arrows for the <strong>solution path</strong> (what action
            or change resolves the issue) and to guide the eye through the fixed
            flow.
          </p>
          <ul>
            <li>
              <strong>Config change:</strong> Toggle on → corrected behavior
            </li>
            <li>
              <strong>Data fix:</strong> Update field → correct calculation
            </li>
            <li>
              <strong>Release:</strong> Deploy v1.2.4 → error gone
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Annotation Text */}
      <hr />
      <CourseContent
        id="annotation-text"
        dataTestId="annotation-text"
        ariaLabel="Annotation text guidelines"
        heading={<span className="anno-gray">Annotation Text</span>}
        headingLevel="h1"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-AnnoText.png`}
        imageAlt="Annotation Text describing issue"
      >
        <section aria-labelledby="annotation-text">
          <ul>
            <li>
              <strong>Length:</strong> Keep annotations short—ideally 2–5 words.
              Use nouns, labels, or brief phrases rather than sentences. For
              example, <code>“Wrong total”</code> or <code>“Null email”</code>
              is clearer and faster to scan than a full sentence like “This
              total is calculated incorrectly.” Short labels make your evidence
              compact and reduce clutter.
            </li>
            <li>
              <strong>Placement:</strong> Position annotation text{" "}
              <em>outside</em>
              the highlighted box or arrow edge whenever possible. Avoid
              covering the actual UI element, as this may obscure critical
              details (such as field names, values, or error codes). Place the
              label nearby with a pointer line if needed. This ensures the
              underlying evidence remains visible and verifiable.
            </li>
            <li>
              <strong>Consistency:</strong> Use the same font family, size,
              weight, and color scheme for annotations across all screenshots.
              Inconsistent styling can be distracting and may cause reviewers to
              wonder if style changes convey meaning. Consistency signals
              professionalism and helps reviewers focus on the content rather
              than the annotation itself. If you are working in a team, align on
              a shared annotation template so evidence looks uniform regardless
              of who produced it.
            </li>
            <li>
              <strong>Clarity:</strong> Choose unambiguous, plain-language terms
              that anyone on the team (developers, testers, product owners, or
              auditors) can understand. Avoid jargon or shorthand that only one
              subgroup would recognize.
            </li>
            <li>
              <strong>Readability:</strong> Ensure text contrasts with the
              background (meet WCAG AA if possible). Avoid red-on-red,
              green-on-green, or semi-transparent text that disappears against
              complex UI backgrounds. This matters in dark mode and for
              color-blind reviewers.
            </li>
            <li>
              <strong>Sequencing:</strong> If multiple annotations are needed,
              number them (①, ②, ③) or use short IDs (A, B, C) so the ticket
              description can reference them unambiguously. This prevents
              confusion when multiple issues appear in the same screenshot.
            </li>
          </ul>
        </section>
      </CourseContent>
      <CourseContent
        id="annotation-text-drawbacks"
        dataTestId="annotation-text-drawbacks"
        ariaLabel="Drawbacks of annotation text in screenshots"
        heading="Drawbacks of Annotation Text"
        colorClass="drawback"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-AnnoBad.png`}
        imageAlt="Example showing poor annotation practices on screenshots"
      >
        <section aria-labelledby="annotation-text-drawbacks">
          <ul>
            <li>
              <strong>Too verbose:</strong> Writing full sentences inside the
              image clutters the view and makes evidence harder to scan.
              Reviewers shouldn’t have to read a paragraph inside a screenshot.
            </li>
            <li>
              <strong>Obscuring the UI:</strong> Placing labels directly on top
              of fields, buttons, or error messages hides the very detail that
              needs to be visible for verification.
            </li>
            <li>
              <strong>Inconsistent styles:</strong> Mixing fonts, colors, or
              sizes creates noise and can imply meaning where there is none. It
              also makes evidence look less professional.
            </li>
            <li>
              <strong>Over-annotation:</strong> Marking every element with text
              distracts from the core issue. Annotations should direct
              attention, not compete with it.
            </li>
            <li>
              <strong>Ambiguous wording:</strong> Using vague phrases like “bad”
              or “not working” doesn’t explain what’s wrong. The annotation
              should reinforce the defect type (e.g., “Wrong subtotal”).
            </li>
            <li>
              <strong>Unreadable placement:</strong> Labels placed in corners,
              overlapping arrows, or squeezed into tight spaces reduce clarity
              and may be missed entirely.
            </li>
            <li>
              <strong>No reference back to ticket:</strong> If labels don’t
              match step numbers or terms in the issue description, reviewers
              can’t cross-reference easily.
            </li>
          </ul>
        </section>

        <Callout type="tip" compact>
          Use consistent strokes (3–5px), padding (4–8px), and soft corners.
          Verify annotations remain legible at ~75% zoom and in print preview.
          Ensure WCAG AA color contrast. Avoid semi-transparent reds over red UI
          elements.
        </Callout>
      </CourseContent>
      <PrsnUttar
        id="annotation-text-qa"
        dataTestId="annotation-text-qa"
        ariaLabel="Questions and answers about annotation text in screenshots"
        heading="Annotation Text"
        qaPairs={[
          {
            question: "Why keep annotation text short?",
            answer:
              "Short labels (2–5 words) are faster to scan and don’t clutter the screenshot. Long sentences distract from the defect itself.",
          },
          {
            question: "Where should I place annotation text?",
            answer:
              "Place labels just outside the box or arrow edges. Avoid covering the UI element so the underlying evidence remains visible and verifiable.",
          },
          {
            question: "How important is consistency in annotation style?",
            answer:
              "Very important. Using the same font, size, and color across screenshots makes evidence look professional and prevents reviewers from assuming style changes have meaning.",
          },
          {
            question: "What’s a common mistake when writing annotation text?",
            answer:
              "Vague or subjective labels like 'bad' or 'not working.' Instead, use precise terms such as 'Wrong subtotal' or 'Null email.'",
          },
          {
            question:
              "Should annotations explain everything in the screenshot?",
            answer:
              "No. They should highlight and clarify, not replace the issue description. Details belong in the ticket body; annotations should direct attention.",
          },
          {
            question: "How do I handle multiple issues in one screenshot?",
            answer:
              "Number or letter the annotations (①, ②, ③ or A, B, C) and reference them in the issue description. This avoids confusion when several defects are visible.",
          },
          {
            question: "How can I ensure annotations are readable?",
            answer:
              "Use high-contrast colors, avoid semi-transparent overlays, and check that labels remain legible at ~75% zoom or in printouts.",
          },
          {
            question: "What’s the golden rule of annotation text?",
            answer:
              "Annotations should support, not obscure, the evidence. They must guide the reviewer’s eye without blocking or distracting from the defect itself.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSHighlight);
