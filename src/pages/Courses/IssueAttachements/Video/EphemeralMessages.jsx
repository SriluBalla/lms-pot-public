import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function EphemeralMessages() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="ephemeral-messages-heading"
        heading="Capturing Ephemeral Messages & Transient Alerts"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        imageSrc="images/lms/issue/video/V-Toast.png"
        imageAlt="Full-viewport capture of an ephemeral toast message with trigger action and DevTools network timing"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="The Forensic Challenge of Vanishing UI Feedback"
        headingLevel="h3"
        id="ephemeral-messages-overview"
      >
        <section aria-labelledby="ephemeral-messages-overview">
          <p>
            Ephemeral messages—toasts, transient banners, floating status pills, and snackbars—auto-dismiss
            within 2 to 5 seconds of an interaction[cite: 2]. Because these alerts vanish automatically, static
            screenshots frequently miss the exact frame of rendering or crop away the triggering user event[cite: 2].
          </p>

          <p>
            A high-fidelity report cannot rely on memory or paraphrased text[cite: 2]. It requires capturing the complete
            deterministic causality: <em>user action &rarr; notification paint &rarr; dismiss transition</em>[cite: 2].
            Captures must keep ambient environmental anchors (URL bar, browser tab title, viewport dimensions,
            and system clock) visible throughout the entire sequence[cite: 2].
          </p>

          <Callout type="tip">
            <strong>The Video-First Rule:</strong> When documenting short-lived alerts, record a 3–5 second
            screen clip covering the trigger, rendering, and fade-out[cite: 2]. Extract a single uncropped still frame
            for ticket thumbnails while attaching the original video to guarantee playback forensics[cite: 2].
          </Callout>
        </section>
      </CourseContent>

      {/* 3. Operational Standards & Best Practices */}
      <CourseContent
        colorClass="green"
        heading="Best Practices for Capturing Ephemeral Evidence"
        headingLevel="h3"
        id="ephemeral-best-practices"
      >
        <section aria-labelledby="ephemeral-best-practices">
          <ul>
            <li>
              <strong>Pre-Armed Capture:</strong> Arm the screen recording buffer or hotkey prior to clicking
              the trigger element to avoid missing the initial paint or entry animation[cite: 2].
            </li>
            <li>
              <strong>Preserve Full Viewport Geometry:</strong> Never crop to the alert box alone[cite: 2]. Maintain the
              full page viewport to document notification positioning (e.g., top-right floating vs. bottom-center
              fixed) and uncover collision bugs with headers, floating action buttons, or cookie banners[cite: 2].
            </li>
            <li>
              <strong>Verbatim Text &amp; Correlation Tokens:</strong> Transcribe the exact toast copy verbatim in the
              ticket body[cite: 2]. Include server-side transaction IDs, request tokens, or error codes displayed within
              the alert or its console counterpart[cite: 2].
            </li>
            <li>
              <strong>Synchronous Clock Alignment:</strong> Retain the OS system clock and browser timestamp in the
              recording frame[cite: 2]. Timestamp alignment enables backend engineers to match transient alerts directly
              with microservice trace logs[cite: 2].
            </li>
            <li>
              <strong>Pair with DevTools Network State:</strong> Dock DevTools to verify backend causality. An
              optimistic green notification displaying &quot;Saved&quot; must be evaluated against the HTTP status code to
              prevent unhandled exceptions from slipping through as masked passes.
            </li>
          </ul>

          <Callout type="warning">
            Paraphrased error messages waste engineering hours. Logging &quot;an error popped up saying it failed&quot;
            forces developers to guess between dozens of possible exception handlers. Copy must be captured
            verbatim, character-for-character[cite: 2].
          </Callout>
        </section>
      </CourseContent>

      {/* 4. Concrete Forensic Case Studies */}
      <CourseContent
        colorClass="examples"
        heading="Forensic Realities: Ephemeral Defects Diagnosed"
        headingLevel="h3"
        id="ephemeral-examples"
      >
        <section aria-labelledby="ephemeral-examples">
          <article>
            <h4>1. Asynchronous Profile Mutation (The Masked Failure)</h4>
            <p>
              <strong>Observable Symptom:</strong> Clicking <strong>Save</strong> yields an immediate green toast:
              <code>Profile updated successfully</code>, but reloading the page restores outdated data[cite: 2].
              <br />
              <strong>Forensic Evidence:</strong> A 4-second video clip pairing the UI with the DevTools Network tab.
              At 00:02, <code>PUT /api/v1/user</code> returns <code>HTTP 500 Internal Server Error</code>, exposing
              an optimistic frontend state machine that fired the success toast without awaiting API confirmation.
              <br />
              <strong>Remediation:</strong> Bound the success toast trigger to the resolved promise settlement of the
              API client and implemented error toast handling for 5xx responses.
            </p>
          </article>

          <article>
            <h4>2. Sticky Navigation Bar &amp; Toast Collision (Z-Index Fault)</h4>
            <p>
              <strong>Observable Symptom:</strong> Adding an item to the cart triggers a notification banner that
              renders completely hidden behind the sticky site header[cite: 2].
              <br />
              <strong>Forensic Evidence:</strong> Full-viewport recording demonstrating the <strong>Add to Cart</strong>
              click at 00:01, followed by a slight gray shadow peeking out from beneath the header bar[cite: 2]. Frame
              inspection in the Elements panel confirmed <code>z-index: 10</code> on the header versus
              <code>z-index: 5</code> on the notification container.
              <br />
              <strong>Remediation:</strong> Elevated global notification toast layers to dedicated design token
              elevation levels (<code>z-index: 1000</code>).
            </p>
          </article>

          <article>
            <h4>3. Premature Auto-Dismissal on Multilingual Viewports</h4>
            <p>
              <strong>Observable Symptom:</strong> German localization (<code>de-DE</code>) error toast dismisses
              before the user can read the expanded text translation.
              <br />
              <strong>Forensic Evidence:</strong> Side-by-side clip comparing <code>en-US</code> (22 characters, 3s display)
              and <code>de-DE</code> (87 characters, 3s display). System clock markers confirmed both alerts dismissed
              at exactly 3000ms, violating accessibility reading duration standards.
              <br />
              <strong>Remediation:</strong> Replaced static timeouts with dynamic display duration calculations based on
              string length thresholds: <code>T = Math.max(3000, length * 50) ms</code>.
            </p>
          </article>

          <article>
            <h4>4. Network Disconnection Banner Loop</h4>
            <p>
              <strong>Observable Symptom:</strong> Toggling network connectivity causes the offline banner to flash
              and loop continuously across the screen[cite: 2].
              <br />
              <strong>Forensic Evidence:</strong> A 6-second recording showing the network connection toggle alongside
              the UI. The offline notice repeatedly mounts and unmounts every 200ms due to an uncached event listener
              triggering re-renders on the window object.
              <br />
              <strong>Remediation:</strong> Debounced the window online/offline event handlers and added state locking
              to prevent rapid banner oscillation[cite: 2].
            </p>
          </article>
        </section>
      </CourseContent>

      {/* 5. Common Anti-Patterns & Pitfalls */}
      <CourseContent
        colorClass="drawback"
        heading="Common Ephemeral Capture Anti-Patterns"
        headingLevel="h4"
        id="ephemeral-drawbacks"
      >
        <section aria-labelledby="ephemeral-drawbacks">
          <ul>
            <li>
              <strong>Cropping to the Floating Box:</strong> Stripping the surrounding UI prevents reviewers from
              determining notification layout anchoring, responsive breakpoint positioning, or colliding components[cite: 2].
            </li>
            <li>
              <strong>Missing the Trigger Action:</strong> Capturing only the visible message without the initiating
              button click or keystroke prevents developers from establishing the exact reproduction sequence.
            </li>
            <li>
              <strong>Skipping DevTools Inspection:</strong> Failing to verify whether an alert represents actual backend
              persistence or a cosmetic frontend assumption.
            </li>
            <li>
              <strong>Ignoring Timing Telemetry:</strong> Omitting system clock or millisecond indicators when reporting
              premature dismissals, delayed paints, or alert stacking loops[cite: 2].
            </li>
            <li>
              <strong>Unredacted Sensitive Data:</strong> Capturing live authorization bearer tokens, personal email
              addresses, or internal network IPs contained inside technical toast bodies.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 6. Execution Verification Checklist */}
      <CourseContent
        colorClass="green"
        heading="Checklist for Logging Ephemeral Evidence"
        headingLevel="h4"
        id="ephemeral-checklist"
      >
        <section aria-labelledby="ephemeral-checklist">
          <ul>
            <li>Recording initiated 2 seconds prior to executing the triggering interaction.</li>
            <li>Full browser chrome and surrounding viewport preserved without localized cropping[cite: 2].</li>
            <li>Exact toast or banner message transcribed verbatim into ticket description[cite: 2].</li>
            <li>DevTools Network or Console panel opened if notification reflects state mutations.</li>
            <li>System clock and environment badges visible to align with backend trace logs[cite: 2].</li>
            <li>Dismissal behavior recorded (auto-timeout versus explicit close button interaction).</li>
            <li>File named according to standard convention: <code>App_Area_Object_Symptom_StepN.mp4</code>.</li>
          </ul>
        </section>
      </CourseContent>

      {/* 7. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-ephemeral"
        heading="Ephemeral Messages &amp; Transient Alerts"
        qaPairs={[
          {
            question: "What technical indicators distinguish a complete ephemeral issue report from an incomplete one?",
            answer:
              "An incomplete report isolates a cropped screenshot of the toast text. A complete report captures the trigger action, preserves the uncropped viewport showing layout positioning, quotes the message verbatim, and includes the timestamped network payload that provoked the notification."
          },
          {
            question: "How should a practitioner capture an alert that disappears within a single second?",
            answer:
              "Run a continuous screen recording at 60 fps before triggering the event. Scrub through the recording frame-by-frame to extract the exact frame where the alert rendered, and attach both the extracted still and the trimmed MP4 clip."
          },
          {
            question: "Why is verifying the DevTools Network panel essential when observing a green success alert?",
            answer:
              "Frontend frameworks often employ optimistic UI updates, showing a success toast immediately upon button click. If the asynchronous API call subsequently fails with an unhandled 500, the user sees a success message while the database state remains unmutated—a classic zombie pass."
          },
          {
            question: "When is it necessary to log a defect against an ephemeral message duration?",
            answer:
              "A defect must be logged when the display duration violates accessibility standards (WCAG guidelines recommend adequate time for users to read content), when messages dismiss before users can act on interactive buttons within the toast, or when alerts linger indefinitely without auto-dismissing."
          },
          {
            question: "How should error toasts containing complex stack traces or JSON payloads be documented?",
            answer:
              "Capture the UI alert in video to show its appearance, then open DevTools to copy the raw JSON error response or console stack trace directly as plain text in the ticket. Visuals prove the UX failure; formatted text provides the diagnostic payload."
          }
        ]}
      />
    </>
  );
}

export default memo(EphemeralMessages);