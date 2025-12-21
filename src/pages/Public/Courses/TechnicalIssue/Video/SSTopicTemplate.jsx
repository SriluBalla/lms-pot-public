import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

/**
 * HOW TO USE THIS TEMPLATE
 * 1) Set TOPIC and SLUG.
 * 2) Replace image paths/alt text.
 * 3) Fill the bullets and mini case studies.
 * 4) Include Drawbacks/Checklist sections ONLY if unique to this topic.
 * 5) Keep headings EXACT: include “for [topic] screenshots” where indicated.
 * 6) No italics. Use <strong> for emphasis.
 */

const BASE = import.meta.env.BASE_URL;
const TOPIC = "Topic Name"; // e.g., "Multi-Browser"
const SLUG = "topic-slug"; // e.g., "multi-browser"

function SSTopicTemplate() {
  return (
    <>
      <hr />

      {/* Intro (h1, course-color default, image mandatory) */}
      <CourseContent
        imageSrc={`${BASE}images/lms/issue/screenshot/SS-${SLUG}.png`}
        imageAlt={`${TOPIC} screenshots overview`}
        heading={`${TOPIC} Screenshots`}
        headingLevel="h1"
        id={`${SLUG}-intro`}
        data-testid={`course-content--${SLUG}-intro`}
      >
        <section
          aria-labelledby={`${SLUG}-intro`}
          data-testid={`section--${SLUG}-intro`}
        >
          <p>
            {/* WHAT IT IS — concise overview (product + QA lens). Keep it ~2–4 sentences. */}
            {/* Example: */}
            {/* {TOPIC} issues appear when [...]. The quickest route to diagnosis is capturing evidence that proves <strong>where</strong> it happens and <strong>what</strong> differs across contexts. */}
          </p>

          {/* Why it matters (nested h3) */}
          <h3 id={`${SLUG}-why`}>
            Why it matters for {TOPIC.toLowerCase()} screenshots
          </h3>
          <ul>
            <li>
              <strong>Impact #1:</strong> Describe the speed/quality/user-trust
              benefit in one line.
            </li>
            <li>
              <strong>Impact #2:</strong> Explain how evidence drives faster
              triage/ownership.
            </li>
            <li>
              <strong>Impact #3:</strong> Tie to regression safety and future
              releases.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (h2, best-practices) */}
      <CourseContent
        colorClass="best-practices"
        heading={`Best Practices for ${TOPIC} screenshots`}
        headingLevel="h2"
        id={`${SLUG}-best-practices`}
        data-testid={`course-content--${SLUG}-best-practices`}
      >
        <section
          aria-labelledby={`${SLUG}-best-practices`}
          data-testid={`section--${SLUG}-best-practices`}
        >
          <ul>
            <li>
              <strong>Actionable rule #1:</strong> What to capture and why
              (technical reason).
            </li>
            <li>
              <strong>Actionable rule #2:</strong> Labeling/viewport/zoom parity
              for clean comparisons.
            </li>
            <li>
              <strong>Actionable rule #3:</strong> Add environment proof
              (headers, versions, device details).
            </li>
            <li>
              <strong>Actionable rule #4:</strong> Arrange side-by-side/merged
              views for instant scanning.
            </li>
            <li>
              <strong>Actionable rule #5:</strong> When to add
              logs/DevTools/headers to elevate evidence.
            </li>
          </ul>

          {/* Optional short but critical note */}
          <Callout
            type="tip"
            title="Fastest Win"
            compact
            dataTestId={`callout--${SLUG}-fastest`}
            listItems={[
              "One capture that proves environment + failing state prevents back-and-forth on versions and setup.",
            ]}
          />
        </section>
      </CourseContent>

      {/* Examples (h3, examples) — mini case studies: context → capture → outcome */}
      <CourseContent
        colorClass="examples"
        heading={`Examples for ${TOPIC} screenshots`}
        headingLevel="h3"
        id={`${SLUG}-examples`}
        data-testid={`course-content--${SLUG}-examples`}
        imageSrc={`${BASE}images/lms/issue/screenshot/${SLUG}-Examples.png`}
        imageAlt={`Examples for ${TOPIC} screenshots`}
      >
        <section
          aria-labelledby={`${SLUG}-examples`}
          data-testid={`section--${SLUG}-examples`}
        >
          <article>
            <h4>1) Example title — short, specific</h4>
            <p>
              <strong>What happened:</strong> One-line context of the defect
              scenario. <br />
              <strong>What was captured:</strong> Exact screenshots/evidence and
              how they were arranged/labelled. <br />
              <strong>Outcome:</strong> Diagnosis, fix, or product insight that
              the evidence unlocked.
            </p>
          </article>

          <article>
            <h4>2) Example title — short, specific</h4>
            <p>
              <strong>What happened:</strong> … <br />
              <strong>What was captured:</strong> … <br />
              <strong>Outcome:</strong> …
            </p>
          </article>

          <article>
            <h4>3) Example title — short, specific</h4>
            <p>
              <strong>What happened:</strong> … <br />
              <strong>What was captured:</strong> … <br />
              <strong>Outcome:</strong> …
            </p>
          </article>

          {/* Optional: add up to 5 examples total */}
        </section>
      </CourseContent>

      {/* OPTIONAL — include Drawbacks ONLY if unique to this topic and >5 items */}
      {false && (
        <CourseContent
          colorClass="drawback"
          heading={`Drawbacks for ${TOPIC} screenshots`}
          headingLevel="h4"
          id={`${SLUG}-drawbacks`}
          data-testid={`course-content--${SLUG}-drawbacks`}
        >
          <section
            aria-labelledby={`${SLUG}-drawbacks`}
            data-testid={`section--${SLUG}-drawbacks`}
          >
            <ul>
              <li>
                <strong>Risk #1:</strong> Brief risk + mitigation.
              </li>
              <li>
                <strong>Risk #2:</strong> Brief risk + mitigation.
              </li>
              <li>
                <strong>Risk #3:</strong> Brief risk + mitigation.
              </li>
              <li>
                <strong>Risk #4:</strong> Brief risk + mitigation.
              </li>
              <li>
                <strong>Risk #5:</strong> Brief risk + mitigation.
              </li>
            </ul>
          </section>
        </CourseContent>
      )}

      {/* OPTIONAL — include Checklist ONLY if unique to this topic and >5 items */}
      {false && (
        <CourseContent
          colorClass="check-list"
          heading={`Checklist for ${TOPIC} screenshots`}
          headingLevel="h4"
          id={`${SLUG}-checklist`}
          data-testid={`course-content--${SLUG}-checklist`}
        >
          <section
            aria-labelledby={`${SLUG}-checklist`}
            data-testid={`section--${SLUG}-checklist`}
          >
            <ul>
              <li>Checklist item #1 (unique to this topic)</li>
              <li>Checklist item #2</li>
              <li>Checklist item #3</li>
              <li>Checklist item #4</li>
              <li>Checklist item #5</li>
            </ul>
          </section>
        </CourseContent>
      )}

      {/* Prasna Uttar — QAContent always included; heading auto-prefixed by component */}
      <PrsnUttar
        id={`qa-${SLUG}`}
        heading={`${TOPIC} Screenshots`}
        headingLevel="h2"
        data-testid={`qacontent--${SLUG}`}
        qaPairs={[
          {
            question: "What’s the core goal of this topic?",
            answer:
              "State the learning goal in concrete terms: faster diagnosis, cleaner reproduction, better regression safety.",
          },
          {
            question: "How should I capture evidence step by step?",
            answer:
              "Give a brief, numbered approach: align viewport/zoom, label environment, include version/device proof, arrange side by side, add logs if relevant.",
          },
          {
            question: "What makes this evidence credible to developers?",
            answer:
              "It proves the environment and state, limits variables, and shows comparable workflows—minimizing guesswork.",
          },
          {
            question:
              "When should I add deeper artifacts (logs, headers, DevTools)?",
            answer:
              "When visuals differ with identical HTML/CSS or timing is suspect—attach computed styles, console warnings, headers, or network timing.",
          },
          {
            question: "How does this scale for regression testing?",
            answer:
              "Store side-by-side captures as a baseline; re-take after fixes to verify parity across engines/devices in future releases.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSTopicTemplate);
