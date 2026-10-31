import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function VideoEditing() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="video-editing-heading"
        heading="Video Editing & Telemetry Integrity"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset (Right Border) */}
      <CourseContent
        imageSrc="images/lms/issue/video/V-Edit.png"
        imageAlt="Video timeline editing illustrating labeled trims and environmental anchors"
        colorClass="lite-blue-r"
        heading="The Role of Post-Processing in Defect Reporting"
        id="video-editing-overview"
      >
        <section aria-labelledby="video-editing-overview">
          <p>
            The purpose of editing motion recordings is not cosmetic polish. The objective is to
            eliminate dead time and navigational noise while preserving the absolute chronological
            integrity of the defect timeline.
          </p>

          <p>
            Editing must never sever the causal chain. A complete record preserves the canonical
            chronology: <em>baseline state &rarr; triggering interaction &rarr; systemic failure</em>.
            Every environmental anchor—the browser URL bar, active environment flags, tab titles,
            and the system clock—must remain uncropped throughout the recording to guarantee log
            correlation across distributed services.
          </p>

          <Callout type="warning">
            <strong>Timeline Integrity Standard:</strong> Deleting reproduction steps or silently
            cutting out long idle waits destroys diagnostic credibility. If dead time or long-polling
            delays must be accelerated, the clip must display a clear, permanent on-screen label
            (e.g., <em>&quot;Waited 30s at 2&times;&quot;</em>) while the system clock confirms elapsed time.
          </Callout>
        </section>
      </CourseContent>

      {/* 3. Operational Standards & Best Practices (Left Border) */}
      <CourseContent
        colorClass="green"
        heading="Best Practices for Post-Processing Motion Recordings"
        id="video-editing-best-practices"
      >
        <section aria-labelledby="video-editing-best-practices">
          <ul>
            <li>
              <strong>Initial Slate Buffer:</strong> Dedicate the first 2–3 seconds of the clip to
              an unhurried view of the application slate: full URL, environment indicator (DEV, QA,
              STAGING), deployment version hash, user role, and visible system clock.
            </li>
            <li>
              <strong>Lock Viewport Anchors:</strong> Avoid localized zooming or panning that crops
              out the browser chrome. Backend engineers require the URL and network path to isolate
              gateway errors from client-side render stalls.
            </li>
            <li>
              <strong>Unbroken Cause and Effect:</strong> Keep the triggering event and the resulting
              failure within the same continuous frame cut. Splicing separate clips across the failure
              point introduces ambiguity regarding whether state was artificially modified.
            </li>
            <li>
              <strong>Honest Latency Acceleration:</strong> Compress static network wait states or
              long spinners at 1.5&times; to 2&times; playback speed with an explicit on-screen label
              documenting the true duration.
            </li>
            <li>
              <strong>Deterministic Interaction Overlays:</strong> Render high-contrast cursor
              ripples, touch target circles, and modifier keystroke overlays so playback scrubbing
              verifies the exact millisecond user input occurred.
            </li>
            <li>
              <strong>Synchronous DevTools Pairing:</strong> Dock the browser DevTools alongside the
              UI whenever the defect stems from API rejections, console exceptions, or computed CSS
              overrides.
            </li>
            <li>
              <strong>Standardized Encoding &amp; Duration:</strong> Encode clips as 1080p MP4 (H.264)
              at 30 fps (60 fps for animations or frame drops). Keep total runtime under 30–45 seconds.
            </li>
            <li>
              <strong>PII &amp; Security Sanitization:</strong> Redact authentication tokens, customer
              personally identifiable information (PII), and internal domain routing while keeping
              Do Not Disturb active to suppress desktop notifications.
            </li>
            <li>
              <strong>Standardized File Naming:</strong> Enforce the canonical format:
              <code>App_Module_Feature_Symptom_StepNN[_Speed2x|_Before|_After].mp4</code>.
            </li>
          </ul>

          <Callout type="tip">
            <strong>Duration Discipline:</strong> Target clips under 30 seconds focusing on a single
            failure point. If an issue involves multiple architectural layers, attach two focused clips
            (e.g., UI reproduction and DevTools network waterfall) rather than one unedited 5-minute video.
          </Callout>
        </section>
      </CourseContent>

      {/* 4. Concrete Diagnostic Case Studies (Right Border) */}
      <CourseContent
        colorClass="yellow-r"
        heading="System Realities: Post-Processing Diagnosed"
        id="video-editing-examples"
      >
        <section aria-labelledby="video-editing-examples">
          <article>
            <h4>1. Long Polling Timeout Sped Up With Duration Label</h4>
            <p>
              <strong>Observable Symptom:</strong> Report generation spinner hangs before failing silently.
              <br />
              <strong>Diagnostic Walkthrough:</strong> The initial slate captures the initiation click. The
              subsequent 45-second wait is accelerated to 2&times; with an on-screen overlay:
              <em>&quot;Waited 45s (2&times;)&quot;</em>. At 00:24, DevTools displays an HTTP 504 Gateway
              Timeout, while the system clock verifies the full elapsed duration.
              <br />
              <strong>Remediation:</strong> Backend adjusted gateway proxy timeout values; client
              implemented an explicit retry error modal.
            </p>
          </article>

          <article>
            <h4>2. Pre-Roll Buffer Capturing Fast Dismissal Toast</h4>
            <p>
              <strong>Observable Symptom:</strong> A transient error notification auto-dismisses in
              under 800ms, making static screen capture impossible.
              <br />
              <strong>Diagnostic Walkthrough:</strong> Recording started 3 seconds prior to clicking the
              submission button. Scrubbing the resulting 60 fps MP4 frame-by-frame exposes the raw
              error string: <code>ValidationFailed: E-1049</code>, which dismissed before rendering
              its bounding box.
              <br />
              <strong>Remediation:</strong> Extended minimum toast display threshold to 4000ms and
              fixed schema validation parsing.
            </p>
          </article>

          <article>
            <h4>3. DevTools Network Split for Asynchronous Mutation Failures</h4>
            <p>
              <strong>Observable Symptom:</strong> Form submit button shows a persistent loading state
              without updating the interface.
              <br />
              <strong>Diagnostic Walkthrough:</strong> Side-by-side clip framing the form input alongside
              the DevTools Network panel. Scrubbing to 00:04 highlights a <code>POST /checkout</code>
              payload failing with <code>422 Unprocessable Entity</code>, exposing a missing correlation
              token.
              <br />
              <strong>Remediation:</strong> Client state machine updated to catch 422 responses and
              display actionable field-level validation errors.
            </p>
          </article>

          <article>
            <h4>4. Side-by-Side Comparative Validation (Before vs. After)</h4>
            <p>
              <strong>Observable Symptom:</strong> Navigation drawer animation stutters severely on WebKit.
              <br />
              <strong>Diagnostic Walkthrough:</strong> A split-screen comparative clip showing the pre-fix
              build dropping frames on the left and the post-fix build running at a clean 60 fps on
              the right, using identical test data and browser window dimensions.
              <br />
              <strong>Remediation:</strong> Migrated non-composited CSS layout margins to GPU-accelerated
              <code>transform: translate3d()</code> properties.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* 5. Common Anti-Patterns & Pitfalls (Left Border) */}
      <CourseContent
        colorClass="red"
        heading="Common Video Post-Processing Anti-Patterns"
        headingLevel="h4"
        id="video-editing-drawbacks"
      >
        <section aria-labelledby="video-editing-drawbacks">
          <ul>
            <li>
              <strong>Unlabeled Jump Cuts:</strong> Splicing out wait states without on-screen labels
              leads developers to believe failures occur immediately, distorting latency triage.
            </li>
            <li>
              <strong>Cropping Browser Chrome:</strong> Trimming out the address bar, URL parameters,
              or operating system time eliminates essential telemetry required to locate server logs.
            </li>
            <li>
              <strong>Resolution Downscaling:</strong> Over-compressing 1080p video into low-bitrate
              renders renders small code strings, DevTools headers, and UI text illegible.
            </li>
            <li>
              <strong>Missing Input Feedback:</strong> Omitting cursor click ripples or touch circles
              leaves reviewers uncertain about the exact moment an action occurred.
            </li>
            <li>
              <strong>Exposing Sensitive Data:</strong> Leaving internal test auth tokens, staging API
              keys, or real customer names unredacted within the video container.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 6. Execution Verification Checklist (Right Border) */}
      <CourseContent
        colorClass="purple-r"
        heading="Checklist for Verifying Motion Recordings"
        headingLevel="h4"
        id="video-editing-checklist"
      >
        <section aria-labelledby="video-editing-checklist">
          <ul>
            <li>Start slate documents URL, environment, version hash, and system clock.</li>
            <li>Clip length bounded between 10 and 45 seconds; encoded as 1080p MP4.</li>
            <li>Environmental anchors (URL bar, tab headers, time) visible throughout the runtime.</li>
            <li>Cursor ripple effects and touch indicators actively visualized.</li>
            <li>DevTools docked side-by-side when diagnosing API, console, or CSS layout errors.</li>
            <li>Accelerated segments clearly labeled with duration multipliers (e.g., 2&times;).</li>
            <li>PII and sensitive authorization tokens blurred or redacted prior to upload.</li>
            <li>Deterministic filename standard applied: <code>App_Module_Feature_Symptom_StepNN.mp4</code>.</li>
          </ul>
        </section>
      </CourseContent>

      {/* 7. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-video-editing"
        heading="Video Editing Standards"
        qaPairs={[
          {
            question: "How much editing can be performed on a recording before its diagnostic value is compromised?",
            answer:
              "Trimming empty pre-roll and accelerating long idle waits with on-screen annotations is acceptable. Cutting across the triggering action, removing intermediate error states, or omitting steps in the reproduction path destroys evidentiary clarity."
          },
          {
            question: "Why is an on-screen duration label mandatory when speeding up idle periods?",
            answer:
              "An unlabeled speed-up falsifies timing perception. Backend engineers must know whether an endpoint failed after a 30-second gateway timeout or failed instantly due to a 500 error. The label maintains temporal truth without forcing reviewers to watch dead air."
          },
          {
            question: "When should the DevTools console or network waterfall be included in an edited recording?",
            answer:
              "Whenever the defect produces an invisible failure mode, such as an unhandled promise rejection, a blocked network call, a silent 500 status code, or an overridden CSS class. If the failure is purely visual, DevTools can remain closed."
          },
          {
            question: "What remediation exists when a transient glitch is missed during a recording pass?",
            answer:
              "Configure a 3-second pre-roll buffer in the capture software and rehearse the navigation path once before recording. If the issue is intermittent, keep the recorder running in the background across multiple passes and trim down to the failing iteration."
          },
          {
            question: "Why should screen recordings be saved as MP4 files rather than high-resolution GIFs?",
            answer:
              "GIF files lack temporal compression, causing severe file bloat on long recordings. They also use an indexed 256-color palette that dithers text and DevTools panels into illegibility. MP4 provides precise scrub control, smaller file sizes, and high fidelity."
          }
        ]}
      />
    </>
  );
}

export default memo(VideoEditing);