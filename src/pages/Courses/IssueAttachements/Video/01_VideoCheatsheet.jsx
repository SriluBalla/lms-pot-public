import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import "@styles/Perm/Print.css";
import { memo } from "react";

function VideoCheatsheet() {
  return (
    <>
      {/* 1. Scoped Print Button targeting the isolated container */}
      <PrintButton
        target="#cheat-video"
        label="🖨 Print Video Evidence Reference Sheet"
      />

      <article
        className="pcs-content"
        id="cheat-video"
        aria-labelledby="video-cheatsheet-heading"
      >
        {/* 2. Module Anchor Heading */}
        <Heading
          id="video-cheatsheet-heading"
          heading="Video & Motion Evidence Reference Sheet"
          headingLevel="h2"
        />

        {/* 3. Core Forensic Doctrine */}
        <CourseContent
          colorClass="lite-blue-r"
          heading="The Forensic Standard for Motion Evidence"
          headingLevel="h3"
          id="video-doctrine"
        >
          <section aria-labelledby="video-doctrine">
            <p>
              Video recordings provide the empirical ground truth when software defects involve
              temporal dynamics, race conditions, transition stalls, or complex multi-step
              interactions that static screenshots cannot prove. Motion captures preserve the
              complete deterministic sequence: <em>baseline state &rarr; triggering action &rarr; systemic failure</em>.
            </p>

            <Callout type="tip">
              <strong>The 30-Second Standard:</strong> Limit captures to under 30 seconds per clip.
              Each recording must document exactly one interaction flow, retain visible environmental
              anchors (URL bar, tab title, build hash, and system clock), and include a 2–3 second
              pre-roll and post-roll buffer.
            </Callout>
          </section>
        </CourseContent>

        {/* 4. Format Selection Matrix: Video vs. GIF */}
        <CourseContent
          colorClass="course-color"
          heading="Format Decision Matrix: MP4 Video vs. Animated GIF"
          headingLevel="h3"
          id="video-format-matrix"
        >
          <section aria-labelledby="video-format-matrix">
            <Table
              id="table-video-vs-gif"
              colorClass="green"
              headers={["Technical Dimension", "Animated GIF", "MP4 Video (H.264)", "Operational Impact"]}
              accessors={["dimension", "gif", "mp4", "impact"]}
              rows={[
                {
                  dimension: "Target Scope",
                  gif: "Micro-interactions (single element)",
                  mp4: "Multi-step workflows, API stalls, full flows",
                  impact: "GIFs embed inline for quick card reviews; MP4 supports full-stack diagnosis.",
                },
                {
                  dimension: "Runtime Duration",
                  gif: "2–8 seconds (continuous loop)",
                  mp4: "10–30 seconds (bounded clip)",
                  impact: "GIFs exceeding 8 seconds cause file bloat and crash ticketing render threads.",
                },
                {
                  dimension: "Timeline Controls",
                  gif: "Passive loop (no scrub/pause)",
                  mp4: "Deterministic frame-by-frame scrubbing",
                  impact: "Reviewers must pause on exact frames to inspect headers and transient errors.",
                },
                {
                  dimension: "Color & Text Depth",
                  gif: "Indexed 8-bit (256 colors)",
                  mp4: "Full 24-bit TrueColor (lossless clarity)",
                  impact: "GIF dithering blurs code lines, DevTools headers, and fine borders into noise.",
                },
                {
                  dimension: "Audio Support",
                  gif: "None (strictly silent)",
                  mp4: "Synchronized AAC audio track",
                  impact: "Audio is mandatory for screen-reader accessibility and AV synchronization audits.",
                },
                {
                  dimension: "Size & Compression",
                  gif: "Stacked bitmaps (uncompressed bloat)",
                  mp4: "H.264 temporal inter-frame compression",
                  impact: "A 10-second GIF can exceed 30MB; the equivalent MP4 encodes cleanly under 3MB.",
                },
              ]}
            />
          </section>
        </CourseContent>

        {/* 5. Recording Technical Specifications */}
        <CourseContent
          colorClass="green"
          heading="Technical Specifications & Hardware Settings"
          headingLevel="h3"
          id="video-specifications"
        >
          <section aria-labelledby="video-specifications">
            <Table
              id="table-video-specs"
              colorClass="course-color"
              headers={["Parameter", "Standard Specification", "Diagnostic Requirement"]}
              accessors={["parameter", "specification", "requirement"]}
              rows={[
                {
                  parameter: "Duration",
                  specification: "< 30 seconds per clip",
                  requirement: "Eliminates dead time; keeps focus on a single failure path.",
                },
                {
                  parameter: "Resolution",
                  specification: "1920×1080 (1080p) or 1280×720 (720p)",
                  requirement: "Guarantees sharp text legibility for DevTools, URLs, and status codes.",
                },
                {
                  parameter: "Frame Rate",
                  specification: "30 fps standard (60 fps for motion/jank)",
                  requirement: "60 fps is mandatory to catch sub-second flickers, reflows, and flutter.",
                },
                {
                  parameter: "Input Feedback",
                  specification: "Cursor ripples, touch dots, keystrokes",
                  requirement: "Proves user intent and exact frame timestamp when input occurred.",
                },
                {
                  parameter: "Audio Track",
                  specification: "Muted by default",
                  requirement: "Enabled exclusively for screen reader narration or acoustic bugs.",
                },
                {
                  parameter: "DevTools Docking",
                  specification: "Docked side-by-side with UI",
                  requirement: "Synchronously displays Console, Network payloads, or CSS computed rules.",
                },
                {
                  parameter: "Anchors in Frame",
                  specification: "Full URL, tab title, OS system clock",
                  requirement: "Correlates client interactions with backend distributed trace logs and cron tasks.",
                },
              ]}
            />
          </section>
        </CourseContent>

        {/* 6. Standardized File Naming Grammar */}
        <CourseContent
          colorClass="green"
          heading="Canonical File Naming Syntax"
          headingLevel="h3"
          id="video-naming-syntax"
        >
          <section aria-labelledby="video-naming-syntax">
            <p>
              Video filenames must serve as indexed forensic records, communicating the system
              surface, execution environment, and failure mode before media playback begins.
            </p>

            <Callout type="info">
              <strong>The Universal Video Pattern:</strong>
              <br />
              <code>App(Platform-OS/Env):Module-Feature:SymptomVerb_StepNN[_Modifier].mp4</code>
            </Callout>

            <Table
              id="table-naming-tokens"
              colorClass="lite-blue"
              headers={["Segment", "Syntax Pattern", "Example Token", "Operational Function"]}
              accessors={["segment", "syntax", "example", "function"]}
              rows={[
                {
                  segment: "App & Runtime",
                  syntax: "App(Platform-OS/Env)",
                  example: "Retail(Web-Chrome128/QA)",
                  function: "Defines the application codebase, browser engine, and deployment tier.",
                },
                {
                  segment: "Subsystem",
                  syntax: ":Module-Feature:",
                  example: ":Cart-ItemQuantity:",
                  function: "Locates the exact functional container and component boundary.",
                },
                {
                  segment: "Symptom",
                  syntax: "SymptomVerb",
                  example: "StepperNotUpdating",
                  function: "Describes the observable functional breakdown or state stall.",
                },
                {
                  segment: "Sequence",
                  syntax: "_StepNN",
                  example: "_Step02",
                  function: "Maps recording directly to the corresponding Check Case step number.",
                },
                {
                  segment: "Modifier",
                  syntax: "[_Speed2x|_Before|_After|_60fps]",
                  example: "_Speed2x",
                  function: "Identifies temporal accelerations, comparative fixes, or high FPS rates.",
                },
              ]}
            />

            <Callout type="warning">
              Use only alphanumeric characters, dashes, and underscores. Whitespace, slashes, and
              unescaped symbols corrupt CLI scripts, webhooks, and CI artifact pipelines.
            </Callout>
          </section>
        </CourseContent>

        {/* 7. Anti-Patterns vs. Professional Standards */}
        <CourseContent
          colorClass="drawback"
          heading="Visual Anti-Patterns vs. Professional Standards"
          headingLevel="h4"
          id="video-anti-patterns"
        >
          <section aria-labelledby="video-anti-patterns">
            <Table
              id="table-anti-patterns"
              colorClass="lite-blue"
              headers={["Anti-Pattern ❌", "Professional Standard ✅", "Operational Impact"]}
              accessors={["antiPattern", "standard", "impact"]}
              rows={[
                {
                  antiPattern: "Unbounded 5-minute raw session video",
                  standard: "Trimmed < 30s clips targeting a single failure flow",
                  impact: "Eliminates triage fatigue and isolates the defect signal immediately.",
                },
                {
                  antiPattern: "Cropping out URL bar, tab header, and clock",
                  standard: "Full window chrome preserved throughout playback",
                  impact: "Guarantees log correlation across microservices via visible timestamps.",
                },
                {
                  antiPattern: "Silent jump cuts during long network wait states",
                  standard: "Accelerated playback (1.5x–2x) with on-screen duration label",
                  impact: "Maintains temporal truth without forcing reviewers to watch dead air.",
                },
                {
                  antiPattern: "Using GIFs for multi-step flows or DevTools traces",
                  standard: "MP4 (H.264) with deterministic scrub control",
                  impact: "Preserves sharp line legibility and avoids unplayable 40MB+ image bloat.",
                },
                {
                  antiPattern: "No cursor ripples or keystroke indicators",
                  standard: "Explicit input feedback overlays enabled in recorder",
                  impact: "Provides definitive proof of user interaction timing and event registration.",
                },
                {
                  antiPattern: "Default system filenames like ScreenRecord_001.mp4",
                  standard: "Structured canonical naming: App_Module_Symptom_StepNN.mp4",
                  impact: "Enables instant search, file discovery, and direct triage routing.",
                },
              ]}
            />
          </section>
        </CourseContent>

        {/* 8. Comprehensive Pre-Attachment Verification Checklist */}
        <CourseContent
          colorClass="green"
          heading="Pre-Attachment Verification Checklist"
          headingLevel="h4"
          id="video-final-checklist"
        >
          <section aria-labelledby="video-final-checklist">
            <ul>
              <li><strong>Container & Scope:</strong> Format chosen correctly—GIF for micro-loops (&lt; 8s); MP4 for flows (&lt; 30s).</li>
              <li><strong>Buffer Windows:</strong> 2–3 second pre-roll before input; 2–3 second post-roll after failure settles.</li>
              <li><strong>Environmental Anchors:</strong> Full browser URL bar, environment tier badge, and OS system clock remain visible.</li>
              <li><strong>Frame Rate Calibration:</strong> 30 fps verified for standard flows; 60 fps enforced for animation or flutter defects.</li>
              <li><strong>Input Telemetry:</strong> Cursor ripple clicks, touch targets, and keyboard modifier overlays actively rendered.</li>
              <li><strong>DevTools Integration:</strong> Console, Network waterfall, or CSS panel docked when root cause is non-visual.</li>
              <li><strong>Editing Transparency:</strong> Long waits accelerated and explicitly labeled on screen (e.g., <em>&quot;Waited 30s at 2&times;&quot;</em>).</li>
              <li><strong>Thumbnail Pairing:</strong> One uncropped, annotated still frame attached to the ticket alongside the video for instant triage scanning.</li>
              <li><strong>Security & PII Hygiene:</strong> Bearer tokens, private customer data, and OS desktop alerts scrubbed or redacted.</li>
              <li><strong>Canonical Naming:</strong> File adheres strictly to <code>App(Platform-OS/Env):Module-Feature:Symptom_StepNN[_Modifier].mp4</code>.</li>
            </ul>
          </section>
        </CourseContent>
      </article>
    </>
  );
}

export default memo(VideoCheatsheet);