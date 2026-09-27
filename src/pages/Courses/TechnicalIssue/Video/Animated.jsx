import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function Animated() {
  return (
    <>
      {/* Intro (h1, course-color, image mandatory) */}
      <hr />
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/SS-Trans.png`}
        imageAlt="Animated sequence recording example"
        imagePosition="right"
        heading="Capturing Issues in Dynamic Content or Transitions"
        headingLevel="h1"
        id="dynamic-transitions"
      >
        <section aria-labelledby="dynamic-transitions">
          <p>
            Animations, hover effects, spinners, and page transitions often hide defects that
            static screenshots can’t capture. Because these issues surface <em>in motion</em>,
            the most reliable evidence is a <strong>short screen recording</strong> that shows
            <em> before → interaction → after</em> with anchors (URL/env/time) visible.
          </p>

          {/* Why it matters (h3) */}
          <h3 id="dynamic-transitions-why">Why it matters</h3>
          <ul>
            <li>
              <strong>Timing-sensitive bugs:</strong> Flickers or frame glitches can last a split second—only video reveals them.
            </li>
            <li>
              <strong>Reproducibility:</strong> A complete sequence lets developers re-run the exact steps and confirm fixes.
            </li>
            <li>
              <strong>Debug precision:</strong> Frame-by-frame review with DevTools pinpoints the moment a style, request, or script fails.
            </li>
            <li>
              <strong>User trust:</strong> Honest, anchored recordings reduce debate and accelerate triage.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (h2) */}
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices for Dynamic/Transition Video Evidence"
        headingLevel="h2"
        id="dynamic-best-practices"
      >
        <section aria-labelledby="dynamic-best-practices">
          <ul>
            <li>
              <strong>Pre-roll & post-roll:</strong> start recording 2–3s before the interaction and stop 2–3s after the outcome to preserve context.
            </li>
            <li>
              <strong>Keep anchors visible:</strong> show <strong>URL + tab title</strong>, environment/flag, and—if timing matters—<strong>UI time + OS clock</strong>.
            </li>
            <li>
              <strong>Pick the right FPS:</strong> use <strong>60 fps</strong> for jank/animation timing; <strong>30 fps</strong> is fine for most flows.
            </li>
            <li>
              <strong>Lock parity:</strong> same dataset, viewport/zoom, and state across retries or A/B variants to avoid false diffs.
            </li>
            <li>
              <strong>Show input:</strong> enable cursor highlights, click ripples, touch indicators, and (where available) keystroke overlays.
            </li>
            <li>
              <strong>DevTools side-by-side (when cause isn’t visual):</strong> Console errors; Network status/payload/IDs; CSS Rules/Computed; headers (ETag/cache/security).
            </li>
            <li>
              <strong>Annotate sparingly:</strong> short labels (3–7 words) and a consistent legend (🟥 problem, 🟦 reference, 🟩 expected).
            </li>
            <li>
              <strong>Quality targets:</strong> 1080p; keep clips <strong>&lt; 30s</strong> per point. Convert long GIFs to MP4 for clarity/size.
            </li>
            <li>
              <strong>Privacy & stability:</strong> redact PII/tokens, enable Do Not Disturb, and close noisy extensions unless required for repro.
            </li>
            <li>
              <strong>Naming for traceability:</strong> <code>App(Platform/Env):Module-Feature:Result_Step01[_60fps|_Before|_After].mp4</code>
            </li>
          </ul>

          <Callout type="tip" title="Catch the moment" compact>
            Missed a transient glitch? Add a 2–3s pre-roll buffer and rehearse the flow once before recording.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples (h3) — mini case studies */}
      <CourseContent
        colorClass="examples"
        heading="Examples for Dynamic/Transition Video Evidence"
        headingLevel="h3"
        id="dynamic-examples"
      >
        <section aria-labelledby="dynamic-examples">
          <article>
            <h4>1) Hover underline flickers</h4>
            <p>
              <strong>What happened:</strong> Link underline flickers on hover.{" "}
              <strong>What was captured:</strong> 12s MP4 at 60 fps with cursor highlight and URL/env visible; frame-by-frame shows a duplicate transition.{" "}
              <strong>Outcome:</strong> Removed conflicting CSS; added regression at 60 fps.
            </p>
          </article>

          <article>
            <h4>2) Modal fade-in crashes</h4>
            <p>
              <strong>What happened:</strong> Opening a modal freezes partway through the fade.{" "}
              <strong>What was captured:</strong> UI + DevTools Console/Network; 500 on <code>/feature-flags</code> occurs at 00:03.{" "}
              <strong>Outcome:</strong> Backend fix deployed; client now guards missing flags.
            </p>
          </article>

          <article>
            <h4>3) Carousel slide misalignment</h4>
            <p>
              <strong>What happened:</strong> Slide ends 8px off after transition at 414px width.{" "}
              <strong>What was captured:</strong> Clip toggling 390 ↔ 414 ↔ 430 px; OS clock and UI width label shown.{" "}
              <strong>Outcome:</strong> Tokenized gap corrected at that breakpoint; VR test added.
            </p>
          </article>

          <article>
            <h4>4) Skeleton loader never resolves</h4>
            <p>
              <strong>What happened:</strong> Skeleton stays visible after content loads.{" "}
              <strong>What was captured:</strong> 20s MP4 with Network “200 OK” then CSS overlay persisting; annotation “overlay not removed @00:12”.{" "}
              <strong>Outcome:</strong> Removed stale class on success; added e2e assertion.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks (h4) */}
      <CourseContent
        colorClass="drawback"
        heading="Drawbacks for Dynamic/Transition Video Evidence"
        headingLevel="h4"
        id="dynamic-drawbacks"
      >
        <section aria-labelledby="dynamic-drawbacks">
          <ul>
            <li><strong>Low FPS hides defects:</strong> 15–24 fps can miss flickers and jank.</li>
            <li><strong>Over-annotation:</strong> Heavy shapes can obscure the UI and the moment of failure.</li>
            <li><strong>Missing anchors:</strong> Cropping out URL/env/time breaks reproducibility.</li>
            <li><strong>Only end state shown:</strong> Without the interaction, reviewers can’t see cause → effect.</li>
            <li><strong>Over-compression:</strong> Text and fine motion become unreadable—prefer MP4 over long GIFs.</li>
            <li><strong>Privacy leaks:</strong> Notifications and tokens appear in recordings—use DND and redact.</li>
          </ul>
        </section>
      </CourseContent>

      {/* Checklist (h4) */}
      <CourseContent
        colorClass="check-list"
        heading="Quick Capture Checklist for Dynamic/Transition Video Evidence"
        headingLevel="h4"
        id="dynamic-checklist"
      >
        <section aria-labelledby="dynamic-checklist">
          <ul>
            <li>Record 2–3s before and after the interaction.</li>
            <li>Keep URL/env visible; add UI time + OS clock for timing issues.</li>
            <li>Use 60 fps for animation/jank; otherwise 30 fps is fine.</li>
            <li>Enable cursor/touch/keystrokes; keep viewport/zoom consistent.</li>
            <li>Open DevTools if cause isn’t visual (Console/Network/CSS/Headers).</li>
            <li>Annotate minimally; call out key timestamps (mm:ss).</li>
            <li>Redact PII; enable Do Not Disturb; prefer MP4 for anything &gt; 8–10s.</li>
            <li>Use descriptive filenames with step/variant suffixes.</li>
          </ul>
        </section>
      </CourseContent>

      {/* Prasna Uttar — Q&A (always included) */}
      <PrsnUttar
        id="qa-dynamic-transitions"
        heading="Dynamic Content & Transitions"
        qaPairs={[
          {
            question: "When should I choose 60 fps over 30 fps?",
            answer:
              "Use 60 fps for animation timing, flickers, and jank analysis. For simple flows without motion issues, 30 fps is adequate and lighter."
          },
          {
            question: "What if I can’t record due to security controls?",
            answer:
              "Capture a short sequence of stills (before → during → after) with timestamps, and attach sanitized logs/headers from DevTools."
          },
          {
            question: "How do I prove a transient glitch reliably?",
            answer:
              "Add a pre-roll buffer, rehearse once without recording, turn on cursor/touch, and reference exact mm:ss where the glitch occurs."
          },
          {
            question: "Should I use GIFs for tiny motion defects?",
            answer:
              "Yes—2–8s looping GIFs work for micro issues. For timing, multi-step flows, or audio, use MP4 with anchors."
          },
          {
            question: "What DevTools details matter most for transitions?",
            answer:
              "Console errors, Network status/payload/IDs, CSS Rules/Computed (transition/transform), and cache/security headers when relevant."
          }
        ]}
      />
    </>
  );
}

export default memo(Animated);
