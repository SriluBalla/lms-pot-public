import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

function SSAccessibility() {
  return (
    <>
      <hr />

      {/* Intro (h1, course-color default, image mandatory) */}
      <CourseContent
        heading="Accessibility Screenshots"
        headingLevel="h1"
        id="ss-accessibility"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-Accessibility.png`}
        imageAlt="High-contrast mode and screen reader output displayed with the app UI"
      >
        <section aria-labelledby="ss-accessibility">
          <p>
            Accessibility screenshots show how an application behaves with{" "}
            <strong>assistive technologies</strong> such as screen readers,
            high-contrast or forced-colors modes, color-vision simulators, and
            keyboard-only navigation. These captures surface gaps against
            <strong> WCAG 2.x</strong> success criteria and help prioritize
            fixes that unblock real users.
          </p>

          <h3 id="ss-accessibility-why">
            Why it matters for Accessibility screenshots
          </h3>
          <ul>
            <li>
              <strong>Inclusive UX:</strong> Interfaces that look fine to
              sighted mouse users can be unusable for keyboard or screen reader
              users.
            </li>
            <li>
              <strong>Actionable compliance:</strong> Evidence tied to WCAG
              criteria turns vague complaints into concrete, testable defects.
            </li>
            <li>
              <strong>Risk reduction:</strong> Accessibility defects in core
              flows (auth, checkout, navigation) pose legal and reputational
              risk.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (h2, best-practices) */}
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices for Accessibility screenshots"
        headingLevel="h2"
        id="ss-accessibility-best-practices"
      >
        <section aria-labelledby="ss-accessibility-best-practices">
          <ul>
            <li>
              <strong>Capture assistive output:</strong> Include screen reader
              speech viewers/rotors, focus order overlays, or narration logs to
              prove labels, roles, and reading order.
            </li>
            <li>
              <strong>Show keyboard flow:</strong> Record <kbd>Tab</kbd> order,
              visible focus indicators, and any traps or dead-ends.
            </li>
            <li>
              <strong>Compare modes:</strong> Place “normal” vs “accessibility
              mode” side by side (forced colors, high contrast, dark mode) to
              make failures obvious.
            </li>
            <li>
              <strong>Note criteria:</strong> Reference likely WCAG checkpoints
              (e.g., 1.1.1 Non-text Content, 1.4.3 Contrast (Minimum), 2.1.1
              Keyboard) to guide verification.
            </li>
            <li>
              <strong>Keep anchors visible:</strong> Show surrounding UI
              (headers, context text) so reviewers see what the assistive output
              refers to.
            </li>
          </ul>

          <Callout type="danger" title="Prioritize Core Journeys" compact>
            Accessibility failures in authentication, checkout, or global
            navigation disproportionately impact users and risk ADA/WCAG
            non-compliance. Fix those first, then extend coverage.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples (h3, examples) — mini case studies */}
      <CourseContent
        colorClass="examples"
        heading="Examples for Accessibility screenshots"
        headingLevel="h3"
        id="ss-accessibility-examples"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-Accessibility-Examples.png`}
        imageAlt="Examples of missing alt text, color contrast failures, and keyboard traps"
      >
        <section aria-labelledby="ss-accessibility-examples">
          <article>
            <h4>1) Missing alt text — product gallery</h4>
            <p>
              <strong>What happened:</strong> Images were announced as “graphic”
              with no description in a product carousel.{" "}
              <strong>What was captured:</strong> Screen reader speech viewer
              transcript plus the UI frame showing the focused image.{" "}
              <strong>Outcome:</strong> Added meaningful <code>alt</code> text
              and set decorative images to <code>alt=""</code> (WCAG 1.1.1).
            </p>
          </article>

          <article>
            <h4>2) Keyboard trap — modal dialog</h4>
            <p>
              <strong>What happened:</strong> Focus entered a modal and could
              not escape with <kbd>Esc</kbd> or tabbing to the close button.{" "}
              <strong>What was captured:</strong> Short video of <kbd>Tab</kbd>{" "}
              cycling inside the modal with no focus on the close control.{" "}
              <strong>Outcome:</strong> Implemented correct ARIA dialog pattern,
              restored focus trap boundaries and close on <kbd>Esc</kbd> (WCAG
              2.1.2).
            </p>
          </article>

          <article>
            <h4>3) Contrast failure — primary button in high contrast</h4>
            <p>
              <strong>What happened:</strong> In forced-colors mode, button text
              blended into the background. <strong>What was captured:</strong>{" "}
              Side-by-side normal vs forced-colors screenshots with contrast
              ratio measurement. <strong>Outcome:</strong> Updated tokens to
              meet 4.5:1 minimum and verified in high-contrast mode (WCAG
              1.4.3).
            </p>
          </article>

          <article>
            <h4>4) Ambiguous status — color alone</h4>
            <p>
              <strong>What happened:</strong> Red/green status chips looked
              identical in a color-vision simulator.{" "}
              <strong>What was captured:</strong> Simulated view plus UI showing
              the same chips with text labels hidden. <strong>Outcome:</strong>{" "}
              Added icons/text labels and not-only-color cues (WCAG 1.4.1 Use of
              Color).
            </p>
          </article>

          <article>
            <h4>5) Form fields — missing labels</h4>
            <p>
              <strong>What happened:</strong> Screen reader announced fields as
              “edit text” with no context. <strong>What was captured:</strong>{" "}
              Speech output while focusing each input, plus HTML showing absent{" "}
              <code>label</code>/<code>aria-label</code>.{" "}
              <strong>Outcome:</strong> Bound visible labels to inputs and
              ensured programmatic names (WCAG 3.3.2 Labels or Instructions).
            </p>
          </article>
        </section>
      </CourseContent>

      {/* QAContent — heading is topic only; component auto-prefixes */}
      <PrsnUttar
        id="qa-accessibility"
        heading="Accessibility Screenshots"
        qaPairs={[
          {
            question: "Which tools should I use to generate credible evidence?",
            answer:
              "Use VoiceOver (macOS/iOS), NVDA or JAWS (Windows), TalkBack (Android), browser Accessibility panes, forced-colors/high-contrast modes, and keyboard-only testing.",
          },
          {
            question:
              "How do I make my screenshots actionable for engineering?",
            answer:
              "Show the assistive output next to the UI, include focus order, cite the likely WCAG criterion, and describe the expected behavior in one sentence.",
          },
          {
            question: "Do I always need both normal and accessibility modes?",
            answer:
              "Side-by-side is ideal for clarity. If you must choose one, prefer the accessibility view with assistive output and annotations.",
          },
          {
            question:
              "When should I provide video instead of static screenshots?",
            answer:
              "Use short clips for focus movement, screen reader narration through a flow, or state transitions. Pair the clip with a still frame and notes.",
          },
          {
            question: "How do we prioritize accessibility bugs?",
            answer:
              "Rank by user impact and flow criticality: authentication, checkout, navigation first; then broaden to remaining modules. Tie each issue to a WCAG criterion.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSAccessibility);
