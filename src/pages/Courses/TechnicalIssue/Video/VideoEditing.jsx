import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function VideoEditing() {
  return (
    <>
      <hr />

      {/* Intro (h1, default course color, image mandatory) */}
      <CourseContent
        imageSrc={`images/lms/issue/video/V-Edit.png`}
        imageAlt="Video editing for defect reporting"
        id="video-editing-recommendations"
        heading="Video Editing Recommendations"
        headingLevel="h1"
      >
        <section aria-labelledby="video-editing-recommendations">
          <p>
            The goal of editing is to <strong>make the problem or resolution clear and time-traceable</strong>.
            Trim noise without breaking the narrative or hiding delays. Keep anchors visible and preserve the
            sequence so reviewers can trust what they’re seeing.
          </p>

          {/* Why it matters (h3) */}
          <h3 id="video-editing-why">Why it matters</h3>
          <ul>
            <li>
              <strong>Speed:</strong> Tight, well-edited clips reduce review time and accelerate triage.
            </li>
            <li>
              <strong>Authenticity:</strong> Timestamps and visible anchors prove <em>when</em> and <em>where</em> things happened.
            </li>
            <li>
              <strong>Reproducibility:</strong> Clean sequences help others follow the same steps and confirm the outcome.
            </li>
            <li>
              <strong>Trust:</strong> Honest edits (with labeled trims/speed-ups) build confidence across QA, dev, and product.
            </li>
          </ul>

          <Callout type="warning" title="Evidence integrity">
            Never remove a step that materially affects reproduction. If you trim or speed up, add an on-screen note
            (e.g., “Waited ~25s at 2×”) and keep visible time references.
          </Callout>
        </section>
      </CourseContent>

      {/* Best Practices (h2) */}
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices for Video Editing"
        headingLevel="h2"
        id="video-editing-best-practices"
      >
        <section aria-labelledby="video-editing-best-practices">
          <ul>
            <li>
              <strong>Start slate (2–3s):</strong> show <strong>URL + tab title</strong>, environment (DEV/QA/PROD),
              app version, user role, and system clock/time zone before the flow begins.
            </li>
            <li>
              <strong>Lock anchors:</strong> keep URL/env visible throughout; for timing issues, include <strong>UI time + OS clock</strong>.
            </li>
            <li>
              <strong>Maintain narrative clarity:</strong> preserve each <em>action → result</em>; do not cut across cause/effect.
            </li>
            <li>
              <strong>Handle long waits responsibly:</strong> speed up (1.5×–2×) or trim idle segments <em>with a label</em> indicating duration.
            </li>
            <li>
              <strong>Show input:</strong> enable cursor highlights, click ripples, touch indicators, and (where available) keystroke overlays.
            </li>
            <li>
              <strong>Use DevTools when cause isn’t visual:</strong> record Console errors, Network status/payload/IDs,
              CSS Rules/Computed, and headers (ETag/cache/security) side-by-side with the UI.
            </li>
            <li>
              <strong>Keep quality readable:</strong> 1080p/30 fps default; use 60 fps for animation/jank; target 10–45 s per clip.
            </li>
            <li>
              <strong>Privacy & stability:</strong> redact PII/tokens, enable Do Not Disturb, and close noisy extensions unless required for repro.
            </li>
            <li>
              <strong>Before/After validation:</strong> when showcasing a fix, include the failing clip and the retest with the same steps/data.
            </li>
            <li>
              <strong>Name for traceability:</strong>{" "}
              <code>App(Env-Flag):Module:UserOrDataID:_Step01[_Speed2x|_Before|_After].mp4</code>
            </li>
          </ul>

          <Callout type="tip" title="Short & sharp" compact>
            Aim for <strong>&lt; 30s</strong> per clip: one flow, one point. If you need multiple angles, use multiple short clips.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples (h3) — mini case studies */}
      <CourseContent
        colorClass="examples"
        heading="Examples for Video Editing"
        headingLevel="h3"
        id="video-editing-examples"
      >
        <section aria-labelledby="video-editing-examples">
          <article>
            <h4>1) Long raw capture → honest trim</h4>
            <p>
              <strong>What happened:</strong> Issue occurs after a 25 s spinner.{" "}
              <strong>What was captured:</strong> Start slate, spinner sped to 2× with on-screen label “Waited ~25 s (2×)”, anchors and clocks visible.{" "}
              <strong>Outcome:</strong> Reviewer sees the real duration and location without watching idle time.
            </p>
          </article>
          <article>
            <h4>2) Missed toast → pre-roll buffer</h4>
            <p>
              <strong>What happened:</strong> Save toast disappears in &lt;2 s; prior attempts missed it.{" "}
              <strong>What was captured:</strong> Recording starts 3 s before click; input overlays on; toast appears and fades with URL/header in frame.{" "}
              <strong>Outcome:</strong> Copy and placement verified; timing bug identified.
            </p>
          </article>
          <article>
            <h4>3) DevTools side-by-side for root cause</h4>
            <p>
              <strong>What happened:</strong> Form submit fails intermittently.{" "}
              <strong>What was captured:</strong> UI + Network panel expanded to show 500 status and request/correlation IDs.{" "}
              <strong>Outcome:</strong> Backend error traced immediately; no extra back-and-forth.
            </p>
          </article>
          <article>
            <h4>4) Before/After fix validation</h4>
            <p>
              <strong>What happened:</strong> Dropdown transition missing in Safari.{" "}
              <strong>What was captured:</strong> Two short clips with identical steps/data: failing (pre-fix) and passing (post-fix, 60 fps).{" "}
              <strong>Outcome:</strong> Change verified across engines; regression test added.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks (h4) */}
      <CourseContent
        colorClass="drawback"
        heading="Drawbacks for Video Editing"
        headingLevel="h4"
        id="video-editing-drawbacks"
      >
        <section aria-labelledby="video-editing-drawbacks">
          <ul>
            <li><strong>Over-editing hides evidence:</strong> removing waits or steps without labels undermines trust.</li>
            <li><strong>Missing anchors:</strong> cropping out URL/env/clock breaks reproducibility.</li>
            <li><strong>Unreadable quality:</strong> 4K scaled down or over-compressed clips make UI text illegible.</li>
            <li><strong>No input visualization:</strong> without cursor/touch/keystrokes, reviewer can’t see intent.</li>
            <li><strong>Cache/extension noise:</strong> stale assets or extensions can fabricate differences—normalize or disclose.</li>
            <li><strong>PII leaks:</strong> notifications/pop-ups expose data—use DND and redact overlays.</li>
            <li><strong>Single run for flaky issues:</strong> intermittent bugs need 2–3 short runs to demonstrate a pattern.</li>
          </ul>
        </section>
      </CourseContent>

      {/* Checklist (h4) */}
      <CourseContent
        colorClass="check-list"
        heading="Quick Capture Checklist for Video Editing"
        headingLevel="h4"
        id="video-editing-checklist"
      >
        <section aria-labelledby="video-editing-checklist">
          <ul>
            <li>Start slate with URL/tab, env, app version, role, and system clock/time zone.</li>
            <li>Clip length 10–45 s; 1080p/30 fps (60 fps for animations/jank).</li>
            <li>Anchors visible throughout; add UI time + OS clock for timing issues.</li>
            <li>Cursor/touch/keystroke overlays enabled; gesture clearly visible.</li>
            <li>DevTools open when cause isn’t visual (Console/Network/CSS/Headers).</li>
            <li>Label trims/speed-ups (e.g., “Waited ~25 s at 2×”).</li>
            <li>Redact PII/tokens; enable Do Not Disturb.</li>
            <li>Use traceable filenames with steps and suffixes (_Speed2x, _Before, _After).</li>
          </ul>
        </section>
      </CourseContent>

      {/* Prasna Uttar — QAContent (always included) */}
      <PrsnUttar
        id="qa-video-editing"
        heading="Video Editing"
        qaPairs={[
          {
            question: "How much trimming is acceptable without losing credibility?",
            answer:
              "Trim or speed up idle periods, but always overlay a note indicating the duration and keep visible clocks/anchors. Never remove steps that affect reproduction."
          },
          {
            question: "How do I prove delays honestly while keeping clips short?",
            answer:
              "Show the start slate and the point the wait begins; speed up to 1.5×–2× with an on-screen label like “Waited ~25 s (2×)”."
          },
          {
            question: "When should I record DevTools alongside the UI?",
            answer:
              "Whenever the cause isn’t purely visual—failed requests, console errors, CSS overrides, cache headers, or security/CSP issues."
          },
          {
            question: "What if I missed the transient moment (e.g., a toast)?",
            answer:
              "Add a pre-roll buffer (start recording 2–3 s before the action) and ensure input overlays are on so the trigger is evident."
          },
          {
            question: "How should I name and organize edited clips?",
            answer:
              "Use a descriptive, consistent pattern: App(Env-Flag):Module:UserOrDataID:_Step01[_Speed2x|_Before|_After].mp4 and keep clips under 30–45 s."
          }
        ]}
      />
    </>
  );
}

export default memo(VideoEditing);
