import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function VideoEvidence() {
  return (
    <>
      <hr />

      {/* Intro (h1, image mandatory) */}
      <CourseContent
        imageSrc={`images/lms/issue/video/V-Overview.png`}
        imageAlt="Video capture of UI with DevTools and timestamps"
        heading="Video Evidence for Bugs & UX"
        headingLevel="h1"
        id="video-evidence"
      >
        <section aria-labelledby="video-evidence">
          <p>
            Use short, focused videos when timing, motion, or transient UI makes
            screenshots ambiguous. Capture the <strong>trigger → result → aftermath</strong>,
            keep <strong>anchors visible</strong> (URL, environment/flag, timestamp), and pair the clip with
            one annotated still for fast scanning.
          </p>
        </section>
      </CourseContent>

      {/* Best Practices (h2) */}
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices for Video Evidence"
        headingLevel="h2"
        id="video-best-practices"
      >
        <section aria-labelledby="video-best-practices">
          <ul>
            <li>
              <strong>Keep it short:</strong> Aim for <strong>&lt; 30s</strong>. One flow, one point.
            </li>
            <li>
              <strong>Show anchors:</strong> Keep <strong>URL + tab title</strong>, env/flag banner, and (if relevant)
              <strong> UI timestamp + OS clock/time zone</strong> in frame.
            </li>
            <li>
              <strong>Lock parity:</strong> Use the <strong>same dataset, viewport/zoom, and state</strong> across retries
              or A/B variants.
            </li>
            <li>
              <strong>Visualize input:</strong> Enable <strong>cursor highlights</strong>, click ripples, and
              <strong> keystroke overlays</strong>; on mobile, show <strong>touch indicators</strong>.
            </li>
            <li>
              <strong>DevTools side-by-side (when needed):</strong> Console errors, Network status/payload/IDs, CSS Rules/Computed,
              cache headers/ETags, or Security/CSP.
            </li>
            <li>
              <strong>Audio only when useful:</strong> Include sound for screen reader narration, audio cues, or speech-to-text bugs.
              Otherwise keep it <strong>mute</strong>.
            </li>
            <li>
              <strong>Privacy first:</strong> Use a staging account; <strong>redact PII/tokens</strong>, hide notifications (Do Not Disturb).
            </li>
            <li>
              <strong>Name + pair:</strong> Name files descriptively and attach a <strong>companion still</strong> with labels.
            </li>
          </ul>

          <Callout type="tip" title="Short + Sharp" compact>
            Target a single symptom per clip. If you need multiple angles, use multiple short clips rather than one long take.
          </Callout>
          <Callout type="warning" title="Don’t Crop Anchors" compact>
            If secrets appear, <strong>redact</strong> them—don’t crop away the URL/env/clock you need to prove context.
          </Callout>
        </section>
      </CourseContent>

      {/* Recording Settings Quick Guide */}
      <HeroTable
        heading="Recording Settings — Quick Guide"
        id="video-settings"
        colorClass="yellow"
        headers={["Setting", "Recommended", "Why / Notes"]}
        accessors={["p", "r", "n"]}
        rows={[
          { p: "Duration", r: "< 30s (one flow)", n: "Easier to review, share, and embed in tickets" },
          { p: "Resolution", r: "1280×720 or 1920×1080", n: "Text legible; file size reasonable" },
          { p: "Frame rate", r: "30 fps (60 for jank/animation)", n: "Captures stutter and timing accurately" },
          { p: "Cursor/Touch", r: "On (click ripple/touch dots)", n: "Shows user intent and focus" },
          { p: "Keystrokes", r: "On (where available)", n: "Proves input (e.g., CMD+K, Tab order)" },
          { p: "Audio", r: "Off (unless needed)", n: "Use only for SR narration, audio cues, or AV sync bugs" },
          { p: "Format", r: "MP4 (H.264); alt WebM", n: "Broad compatibility; shareable in tools" },
          { p: "DevTools", r: "Open when root cause isn’t visual", n: "Console/Network/CSS/Headers/ETag/Security" },
          { p: "Time anchors", r: "UI time + OS clock/zone", n: "Correlates with logs/cron/TTL" },
        ]}
      />

      {/* Examples — Ephemeral / Animations / Intermittent */}
      <CourseContent
        colorClass="examples"
        heading="Examples for Video Evidence"
        headingLevel="h3"
        id="video-examples"
        imageSrc={`images/lms/issue/video/V-Examples.png`}
        imageAlt="Video examples: toasts, animations, intermittent bugs"
      >
        <section aria-labelledby="video-examples">
          <article>
            <h4>1) Ephemeral Message (Toast) — Save Confirmation</h4>
            <p>
              <strong>What happened:</strong> A toast disappears in &lt;2s after <strong>Save</strong>.{" "}
              <strong>Capture:</strong> <em>Click Save → toast appears → toast fades</em>, with URL and header visible.{" "}
              <strong>Outcome:</strong> Verified copy and placement; revealed a race that delayed badge updates by 500ms.
            </p>
          </article>

          <article>
            <h4>2) Animation — Dropdown Transition Jank</h4>
            <p>
              <strong>What happened:</strong> Dropdown should fade in 150ms; it pops instantly in Safari.{" "}
              <strong>Capture:</strong> 60fps clip with DevTools open (Styles → transition), same viewport across browsers.{" "}
              <strong>Outcome:</strong> Missing transition token in Safari-specific stylesheet; fixed and validated cross-engine.
            </p>
          </article>

          <article>
            <h4>3) Intermittent — Session Expires After Login</h4>
            <p>
              <strong>What happened:</strong> After OTP, a modal shows “Session expired.” Sporadic.{" "}
              <strong>Capture:</strong> Two short runs showing <em>before → submit → modal</em> plus OS clock and UI timestamp.{" "}
              <strong>Outcome:</strong> Identified token TTL underflow; increased window and aligned client/server clocks.
            </p>
          </article>

          <article>
            <h4>4) Responsive — Control Overlaps at 414px</h4>
            <p>
              <strong>What happened:</strong> At 414px portrait, “Checkout” overlaps “Total.”{" "}
              <strong>Capture:</strong> Clip toggling 390 ↔ 414 ↔ 430 px in DevTools; labels the failing breakpoint.{" "}
              <strong>Outcome:</strong> Adjusted grid gap tokens; added visual regression at that width.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks (video-specific) */}
      <CourseContent
        colorClass="drawback"
        heading="Drawbacks for Video Evidence"
        headingLevel="h4"
        id="video-drawbacks"
      >
        <section aria-labelledby="video-drawbacks">
          <ul>
            <li><strong>Too long:</strong> Reviewers miss the signal—keep it under 30s per point.</li>
            <li><strong>Missing anchors:</strong> Cropping out URL/env/time kills reproducibility.</li>
            <li><strong>Low legibility:</strong> Tiny UI at 4K or over-compressed text becomes unreadable.</li>
            <li><strong>No input visualization:</strong> Without cursor/touch/keystrokes, intent is unclear.</li>
            <li><strong>Cache/extension noise:</strong> Stale assets or extensions fabricate issues—normalize or disclose them.</li>
            <li><strong>PII leaks:</strong> Notifications/pop-ups expose data—use DND and redact overlays.</li>
            <li><strong>One-off flukes:</strong> Intermittent failures need 2–3 short runs to show pattern.</li>
          </ul>
        </section>
      </CourseContent>

      {/* Checklist (video) */}
      <CourseContent
        colorClass="check-list"
        heading="Quick Capture Checklist for Video Evidence"
        headingLevel="h4"
        id="video-checklist"
      >
        <section aria-labelledby="video-checklist">
          <ul>
            <li>Clip &lt; 30s, 30 fps (60 for jank), 720p/1080p.</li>
            <li>URL + tab title + env/flag visible; add UI time + OS clock if timing matters.</li>
            <li>Cursor/touch and keystroke overlays on.</li>
            <li>Same dataset/viewport/steps across retries or variants.</li>
            <li>Open DevTools when cause isn’t visual (Console/Network/CSS/Headers).</li>
            <li>Mute audio unless it’s the bug; pair clip with one annotated still.</li>
            <li>Redact PII/tokens; use DND; name files descriptively with step/variant suffixes.</li>
          </ul>
        </section>
      </CourseContent>

      {/* Prasna Uttar — Video */}
      <PrsnUttar
        id="qa-video-evidence"
        heading="Video Evidence"
        qaPairs={[
          {
            question: "When do I choose video over screenshots?",
            answer:
              "When timing, motion, or transience is central: toasts, animations, intermittent issues, performance stutter, or gesture flows."
          },
          {
            question: "How short is short enough?",
            answer:
              "Under 30 seconds per point. If you need multiple angles, record multiple concise clips and label them."
          },
          {
            question: "What proves user intent in the clip?",
            answer:
              "Cursor highlights, click ripples, keystroke overlays, and touch indicators on mobile. They remove ambiguity."
          },
          {
            question: "Should I include audio?",
            answer:
              "Only when the sound is the bug (screen reader narration, alert tone, AV sync). Otherwise mute to cut noise and size."
          },
          {
            question: "How do I keep videos reproducible?",
            answer:
              "Lock dataset/viewport/zoom, show URL/env/flag, include timestamps for time-sensitive flows, and normalize cache/extensions."
          },
          {
            question: "Do I still need a screenshot?",
            answer:
              "Yes—attach one annotated still that shows anchors and highlights the key frame for quick scanning."
          }
        ]}
      />
    </>
  );
}

export default memo(VideoEvidence);
