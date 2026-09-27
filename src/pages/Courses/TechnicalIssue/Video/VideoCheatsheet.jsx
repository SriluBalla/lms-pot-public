import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import "@styles/Perm/Print.css";
import { memo } from "react";

function VideoCheatsheet() {
  return (
    <>
      <PrintButton target="#cheat-video" label="🖨 Print Video / GIF Checklist" />

      <article className="pcs-content" id="cheat-video" aria-labelledby="video-cheatsheet">
        {/* Title / Intro */}
        <CourseContent
          colorClass="lite-blue-r"
          heading="🎬 Video Evidence Cheat Sheet"
          headingLevel="h1"
          id="video-cheatsheet"
        >
          <section aria-labelledby="video-cheatsheet">
            <p>
              Use <strong>short, anchored recordings</strong> to show timing, motion, and sequence.
              Link each clip <em>at the exact step</em> it demonstrates, and pair with one
              annotated still for quick scanning.
            </p>

            <Callout type="tip" title="Show, don’t tell 🎯" compact>
              <strong>&lt; 30s per clip.</strong> One flow, one point. Keep URL/env visible; add UI
              timestamp + OS clock if timing matters.
            </Callout>

            <Callout type="info" title="Format picker (Video vs GIF)" compact>
              <strong>GIF</strong> = micro, repeatable UI (2–8s, no audio/timestamps).{" "}
              <strong>Video</strong> = multi-step, timing/race conditions, cross-system, accessibility/audio,
              or when DevTools evidence is needed.
            </Callout>

            <Callout type="warning" title="Handle data safely" compact>
              Redact/blur PII, tokens, internal hosts. Use Do Not Disturb while recording and store files in
              approved locations with correct permissions.
            </Callout>
          </section>
        </CourseContent>

        {/* When to Record */}
        <CourseContent
          heading="When to Record for Video/GIF Evidence"
          headingLevel="h2"
          id="video-when-record"
          colorClass=""
        >
          <ul>
            <li><strong>Ephemeral messages (toasts/alerts):</strong> appear/disappear quickly; capture trigger → message → fade.</li>
            <li><strong>Animated/dynamic issues:</strong> hover states, transitions, loaders, jank/stutter.</li>
            <li><strong>Multi-step workflows:</strong> auth, checkout, multi-form submissions where sequence matters.</li>
            <li><strong>Intermittent/timing bugs:</strong> race conditions, delayed responses, session/token expiry.</li>
            <li><strong>Cross-system behavior:</strong> browser ↔ emulator ↔ API console; show UI with DevTools.</li>
            <li><strong>Responsive breakpoints:</strong> layout shifts at specific widths (e.g., 390/414/768).</li>
            <li><strong>Accessibility/audio:</strong> screen reader narration, focus order, contrast/dark-mode diffs.</li>
          </ul>
        </CourseContent>

        {/* Best Practices */}
        <CourseContent
          colorClass="best-practices"
          heading="Best Practices for Video/GIF Evidence"
          headingLevel="h2"
          id="video-best-practices"
        >
          <ul>
            <li><strong>Pre-roll & post-roll:</strong> record 2–3s before the action and 2–3s after the outcome.</li>
            <li><strong>Keep anchors visible:</strong> URL + tab title, environment/flag; add <strong>UI time + OS clock/time zone</strong> for timing issues.</li>
            <li><strong>Pick the right FPS:</strong> 30 fps default; <strong>60 fps</strong> for animations/jank/flickers.</li>
            <li><strong>Show input:</strong> cursor highlights, touch indicators, and keystroke overlays (if available).</li>
            <li><strong>Lock parity across retries/variants:</strong> same dataset, viewport/zoom, and state.</li>
            <li><strong>Use DevTools when cause isn’t visual:</strong> Console errors; Network status/payload/IDs; CSS Rules/Computed; headers (ETag/cache/security).</li>
            <li><strong>Edit honestly:</strong> trim or 1.5×–2× speed idle waits but overlay a note (e.g., “Waited ~25s (2×)”).</li>
            <li><strong>Quality & length:</strong> 1080p preferred (720p min), 10–30s per clip; convert long GIFs to MP4.</li>
            <li><strong>Pair with a still:</strong> attach one annotated frame showing the key moment and anchors.</li>
            <li><strong>Naming for traceability:</strong> <code>App(Platform/Env):Module-Feature:Result_Step01[_Before|_After|_Speed2x|_60fps].mp4</code></li>
          </ul>

          <Callout type="tip" title="Ephemeral messages (toasts)" compact>
            Record <em>click → toast → fade</em>. Copy the exact message into the ticket and reference the clip’s <strong>mm:ss</strong>.
          </Callout>
        </CourseContent>

        {/* Drawbacks */}
        <CourseContent
          colorClass="drawback"
          heading="Common Pitfalls for Video/GIF Evidence"
          headingLevel="h4"
          id="video-drawbacks"
        >
          <ul>
            <li><strong>Too long:</strong> 5-minute raw captures bury the signal—split into focused clips.</li>
            <li><strong>Missing anchors:</strong> cropping out URL/env/clock breaks reproducibility.</li>
            <li><strong>Low legibility:</strong> 4K downscaled or over-compressed text becomes unreadable.</li>
            <li><strong>No input visualization:</strong> intent unclear without cursor/touch/keystrokes.</li>
            <li><strong>Over-editing:</strong> removing waits without labels undermines trust.</li>
            <li><strong>Cache/extension noise:</strong> stale assets or extensions fabricate diffs—normalize or disclose.</li>
            <li><strong>PII leaks:</strong> notifications/tokens in view—use DND and redact.</li>
            <li><strong>Wrong format:</strong> long/complex GIFs are huge and band colors—use MP4.</li>
            <li><strong>Single run for flaky issues:</strong> intermittent bugs need 2–3 short runs to show a pattern.</li>
          </ul>
        </CourseContent>

        {/* Final Checklist */}
        <CourseContent
          colorClass="check-list"
          heading="✅ Final Checklist for Video/GIF Evidence"
          headingLevel="h4"
          id="video-final-checklist"
        >
          <ul>
            <li><strong>Scope:</strong> GIF 2–8s micro; Video &lt; 30s full flow/timing/cross-system.</li>
            <li><strong>Anchors:</strong> URL + tab title; environment/flag; UI time + OS clock if timing matters.</li>
            <li><strong>Input:</strong> cursor/touch on; keystrokes when helpful.</li>
            <li><strong>Quality:</strong> 1080p (720p min); 30 fps (60 for animation/jank).</li>
            <li><strong>Sequence:</strong> pre-roll and post-roll; show trigger → result → aftermath.</li>
            <li><strong>DevTools:</strong> open Console/Network/CSS/Headers if cause isn’t visual; include request/correlation IDs.</li>
            <li><strong>Editing:</strong> trim/speed with on-screen note; keep a single, clear point per clip.</li>
            <li><strong>Naming:</strong> descriptive, step/variant suffixes (<code>_Step01</code>, <code>_Before</code>, <code>_After</code>, <code>_Speed2x</code>).</li>
            <li><strong>Placement:</strong> put the link next to the exact step; reference clip <strong>mm:ss</strong>.</li>
            <li><strong>Privacy:</strong> redact PII/tokens; DND on; store in approved locations.</li>
          </ul>

          <Callout type="info" title="Naming pattern" compact>
            <code>App(Platform/Env):Module-Feature:Result_StepNN[_Before|_After|_Speed2x|_60fps].mp4</code>
          </Callout>
        </CourseContent>
      </article>
    </>
  );
}

export default memo(VideoCheatsheet);
