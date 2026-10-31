import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSTime() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="time-evidence-heading"
        heading="Capture Date and Time in Screenshots"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="time-evidence"
        dataTestId="time-evidence"
        ariaLabel="Time and timing evidence in screenshots and tickets"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Time.png"
        imageAlt="Screenshot annotated with visible clock, timezone, and timestamps"
      >
        <p>
          Temporal boundaries represent one of the most frequent root causes of
          unhandled defects: expired authentication tokens, stale cache states,
          background cron triggers, month-end ledger rollovers, and daylight
          saving adjustments. Making time explicit in visual evidence enables
          engineering teams to recreate exact environmental conditions and
          correlate client-side UI anomalies with backend infrastructure
          telemetry.
        </p>

        <p>
          Software behavior is fundamentally coupled to time-series events.
          Without explicit temporal markers, diagnostic triage degrades into
          guesswork. Capturing synchronized time anchors bridges the gap
          between visible frontend symptoms and server-side log traces.
        </p>

        <ul>
          <li>
            <strong>Deterministic Reproducibility:</strong> Exact timestamps align
            observable UI behavior with distributed server logs, network traces,
            message queue workers, and scheduled job intervals.
          </li>
          <li>
            <strong>Temporal Boundary Verification:</strong> Midnight date rollovers,
            end-of-billing cycles, leap years, and DST clock shifts expose defects
            that remain completely hidden during midday ad-hoc testing.
          </li>
          <li>
            <strong>Latency and Caching Windows:</strong> CDN propagation delays,
            cache TTL invalidations, and asynchronous task queues require verifiable
            time telemetry to measure and resolve.
          </li>
        </ul>

        <Callout dataTestId="callout-evidence-checklist" type="info">
          <strong>Evidence Timing Checklist:</strong>
          <ul>
            <li>
              Application timestamp visible in frame (event timestamp, session
              expiry label, or payload generation time).
            </li>
            <li>
              System clock clearly visible (operating system date, hour, minute,
              second, and timezone offset).
            </li>
            <li>
              Surrounding UI elements retained in frame to confirm the trigger and
              context.
            </li>
            <li>
              A concise note documenting the expected versus observed temporal
              delta.
            </li>
          </ul>
        </Callout>

        <Callout type="tip">
          Capture both the visible client-side clock (system or application widget)
          and authoritative server-generated timestamps when accessible (HTTP{" "}
          <code>Date</code> headers, API response payloads, or direct server log lines).
        </Callout>
      </CourseContent>

      {/* 3. Operational Standards & Best Practices */}
      <CourseContent
        id="time-best-practices"
        dataTestId="time-best-practices"
        ariaLabel="Best practices for capturing time and timing in evidence"
        colorClass="lite-blue"
        imagePosition="left"
        heading="Best Practices for Timing Evidence"
        headingLevel="h3"
      >
        <ul>
          <li>
            <strong>Maintain a Visible Clock:</strong> Keep the operating system
            clock visible in the status bar, taskbar, or system tray, or include the
            application&apos;s internal timestamp widget directly in the capture.
          </li>
          <li>
            <strong>Explicitly Record Timezone Offsets:</strong> Document the IANA
            timezone identifier (such as <code>America/New_York</code> or{" "}
            <code>UTC+00:00</code>) and record active Daylight Saving Time (DST)
            status when evaluating scheduling logic.
          </li>
          <li>
            <strong>Capture Dual-Layer Telemetry:</strong> Record both the client-side
            rendered timestamp and the corresponding backend API payload timestamp
            to isolate client rendering bugs from backend data issues.
          </li>
          <li>
            <strong>Sequence Step Progression:</strong> For multi-step workflows,
            provide ordered sequence captures (Frame A → Frame B → Frame C)
            displaying progressive timestamps, or record a concise video clip.
          </li>
          <li>
            <strong>Document Cache Expiry and TTL:</strong> Explicitly note CDN
            cache duration windows, feature-flag sync intervals, or asynchronous batch
            queue schedules.
          </li>
          <li>
            <strong>Enforce Canonical ISO-8601 Filenames:</strong> Save evidence
            using the standardized format <code>YYYY-MM-DDThh-mm-ssZ</code> to ensure
            consistent chronological sorting across operating systems.
          </li>
        </ul>

        <Callout type="tip">
          When client workstation clocks risk drift, capture a quick reference shot
          against a reliable network time source (such as <strong>time.is</strong>)
          to document client clock skew before recording time-critical flows.
        </Callout>
      </CourseContent>

      {/* 4. Empirical Scenarios & Failure Modes */}
      <CourseContent
        id="time-examples"
        dataTestId="time-examples"
        ariaLabel="Examples of time-sensitive defects and how to capture them"
        colorClass="lite-blue-r"
        imagePosition="right"
        heading="Time-Sensitive Defect Scenarios"
        headingLevel="h3"
        imageSrc="images/lms/issue/screenshot/T-Scenarios.png"
        imageAlt="Examples for capturing timestamps in screenshots"
      >
        <ul>
          <li>
            <strong>Password Reset & Account Unlock:</strong> Capture the delivery
            email timestamp, the application&apos;s &ldquo;token expires at&rdquo;
            notice, and the active system clock to prove premature link expiration.
          </li>
          <li>
            <strong>OTP and Multi-Factor Authentication:</strong> MFA tokens operate
            within 30 to 60-second validity windows; capture the code entry field
            alongside the system clock to demonstrate rejection within the valid
            window.
          </li>
          <li>
            <strong>Session & Bearer Token Invalidation:</strong> Pair the
            &ldquo;Session expired at 15:17&rdquo; error banner with the active
            system clock to establish whether timeout configurations fired early or
            hung indefinitely.
          </li>
          <li>
            <strong>Cache & CDN Propagation Delays:</strong> Content published at
            10:00:00 remains stale on the UI at 10:02:00; record the visual state
            alongside CDN TTL headers (e.g., <code>max-age=300</code>).
          </li>
          <li>
            <strong>Cron & Scheduled Job Execution:</strong> An automated export job
            configured for 02:00 fails to run; capture the empty export queue at
            02:05 alongside the server log showing worker failure at 02:03.
          </li>
          <li>
            <strong>Daylight Saving Transitions:</strong> A recurring meeting
            scheduled for 01:30 shifts unexpectedly to 02:30 post-DST change; capture
            the calendar view alongside regional timezone rules.
          </li>
          <li>
            <strong>Month-End Rollover Discrepancies:</strong> Records created at
            23:59:59 on the final day of the month post into the subsequent billing
            cycle; show system time, database <code>created_at</code> rows, and UI
            ledger entries together.
          </li>
          <li>
            <strong>Rate-Limiting Throttle Windows:</strong> A 5th API request within
            a 60-second threshold returns HTTP 429 Too Many Requests; document
            per-request timestamps alongside server <code>Retry-After</code> headers.
          </li>
          <li>
            <strong>Flash Sales & Countdown Drift:</strong> Capture countdown timers
            against an authoritative system clock to prove timer drift or client
            thread throttling.
          </li>
          <li>
            <strong>Scheduling Reminders & Alerts:</strong> When reminders trigger
            prematurely or late, display scheduled target time and device timezone to
            isolate UTC conversion flaws.
          </li>
          <li>
            <strong>Time-Tracking & Shift Punches:</strong> Capture the
            application-recorded punch time against the host system clock to expose
            discrepancies in attendance records.
          </li>
        </ul>

        <Callout dataTestId="callout-pro-tip" type="tip">
          Capture an identical interface state after a brief interval. If an on-screen
          countdown displays a 2-minute decrease while the system clock advances 3
          minutes, timer drift or background thread suspension is empirically proven.
        </Callout>

        <Callout dataTestId="callout-danger" type="danger">
          <strong>Risk of Unsynchronized Clocks:</strong> If a tester&apos;s local
          machine clock is out of sync, timestamps will misdirect log analysis.
          Verify NTP network synchronization prior to capturing time-sensitive evidence.
        </Callout>

        <Callout type="tip">
          When capturing sequential state steps, position timestamp labels along the
          bottom margin to avoid occluding interactive elements. Use standardized
          tags such as <code>Frame_A@10:00:00</code> and <code>Frame_B@10:02:30</code>.
        </Callout>
      </CourseContent>

      {/* 5. Anti-Patterns & Common Traps */}
      <CourseContent
        id="time-drawbacks"
        dataTestId="time-drawbacks"
        ariaLabel="Common mistakes when documenting time-sensitive issues"
        colorClass="lite-blue"
        imagePosition="left"
        heading="Drawbacks and Common Mistakes"
        headingLevel="h3"
      >
        <ul>
          <li>
            <strong>Omitting the Timezone Identifier:</strong> Reporting that an error
            occurred &ldquo;at 10:00&rdquo; without specifying the timezone offset
            forces engineers to search the wrong multi-hour server log window.
          </li>
          <li>
            <strong>Hiding the Reference Clock:</strong> Capturing error dialogs while
            cropping out the system clock leaves the asset without an objective time
            anchor.
          </li>
          <li>
            <strong>Using Ambiguous Date Formats:</strong> Locales like{" "}
            <code>01/02/26</code> create confusion between January 2nd and February
            1st; standardize exclusively on ISO-8601 (<code>YYYY-MM-DD</code>).
          </li>
          <li>
            <strong>Over-Annotating Timestamps:</strong> Placing heavy bounding boxes,
            thick arrows, or comment text directly over timestamp readouts damages
            legibility.
          </li>
          <li>
            <strong>Using a Single Frame for Dynamic Timing:</strong> Relying on a
            single static screenshot to demonstrate a timeout, race condition, or
            countdown failure; capture a timed sequence or short video instead.
          </li>
        </ul>
      </CourseContent>

      {/* 6. Systematic Verification Checklist */}
      <HeroTable
        heading="Timestamp Evidence Checklist"
        headingLevel="h3"
        id="table-time-checklist"
        colorClass="lite-blue"
        headers={["Element to Include ✅", "Operational Specification"]}
        accessors={["element", "spec"]}
        rows={[
          {
            element: <strong>Visible Clock or Application Timestamp</strong>,
            spec: "Retain the operating system taskbar, menu bar, or application timestamp widget in frame to ground the capture in real time.",
          },
          {
            element: <strong>IANA Timezone Offset</strong>,
            spec: "Specify the exact regional timezone or UTC offset (e.g., America/New_York, UTC+00:00) to ensure accurate cross-region log correlation.",
          },
          {
            element: <strong>Server / API Timestamp</strong>,
            spec: "Include backend timestamps from API JSON payloads, HTTP Date headers, or server trace logs to align UI state with server reality.",
          },
          {
            element: <strong>Chronological Sequence Identifiers</strong>,
            spec: "Label progressive frames (A → B → C) with explicit execution timestamps to prove elapsed duration across interactions.",
          },
          {
            element: <strong>TTL and Job Schedule Context</strong>,
            spec: "Document expected cache time-to-live, token expiration limits, or cron recurrence patterns defining the expected temporal window.",
          },
          {
            element: <strong>ISO-8601 Canonical File Names</strong>,
            spec: "Save assets using standard sortable timestamps (e.g., 2026-10-30T14-03-10Z.png) to preserve chronological integrity.",
          },
        ]}
      />

      <CourseContent
        id="time-checklist-notes"
        dataTestId="time-checklist-notes"
        ariaLabel="Checklist guidance notes"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Capture at Least Two Temporal Benchmarks:</strong> A single capture
            cannot prove latency, clock drift, or timeout progression. Two sequential
            captures establish indisputable empirical proof of timing deltas.
          </li>
          <li>
            <strong>Record Active Daylight Saving Offsets:</strong> Regional DST rules
            introduce sudden 1-hour offsets that trigger silent scheduling failures.
            Always record the active offset during testing.
          </li>
          <li>
            <strong>Keep Timestamps Unobstructed:</strong> Ensure bounding callouts and
            labels remain positioned outside the perimeter of system clocks and status
            bars.
          </li>
        </ul>
      </CourseContent>

      {/* 7. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="time-qacontent"
        dataTestId="time-qacontent"
        ariaLabel="Questions and answers about timestamp evidence"
        heading="Capture Date and Time in Screenshots"
        headingLevel="h3"
        qaPairs={[
          {
            question:
              "Is a visible system clock required in every single screenshot?",
            answer:
              "No. System clocks are essential when investigating temporal boundaries: token lifecycles, scheduled batch jobs, event alerts, TTL expirations, and cache updates. For purely static CSS or layout misalignments, it adds unnecessary noise.",
          },
          {
            question:
              "What is the cleanest way to capture system time without adding clutter?",
            answer:
              "Keep the native operating system taskbar, menu bar, or status bar visible within the viewport capture. Ensure the clock displays hours, minutes, seconds, and the active timezone offset.",
          },
          {
            question:
              "If the web application displays an on-screen timestamp, is the host system clock still required?",
            answer:
              "Yes. Retaining dual timestamps separates application-level rendering bugs from host-level environmental anomalies such as client clock skew, inaccurate browser timezone parsing, or local NTP drift.",
          },
          {
            question:
              "Are static screenshots sufficient to prove timing-related defects?",
            answer:
              "Screenshots provide quick visual verification, but they should be paired with authoritative server log snippets, HTTP headers (such as Date and Retry-After), or network waterfall traces for definitive diagnostic certainty.",
          },
          {
            question:
              "How should testing proceed if the client machine clock is discovered to be inaccurate?",
            answer:
              "Document the observed clock skew, re-synchronize the machine clock via an authoritative NTP time server, and re-execute the scenario. Comparing both runs confirms whether the defect originated from system skew or application logic.",
          },
          {
            question:
              "What file naming structure avoids ambiguity for time-sensitive assets?",
            answer:
              "Incorporate an ISO-8601 UTC timestamp suffix into the canonical file naming pattern (for example: Issue_Auth_TokenTimeout_2026-10-30T14-03-10Z.png) to guarantee chronologically sortable, unambiguous filenames across distributed teams.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSTime);