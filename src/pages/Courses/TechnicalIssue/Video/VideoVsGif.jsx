import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function VideoVsGif() {
  return (
    <>
      <hr />

      {/* Intro (h1, image mandatory, course-color) */}
      <CourseContent
        imageSrc={`images/lms/issue/video/V-Gif.png`}
        imageAlt="Video vs GIF usage in defect reporting"
        imagePosition="right"
        heading="🎬 Video vs GIF — When to Use Each"
        headingLevel="h1"
        id="video-vs-gif"
      >
        <section aria-labelledby="video-vs-gif">
          <p>
            Not every scenario needs a full video. Sometimes a short, looping{" "}
            <strong>GIF</strong> communicates the defect faster. Choose the
            format that best fits the{" "}
            <strong>length, complexity, and purpose</strong> of the evidence.
          </p>

          {/* Why it matters (h3) */}
          <h3 id="video-vs-gif-why">Why it matters</h3>
          <ul>
            <li>
              <strong>Speed to signal:</strong> Tiny GIFs spotlight
              micro-defects; videos carry full narratives with anchors and
              timestamps.
            </li>
            <li>
              <strong>Reproducibility:</strong> Videos preserve{" "}
              <em>when/where/how</em>
              with URL/env/time; GIFs are great for repeatable, single-element
              issues.
            </li>
            <li>
              <strong>Fidelity:</strong> Video supports audio, high fps, and
              rich color; GIFs trade fidelity for portability.
            </li>
            <li>
              <strong>Review friction:</strong> GIFs inline in tickets/Slack;
              videos open players, but are better for long flows.
            </li>
            <li>
              <strong>Storage & bandwidth:</strong> Long GIFs explode in size;
              videos compress better and stay legible.
            </li>
          </ul>

          <Callout type="tip" title="Rule of thumb" compact>
            <strong>GIF</strong> = micro issue (one element/action, a few
            seconds). <strong>Video</strong> = multi-step, timing/sequence,
            cross-system, or audio.
          </Callout>
        </section>
      </CourseContent>

      {/* Best Practices (h2) */}
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices for Video vs GIF Evidence"
        headingLevel="h2"
        id="video-vs-gif-best-practices"
      >
        <section aria-labelledby="video-vs-gif-best-practices">
          <ul>
            <li>
              <strong>Pick by scope:</strong> Use <strong>GIF</strong> for 2–8s,
              single-interaction UI defects (hover, misaligned button, tiny
              animation). Use <strong>video</strong> for multi-step flows,
              delays, or anything needing timestamps or audio.
            </li>
            <li>
              <strong>Keep anchors:</strong> For videos, keep{" "}
              <strong>URL + tab title</strong>, environment/flag, and (if timing
              matters) <strong>UI timestamp + OS clock</strong> in frame. For
              GIFs, include a brief label (“Hover glitch on CTA”).
            </li>
            <li>
              <strong>Mind quality vs size:</strong> Long GIFs bloat and band
              colors. Prefer MP4 (H.264) for anything &gt; 8–10s or needing
              30/60 fps.
            </li>
            <li>
              <strong>Loop with intent:</strong> Trim GIFs so the loop lands
              exactly on the defect. Avoid distracting pre/post frames.
            </li>
            <li>
              <strong>Show input:</strong> Cursor/touch indicators help both
              formats; videos can also show keystrokes for repro clarity.
            </li>
            <li>
              <strong>Fix validation:</strong> Use <em>two short videos</em>{" "}
              (Before/After) with identical steps/data. A GIF pair is fine for
              purely visual micro-tweaks.
            </li>
            <li>
              <strong>Accessibility:</strong> If screen-reader narration or
              audio cues matter, pick video and keep audio on.
            </li>
          </ul>

          <Callout type="info" title="Format tip" compact>
            Prefer <strong>.mp4</strong> for shareability. If you recorded a GIF
            that’s too large, convert it to MP4 before attaching.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples (h3) — mini case studies */}
      <CourseContent
        colorClass="examples"
        heading="Examples for Video vs GIF Evidence"
        headingLevel="h3"
        id="video-vs-gif-examples"
      >
        <section aria-labelledby="video-vs-gif-examples">
          <article>
            <h4>1) Hover underline flickers (GIF)</h4>
            <p>
              <strong>What happened:</strong> Link underline flickers on hover.{" "}
              <strong>What was captured:</strong> 3-second looped GIF showing
              hover → flicker, cropped to the component.{" "}
              <strong>Outcome:</strong> CSS transition conflict found; token
              fixed without opening a video player.
            </p>
          </article>
          <article>
            <h4>2) Save toast disappears &lt;2s (Video)</h4>
            <p>
              <strong>What happened:</strong> Post-save toast vanishes too fast.{" "}
              <strong>What was captured:</strong> 12-second MP4 with{" "}
              <em>click → toast → fade</em>, URL/env visible, OS clock in frame.{" "}
              <strong>Outcome:</strong> Copy/placement verified, duration
              increased to 4s; race condition removed.
            </p>
          </article>
          <article>
            <h4>3) Cross-system retry loop (Video)</h4>
            <p>
              <strong>What happened:</strong> Checkout retries against API
              intermittently. <strong>What was captured:</strong> 25-second MP4
              showing UI + DevTools Network panel with 500s and request IDs.{" "}
              <strong>Outcome:</strong> Backend traced immediately; fix shipped.
            </p>
          </article>
          <article>
            <h4>4) Icon jumps 1px on focus (GIF)</h4>
            <p>
              <strong>What happened:</strong> Focus state nudges an icon.{" "}
              <strong>What was captured:</strong> 2-second GIF toggling focus,
              zoomed on the icon.
              <strong>Outcome:</strong> Token mismatch corrected; visual test
              added.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks (h4) */}
      <CourseContent
        colorClass="drawback"
        heading="Drawbacks for Video vs GIF Evidence"
        headingLevel="h4"
        id="video-vs-gif-drawbacks"
      >
        <section aria-labelledby="video-vs-gif-drawbacks">
          <ul>
            <li>
              <strong>GIF limitations:</strong> no audio, poor color depth, no
              timestamps, and large files when &gt; 8–10s.
            </li>
            <li>
              <strong>Video friction:</strong> requires a player; can hide
              context if anchors aren’t visible.
            </li>
            <li>
              <strong>Autoplay variability:</strong> Some tools block autoplay;
              ensure the first frame is informative.
            </li>
            <li>
              <strong>Overuse of GIF:</strong> Long/complex GIFs become
              unreadable and heavyweight—use MP4 instead.
            </li>
            <li>
              <strong>Overuse of Video:</strong> For tiny UI nits, videos slow
              review; a 2–4s GIF is faster to scan.
            </li>
            <li>
              <strong>Privacy risk:</strong> Both formats can leak PII; redact
              and use DND.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Checklist (h4) */}
      <CourseContent
        colorClass="check-list"
        heading="Quick Capture Checklist for Video vs GIF Evidence"
        headingLevel="h4"
        id="video-vs-gif-checklist"
      >
        <section aria-labelledby="video-vs-gif-checklist">
          <ul>
            <li>
              <strong>Scope:</strong> Micro/loopable (GIF) vs
              multi-step/timing/audio (Video).
            </li>
            <li>
              <strong>Duration:</strong> GIF 2–8s; Video &lt; 30s per point.
            </li>
            <li>
              <strong>Anchors:</strong> Videos keep URL/env (and time if
              relevant); GIFs include a brief label.
            </li>
            <li>
              <strong>Input:</strong> Show cursor/touch; keystrokes for videos
              when helpful.
            </li>
            <li>
              <strong>Quality:</strong> Prefer MP4 (H.264) for anything long or
              detailed; avoid bloated GIFs.
            </li>
            <li>
              <strong>Privacy:</strong> Redact PII/tokens; use Do Not Disturb.
            </li>
            <li>
              <strong>Naming:</strong> Descriptive filenames with step/variant
              suffixes (e.g., <code>_Before</code>, <code>_After</code>).
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Prasna Uttar — Q&A */}
      <PrsnUttar
        id="qa-video-vs-gif"
        heading="Video vs GIF"
        qaPairs={[
          {
            question: "When is a GIF better than a short video?",
            answer:
              "When the defect is a single, repeatable interaction (2–8s) and no audio/timestamps are required. GIFs embed inline and loop the signal.",
          },
          {
            question: "When is a video mandatory?",
            answer:
              "Multi-step flows, timing/race conditions, performance/jank, cross-system behavior, or when audio/screen-reader context matters.",
          },
          {
            question: "How do I keep GIFs small and clear?",
            answer:
              "Trim tightly around the defect, reduce dimensions to the component, and keep loops under ~8s. Convert long GIFs to MP4.",
          },
          {
            question: "What anchors should a video show?",
            answer:
              "URL + tab title, environment/flag, and—if timing matters—UI timestamp + OS clock/time zone. Consider DevTools when cause isn’t visual.",
          },
          {
            question: "Can I include both formats?",
            answer:
              "Yes. Attach a short GIF for at-a-glance signal and a 10–20s MP4 with anchors and DevTools for root-cause clarity.",
          },
        ]}
      />
    </>
  );
}

export default memo(VideoVsGif);
