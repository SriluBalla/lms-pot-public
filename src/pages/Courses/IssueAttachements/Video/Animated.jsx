import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function Animated() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="dynamic-transitions-heading"
        heading="Capturing Issues in Dynamic Content & Transitions"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        imageSrc="images/lms/issue/video/V-Time.png"
        imageAlt="Annotated screen recording capturing sub-second dynamic transition failure"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="The Forensic Limit of Static Stills"
        headingLevel="h3"
        id="dynamic-transitions-overview"
      >
        <section aria-labelledby="dynamic-transitions-overview">
          <p>
            Animations, hover states, layout reflows, and view transitions often conceal defects
            that static screenshots cannot capture. Microsecond layout shifts, CSS specificity
            flickers, and race conditions surface exclusively during motion.
          </p>

          <p>
            Verifiable evidence demands a concise screen recording documenting the canonical
            chronology: <em>baseline state &rarr; triggering interaction &rarr; erroneous transition</em>.
            Captures must keep ambient environmental anchors (URL bar, browser tab title, viewport
            resolution, and system clock) visible throughout the entire interaction sequence.
          </p>

          <Callout type="tip">
            <strong>The Three-State Rule:</strong> A valid motion capture must include a 2–3 second
            pre-roll before user input and a 2–3 second post-roll after the failure settles to
            demonstrate state propagation and log correlation.
          </Callout>
        </section>
      </CourseContent>

      {/* 3. Operational Standards & Best Practices */}
      <CourseContent
        colorClass="green"
        heading="Best Practices for Dynamic Evidence Capture"
        headingLevel="h3"
        id="dynamic-best-practices"
      >
        <section aria-labelledby="dynamic-best-practices">
          <ul>
            <li>
              <strong>Frame Rate Calibration:</strong> Standardize on <strong>60 fps</strong> when
              diagnosing visual jank, layout flutter, or animation timing. A baseline of{" "}
              <strong>30 fps</strong> is sufficient for multi-step navigation flows.
            </li>
            <li>
              <strong>Visible Environmental Anchors:</strong> Retain the complete browser chrome
              showing the full URL, tab title, build hash, active feature flags, and OS system clock.
            </li>
            <li>
              <strong>Deterministic Interaction Cues:</strong> Enable visible cursor ripple highlights,
              touch indicators, and keystroke overlays so reviewer playback confirms the exact moment
              input events register.
            </li>
            <li>
              <strong>Split-Screen DevTools Pairing:</strong> Dock DevTools adjacent to the viewport
              whenever the defect relates to network latency or script execution. The Console,
              Network payload waterfall, or CSS Styles pane must update synchronously with the UI failure.
            </li>
            <li>
              <strong>Viewport and Parity Locking:</strong> Maintain consistent screen resolutions,
              device pixel ratios, and zoom levels across comparative passes to prevent synthetic
              layout diffs.
            </li>
            <li>
              <strong>Minimal In-Clip Annotations:</strong> Keep text callouts bounded (3–7 words)
              using standard color anchors: red for defect boundaries, blue for interaction targets,
              and green for expected parameters.
            </li>
            <li>
              <strong>File Format and Duration Limits:</strong> Retain clips under 30 seconds encoded
              as MP4 (H.264). Limit animated GIFs to short micro-interactions under 8 seconds to prevent
              color banding and unindexed file bloat.
            </li>
          </ul>

          <Callout type="warning">
            Never crop out the browser URL bar or system clock to make the clip appear cleaner.
            Cropping eliminates environmental traceability and prevents backend engineers from
            correlating user interactions with distributed server traces.
          </Callout>
        </section>
      </CourseContent>

      {/* 4. Concrete Forensic Case Studies */}
      <CourseContent
        colorClass="examples"
        heading="Forensic Realities: Dynamic Failures Diagnosed"
        headingLevel="h3"
        id="dynamic-examples"
      >
        <section aria-labelledby="dynamic-examples">
          <article>
            <h4>1. Navigation Link Underline Flutter (CSS Specificity Conflict)</h4>
            <p>
              <strong>Observable Symptom:</strong> Header navigation underlines oscillate rapidly on
              cursor hover.
              <br />
              <strong>Forensic Evidence:</strong> A 10-second 60 fps MP4 clip with cursor tracking
              enabled. Frame-by-frame scrubbing exposes two conflicting CSS transition declarations
              fighting for priority on the pseudo-class selector.
              <br />
              <strong>Remediation:</strong> Removed duplicate vendor rules and introduced automated
              visual regression checks running at 60 fps.
            </p>
          </article>

          <article>
            <h4>2. Modal Dialog Freeze on Entry (Unhandled Async Rejection)</h4>
            <p>
              <strong>Observable Symptom:</strong> Modal backdrop fades in but freezes at 50% opacity;
              the dialog never renders.
              <br />
              <strong>Forensic Evidence:</strong> Side-by-side capture of the UI alongside the DevTools
              Network tab. At 00:03, a <code>POST /api/flags</code> returns HTTP 500, triggering an
              unhandled rejection that halts the UI thread before the transition finishes.
              <br />
              <strong>Remediation:</strong> Added client-side error boundaries for feature flag resolution
              and patched backend default fallback values.
            </p>
          </article>

          <article>
            <h4>3. Responsive Carousel Layout Breakpoint Shift</h4>
            <p>
              <strong>Observable Symptom:</strong> Content cards overlap by 12px immediately following
              a touch-swipe gesture.
              <br />
              <strong>Forensic Evidence:</strong> Screen recording capturing viewport resize from 390px
              to 414px with the browser layout ruler visible, pinpointing an incorrect CSS calc
              computation on flexbox containers.
              <br />
              <strong>Remediation:</strong> Standardized responsive token margins and enforced breakpoint
              assertions across standard mobile viewports.
            </p>
          </article>

          <article>
            <h4>4. Persistent Skeleton Loader Stalling Content Paint</h4>
            <p>
              <strong>Observable Symptom:</strong> Pulsing gray skeleton placeholders persist over fully
              hydrated product tables.
              <br />
              <strong>Forensic Evidence:</strong> A 15-second MP4 recording with the Network panel
              proving the data payload resolved with <code>200 OK</code> at 00:04, while the DOM
              retained the loading class indefinitely.
              <br />
              <strong>Remediation:</strong> Corrected state management to guarantee the cleanup handler
              dispatches on both successful hydration and edge-case payload empty states.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* 5. Common Anti-Patterns & Pitfalls */}
      <CourseContent
        colorClass="drawback"
        heading="Common Video Evidence Anti-Patterns"
        headingLevel="h4"
        id="dynamic-drawbacks"
      >
        <section aria-labelledby="dynamic-drawbacks">
          <ul>
            <li>
              <strong>Inadequate Frame Rates:</strong> Recording at 15–24 fps causes sub-second
              glitches, flickers, and frame drops to disappear entirely from the recording.
            </li>
            <li>
              <strong>Missing Pre-Roll and Post-Roll:</strong> Starting the recording mid-action
              prevents reviewers from verifying the initial DOM state, preconditions, or user data setup.
            </li>
            <li>
              <strong>Unanchored Viewports:</strong> Cropping the video directly to the failing button
              or modal strips the URL, environment tag, and time markers needed to trace server logs.
            </li>
            <li>
              <strong>Obtrusive Annotations:</strong> Overcrowding the video with shapes, animated text,
              or excessive arrows obscures the underlying DOM transition failure.
            </li>
            <li>
              <strong>Uncompressed Asset Bloat:</strong> Attaching multi-hundred-megabyte uncompressed
              screen captures stalls ticketing systems; video must be transcoded cleanly to MP4.
            </li>
            <li>
              <strong>PII & Security Breaches:</strong> Leaking customer auth tokens, internal cluster
              URIs, or background OS notifications during recording.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 6. Execution Verification Checklist */}
      <CourseContent
        colorClass="green"
        heading="Checklist for Capturing Dynamic Video Evidence"
        headingLevel="h4"
        id="dynamic-checklist"
      >
        <section aria-labelledby="dynamic-checklist">
          <ul>
            <li>Pre-roll buffer maintained (2–3 seconds before triggering action).</li>
            <li>Post-roll buffer captured (2–3 seconds after failure state completes).</li>
            <li>Target frame rate verified (60 fps for animations/flickers, 30 fps for standard flows).</li>
            <li>Environmental anchors retained (URL, tab title, environment label, system clock).</li>
            <li>Input feedback active (cursor ripple, touch circles, keyboard stroke indicators).</li>
            <li>DevTools docked side-by-side when diagnosing API, console, or CSS layout errors.</li>
            <li>PII, tokens, and OS notifications redacted or suppressed via Do Not Disturb.</li>
            <li>File standardized using the canonical pattern: <code>App_Area_Object_Symptom_StepN.mp4</code>.</li>
          </ul>
        </section>
      </CourseContent>

      {/* 7. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-dynamic-transitions"
        heading="Dynamic Content & Transitions"
        qaPairs={[
          {
            question: "When does an issue require a 60 fps screen recording rather than 30 fps?",
            answer:
              "A frame rate of 60 fps is mandatory when documenting microsecond animation glitches, sub-pixel CSS reflows, cursor hover flutter, or frame drops. Standard 30 fps recording is reserved for sequential page-to-page navigation and form submission flows."
          },
          {
            question: "How should dynamic evidence be captured in environments where screen recording tools are blocked by policy?",
            answer:
              "Capture a precise sequence of timestamped full-page still screenshots documenting the three chronological phases: baseline pre-state, interaction event, and failure result. Pair the stills with an exported HAR file and console network trace covering the same timeframe."
          },
          {
            question: "Why is an animated GIF discouraged for recordings longer than 8 seconds?",
            answer:
              "GIF encoding lacks temporal compression and audio support, inflates file sizes exponentially, and introduces heavy 256-color palette dithering that blurs text and DevTools readouts. MP4 delivers superior frame clarity, deterministic scrubbing, and compact file sizes."
          },
          {
            question: "What technical indicators in DevTools should be paired with dynamic UI issues?",
            answer:
              "Pair the UI recording with the Console panel for unhandled promise rejections, the Network panel showing request execution timing and HTTP status codes, and the Elements/Computed pane demonstrating active transition and transform CSS properties."
          },
          {
            question: "How is an intermittent timing defect verified when it fails to appear on every attempt?",
            answer:
              "Maintain continuous background recording during reproduction passes, note the exact frequency ratio (e.g., reproduces 2 out of 5 runs), and document external runtime variables including network throttling, CPU utilization, and system background processes."
          }
        ]}
      />
    </>
  );
}

export default memo(Animated);