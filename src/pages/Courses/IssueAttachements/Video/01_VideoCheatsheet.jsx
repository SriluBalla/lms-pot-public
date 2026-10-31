import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

function VideoCheatsheet() {
  const videoVsGifRows = [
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
  ];

  const videoSpecsRows = [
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
  ];

  const namingTokenRows = [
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
  ];

  const antiPatternRows = [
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
  ];

  const videoQaPairs = [
    {
      question: "Why enforce a strict 30-second duration limit on video defect evidence?",
      answer: "Unbounded session recordings force developers to sit through minutes of irrelevant navigation, setup retries, and dead air before observing the actual defect. A trimmed 30-second clip focuses exclusively on the deterministic sequence—baseline state, triggering action, and systemic failure—enabling immediate triage and root-cause analysis.",
    },
    {
      question: "Why is MP4 H.264 preferred over animated GIFs for multi-step defect workflows?",
      answer: "Animated GIFs lack frame-by-frame scrub controls, restrict palettes to 256 dithered colors, and inflate file sizes into uncompressed multi-megabyte payloads that crash ticketing rendering engines. MP4 H.264 offers high temporal compression, true color fidelity for readable DevTools network payloads, and deterministic scrubbing so engineers can pause on the exact millisecond of state corruption.",
    },
    {
      question: "What is the operational necessity of keeping the browser chrome and OS system clock visible in the frame?",
      answer: "Cropping out window headers isolates the UI from backend reality. Preserving the active URL, environment tier badge, and system clock timestamp allows backend engineers to cross-reference the exact client-side event against distributed trace logs, API gateway metrics, and microservice audit records without timestamp guessing.",
    },
    {
      question: "Why are cursor ripples, touch indicators, and keystroke overlays mandatory during capture?",
      answer: "A video without visual input feedback does not distinguish between a system lockup and an unclicked button. Explicit input indicators provide empirical proof that the user event was dispatched to the DOM, establishing whether the failure stems from missed event binding, pointer-events CSS blocking, or an unresolved backend promise.",
    },
    {
      question: "How should long network latency or async processing delays be handled without introducing jump cuts?",
      answer: "Silent jump cuts break the timeline continuity needed to prove reproducible sequence truth. Instead of cutting the clip, accelerate the waiting state at 1.5x to 2x speed while embedding an on-screen duration label. This maintains unbroken temporal integrity while respecting engineering review bandwidth.",
    },
    {
      question: "Why must defect video recordings follow canonical syntax rather than generic OS filenames?",
      answer: "Generic filenames like ScreenRecord_001.mp4 sever the artifact from its product architecture. Canonical tokens map the file directly to the application codebase, target environment, functional component boundary, and exact Check Case step number, turning visual evidence into an indexable, searchable engineering asset.",
    },
  ];

  return (
    <>
      {/* 1. Scoped Print Button targeting the isolated container */}
      <PrintButton
        target="#cheat-video"
        label="🖨 Print Video Verification Reference Sheet"
      />

      <article
        className="pcs-content"
        id="cheat-video"
        aria-labelledby="video-cheatsheet-heading"
      >
        {/* 2. Module Anchor Heading */}
        <Heading
          id="video-cheatsheet-heading"
          heading="Video & Motion Verification Reference Sheet"
          headingLevel="h2"
        />

        {/* 3. Core Operational Doctrine */}
        <CourseContent
          colorClass="lite-blue-r"
          heading="The Empirical Standard for Motion Verification"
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

        {/* 4. Format Selection Matrix: Video vs. GIF (Standalone Table) */}
        <Table
          id="table-video-vs-gif"
          heading="Format Decision Matrix: MP4 Video vs. Animated GIF"
          headingLevel="h3"
          colorClass="purple"
          headers={["Technical Dimension", "Animated GIF", "MP4 Video (H.264)", "Operational Impact"]}
          accessors={["dimension", "gif", "mp4", "impact"]}
          rows={videoVsGifRows}
        />

        {/* 5. Recording Technical Specifications (Standalone Table) */}
        <Table
          id="table-video-specs"
          heading="Technical Specifications & Hardware Settings"
          headingLevel="h3"
          colorClass="green-r"
          headers={["Parameter", "Standard Specification", "Diagnostic Requirement"]}
          accessors={["parameter", "specification", "requirement"]}
          rows={videoSpecsRows}
        />

        {/* 6. Standardized File Naming Grammar */}
        <Callout type="info">
          <strong>The Universal Video Pattern:</strong>
          <br />
          <code>App(Platform-OS/Env):Module-Feature:SymptomVerb_StepNN[_Modifier].mp4</code>
        </Callout>

        <Table
          id="table-naming-tokens"
          heading="Canonical File Naming Syntax"
          headingLevel="h4"
          colorClass="purple"
          headers={["Segment", "Syntax Pattern", "Example Token", "Operational Function"]}
          accessors={["segment", "syntax", "example", "function"]}
          rows={namingTokenRows}
        />

        <Callout type="warning">
          Use only alphanumeric characters, dashes, and underscores. Whitespace, slashes, and
          unescaped symbols corrupt CLI scripts, webhooks, and CI artifact pipelines.
        </Callout>

        {/* 7. Anti-Patterns vs. Professional Standards (Standalone Table) */}
        <Table
          id="table-anti-patterns"
          heading="Visual Anti-Patterns vs. Professional Standards"
          colorClass="red-r"
          headers={["Anti-Pattern ❌", "Professional Standard ✅", "Operational Impact"]}
          accessors={["antiPattern", "standard", "impact"]}
          rows={antiPatternRows}
        />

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

        {/* 9. Inquisitive Seeker-to-Expert Dialogue */}
        <PrsnUttar
          id="prsn-video-cheatsheet"
          heading="Video & Motion Verification"
          headingLevel="h3"
          qaPairs={videoQaPairs}
        />
      </article>
    </>
  );
}

export default memo(VideoCheatsheet);