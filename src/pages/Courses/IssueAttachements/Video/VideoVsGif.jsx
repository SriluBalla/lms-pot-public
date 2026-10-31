import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function VideoVsGif() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="video-vs-gif-heading"
        heading="Format Selection: Video Evidence vs. Animated GIF"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        imageSrc="images/lms/issue/video/V-Gif.png"
        imageAlt="Comparative analysis of Video versus GIF formats in technical defect reporting"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="The Forensic Trade-Off Between Portability and Fidelity"
        headingLevel="h3"
        id="video-vs-gif-overview"
      >
        <section aria-labelledby="video-vs-gif-overview">
          <p>
            Not every motion defect justifies a multi-second video container, and complex asynchronous
            workflows can never be proven with an animated GIF. Selecting between MP4 video and GIF
            depends on the interaction scope, temporal complexity, and diagnostic depth required.
          </p>

          <p>
            An animated GIF delivers immediate inline visual impact for micro-interactions without
            triggering external media players. However, GIF encoding lacks scrub navigation, discards
            audio channels, limits color palettes to 256 colors, and exhibits severe file size bloat
            over long runtimes. Conversely, MP4 video provides granular temporal scrubbing, high-bitrate
            DevTools legibility, and synchronizes system clock telemetry.
          </p>

          <Callout type="tip">
            <strong>The Scope Boundary Rule:</strong> Reserve <strong>GIF</strong> exclusively for
            isolated, repeatable micro-interactions (2–8 seconds) confined to a single visual component.
            Mandate <strong>MP4 Video</strong> for multi-step sequences, asynchronous timing delays,
            network race conditions, and cross-system audits.
          </Callout>
        </section>
      </CourseContent>

      {/* 3. Structural Format Comparison Table */}
      <CourseContent
        colorClass="course-color"
        heading="Technical Comparison: MP4 Video vs. Animated GIF"
        headingLevel="h3"
        id="video-vs-gif-matrix"
      >
        <section aria-labelledby="video-vs-gif-matrix">
          <Table
            heading="Format Trade-Off Evaluation Matrix"
            id="table-video-vs-gif"
            colorClass="green"
            headers={["Technical Dimension", "Animated GIF", "MP4 Video (H.264)", "Operational Impact"]}
            accessors={["dimension", "gif", "mp4", "impact"]}
            rows={[
              {
                dimension: "Target Duration",
                gif: "2–8 seconds (Micro-loop)",
                mp4: "10–30 seconds (Standard flow)",
                impact: "GIFs exceeding 8 seconds cause extreme file bloat and degrade ticket render performance.",
              },
              {
                dimension: "Color & Text Fidelity",
                gif: "Indexed 8-bit (256 colors)",
                mp4: "Full 24-bit TrueColor",
                impact: "GIF palette quantization blurs small console text, network headers, and fine CSS borders.",
              },
              {
                dimension: "Playback Controls",
                gif: "Passive continuous loop",
                mp4: "Deterministic timeline scrubbing",
                impact: "Reviewers cannot pause or frame-scrub a GIF to inspect exact failure moments.",
              },
              {
                dimension: "Audio Support",
                gif: "None (Silent format)",
                mp4: "Synchronized AAC audio",
                impact: "Audio is vital when documenting screen-reader narration, tone alerts, or AV lag.",
              },
              {
                dimension: "Compression Efficiency",
                gif: "Frame-by-frame bitmap stack",
                mp4: "Temporal inter-frame H.264",
                impact: "A 15-second GIF can exceed 40MB; the equivalent MP4 encodes under 4MB.",
              },
              {
                dimension: "Environmental Anchors",
                gif: "Requires overlaid static text",
                mp4: "Full chrome (URL, time, flags)",
                impact: "GIFs cropped to component bounds omit backend trace anchors.",
              },
            ]}
          />
        </section>
      </CourseContent>

      {/* 4. Operational Best Practices */}
      <CourseContent
        colorClass="green"
        heading="Best Practices for Format Deployment"
        headingLevel="h3"
        id="video-vs-gif-best-practices"
      >
        <section aria-labelledby="video-vs-gif-best-practices">
          <ul>
            <li>
              <strong>Match Container to Interaction Scope:</strong> Deploy 2–8 second looping GIFs
              exclusively for localized visual regressions (e.g., button hover flutter, icon alignment
              shifts). Use MP4 for multi-step flows, race conditions, or authentication sequences.
            </li>
            <li>
              <strong>Loop Boundaries Without Noise:</strong> Crop GIF timelines tightly to the defect
              cycle. Extraneous pre-roll or idle frames confuse playback loops and obscure the failure
              symptom.
            </li>
            <li>
              <strong>Preserve Contextual Framing:</strong> When cropping a GIF to a single element,
              include an explicit label identifying the parent view and component locator to prevent
              unanchored floating-box ambiguity.
            </li>
            <li>
              <strong>Enforce File Size Constraints:</strong> If an animated GIF exceeds 8MB during
              export, transcode the clip to MP4 immediately. Bloated GIF files stall Jira, GitHub,
              and Slack render threads.
            </li>
            <li>
              <strong>Comparative Fix Verification:</strong> When validating visual micro-fixes, pair
              two synchronized GIFs (failing vs. passing build). For workflows involving state persistence
              or API contracts, comparative verification mandates MP4 with DevTools docked.
            </li>
          </ul>

          <Callout type="warning">
            Never attempt to record DevTools panels or terminal logs as animated GIFs. Color palette
            dithering turns line numbers, stack traces, and HTTP status codes into unreadable artifact
            noise.
          </Callout>
        </section>
      </CourseContent>

      {/* 5. Concrete Forensic Case Studies */}
      <CourseContent
        colorClass="examples"
        heading="Forensic Realities: Format Selection in Action"
        headingLevel="h3"
        id="video-vs-gif-examples"
      >
        <section aria-labelledby="video-vs-gif-examples">
          <article>
            <h4>1. Navigation Link Hover Flutter (GIF Deployment)</h4>
            <p>
              <strong>Observable Incident:</strong> Header navigation links oscillate rapidly between
              two colors upon mouse-over.
              <br />
              <strong>Selected Format:</strong> A 3-second looping GIF cropped directly around the navigation
              tab with cursor ripple tracking enabled.
              <br />
              <strong>Resolution:</strong> The frontend engineer identified a conflicting CSS transition
              token instantly from the ticket card preview without downloading or opening external media tools.
            </p>
          </article>

          <article>
            <h4>2. Gateway Timeout on Checkout Submission (MP4 Deployment)</h4>
            <p>
              <strong>Observable Incident:</strong> Checkout button displays a spinner for 25 seconds
              before resetting without an error modal.
              <br />
              <strong>Selected Format:</strong> A 28-second MP4 video recording at 1080p, docking the UI
              alongside the DevTools Network tab. The idle wait was accelerated 2&times; with an on-screen
              label (<em>&quot;Waited 25s at 2&times;&quot;</em>).
              <br />
              <strong>Resolution:</strong> Backend logs matched the <code>HTTP 504</code> gateway trace via
              the system clock and request correlation ID shown in the video header.
            </p>
          </article>

          <article>
            <h4>3. Screen Reader Focus Announcement Sequence (MP4 Deployment)</h4>
            <p>
              <strong>Observable Incident:</strong> Form validation alerts are not announced to assistive
              technology users upon submission failure.
              <br />
              <strong>Selected Format:</strong> A 12-second MP4 with unmuted system audio documenting the
              screen reader vocalization timing alongside keyboard Tab navigation indicators.
              <br />
              <strong>Resolution:</strong> Accessibility engineers identified an unassigned <code>aria-live</code>
              attribute on the notification container.
            </p>
          </article>

          <article>
            <h4>4. Sub-Pixel Icon Misalignment on Input Focus (GIF Deployment)</h4>
            <p>
              <strong>Observable Incident:</strong> Search field magnifying glass icon shifts 1px vertically
              when the input receives active focus.
              <br />
              <strong>Selected Format:</strong> A 2-second looped GIF zoomed to the search input container,
              toggling between blur and focus states.
              <br />
              <strong>Resolution:</strong> Corrected box-sizing rules on the focused border style token.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* 6. Common Anti-Patterns & Pitfalls */}
      <CourseContent
        colorClass="drawback"
        heading="Common Format Selection Anti-Patterns"
        headingLevel="h4"
        id="video-vs-gif-drawbacks"
      >
        <section aria-labelledby="video-vs-gif-drawbacks">
          <ul>
            <li>
              <strong>Multi-Step GIF Bloat:</strong> Recording an entire checkout or login sequence into an
              animated GIF creates a massive 50MB+ file that cannot be paused, reversed, or scrubbed.
            </li>
            <li>
              <strong>Unanchored Floating Crops:</strong> Cropping a GIF down to a lone button strips the
              parent page context, URL, and environment tier, leaving reviewers unable to locate the component.
            </li>
            <li>
              <strong>Muted Video for Auditory Bugs:</strong> Submitting silent video recordings for defects
              concerning screen reader aria alerts, system audio sync, or acoustic cues.
            </li>
            <li>
              <strong>Overuse of Video for Micro-Nits:</strong> Forcing developers to open video players and
              sit through pre-roll slates for a 1-pixel static CSS misalignment that a 2-second GIF demonstrates instantly.
            </li>
            <li>
              <strong>Color Palette Bleed on Technical Data:</strong> Using GIFs to document DevTools network
              payloads, resulting in color compression artifacts that render hex codes and response tokens unreadable.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 7. Execution Verification Checklist */}
      <CourseContent
        colorClass="green"
        heading="Checklist for Video vs. GIF Format Selection"
        headingLevel="h4"
        id="video-vs-gif-checklist"
      >
        <section aria-labelledby="video-vs-gif-checklist">
          <ul>
            <li>Interaction evaluated: single visual element (GIF) vs. multi-step system workflow (MP4).</li>
            <li>Duration verified: &lt; 8 seconds for GIF; &lt; 30 seconds for MP4.</li>
            <li>File size controlled: GIFs constrained below 8MB; MP4 encoded via H.264.</li>
            <li>Timeline scrubbing requirement assessed: MP4 deployed if frame-by-frame review is necessary.</li>
            <li>DevTools and text legibility checked: MP4 mandated if console or network panels are visible.</li>
            <li>Audio track enabled exclusively when auditory or accessibility narration is being validated.</li>
            <li>Environmental anchors or contextual locator labels retained in the frame.</li>
            <li>Canonical filename schema applied: <code>App_Module_Feature_Symptom_StepNN.[gif|mp4]</code>.</li>
          </ul>
        </section>
      </CourseContent>

      {/* 8. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-video-vs-gif"
        heading="Video vs. GIF Format Selection"
        qaPairs={[
          {
            question: "Why should an animated GIF never be used to report API or network payload failures?",
            answer:
              "GIF files use an indexed 256-color palette that dithers sharp text, blurring JSON attributes, status codes, and stack traces. Furthermore, GIFs lack playback timeline scrub controls, preventing developers from pausing on exact network transaction frames."
          },
          {
            question: "When is an animated GIF preferred over an MP4 video clip?",
            answer:
              "GIF is superior for brief, isolated UI micro-interactions lasting under 8 seconds—such as button hover flickers, spinner stutter, or focus shifts. GIFs embed directly into ticket views and loop continuously without requiring reviewers to launch a video player."
          },
          {
            question: "How should long wait states or delayed responses be captured when choosing a format?",
            answer:
              "Delays and wait states mandate MP4 video. The idle period can be accelerated (1.5x–2x) with an on-screen duration label while the system clock confirms elapsed time. A GIF cannot represent temporal acceleration accurately without destroying timeline credibility."
          },
          {
            question: "Is it ever acceptable to attach both an MP4 video and an animated GIF to the same defect ticket?",
            answer:
              "Yes. A 3-second looping GIF can be embedded directly in the ticket description to provide an immediate thumbnail signal for triage, while an anchored 20-second MP4 video containing DevTools and system clocks is attached to provide full forensic depth."
          },
          {
            question: "What steps should be taken if an exported GIF file exceeds acceptable upload limits?",
            answer:
              "Convert the asset to an MP4 encoded with H.264. MP4 uses temporal compression that records only changing pixels between frames, reducing the file size by 80% to 90% while dramatically improving text and border resolution."
          }
        ]}
      />
    </>
  );
}

export default memo(VideoVsGif);