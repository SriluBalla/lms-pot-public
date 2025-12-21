// src/pages/LMS/IssueEvidence/SSTime.jsx
import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

function SSTime() {
  return (
    <>
      <hr />

      {/* Intro — What & Why */}
      <CourseContent
        id="time-evidence"
        dataTestId="time-evidence"
        ariaLabel="Time and timing evidence in screenshots and tickets"
        heading="Capture Date/Time in Screenshots"
        headingLevel="h1"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-Time.png`}
        imageAlt="Screenshot annotated with visible clock, timezone, and timestamps"
        imagePosition="right"
      >
        <section aria-labelledby="time-evidence" className="wrap-anywhere">
          <p>
            Time can be the root cause of many issues: expired tokens, cache
            delays, cron timing, month-end rollovers, and daylight saving
            changes. Make time explicit in your evidence so reviewers can
            reproduce conditions precisely and correlate with logs.
          </p>

          <h3 id="time-why">Why It Matters</h3>
          <ul>
            <li>
              <strong>Reproducibility:</strong> Exact timestamps align UI
              behavior with server logs, network traces, and job schedules.
            </li>
            <li>
              <strong>Boundary bugs:</strong> End-of-day, end-of-month, and DST
              transitions often hide defects that only show at those edges.
            </li>
            <li>
              <strong>Latency & TTL:</strong> Caching windows and async
              processing need clear timing to diagnose.
            </li>
          </ul>

          <Callout
            dataTestId="callout-evidence-checklist"
            heading="Evidence Checklist"
          >
            <ul>
              <li>
                App timestamp visible (event time, “expires at”, generated-at).
              </li>
              <li>
                System clock visible (date, time, <strong>and</strong> time
                zone/offset).
              </li>
              <li>
                Relevant UI around the message (trigger and context in frame).
              </li>
              <li>Optional: one line noting expected vs observed timing.</li>
            </ul>
          </Callout>

          <Callout type="tip" compact>
            Show the on-screen time source (system or app clock){" "}
            <strong>and</strong> capture server-provided timestamps when
            available (API response, HTTP <code>Date</code> header, log line).
          </Callout>
        </section>
      </CourseContent>

      {/* Best Practices */}
      <CourseContent
        id="time-best-practices"
        dataTestId="time-best-practices"
        ariaLabel="Best practices for capturing time and timing in evidence"
        colorClass="best-practices"
        heading="Best Practices"
      >
        <section
          aria-labelledby="time-best-practices"
          className="wrap-anywhere"
        >
          <ul>
            <li>
              <strong>Show a clock:</strong> Keep the OS clock visible in the
              status bar or include the app’s timestamp component in the frame.
            </li>
            <li>
              <strong>Record timezone:</strong> Include the IANA label (e.g.,{" "}
              <code>America/New_York</code>) and note DST when relevant.
            </li>
            <li>
              <strong>Capture both sides:</strong> UI timestamp{" "}
              <strong>and</strong> corresponding server/API timestamps.
            </li>
            <li>
              <strong>Mark sequence:</strong> Use short sequences (A → B → C)
              with visible time progression between shots or a short video/GIF.
            </li>
            <li>
              <strong>Note caches & TTL:</strong> Include known cache durations,
              feature-flag propagation windows, or job intervals.
            </li>
            <li>
              <strong>Name files with ISO-8601:</strong>{" "}
              <code>YYYY-MM-DDThh-mm-ssZ</code> to sort correctly and avoid
              ambiguity.
            </li>
          </ul>

          <Callout type="tip" compact>
            If clocks might drift, include a quick reference shot (e.g.,{" "}
            <strong>time.is</strong>) to show skew in seconds between client and
            a reliable source.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples — time-sensitive patterns (merged & deduped) */}
      <CourseContent
        id="time-examples"
        dataTestId="time-examples"
        ariaLabel="Examples of time-sensitive defects and how to capture them"
        colorClass="examples"
        heading="Examples"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/T-Scenarios.png`}
        imageAlt="Examples for capturing timestamps in screenshots"
      >
        <section aria-labelledby="time-examples" className="wrap-anywhere">
          <ul>
            <li>
              <strong>Password Reset / Account Unlock:</strong> Show email
              timestamp, the app’s “expires at” label, and the system clock to
              confirm the validity window.
            </li>
            <li>
              <strong>OTP / MFA codes:</strong> Codes valid 30–60s; capture the
              entry screen with system time to show early expiration or
              in-window rejection.
            </li>
            <li>
              <strong>Token or Session Timeout:</strong> Pair the “Session
              expired at 15:17” message with system clock to prove
              premature/late expiry.
            </li>
            <li>
              <strong>Cache delay:</strong> Publish at 10:00:00 but UI still
              stale at 10:02:00; note CDN TTL (e.g., 300s).
            </li>
            <li>
              <strong>Cron/Job timing:</strong> Export expected 02:00;
              screenshot queue at 02:05 empty; include server log line at 02:03
              with failure.
            </li>
            <li>
              <strong>DST transition:</strong> Event scheduled 01:30 becomes
              02:30 after shift; show timezone label and calendar offset change.
            </li>
            <li>
              <strong>Month-end rollover:</strong> Items created 23:59:59 post
              to next month; show system clock, DB <code>created_at</code>, and
              UI posting date.
            </li>
            <li>
              <strong>Rate limiting window:</strong> Fifth request within 60s
              returns 429; include per-request timestamps and server{" "}
              <code>Retry-After</code>.
            </li>
            <li>
              <strong>Flash sales / countdown timers:</strong> Capture countdown
              + system clock to reveal timer drift.
            </li>
            <li>
              <strong>Scheduling & reminders:</strong> Early/late reminder? Show
              scheduled time and device clock/TZ to isolate conversion errors.
            </li>
            <li>
              <strong>Check-in / time-tracking:</strong> Show app-recorded time
              plus system clock to verify punches/attendance.
            </li>
          </ul>
          {/* In-line callouts retained from strongest content */}

          <Callout dataTestId="callout-pro-tip" type="tip">
            Capture the same view a few minutes later. If a countdown drops by
            2m while the system clock advances 3m, you’ve likely found drift or
            a frozen timer.
          </Callout>

          <Callout dataTestId="callout-danger" type="danger">
            <strong>Misleading if clock is wrong:</strong> If the tester’s
            system clock is off, the evidence can misdirect. Verify NTP/time
            sync first.
          </Callout>

          <Callout type="tip" compact>
            For sequences, place timestamps near the bottom edge to avoid
            covering controls. Use short labels like A@10:00:00, B@10:02:30 for
            quick correlation.
          </Callout>
        </section>
      </CourseContent>

      {/* Anti-patterns / Drawbacks */}
      <CourseContent
        id="time-drawbacks"
        dataTestId="time-drawbacks"
        ariaLabel="Common mistakes when documenting time-sensitive issues"
        colorClass="drawback"
        heading="Drawbacks & Common Mistakes"
      >
        <section aria-labelledby="time-drawbacks">
          <ul>
            <li>
              <strong>Missing timezone:</strong> “At 10:00 it failed” without TZ
              leads to the wrong log window.
            </li>
            <li>
              <strong>No visible clock:</strong> Error captured, but no
              on-screen time to anchor.
            </li>
            <li>
              <strong>Ambiguous formats:</strong> 01/02/25 means different days;
              use ISO-8601 only.
            </li>
            <li>
              <strong>Over-annotation:</strong> Don’t cover timestamps with
              boxes/arrows.
            </li>
            <li>
              <strong>Single screenshot for timed flow:</strong> Prefer a short
              sequence or clip.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Quick Checklist */}
      <CourseContent
        id="time-checklist"
        dataTestId="time-checklist"
        ariaLabel="Checklist for timestamp evidence"
        heading="Timestamp Checklist"
        colorClass="check-list"
      >
        <section aria-labelledby="time-checklist" className="wrap-anywhere">
          <h3>Include ✅</h3>
          <ul>
            <li>
              <strong>Visible clock or app timestamp:</strong> Always show the
              OS clock (taskbar, menubar, or status bar) or the app’s displayed
              timestamp to anchor the evidence in real time.
            </li>
            <li>
              <strong>Timezone label (IANA):</strong> Capture the time zone or
              offset (e.g., <code>America/New_York</code>,{" "}
              <code>UTC+05:30</code>) to avoid ambiguity when correlating across
              regions or logs.
            </li>
            <li>
              <strong>Server/API timestamp:</strong> Include timestamps from API
              responses, HTTP headers (like <code>Date</code>), or server logs
              to align client-side visuals with backend events.
            </li>
            <li>
              <strong>Sequence order (A → B → C):</strong> For timed workflows,
              use short sequences labeled A, B, C (with matching timestamps) to
              show progression across events.
            </li>
            <li>
              <strong>TTL / job interval (if relevant):</strong> Note cache
              durations, token validity windows, cron job schedules, or async
              processing delays that define expected timing.
            </li>
            <li>
              <strong>ISO-8601 file names:</strong> Save files with sortable,
              unambiguous names like <code>2025-09-16T14-03-10Z.png</code> for
              easy reference and consistency.
            </li>
          </ul>

          <h3>Notes</h3>
          <ul>
            <li>
              <strong>Capture at least two points in time:</strong> A single
              screenshot may miss drift or latency. Two or more prove
              progression and timing gaps.
            </li>
            <li>
              <strong>Note DST or offsets if applicable:</strong> Daylight
              saving and regional offsets often cause hidden errors. Record
              which rules applied during the capture.
            </li>
            <li>
              <strong>Keep timestamps unobstructed:</strong> Avoid covering
              clocks or labels with boxes, arrows, or annotations so the raw
              timing remains legible.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Prasn-Uttar (QAContent) */}
      <PrsnUttar
        heading="Time & Timing — Prasn Uttar"
        headingLevel="h2"
        id="time-qacontent"
        qaPairs={[
          {
            question: "Do I need system time in every screenshot?",
            answer:
              "No. Include it when timing matters: expirations, schedules, notifications, TTLs, cutoffs. For pure layout issues, it’s noise.",
          },
          {
            question: "How do I include the system time cleanly?",
            answer:
              "Show the OS clock (taskbar/menu bar) or the app’s timestamp widget. Prefer showing the timezone/offset (e.g., EDT / UTC-4).",
          },
          {
            question:
              "If the app shows timestamps, should I still include system time?",
            answer:
              "Yes. Dual timestamps separate application logic errors from environment issues like clock drift or bad TZ config.",
          },
          {
            question: "Are screenshots enough for time-related issues?",
            answer:
              "Use them as quick evidence. Also attach logs (server/app/client), HTTP headers (Date/Retry-After), or metrics for authoritative sequencing.",
          },
          {
            question: "What if the device clock is incorrect?",
            answer:
              "Note the discrepancy and repeat after syncing via NTP. Include both runs to compare behavior.",
          },
          {
            question: "How should I name files to avoid confusion?",
            answer:
              "Use ISO-8601 with timezone/Zulu suffix when it helps: Issue_2025-09-16T14-03-10Z.png. Keep main filename convention consistent with your project.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSTime);
