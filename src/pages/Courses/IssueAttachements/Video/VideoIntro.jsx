import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function VideoIntro() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="videos-intro-heading"
        heading="Video Verification in Technical Defect Reporting"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        imageSrc="images/lms/issue/video/ScreenRecord.png"
        imageAlt="Screen recording setup capturing runtime sequence, environmental anchors, and system state"
        colorClass="lite-blue-r"
        heading="The Role of Motion in Technical Investigation"
        id="videos-intro-overview"
      >
        <section aria-labelledby="videos-intro-overview">
          <p>
            Video recordings represent the definitive empirical record when software defects involve
            temporal dynamics, state transitions, or asynchronous race conditions. Where static
            screenshots provide an isolated snapshot in time, motion captures preserve the end-to-end
            operational sequence: <em>baseline state &rarr; triggering interaction &rarr; systemic failure</em>.
          </p>

          <p>
            A concise screen recording eliminates speculation between engineering and triage teams
            by exposing the defect directly within its runtime context. To maintain full technical credibility,
            the capture frame must preserve ambient environmental anchors throughout the entire interaction
            sequence, including the browser URL bar, active deployment tier, build hash, active feature
            flags, and the operating system clock.
          </p>

          <Callout type="tip">
            <strong>The 30-Second Standard:</strong> Video recordings must remain concise and bounded. Each clip
            targets a single interaction flow under 30 seconds, documenting the exact causal chain without
            superfluous navigation, idle waits, or unindexed runtime dead air.
          </Callout>
        </section>
      </CourseContent>

      {/* 3. Operational Scenarios Requiring Motion Capture */}
      <CourseContent
        heading="Operational Scenarios Requiring Motion Capture"
        id="when-record"
      >
        <section aria-labelledby="when-record">
          <p>
            Screen recordings are required whenever static screenshots fail to establish deterministic causality:
          </p>
          <ul>
            <li>
              <strong>Ephemeral UI Feedback:</strong> Alerts, status pills, and toasts that auto-dismiss
              within seconds and risk being missed or cropped in stills.
            </li>
            <li>
              <strong>Dynamic Transition Stalls:</strong> Modals that freeze mid-fade, CSS animations that
              stutter, and skeleton loaders that persist over hydrated data.
            </li>
            <li>
              <strong>Multi-Step Transaction Flows:</strong> Checkout funnels, multi-factor authentication
              handshakes, and registration wizards where step sequence dictates system state.
            </li>
            <li>
              <strong>Intermittent &amp; Timing-Dependent Failures:</strong> Race conditions, delayed asynchronous
              responses, and session timeout boundaries.
            </li>
            <li>
              <strong>Transient Interaction Layers:</strong> Hover dropdowns, contextual popovers, and tooltips
              that unmount immediately when cursor focus leaves the element.
            </li>
            <li>
              <strong>Accessibility &amp; Focus Traversal:</strong> Keyboard tab order traps, screen-reader
              speech synthesis timing, and high-contrast toggle rendering.
            </li>
            <li>
              <strong>Cross-System Synchronization:</strong> Split-screen captures correlating browser actions
              against mobile emulators, terminal tails, or API network consoles.
            </li>
          </ul>

          <Callout type="warning">
            Audio must remain muted by default to eliminate background noise and reduce file size. Audio is
            retained exclusively when the defect relates directly to sound, such as screen reader narration,
            alert chimes, or audio-visual synchronization failures.
          </Callout>
        </section>
      </CourseContent>

      {/* 4. Best Practices */}
      <CourseContent
        colorClass="green-r"
        heading="Best Practices for Motion Capture Investigation"
        id="video-best-practices"
      >
        <section aria-labelledby="video-best-practices">
          <ul>
            <li>
              <strong>Pre-Roll &amp; Post-Roll Buffers:</strong> Initiate recording 2–3 seconds prior to the
              initiating user event and conclude 2–3 seconds after the defect settles to document full state
              propagation.
            </li>
            <li>
              <strong>State &amp; Viewport Parity:</strong> Maintain identical screen resolutions, device pixel
              ratios, and seed datasets when recording comparative passes or A/B variants.
            </li>
            <li>
              <strong>Deterministic Input Visualization:</strong> Enable visible cursor ripple highlights, touch
              target dots, and keystroke overlays to confirm exact input registration.
            </li>
            <li>
              <strong>Synchronous DevTools Pairing:</strong> Dock DevTools beside the interface whenever the
              root cause is non-visual, showing the Console, Network payload waterfall, or CSS Styles pane.
            </li>
            <li>
              <strong>PII &amp; Credential Scrubbing:</strong> Redact authentication tokens, customer personal
              identifiable information (PII), and internal cluster hostnames prior to submission.
            </li>
            <li>
              <strong>Thumbnail Framing:</strong> Pair every video clip with one uncropped, annotated still frame
              in the defect ticket to facilitate rapid visual triage without requiring full playback.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 5. Recommended Settings Table */}
      <Table
        heading="Technical Specifications for Video Capture"
        id="video-settings"
        colorClass="purple"
        headers={["Parameter", "Standard Specification", "Technical Rationale"]}
        accessors={["parameter", "specification", "rationale"]}
        rows={[
          {
            parameter: "Duration",
            specification: "< 30s per clip",
            rationale: "Ensures immediate triage scanning, eliminates irrelevant navigation, and minimizes storage bloat.",
          },
          {
            parameter: "Resolution",
            specification: "1920×1080 (1080p) or 1280×720 (720p)",
            rationale: "Guarantees full legibility of code lines, DevTools headers, and UI text without pixelation.",
          },
          {
            parameter: "Frame Rate",
            specification: "30 fps (60 fps for animations/jank)",
            rationale: "Prevents sub-second frame drops and UI flutter from disappearing during playback.",
          },
          {
            parameter: "Input Cues",
            specification: "Active (Click ripples, touch circles)",
            rationale: "Provides deterministic proof of user input timing relative to application responsiveness.",
          },
          {
            parameter: "Keystrokes",
            specification: "Active for keyboard navigation",
            rationale: "Verifies tab order traversal, keyboard accessibility, and shortcut event dispatching.",
          },
          {
            parameter: "Audio Track",
            specification: "Muted by default",
            rationale: "Eliminates ambient background noise; enabled only for screen reader or auditory feedback testing.",
          },
          {
            parameter: "Container & Codec",
            specification: "MP4 (H.264)",
            rationale: "Ensures universal cross-platform playback across ticket trackers, browsers, and mobile devices.",
          },
          {
            parameter: "DevTools Docking",
            specification: "Side-by-side when non-visual",
            rationale: "Correlates UI failure moments with network HTTP status codes, console errors, or DOM mutations.",
          },
          {
            parameter: "Environmental Anchors",
            specification: "Full URL, tab title, OS clock",
            rationale: "Enables backend engineers to cross-reference timestamps with microservice trace logs and cron tasks.",
          },
        ]}
      />

      {/* 6. Concrete Diagnostic Case Studies */}
      <CourseContent
        colorClass="yellow-r"
        heading="System Realities: Defect Patterns Diagnosed via Motion"
        id="video-examples"
        imageSrc="images/lms/issue/video/V-Example.png"
        imageAlt="Screen recording case study breakdown showing synchronized input and defect state"
      >
        <section aria-labelledby="video-examples">
          <article>
            <h4>1. Transient Toast Dismissal (Under-Threshold Display Time)</h4>
            <p>
              <strong>Observable Symptom:</strong> A validation error flashes briefly upon form submission
              and disappears before the text can be deciphered.
              <br />
              <strong>Diagnostic Walkthrough:</strong> A 5-second 60 fps MP4 clip capturing the submit click,
              notification paint, and fade-out with the system clock visible. Frame scrubbing reveals the toast
              dismissed in 650ms, violating accessibility guidelines.
              <br />
              <strong>Remediation:</strong> Adjusted notification duration logic to enforce a minimum 4000ms
              display window.
            </p>
          </article>

          <article>
            <h4>2. CSS Transition Property Mismatch Across Rendering Engines</h4>
            <p>
              <strong>Observable Symptom:</strong> Navigation menu snaps open instantly in Safari while sliding
              smoothly in Chromium.
              <br />
              <strong>Diagnostic Walkthrough:</strong> A 60 fps comparative recording with DevTools Styles open,
              showing that an un-prefixed transition property was dropped by the WebKit CSS parser.
              <br />
              <strong>Remediation:</strong> Normalized CSS build tokens to bundle vendor-neutral transform
              rules across target browsers.
            </p>
          </article>

          <article>
            <h4>3. Breakpoint Grid Collapse on Viewport Resize</h4>
            <p>
              <strong>Observable Symptom:</strong> Product listing grid cards overlap and truncate text at
              specific tablet dimensions.
              <br />
              <strong>Diagnostic Walkthrough:</strong> A screen recording displaying DevTools responsive rulers
              resizing between 760px and 780px, proving that flex items collapsed at precisely 768px due to a
              conflicting media query.
              <br />
              <strong>Remediation:</strong> Corrected the breakpoint media query ceiling from <code>max-width: 768px</code>
              to <code>max-width: 767px</code>.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* 7. Common Anti-Patterns & Pitfalls */}
      <CourseContent
        colorClass="red"
        heading="Common Video Anti-Patterns in Defect Reporting"
        id="video-drawbacks"
      >
        <section aria-labelledby="video-drawbacks">
          <ul>
            <li>
              <strong>Unbounded Recording Runtime:</strong> Submitting 5-minute unedited video sessions buries
              the defect signal and wastes review time.
            </li>
            <li>
              <strong>Cropping Out Chrome &amp; Anchors:</strong> Localized zooming that cuts out the address
              bar, branch indicators, and system clock breaks auditability and prevents backend log tracing.
            </li>
            <li>
              <strong>Aggressive Compression Artifacts:</strong> Encoding at excessively low bitrates renders
              small text, network response statuses, and stack traces unreadable.
            </li>
            <li>
              <strong>Missing Input Feedback:</strong> Omitting cursor clicks and touch targets leaves reviewers
              uncertain about the precise action that provoked the failure.
            </li>
            <li>
              <strong>Neglecting Background Noise &amp; Parity:</strong> Testing with stale cache, non-standard
              browser extensions, or differing viewport zoom factors introduces false diffs.
            </li>
            <li>
              <strong>Single-Attempt Intermittent Reporting:</strong> Documenting an intermittent defect with
              only one run; timing issues require comparative failing and passing passes.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 8. Execution Verification Checklist */}
      <CourseContent
        colorClass="green-r"
        heading="Checklist for Verifying Motion Recordings"
        headingLevel="h4"
        id="video-checklist"
      >
        <section aria-labelledby="video-checklist">
          <ul>
            <li>Clip length restricted to under 30 seconds for a single interaction path.</li>
            <li>Target frame rate configured (30 fps standard, 60 fps for animations or jank).</li>
            <li>Resolution set to 1080p or 720p to guarantee text and locator legibility.</li>
            <li>Environmental anchors (URL, tab title, build tag, system clock) fully visible.</li>
            <li>Cursor ripple and touch interaction overlays active.</li>
            <li>DevTools docked alongside the UI for API, console, or style defects.</li>
            <li>Audio track muted unless sound is an explicit element of the defect.</li>
            <li>PII, tokens, and OS notifications suppressed or redacted.</li>
            <li>Canonical filename pattern applied: <code>App_Module_Feature_Symptom_StepNN.mp4</code>.</li>
          </ul>
        </section>
      </CourseContent>

      {/* 9. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-video-evidence"
        heading="Video Verification Standards"
        qaPairs={[
          {
            question: "When should a practitioner record video instead of taking a screenshot?",
            answer:
              "Video is required whenever defect verification depends on motion, sequence, or time. Common examples include auto-dismissing toast notifications, CSS animation drops, asynchronous race conditions, and keyboard focus traversal."
          },
          {
            question: "Why must screen recordings remain under 30 seconds?",
            answer:
              "Long recordings obscure the failure point, burden ticketing infrastructure, and slow triage. A focused 30-second clip captures the essential pre-roll, the triggering event, and the resulting state without dead time."
          },
          {
            question: "How does input visualization protect the diagnostic value of a clip?",
            answer:
              "Enabling cursor click ripples, touch targets, and keystroke indicators provides definitive proof of user intent. It demonstrates the precise frame an interaction occurred, ruling out passive or automated UI interference."
          },
          {
            question: "Under what circumstances should audio recording be enabled?",
            answer:
              "Audio must be muted unless the sound constitutes the defect itself. Legitimate use cases include verifying screen reader accessibility narration, checking audible system alerts, or auditing audio-video synchronization."
          },
          {
            question: "Why should an annotated screenshot still be provided when attaching a video?",
            answer:
              "An annotated screenshot acts as an immediate visual index. Engineers and product managers can review the problem in thumbnail view during triage meetings without scrubbing through video timelines."
          },
          {
            question: "How should intermittent defects be documented through video?",
            answer:
              "Intermittent defects require comparative documentation: capture one short clip showing the failure alongside another clip showing the successful run under identical parameters, documenting the observed reproduction frequency."
          }
        ]}
      />
    </>
  );
}

export default memo(VideoIntro);