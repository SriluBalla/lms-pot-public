import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ErrorMessages() {
  return (
    <>
      <hr />

      {/* Intro (h1, course-color default, image mandatory) */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/ErrMess.png`}
        imageAlt="Error messages example"
        heading="Error Message Screenshots"
        headingLevel="h1"
        id="errors-notifications"
        data-testid="course-content--errors-notifications"
      >
        <section
          aria-labelledby="errors-notifications"
          data-testid="section--errors-notifications"
        >
          <p>
            When you capture an error or system notification, the value isn’t
            just the text—it’s the{" "}
            <strong>message plus the surrounding context</strong>. Tight crops
            hide critical clues like the action that triggered it, the section
            it appeared in, or nearby UI. Context turns a vague alert into an
            actionable defect.
          </p>

          <h3 id="why-context-matters">
            Why it matters for Error Message screenshots
          </h3>
          <ul data-testid="list--why-context">
            <li>
              <strong>Reproduction:</strong> Shows when and where the error
              occurred and what triggered it.
            </li>
            <li>
              <strong>Diagnosis:</strong> Reveals placement (toast, inline,
              banner, modal) and related UI for faster root cause.
            </li>
            <li>
              <strong>Quality & consistency:</strong> Confirms wording, tone,
              and style align with UX guidelines.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (h2, best-practices) */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/GoodError.png`}
        imageAlt="Recommended error capture method"
        colorClass="best-practices"
        heading="Best Practices for Error Message screenshots"
        headingLevel="h2"
        id="error-best-practices"
        data-testid="course-content--error-best-practices"
      >
        <section
          aria-labelledby="error-best-practices"
          data-testid="section--error-best-practices"
        >
          <ul>
            <li>
              <strong>Capture full text:</strong> Expand truncated content,
              tooltips, and “more info” sections.
            </li>
            <li>
              <strong>Prove the trigger:</strong> Show the action and controls
              involved (e.g., “Clicked Submit” with the form fields visible).
            </li>
            <li>
              <strong>Show placement + context:</strong> Make it obvious if it
              is a toast, inline alert, banner, or modal—keep surrounding UI.
            </li>
            <li>
              <strong>Add metadata when present:</strong> Timestamps, error
              codes, correlation/request IDs, HTTP status codes.
            </li>
            <li>
              <strong>Paste exact string in the ticket:</strong> Improves
              searchability and duplicate detection.
            </li>
            <li>
              <strong>For time-sensitive errors:</strong> Include the system
              clock/time zone and the app’s timestamp if shown.
            </li>
          </ul>

          <Callout type="warning" title="Common pitfalls" compact>
            Avoid tight crops that hide triggers and placement, tickets with
            only pasted text and no visuals, and missing page/section context.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples (h3, examples) — mini case studies */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/BadError.png`}
        imageAlt="Ineffective error capture method"
        colorClass="examples"
        heading="Examples for Error Message screenshots"
        headingLevel="h3"
        id="error-examples"
        data-testid="course-content--error-examples"
      >
        <section
          aria-labelledby="error-examples"
          data-testid="section--error-examples"
        >
          <article>
            <h4>1) Form submission — validation error (inline)</h4>
            <p>
              <strong>What happened:</strong> Submitting an empty “Email” field
              shows “Invalid email.” <strong>What was captured:</strong> The
              filled form state, the Submit click, inline error under the field,
              and page section. <strong>Outcome:</strong> Mismatch between
              client regex and server rule; aligned validators and corrected
              copy.
            </p>
          </article>

          <article>
            <h4>2) API failure — toast with correlation ID</h4>
            <p>
              <strong>What happened:</strong> Saving profile throws a toast:
              “Something went wrong. ID: 6f2a…”.{" "}
              <strong>What was captured:</strong> The Save click, the toast in
              context, timestamp, and visible correlation ID.{" "}
              <strong>Outcome:</strong> Ops traced request in logs; fixed a
              timeout between services.
            </p>
          </article>

          <article>
            <h4>3) Auth — modal error after MFA</h4>
            <p>
              <strong>What happened:</strong> After OTP entry, a modal shows
              “Session expired.” <strong>What was captured:</strong> OTP screen
              → Submit action → modal with system clock and app timestamp
              visible. <strong>Outcome:</strong> Token window too short;
              increased TTL and updated copy to guide retry.
            </p>
          </article>

          <article>
            <h4>4) Permissions — banner on restricted route</h4>
            <p>
              <strong>What happened:</strong> Visiting /admin shows banner
              “Access denied.” <strong>What was captured:</strong> Full URL, nav
              breadcrumb, banner placement, and the role shown in the header.{" "}
              <strong>Outcome:</strong> Role mapping bug fixed; banner copy
              updated with request-access CTA.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* QAContent — heading is topic only; component auto-prefixes */}
      <PrsnUttar
        id="qa-error-messages"
        heading="Error Message Screenshots"
        data-testid="qacontent--error-messages"
        qaPairs={[
          {
            question: "What makes an error screenshot credible to engineering?",
            answer:
              "It proves trigger, placement, and exact text, and includes IDs/timestamps when available—so logs and code paths can be matched quickly.",
          },
          {
            question:
              "How do I choose between toast, inline, banner, or modal captures?",
            answer:
              "Show the component in place with surrounding UI. If unsure, include both a tight crop (readable text) and a wide shot (placement).",
          },
          {
            question: "Should I always paste the message text into the ticket?",
            answer:
              "Yes. Paste verbatim for searchability and automation (deduping, alert triage, dashboards).",
          },
          {
            question: "When is a video better than a static image?",
            answer:
              "Transient toasts, sequences after a click, or multi-step errors. Pair a short clip with a still frame for scanning.",
          },
          {
            question: "How do timestamps help?",
            answer:
              "They let teams correlate frontend events with backend logs, and distinguish environment/time-window issues from logic defects.",
          },
        ]}
      />
    </>
  );
}

export default memo(ErrorMessages);
