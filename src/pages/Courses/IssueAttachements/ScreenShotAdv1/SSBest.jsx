import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSBest() {
  const contrastPanels = [
    {
      title: "Superficial Ticket Attachments (The Weak Practice)",
      colorClass: "rose",
      content: (
        <ul>
          <li>Crops tightly around a button or modal, discarding the URL, browser chrome, and route breadcrumbs.</li>
          <li>Submits visual anomalies without DevTools panels, HTTP status codes, or correlation IDs.</li>
          <li>Labels captures with system defaults like <code>Screenshot_1.png</code> and skips baseline comparisons.</li>
          <li>Triggers multi-day clarification ping-pong between QA, design, and distributed backend engineers.</li>
        </ul>
      ),
    },
    {
      title: "Full-Stack Visual Forensics (The POT™ Standard)",
      colorClass: "teal",
      content: (
        <ul>
          <li>Preserves complete environmental anchors: browser shell, route URL, tab title, and host system clock.</li>
          <li>Pairs the visible UI defect with the decisive DevTools panel (Console, Network, or Computed Styles).</li>
          <li>Standardizes on semantic markup (Red defect, Blue context, Green baseline) with concise 2–5 word tags.</li>
          <li>Enforces canonical naming and dual-asset verification (wide full-window anchor + magnified inset).</li>
        </ul>
      ),
    },
  ];

  const coreRulesHeaders = [
    "Forensic Discipline",
    "Observable Technical Breakdown",
    "Empirical Verification Rule",
    "Diagnostic Triage Value",
  ];

  const coreRulesAccessors = ["discipline", "breakdown", "rule", "value"];

  const coreRulesRows = [
    {
      discipline: <strong>Full-Window Provenance Anchors</strong>,
      breakdown: "Hiding URL, active tab title, browser version, and environment tag strips away system context.",
      rule: "Capture the full application window, address bar, route parameters, and tenant identifiers in frame.",
      value: "Proves exact execution tier (DEV, QA, STAGING, PROD) and route parameters without ambiguity.",
    },
    {
      discipline: <strong>Side-by-Side DevTools Telemetry</strong>,
      breakdown: "Reporting an unhandled UI breakdown without the underlying network payload or script trace.",
      rule: "Open DevTools side-by-side: Console for TypeErrors, Network for 4xx/5xx responses and correlation IDs.",
      value: "Connects visible frontend symptoms directly to server-side contracts and backend service logs.",
    },
    {
      discipline: <strong>Strict Comparison Parity</strong>,
      breakdown: "Comparing mismatched viewports, divergent zoom levels, or conflicting test accounts.",
      rule: "Standardize on 100% display scaling, identical test seeds, and locked viewport dimensions across comparisons.",
      value: "Isolates rendering engine quirks (WebKit vs. Blink vs. Gecko) from responsive CSS reflow shifts.",
    },
    {
      discipline: <strong>Temporal Telemetry & Dual Clocks</strong>,
      breakdown: "Documenting expiry or TTL defects without specifying timezones or host system clocks.",
      rule: "Retain host OS clock with IANA timezone offset alongside on-screen event timestamps.",
      value: "Aligns frontend anomalies with distributed server traces while exposing local clock skew.",
    },
    {
      discipline: <strong>Accessibility & Locale Provenance</strong>,
      breakdown: "Vague feedback like 'hard to read' or reporting string expansion without the source baseline.",
      rule: "Include screen reader speech viewer transcripts, WCAG checkpoint codes, BCP-47 locale tags, and translation keys.",
      value: "Transforms subjective usability feedback into concrete, testable engineering compliance tickets.",
    },
    {
      discipline: <strong>Structured Canonical Naming</strong>,
      breakdown: "Uploading operating system defaults (e.g., Screenshot_001.png) that strip operational meaning.",
      rule: "Format filenames: App_Area_ScreenOrObject_Symptom_StepN[_State].ext prior to repository attachment.",
      value: "Guarantees searchability, audit traceability, and rapid deduplication across test management tools.",
    },
  ];

  const caseStudyHeaders = [
    "Investigation Scenario",
    "Visual Evidence Architecture",
    "Empirical Telemetry Captured",
    "Root-Cause Finding & Remediation",
  ];

  const caseStudyAccessors = ["scenario", "architecture", "evidence", "outcome"];

  const caseStudyRows = [
    {
      scenario: <strong>Checkout 500 Payment Rejection</strong>,
      architecture: "Full Window + Side-by-Side DevTools Network Panel",
      evidence:
        "Full checkout window showing error banner at 100% zoom; adjacent Network tab highlights POST /api/v1/orders returning HTTP 500 with X-Correlation-ID: pay-89b-2026.",
      outcome:
        "Backend currency conversion arithmetic threw an unhandled floating-point precision exception; patched handler and verified with boundary test.",
    },
    {
      scenario: <strong>Cross-Browser CTA Corner Collapse</strong>,
      architecture: "Side-by-Side Browser Engine Composite (Chrome vs. Safari)",
      evidence:
        "Identical form at 1280x800px; Chrome 128 displays 8px rounded corners; Safari 17.3 renders flat square edges; top browser headers and versions visible.",
      outcome:
        "Missing -webkit-appearance: none reset caused macOS native control defaults to override CSS border tokens; updated global component reset.",
    },
    {
      scenario: <strong>Session Expiry Time Boundary Drift</strong>,
      architecture: "Dual-Timestamp Capture (OS Clock + UI Banner)",
      evidence:
        "Modal shows 'Session expired at 14:15:00 UTC' while host taskbar clock indicates 14:05:12 UTC (America/New_York offset confirmed via NTP sync).",
      outcome:
        "Client-side JWT decoding logic mishandled server UTC timestamp serialization, expiring sessions 10 minutes prematurely; corrected timestamp parser.",
    },
    {
      scenario: <strong>Multi-Step Wizard Discount Eviction</strong>,
      architecture: "Chronological Composite Collage (Step 1 → Step 2 → Step 3)",
      evidence:
        "Three-panel composite (Cart → Shipping → Payment); thin red bounding box isolates promo discount line item present on Cart and Shipping, but missing from Payment totals.",
      outcome:
        "Payment initialization payload omitted applied_discounts during session re-hydration; fixed state serialization across router boundaries.",
    },
    {
      scenario: <strong>WCAG Modal Keyboard Focus Trap</strong>,
      architecture: "Dual-Asset Pairing (Full View + Inset) with Speech Viewer",
      evidence:
        "Modal view with sequential numbered badges (① → ②) showing infinite tab cycling between two inputs without reaching Close button; NVDA speech viewer confirms lost focus.",
      outcome:
        "Custom modal component omitted ARIA dialog focus trap wrapping; implemented standard dialog focus management with Esc key dismissal (WCAG 2.1.2).",
    },
  ];

  const qaPairs = [
    {
      question: "What are the non-negotiable anchors every screenshot must preserve?",
      answer:
        "The browser address bar (URL, protocol, and route parameters), the active browser tab title, environmental badges (DEV, QA, STAGING, PROD), and the host operating system clock with timezone offset. Cropping away these anchors forces reviewers to guess the execution context.",
    },
    {
      question: "How should scope be determined between full window, section, and close-up insets?",
      answer:
        "Default to the full application window to preserve environmental provenance. For granular defects (such as subtle subpixel drift or micro-typographical flaws), supply a dual-asset pairing: the full-window shot to prove location, accompanied by a secondary cropped inset focused on the defect area.",
    },
    {
      question: "When is opening browser DevTools side-by-side mandatory?",
      answer:
        "Whenever a defect is not purely cosmetic CSS layout. If a button click fails, a blank container renders, an unhandled error alert displays, or a network request stalls, capture the Console or Network panel in the same frame to expose the technical mechanism (HTTP status, stack trace, or payload).",
    },
    {
      question: "What experimental control variables must be locked during multi-browser or cross-device comparisons?",
      answer:
        "All variables except the rendering engine or device shell must remain locked: identical viewport dimensions, strictly 100% native display zoom, identical seed records, the same authentication permissions, and synchronized testing timestamps. Modifying multiple variables invalidates the comparison.",
    },
    {
      question: "How should Personally Identifiable Information (PII) and sensitive secrets be redacted?",
      answer:
        "Apply solid neutral or dark fill masks over dynamic values (credit card numbers, passwords, session tokens, customer phone numbers). Never crop away structural containers, table headers, or input labels to hide secrets; mask the values while leaving the structural frame intact.",
    },
    {
      question: "What canonical naming structure guarantees asset searchability across repositories?",
      answer:
        "Follow structured canonical syntax: App_Area_ScreenOrObject_Symptom_StepN[_State].ext (for example: Web_Checkout_CartSummary_PromoDiscountMissing_Step2_DevTools.png). Default names like Screenshot_001.png break auditability when assets are downloaded locally.",
    },
    {
      question: "When should visual evidence transition from static screenshots to a video recording?",
      answer:
        "Use short video clips (under 30 seconds) for transient toast notifications, rapid animation shutter, gesture swipe interactions, or multi-step async race conditions that cannot be conveyed in static frames. Always pair the video clip with one or two annotated static keyframes for quick scanning.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="evidence-overview-heading"
        heading="Best Practices for Attaching Screenshot Evidence: Master Forensic Standards"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="evidence-overview"
        dataTestId="evidence-overview"
        ariaLabel="Best practices for attaching screenshot evidence overview"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Final.png"
        imageAlt="Full-page capture with URL/tab, DevTools panel, and subtle annotations"
        heading="Visual Verification Across the Full Stack"
        headingLevel="h3"
      >
        <p>
          High-velocity defect triage depends on empirical, self-explanatory
          evidence. A superficial image showing a broken component without its
          surrounding route, environment, or developer telemetry invites debate
          and prolongs clarification cycles.
        </p>

        <p>
          Documentation and bug summaries reflect human assumptions; running
          binaries dictate empirical truth. Capturing the full window context
          alongside the active browser Developer Tools panel (Console, Network, or
          Computed CSS) exposes both the visible symptom and the underlying
          technical mechanism in an immutable snapshot.
        </p>

        <Callout type="warning">
          <strong>The Reviewer&apos;s Three-Second Test:</strong> A professional visual
          artifact must answer three questions on sight: <em>Where did the
          failure occur?</em> (URL, route, and environment), <em>What visual
          symptom manifested?</em> (layout, error banner, or data mismatch), and{" "}
          <em>Why did the runtime fail?</em> (DevTools HTTP status, console
          TypeError, or CSS specificity override).
        </Callout>
      </CourseContent>

      {/* 3. Mental Model / Contrast Panels */}
      <Columns
        id="best-practices-contrast"
        heading="Visual Evidence Paradigms: Superficial Crops vs. Full-Stack Forensics"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastPanels}
      />

      {/* 4. Core Forensic Specification Matrix */}
      <Table
        id="table-core-forensic-rules"
        heading="Master Visual Evidence Specification Matrix"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={coreRulesHeaders}
        accessors={coreRulesAccessors}
        rows={coreRulesRows}
      />

      {/* 5. Execution Protocols / Operational Disciplines */}
      <CourseContent
        id="best-practices-disciplines"
        dataTestId="best-practices-disciplines"
        ariaLabel="Operational standards for screenshot evidence"
        colorClass="lite-blue"
        heading="Forensic Standards: Capturing Actionable Visual Evidence"
        headingLevel="h3"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-DevTools-Best.png"
        imageAlt="Best practices overlay showing Console, Network, and Styles panels captured with the UI"
      >
        <ul>
          <li>
            <strong>Retain Full Context Anchors:</strong> Keep the browser
            address bar, active tab title, deployment environment tag (DEV, QA,
            STAGE, PROD), and host system clock visible to establish route and
            time identity.
          </li>
          <li>
            <strong>Select the Proper Scope:</strong> Default to the full
            application window. Use sectional framing only when parent headers
            remain visible, and pair granular close-ups with a wider context shot.
          </li>
          <li>
            <strong>Anchor Cross-Platform Comparisons:</strong> Maintain identical
            data records, viewport dimensions, and strictly 100% display zoom
            across multi-browser or multi-device comparisons. Label tiles clearly
            (e.g., <code>Chrome 128 macOS</code> vs. <code>Safari 17.3 iOS</code>).
          </li>
          <li>
            <strong>Capture Decisive DevTools Telemetry:</strong> Connect UI
            symptoms directly to their runtime mechanism: Console for uncaught
            exceptions, Network for failing HTTP requests and correlation IDs, and
            Elements/Computed for CSS specificity conflicts.
          </li>
          <li>
            <strong>Standardize Semantic Markup Grammar:</strong> Apply focused
            geometric perimeters (<span style={{ color: "red" }}>Red</span> for
            defects; <span style={{ color: "blue" }}>Blue</span> for context/baseline;{" "}
            <span style={{ color: "green" }}>Green</span> for verified states)
            with concise 2-to-5 word callouts positioned outside bounding borders.
          </li>
          <li>
            <strong>Document Time-Bound Sequences:</strong> When investigating
            token timeouts, cache TTL invalidations, or cron boundaries, provide
            chronological sequences (Frame A → Frame B → Frame C) displaying
            both UI timestamps and the host operating system clock.
          </li>
          <li>
            <strong>Sanitize Secrets Structurally:</strong> Mask customer PII,
            passwords, and authorization bearer tokens using solid neutral fills.
            Never crop away form labels, table headers, or endpoint paths to hide
            secrets.
          </li>
          <li>
            <strong>Enforce Canonical Asset Naming:</strong> Save files using
            descriptive syntax:{" "}
            <code>App_Area_ScreenOrObject_Symptom_StepN[_State].ext</code>. Avoid
            operating system default filenames.
          </li>
        </ul>

        <Callout type="danger">
          <strong>Redaction First Protocol:</strong> Mask credit card numbers,
          passwords, authentication tokens, customer email addresses, and
          internal hostnames before attaching visual assets. Protect customer
          privacy while keeping surrounding structural elements intact.
        </Callout>
      </CourseContent>

      {/* 6. Concrete Case Studies Table */}
      <Table
        id="table-best-case-studies"
        heading="Diagnostic Forensic Case Studies Across Domains"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={caseStudyHeaders}
        accessors={caseStudyAccessors}
        rows={caseStudyRows}
      />

      {/* 7. Pitfalls and Operational Risks */}
      <CourseContent
        id="adv-all-drawbacks"
        dataTestId="course-content--adv-all-drawbacks"
        ariaLabel="Drawbacks and operational risks in advanced screenshot captures"
        heading="Operational Pitfalls to Avoid"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Cropping Away Context Anchors:</strong> Trimming the browser
            address bar, tab title, or operating system tray removes proof of
            route, tier, and time.
          </li>
          <li>
            <strong>Scenario &amp; Parity Mismatches:</strong> Comparing mismatched
            viewports, divergent zoom levels, or conflicting user accounts
            creates false differences that waste triage effort.
          </li>
          <li>
            <strong>Missing Environmental Telemetry:</strong> Omitting browser build
            numbers, physical device models, OS versions, or active theme modes
            forces developers into speculative reproduction runs.
          </li>
          <li>
            <strong>Unanchored Time-Sensitive Reports:</strong> Logging timeout or
            token expiry defects without visible system clocks and timezone
            offsets leaves engineering unable to correlate backend server logs.
          </li>
          <li>
            <strong>Cache &amp; Extension Contamination:</strong> Running tests with
            stale local caches or third-party browser extensions can fabricate
            visual bugs; enable <em>Disable cache</em> and test in clean profiles.
          </li>
          <li>
            <strong>Over-Annotation &amp; Canvas Clutter:</strong> Obscuring
            underlying form fields, error strings, and data cells with thick
            freehand markers and paragraph-length text callouts.
          </li>
          <li>
            <strong>Unsearchable Image-Only Evidence:</strong> Attaching visual
            assets without pasting verbatim error strings, request IDs, and
            resource keys into the ticket description destroys searchability.
          </li>
          <li>
            <strong>Relying Exclusively on Emulators:</strong> Validating
            responsive mobile layouts purely inside desktop DevTools toggles
            without confirming on at least one physical device misses hardware
            quirks.
          </li>
          <li>
            <strong>Static Captures for Dynamic Motion:</strong> Attempting to
            illustrate modal transitions, toast dismissals, or layout reflows
            with a single static image instead of a concise video clip.
          </li>
        </ul>

        <Callout type="warning">
          <strong>The Golden Axiom:</strong> If a triage engineer cannot determine
          where the issue occurred, what system state was rendered, and why the
          binary failed from the capture alone, the visual evidence is incomplete.
        </Callout>
      </CourseContent>

      {/* 8. Pre-Flight Verification Checklist */}
      <CourseContent
        id="best-practices-checklist"
        dataTestId="best-practices-checklist"
        ariaLabel="Pre-flight verification checklist for screenshots"
        heading="Pre-Flight Verification Checklist: Screenshot Evidence"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Local.png"
        imageAlt="Checklist verification for screenshot evidence standards"
      >
        <ul>
          <li>
            The browser address bar, route parameters, tab title, and deployment
            tier remain clearly visible in frame.
          </li>
          <li>
            For non-visual or integration failures, the relevant DevTools panel
            (Console or Network) is captured side-by-side with the interface.
          </li>
          <li>
            Cross-platform comparisons maintain identical viewports, 100% native
            scaling, and synchronized test data.
          </li>
          <li>
            Time-sensitive flows include visible system clocks with explicit IANA
            timezone offsets.
          </li>
          <li>
            Annotations adhere to standard visual grammar (<span style={{ color: "red" }}>Red</span> defect,{" "}
            <span style={{ color: "blue" }}>Blue</span> context,{" "}
            <span style={{ color: "green" }}>Green</span> baseline) with 2-to-5
            word labels placed outside bounding borders.
          </li>
          <li>
            Personally Identifiable Information (PII), credentials, and session
            tokens are masked using clean neutral fills.
          </li>
          <li>
            Verbatim error strings, status codes, and correlation IDs are pasted
            into the ticket description for searchability.
          </li>
          <li>
            The file is named using canonical syntax:{" "}
            <code>App_Area_ScreenOrObject_Symptom_StepN[_State].ext</code>.
          </li>
        </ul>

        <Callout type="info">
          For transient artifacts—such as ephemeral toasts, sub-second DOM
          flicker, or keyboard focus loops—pair the static capture with a concise
          10-to-15 second screen recording.
        </Callout>
      </CourseContent>

      {/* 9. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-advanced-all"
        heading="Master Forensic Screenshot Standards: Practitioner Inquiries"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SSBest);