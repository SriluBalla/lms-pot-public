import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function EphemeralMessages() {
  return (
    <>
      <hr />

      {/* Intro (h1, course-color default, image mandatory) */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/EphMess2.png`}
        imageAlt="Ephemeral message (toast) appearing after a user action"
        heading="Ephemeral Message Screenshots"
        headingLevel="h1"
        id="errors-ephemeral"
        data-testid="course-content--errors-ephemeral"
      >
        <section
          aria-labelledby="errors-ephemeral"
          data-testid="section--errors-ephemeral"
        >
          <p>
            Ephemeral messages are short-lived confirmations or alerts that
            appear briefly after an action (e.g., a toast after clicking
            <strong> Save</strong>). Because they vanish quickly, capture both
            the <strong>trigger</strong> and the <strong>exact wording</strong>
            to make issue reports clear and reproducible.
          </p>

          <h3 id="errors-ephemeral-why">
            Why it matters for Ephemeral Message screenshots
          </h3>
          <ul>
            <li>Shows when/where the message appears and what triggered it.</li>
            <li>Enables accurate reproduction of the exact sequence of events.</li>
            <li>
              Confirms wording, placement, and tone align with UX/design
              guidelines.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (h2, best-practices) */}
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices for Ephemeral Message screenshots"
        headingLevel="h2"
        id="errors-ephemeral-best-practices"
        data-testid="course-content--errors-ephemeral-best-practices"
      >
        <section
          aria-labelledby="errors-ephemeral-best-practices"
          data-testid="section--errors-ephemeral-best-practices"
        >
          <ul>
            <li>
              <strong>Record first, then extract:</strong> Capture a 3–5s clip
              of <strong>trigger → message → aftermath</strong>, then attach the
              best still.
            </li>
            <li>
              <strong>Prepare your shortcut:</strong> Have the screenshot/
              recording hotkey ready before reproducing so you don’t miss the
              toast.
            </li>
            <li>
              <strong>Show placement + context:</strong> Make it obvious if it’s
              a toast, transient banner, or inline alert—keep surrounding UI.
            </li>
            <li>
              <strong>Paste the exact text:</strong> Include the message
              verbatim in the ticket; add timestamps and correlation IDs when
              visible.
            </li>
            <li>
              <strong>Time-sensitive?</strong> Include the system clock/time
              zone along with any app timestamp shown in the UI.
            </li>
          </ul>

          <Callout
            type="tip"
            title="Capture Tip"
            compact
            dataTestId="callout--ephemeral-capture-tip"
            listItems={[
              "If the toast disappears fast, record a 3–5s clip of the trigger and result.",
              "Reference the clip’s mm:ss timestamp in the ticket next to the still image.",
            ]}
          />

          <Callout
            type="warning"
            title="Common pitfalls"
            compact
            dataTestId="callout--ephemeral-pitfalls"
            listItems={[
              "Tight crops that hide the trigger and placement.",
              "Relying on memory for exact wording—capture it verbatim.",
              "Skipping capture because it’s “hard to catch”—record and extract a still.",
              "Inconsistent severity styling that misrepresents importance.",
            ]}
          />
        </section>
      </CourseContent>

      {/* Examples (h3, examples) — mini case studies */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/EphMess.png`}
        imageAlt="Ephemeral messages in different placements"
        colorClass="examples"
        heading="Examples for Ephemeral Message screenshots"
        headingLevel="h3"
        id="errors-ephemeral-examples"
        data-testid="course-content--errors-ephemeral-examples"
      >
        <section
          aria-labelledby="errors-ephemeral-examples"
          data-testid="section--errors-ephemeral-examples"
        >
          <article>
            <h4>1) Save confirmation — toast</h4>
            <p>
              <strong>What happened:</strong> After clicking <strong>Save</strong>,
              a toast appears: <code>Profile updated successfully</code>.{" "}
              <strong>What was captured:</strong> The Save button click, the
              toast in place, and one frame after fade-out.{" "}
              <strong>Outcome:</strong> Copy and placement confirmed; later used
              as a regression baseline.
            </p>
          </article>

          <article>
            <h4>2) Cart update — transient banner</h4>
            <p>
              <strong>What happened:</strong> Adding an item triggers a top
              banner: <code>1 item added to your cart</code>.{" "}
              <strong>What was captured:</strong> The <strong>Add to Cart</strong>
              click, banner placement, and header cart badge increment.{" "}
              <strong>Outcome:</strong> Verified correct severity color and
              timing; fixed delayed badge update.
            </p>
          </article>

          <article>
            <h4>3) Copy to clipboard — small toast</h4>
            <p>
              <strong>What happened:</strong> Clicking <strong>Copy</strong>{" "}
              shows a bottom toast: <code>Link copied to clipboard</code>.{" "}
              <strong>What was captured:</strong> The icon, toast position
              relative to footer, and exact text.{" "}
              <strong>Outcome:</strong> Resolved overlap with cookie banner at
              small viewports.
            </p>
          </article>

          <article>
            <h4>4) Offline warning — transient notice</h4>
            <p>
              <strong>What happened:</strong> Connection drops; banner flashes:{" "}
              <code>You are offline. Some actions may not be saved</code>.{" "}
              <strong>What was captured:</strong> Warning styling, text, and
              the UI state mid-task.{" "}
              <strong>Outcome:</strong> Adjusted retry logic and extended banner
              duration from 2s → 4s for visibility.
            </p>
          </article>

          <article>
            <h4>5) Auto-save — timestamped toast</h4>
            <p>
              <strong>What happened:</strong> Editor shows{" "}
              <code>All changes saved at 10:42 AM</code>.{" "}
              <strong>What was captured:</strong> The toast text, placement, and
              toolbar with document title.{" "}
              <strong>Outcome:</strong> Matched app timestamp to system clock;
              removed confusing 12/24-hour mismatch.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* QAContent — heading is topic only; component auto-prefixes */}
      <PrsnUttar
        id="qa-ephemeral"
        heading="Ephemeral Message Screenshots"
        qaPairs={[
          {
            question: "What counts as an ephemeral message?",
            answer:
              "Short-lived UI feedback such as toasts or transient banners triggered by an action. They auto-dismiss after a brief period.",
          },
          {
            question: "How do I capture it if it disappears too fast?",
            answer:
              "Record a brief clip of the action and message, then attach a still and reference the clip’s timestamp in the ticket.",
          },
          {
            question: "What details matter most to engineering?",
            answer:
              "Trigger event, exact message text, placement/positioning, and any IDs/timestamps to correlate with logs.",
          },
          {
            question: "When should I include system time?",
            answer:
              "Whenever timing is part of the bug (e.g., stale toasts, wrong timestamps, or drift between app and device clock).",
          },
        ]}
      />
    </>
  );
}

export default memo(EphemeralMessages);
