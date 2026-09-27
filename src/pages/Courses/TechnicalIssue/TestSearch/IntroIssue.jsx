import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IssueIntro() {
  return (
    <>
      {/* Intro (no page title here; keep this as supporting text) */}
      <CourseContent id="issue-intro" data-testid="course-content--issue-intro">
        <section
          aria-labelledby="issue-intro"
          data-testid="section--issue-intro"
        >
          <p>
            This knowledge block demonstrates how to document software{" "}
            <strong>issues</strong> in a way that is
            <strong> clear, actionable, and reproducible</strong>.
          </p>
          <p>
            It explains how to <strong>gather evidence</strong>, structure
            findings, and tailor communication for the different stakeholders
            who rely on issue reports.
          </p>
        </section>
      </CourseContent>

      {/* Page title (single H1 on the page) */}
      <CourseContent
        colorClass="head-color"
        heading="An Issue is Found – Now What?"
        headingLevel="h1"
        id="found-an-issue-head"
        data-testid="course-content--found-an-issue-head"
      />

      {/* Capture Screenshots */}
      <CourseContent
        imageSrc={`images/lms/issue/search/Screenshot.png`}
        imageAlt="Capture clear screenshots that show the behavior"
        heading="Capture Screenshots"
        id="take-a-screenshot"
        data-testid="course-content--take-a-screenshot"
      >
        <section
          aria-labelledby="take-a-screenshot"
          data-testid="section--take-a-screenshot"
        >
          <p>
            Screenshots provide immediate, visual evidence of an issue. They
            serve as a reliable reference for development teams resolving the
            problem and product teams assessing its impact.
          </p>
          <p>
            Capture multiple screenshots during testing. Even if many are not
            used, they prevent reliance on memory and ensure accurate, detailed
            reporting.
          </p>
        </section>
      </CourseContent>

      {/* Record Screen Sessions */}
      <CourseContent
        imageSrc={`images/lms/issue/search/ScreenRecord.png`}
        imageAlt="Record screen sessions for dynamic or timing-related issues"
        heading="Record Screen Sessions"
        id="screen-recording"
        data-testid="course-content--screen-recording"
      >
        <section
          aria-labelledby="screen-recording"
          data-testid="section--screen-recording"
        >
          <p>
            For issues involving dynamic interactions (such as transitions or
            animations), a screen recording captures the sequence in detail,
            showing exactly how the issue unfolds.
          </p>
          <p>
            Recording entire testing sessions is good practice, especially in
            uncertain areas. Recordings provide a reliable trail for retracing
            the exact sequence that led to an issue.
          </p>
          <p>
            Store recordings in an organized location and periodically remove
            outdated files to manage storage efficiently.
          </p>
        </section>
      </CourseContent>

      {/* Retrace & Document Steps */}
      <CourseContent
        imageSrc={`images/lms/issue/search/RetraceSteps.png`}
        imageAlt="Retrace and document steps for reproducibility"
        heading="Retrace and Document Steps"
        id="retrace-your-steps"
        data-testid="course-content--retrace-your-steps"
      >
        <section
          aria-labelledby="retrace-your-steps"
          data-testid="section--retrace-your-steps"
        >
          <p>
            A strong reproduction path is the backbone of issue documentation.
            Each action must be logged with precision, context, and supporting
            evidence.
          </p>
          <ul
            aria-labelledby="retrace-your-steps"
            data-testid="list--retrace-capture"
          >
            <li>
              <strong>Chronological actions:</strong> record navigation paths,
              UI interactions, and API calls.
            </li>
            <li>
              <strong>Input data:</strong> capture exact values, formats, case
              sensitivity, and encoding details.
            </li>
            <li>
              <strong>Environment:</strong> specify OS, browser version, device
              type, network conditions, and resolution.
            </li>
            <li>
              <strong>System state:</strong> note database values, cache
              conditions, and session status before and after the issue.
            </li>
            <li>
              <strong>Dependencies:</strong> identify background jobs, services,
              or integrations influencing the behavior.
            </li>
            <li>
              <strong>Template use:</strong> standardized forms should include
              application, environment, test data, step-by-step actions, and
              expected vs. actual results.
            </li>
            <li>
              <strong>Timestamps:</strong> mark the exact time steps occurred
              for correlation with logs.
            </li>
            <li>
              <strong>Artifacts:</strong> attach logs, API traces, screenshots,
              and recordings as evidence.
            </li>
            <li>
              <strong>Clarity:</strong> avoid vague phrases such as “clicked
              around”; provide explicit, repeatable steps.
            </li>
            <li>
              <strong>Double reproduction:</strong> repeat steps twice to ensure
              accuracy and eliminate error.
            </li>
            <li>
              <strong>Related issues:</strong> reference any overlapping or
              duplicate tickets for context.
            </li>
            <li>
              <strong>Variations:</strong> if multiple paths trigger the issue,
              document each one separately.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Prasna Uttar — learning dialogue */}
      <PrsnUttar
        heading="Finding and Reproducing Issues"
        id="issue-intro-qa"
        qaPairs={[
          {
            question:
              "What evidence should I capture first when I notice unexpected behavior?",
            answer:
              "Grab a clean, uncropped screenshot that shows the full context (URL, environment, user role if visible, and the UI around the symptom). If the behavior is animated or timing-sensitive, immediately start a brief screen recording to preserve the sequence.",
          },
          {
            question: "Why do timestamps matter so much for issue triage?",
            answer:
              "Timestamps align user-visible symptoms with server logs, background jobs, analytics, and alerts. Precise time markers reduce guesswork and let engineers correlate your steps with requests, errors, and deploy events.",
          },
          {
            question:
              "How do I write steps that are both fast to read and fully reproducible?",
            answer:
              "Use short, numbered actions with exact data values and UI targets (field names, buttons, selectors). Avoid vague verbs like 'navigate around'. Each step should be deterministic and independently verifiable.",
          },
          {
            question: "What if I can reproduce only sometimes?",
            answer:
              "Treat it as an intermittent issue. Capture environment details (browser version, OS, network type), any toggles/flags, and dataset characteristics. Note frequency (e.g., 2 of 5 attempts) and add a short recording to show the failing vs. passing runs.",
          },
          {
            question: "How do I decide between screenshots and recordings?",
            answer:
              "Use screenshots for crisp, scannable evidence of static UI state (messages, layouts, values). Use recordings for sequences, transitions, race conditions, and timing windows. Often the best report includes both: a 10–20s clip plus 1–2 annotated stills.",
          },
          {
            question:
              "Which artifacts help engineering the most beyond visuals?",
            answer:
              "Include request IDs or trace IDs if available, API responses, console/network logs, and relevant database snapshots before/after the action. Link related issues to show history and potential duplicates.",
          },
          {
            question: "How do I keep reports consistent across the team?",
            answer:
              "Use the shared template: application, environment, exact test data, step-by-step actions, expected vs. actual results, timestamps, and attached artifacts. Consistency reduces back-and-forth and speeds prioritization.",
          },
        ]}
      />

      {/* Reproduce the Issue (section header; demote to H2) */}
      <CourseContent
        colorClass="head-color"
        heading="Reproduce the Issue"
        headingLevel="h1"
        id="reproduce-the-issue"
        data-testid="course-content--reproduce-the-issue"
      />

      {/* Not Reproducible */}
      <CourseContent
        imageSrc={`images/lms/issue/search/NotReproducible.png`}
        imageAlt="Log a ticket even if the issue is not reproducible"
        heading="When the Issue Cannot Be Reproduced"
        headingLevel="h3"
        id="cannot-repro"
        data-testid="course-content--cannot-repro"
      >
        <section
          aria-labelledby="cannot-repro"
          data-testid="section--cannot-repro"
        >
          <p>
            After documenting the steps, repeat them with the same data to
            determine reproducibility.
          </p>
          <p>Outcomes generally fall into two categories:</p>
          <ul aria-labelledby="cannot-repro" data-testid="list--repro-outcomes">
            <li>The issue can be reproduced consistently.</li>
            <li>
              The issue cannot be reproduced (intermittent or already resolved).
            </li>
          </ul>
          <p>
            Reproducibility is central to prioritization and debugging, as it
            establishes whether the problem can be confirmed reliably.
          </p>

          <p>
            If the issue cannot be reproduced, repeat the same steps once more
            with the same data. If it still does not occur, this indicates the
            problem is likely <strong>intermittent</strong>, which is more
            challenging to diagnose.
          </p>
          <p>
            Once all evidence—screenshots, reproduction steps, and environment
            details—has been gathered, the issue should be logged as an{" "}
            <strong>intermittent issue</strong> with supporting information
            attached.
          </p>
        </section>

        <Callout
          type="warning"
          title="Intermittent? Add conditions ⚠️"
          compact
          data-testid="callout--intermittent-conditions"
        >
          Note time of day, user role, network, dataset, and any toggles/flags
          that might affect outcomes.
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(IssueIntro);
