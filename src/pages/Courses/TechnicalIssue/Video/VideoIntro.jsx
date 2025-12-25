import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

function VideoIntro() {
  return (
    <>
      {/* Intro */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/video/ScreenRecord.png`}
        imageAlt="Screen recording moments for intermittent and animated issues"
        heading="Videos as Evidence"
        headingLevel="h1"
        id="videos-intro"
      >
        <section aria-labelledby="videos-intro">
          <p>
            <strong>Videos</strong> are the most effective form of evidence when
            issues involve motion, timing, or complex interactions. Where
            screenshots provide a static snapshot, a recording captures
            transitions, sequences, and delays that text or stills can’t fully
            express.
          </p>
          <p>
            Used properly, videos <strong>bridge the gap</strong> between
            reporter and reviewer: they let teams{" "}
            <strong>see the issue unfold in real time</strong>
            without interpretation or guesswork. Always keep{" "}
            <strong>URL + tab title</strong>, environment/flag, and—when timing
            matters—<strong>UI timestamp + OS clock/time zone</strong> in frame.
          </p>
        </section>
      </CourseContent>

      {/* When to Record */}
      <CourseContent
        colorClass="course-color"
        heading="When to Record"
        id="when-record"
      >
        <section aria-labelledby="when-record">
          <p>
            Record a video when the defect cannot be fully understood from a
            single screenshot. Common scenarios include:
          </p>
          <ul>
            <li>
              <strong>Ephemeral messages (toasts/alerts):</strong> appear and
              disappear quickly; screenshots miss timing and placement.
            </li>
            <li>
              <strong>Animated or dynamic issues:</strong> dropdowns that
              freeze, loaders that loop, transitions that fail halfway.
            </li>
            <li>
              <strong>Multi-step workflows:</strong> checkout processes,
              multi-form submissions, login/MFA flows where sequence matters.
            </li>
            <li>
              <strong>Intermittent or timing-dependent problems:</strong> race
              conditions, delays, or brief error states.
            </li>
            <li>
              <strong>Transient UI elements:</strong> tooltips, popovers, or
              menus that appear only during hover/focus.
            </li>
            <li>
              <strong>Gesture/focus flows:</strong> touch targets, keyboard tab
              order, or screen-reader narration timing.
            </li>
            <li>
              <strong>Cross-system behavior:</strong> browser ↔ emulator ↔ API
              console interactions that need to be seen together.
            </li>
          </ul>

          <Callout type="note" title="Quick rule of thumb">
            If timing, sequence, or motion matters—record a video.
          </Callout>

          <Callout
            type="tip"
            title="Pro Tips"
            compact
            listItems={[
              "🎯 Keep clips under 30s—one flow, one point.",
              "🧭 Keep URL/env visible; add UI time + OS clock if timing matters.",
              "🖱️ Turn on cursor/touch and keystroke overlays to show intent.",
              "🔈 Mute audio unless the sound is the bug (SR narration, alerts).",
              "🔗 Link the clip near the exact ticket step it demonstrates.",
            ]}
          />
        </section>
      </CourseContent>

      {/* Best Practices */}
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices for Video Evidence"
        headingLevel="h2"
        id="video-best-practices"
      >
        <section aria-labelledby="video-best-practices">
          <ul>
            <li>
              <strong>Short & sharp:</strong> capture{" "}
              <strong>trigger → result → aftermath</strong>.
            </li>
            <li>
              <strong>Lock parity:</strong> same dataset, viewport/zoom, and
              state across retries or A/B variants.
            </li>
            <li>
              <strong>Show input:</strong> enable cursor highlights, click
              ripples, touch indicators, and (where available) keystroke
              overlays.
            </li>
            <li>
              <strong>DevTools when cause isn’t visual:</strong> Console errors;
              Network status/payload/IDs; CSS Rules/Computed; headers/ETag;
              Security/CSP.
            </li>
            <li>
              <strong>Privacy first:</strong> staging account; redact
              PII/tokens; enable Do Not Disturb to avoid pop-ups.
            </li>
            <li>
              <strong>Pair with a still:</strong> attach one annotated frame so
              reviewers can scan quickly in the ticket.
            </li>
          </ul>

          <Callout type="warning" title="Don’t crop anchors" compact>
            If secrets appear, <strong>redact</strong> them—don’t crop away the
            URL/env/clock you need to prove context.
          </Callout>
        </section>
      </CourseContent>

      {/* Recording Settings — Quick Guide */}
      <HeroTable
        heading="Recording Settings — Quick Guide"
        id="video-settings"
        colorClass="check-list"
        headers={["Setting", "Recommended", "Why / Notes"]}
        accessors={["p", "r", "n"]}
        rows={[
          {
            p: "Duration",
            r: "< 30s (one flow)",
            n: "Faster to review, share, and embed in tickets",
          },
          {
            p: "Resolution",
            r: "1280×720 or 1920×1080",
            n: "Text legible; file size reasonable",
          },
          {
            p: "Frame rate",
            r: "30 fps (60 for jank/animation)",
            n: "Captures stutter and timing accurately",
          },
          {
            p: "Cursor/Touch",
            r: "On (click ripple/touch dots)",
            n: "Shows user intent and focus",
          },
          {
            p: "Keystrokes",
            r: "On (if available)",
            n: "Proves input (e.g., Tab order, shortcuts)",
          },
          {
            p: "Audio",
            r: "Off (unless needed)",
            n: "Use for SR narration, audio cues, or AV sync bugs",
          },
          {
            p: "Format",
            r: "MP4 (H.264); alt WebM",
            n: "Broad compatibility across tools",
          },
          {
            p: "DevTools",
            r: "Open when cause isn’t visual",
            n: "Console/Network/CSS/Headers/ETag/Security",
          },
          {
            p: "Time anchors",
            r: "UI time + OS clock/time zone",
            n: "Correlates with logs/cron/TTL",
          },
        ]}
      />

      {/* Illustrative Example (kept from original) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/video/V-Time.png`}
        imageAlt="Recording shows exact sequence and timing of user actions"
        colorClass="examples"
        heading="Illustrative Example"
        headingLevel="h2"
        id="video-example"
      >
        <section aria-labelledby="video-example">
          <p>
            Suppose an animation freezes halfway through a page transition. A
            screenshot won’t show the sequence, but a <strong>video</strong>:
          </p>
          <ul>
            <li>captures the moment the animation begins,</li>
            <li>shows exactly where it fails,</li>
            <li>
              and provides the <strong>timing context</strong> (e.g., how long
              it stalled).
            </li>
          </ul>
          <p>
            The reviewer now knows not just <strong>what</strong> failed, but{" "}
            <strong>when</strong>, <strong>how often</strong>, and
            <strong> under what sequence</strong> of actions.
          </p>
        </section>
      </CourseContent>

      {/* Examples (mini case studies) */}
      <CourseContent
        colorClass="examples"
        heading="Examples for Video Evidence"
        headingLevel="h3"
        id="video-examples"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/video/V-Example.png`}
        imageAlt="Video examples: toasts, animations, intermittent bugs"
      >
        <section aria-labelledby="video-examples">
          <article>
            <h4>1) Toast disappears &lt;2s after Save</h4>
            <p>
              <strong>Capture:</strong> click Save → toast appears → toast
              fades, with URL and header visible. <strong>Outcome:</strong>{" "}
              Verified copy/placement; fixed delayed badge update due to race
              condition.
            </p>
          </article>
          <article>
            <h4>2) Dropdown transition missing in Safari</h4>
            <p>
              <strong>Capture:</strong> 60fps clip + DevTools Styles (transition
              tokens), same viewport across browsers. <strong>Outcome:</strong>{" "}
              Added missing token in Safari-specific stylesheet; validated
              cross-engine.
            </p>
          </article>
          <article>
            <h4>3) Responsive overlap at 414px</h4>
            <p>
              <strong>Capture:</strong> Clip toggling 390 ↔ 414 ↔ 430 px in
              DevTools; labels failing breakpoint. <strong>Outcome:</strong>{" "}
              Adjusted grid gap tokens; added visual regression at 414px.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks */}
      <CourseContent
        colorClass="drawback"
        heading="Drawbacks for Video Evidence"
        headingLevel="h4"
        id="video-drawbacks"
      >
        <section aria-labelledby="video-drawbacks">
          <ul>
            <li>
              <strong>Too long:</strong> reviewers miss the signal—keep it under
              30s per point.
            </li>
            <li>
              <strong>Missing anchors:</strong> cropping out URL/env/time kills
              reproducibility.
            </li>
            <li>
              <strong>Low legibility:</strong> tiny UI at 4K or over-compressed
              text becomes unreadable.
            </li>
            <li>
              <strong>No input visualization:</strong> without
              cursor/touch/keystrokes, intent is unclear.
            </li>
            <li>
              <strong>Cache/extension noise:</strong> stale assets or extensions
              fabricate issues—normalize or disclose them.
            </li>
            <li>
              <strong>PII leaks:</strong> notifications/pop-ups expose data—use
              DND and redact overlays.
            </li>
            <li>
              <strong>One-off flukes:</strong> intermittent failures need 2–3
              short runs to show pattern.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Quick Capture Checklist */}
      <CourseContent
        colorClass="check-list"
        heading="Quick Capture Checklist for Video Evidence"
        headingLevel="h4"
        id="video-checklist"
      >
        <section aria-labelledby="video-checklist">
          <ul>
            <li>&lt; 30s, 30 fps (60 for jank), 720p/1080p.</li>
            <li>
              URL + tab title + env/flag visible; add UI time + OS clock if
              timing matters.
            </li>
            <li>Cursor/touch and keystroke overlays on.</li>
            <li>Same dataset/viewport/steps across retries or variants.</li>
            <li>
              Open DevTools when cause isn’t visual
              (Console/Network/CSS/Headers/ETag/Security).
            </li>
            <li>
              Mute audio unless it’s the bug; pair clip with one annotated
              still.
            </li>
            <li>
              Redact PII/tokens; DND on; descriptive filename + step/variant
              suffixes.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Q&A */}
      <PrsnUttar
        id="qa-video-evidence"
        heading="Video Evidence"
        qaPairs={[
          {
            question: "When do I choose video over screenshots?",
            answer:
              "When timing, motion, or transience is central: toasts, animations, intermittent issues, performance stutter, or gesture flows.",
          },
          {
            question: "How short is short enough?",
            answer:
              "Under 30 seconds per point. If you need multiple angles, record multiple concise clips and label them clearly.",
          },
          {
            question: "What proves user intent in the clip?",
            answer:
              "Cursor highlights, click ripples, keystroke overlays, and touch indicators on mobile. They remove ambiguity.",
          },
          {
            question: "Should I include audio?",
            answer:
              "Only when the sound is the bug (screen reader narration, alert tone, AV sync). Otherwise keep it mute to cut noise and size.",
          },
          {
            question: "How do I keep videos reproducible?",
            answer:
              "Lock dataset/viewport/zoom, show URL/env/flag, include timestamps for time-sensitive flows, and normalize cache/extensions.",
          },
          {
            question: "Do I still need a screenshot?",
            answer:
              "Yes—attach one annotated still that shows anchors and highlights the key frame for quick scanning in the ticket.",
          },
        ]}
      />
    </>
  );
}

export default memo(VideoIntro);
