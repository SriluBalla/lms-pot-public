import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import PrintButton from "@components/Button/PrintButton";
import "@styles/Perm/Print.css";
import { memo } from "react";

function ScreenshotsCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-screenshots-basic"
        label="🖨 Print Screenshots Checklist"
      />

      <article className="pcs-content" id="cheat-screenshots-basic">
        {/* Module Title */}
        <Heading
          id="ss-cheat-title-heading"
          heading="📸 Screenshots Cheat Sheet: Visual Evidence Standards"
          headingLevel="h2"
        />

        {/* Narrative Anchor */}
        <CourseContent
          id="ss-cheat-intro"
          dataTestId="ss-cheat-intro"
          ariaLabel="Screenshots cheat sheet introduction"
          colorClass="lite-blue-r"
          imagePosition="right"
        >
          <p>
            This reference consolidates the architectural and operational rules
            for capturing self-explanatory, immutable screenshot evidence. A
            rigorous visual artifact answers three questions on sight: where the
            anomaly occurred, what system state was rendered, and what business
            impact resulted.
          </p>

          <p>
            Grounding defect reports in complete window captures, standardized
            markup semantics, and synchronized time anchors eliminates
            subjective clarification cycles and preserves diagnostic reality
            long after staging databases reset or ephemeral builds redeploy.
          </p>

          <Callout type="warning">
            Sanitize Personally Identifiable Information (PII), customer
            records, session tokens, and secrets prior to publishing. Verify
            visual markup remains crisp and legible at 75% zoom and within print
            renderings.
          </Callout>
        </CourseContent>

        {/* 1. When Screenshots Deliver Maximum Diagnostic Value */}
        <HeroTable
          heading="1. Diagnostic Scenarios and Capture Targets"
          headingLevel="h3"
          id="table-ss-when"
          dataTestId="table-ss-when"
          colorClass="lite-blue"
          headers={["Failure Scenario", "Capture Target and Anchors", "Operational Value"]}
          accessors={["scenario", "target", "value"]}
          rows={[
            {
              scenario: <strong>Layout & Responsive Breakdowns</strong>,
              target:
                "Full window preserving viewport borders, address bar, and parent breadcrumbs. Highlight element collisions or container overflow.",
              value:
                "Proves exact breakpoint failures and CSS token collisions without debate.",
            },
            {
              scenario: <strong>Unhandled Error Dialogs & Codes</strong>,
              target:
                "Verbatim error banners, modal dialogs, HTTP error status codes, and the active route URL with query parameters.",
              value:
                "Enables rapid backend log correlation and exact server-side route tracing.",
            },
            {
              scenario: <strong>Data-Binding & Calculation Mismatches</strong>,
              target:
                "Calculated values positioned beside line items and labels, including both the broken output and valid reference data.",
              value:
                "Isolates whether the defect is a frontend display calculation or an API payload bug.",
            },
            {
              scenario: <strong>Asynchronous & State Failures</strong>,
              target:
                "Paired chronological captures (Before Action vs. Failed Action State) demonstrating unperformed UI updates.",
              value:
                "Confirms an interactive action failed to execute or update the visual canvas.",
            },
            {
              scenario: <strong>Cross-Browser / OS Variations</strong>,
              target:
                "Side-by-side viewports executing the exact same scenario with identical test accounts, labeled with platform identifiers.",
              value:
                "Exposes browser engine rendering divergence that server-side telemetry cannot detect.",
            },
            {
              scenario: <strong>Time-Bound & Expiry Defects</strong>,
              target:
                "Visible OS clock with timezone offset alongside on-screen expiration notices or countdown components.",
              value:
                "Differentiates application timeout logic errors from local client clock skew.",
            },
          ]}
        />

        {/* 2. Selecting the Proper Scope */}
        <HeroTable
          heading="2. Framing and Scope Boundaries"
          headingLevel="h3"
          id="table-ss-scope"
          dataTestId="table-ss-scope"
          colorClass="lite-blue-r"
          headers={["Framing Scope", "Operational Application", "Technical Standard"]}
          accessors={["scope", "useCase", "rule"]}
          rows={[
            {
              scope: <strong>Application Window (Default)</strong>,
              useCase:
                "Web and desktop testing where routing URLs, page headers, environment banners, and modals establish identity.",
              rule:
                "Retain full window borders and the browser address bar. Isolate the window from unrelated background OS clutter.",
            },
            {
              scope: <strong>Dedicated Component Region</strong>,
              useCase:
                "Defects isolated inside dense sub-modules, large data grids, multi-tab settings cards, or complex side sheets.",
              rule:
                "Retain sufficient surrounding structural headers and container boundaries to keep the component identifiable.",
            },
            {
              scope: <strong>Granular Micro-Element</strong>,
              useCase:
                "Micro-typographical bugs, broken SVG icons, or minute styling artifacts.",
              rule:
                "Never post a micro-crop in isolation. Pair it with a full-window reference capture to establish route location.",
            },
            {
              scope: <strong>Operating System Desktop</strong>,
              useCase:
                "Cross-application workflows, hardware interactions, or multi-window synchronization setups.",
              rule:
                "Strictly close or minimize personal communication apps, browser tabs, and unrelated monitors to prevent PII exposure.",
            },
          ]}
        />

        {/* 3. Visual Annotation Standards */}
        <HeroTable
          heading="3. Visual Markup Standards"
          headingLevel="h3"
          id="table-ss-markup"
          dataTestId="table-ss-markup"
          colorClass="lite-blue"
          headers={["Visual Token", "Semantic Meaning", "Application Standard"]}
          accessors={["token", "meaning", "application"]}
          rows={[
            {
              token: <span className="anno-red">🟥 Red Bounding Box</span>,
              meaning: "Defect / Failure",
              application:
                "Enclose the precise defective element, misaligned container, or unhandled runtime error.",
            },
            {
              token: <span className="anno-blue">🟦 Blue Bounding Box</span>,
              meaning: "Context / Baseline",
              application:
                "Frame valid baseline benchmarks, environment tier banners, or active configuration toggles.",
            },
            {
              token: <span className="anno-green">🟩 Green Bounding Box</span>,
              meaning: "Expected / Verified",
              application:
                "Delineate contractual acceptance criteria, expected outcomes, or post-remediation verification.",
            },
            {
              token: <span className="anno-red">➡️ Red Vector Arrow</span>,
              meaning: "Causal Failure Trigger",
              application:
                "Connect user inputs or async triggers directly to their resulting runtime failure or exception.",
            },
            {
              token: <span className="anno-green">➡️ Green Vector Arrow</span>,
              meaning: "Remediation Path",
              application:
                "Guide the reviewer along the corrected operational flow or configuration path.",
            },
            {
              token: <span className="anno-gray">🏷️ Text Callout Label</span>,
              meaning: "Concise Identifier",
              application:
                "Maintain 2 to 5 words placed adjacent to bounding perimeters without occluding underlying data.",
            },
          ]}
        />

        <CourseContent
          id="annotation-legend-guidance"
          dataTestId="annotation-legend-guidance"
          ariaLabel="Annotation legend rules"
          colorClass="lite-blue-r"
          imagePosition="right"
        >
          <Callout type="note">
            Pair colored bounding boxes with concise text tags and distinct
            geometric borders so meaning survives dark mode, high-contrast
            displays, and monochrome printouts. Keep directional arrows short,
            direct, and non-overlapping.
          </Callout>
        </CourseContent>

        {/* 4. Canonical File Naming */}
        <CourseContent
          id="ss-naming-standards"
          dataTestId="ss-naming-standards"
          ariaLabel="File naming standards for screenshots"
          heading="4. Canonical Asset Naming Standards"
          headingLevel="h3"
          colorClass="lite-blue"
          imagePosition="left"
        >
          <p>
            Screenshot filenames must remain completely self-describing outside
            the ticket repository. When attachments are downloaded locally,
            reviewed during audits, or attached to automated alerts, a
            structured name preserves context that default system filenames
            destroy.
          </p>

          <p>
            <code>App_Area_ScreenOrObject_Symptom[_State|StepN].ext</code>
          </p>

          <ul>
            <li>
              <strong>Structured Delimiters:</strong> Standardize on underscores (
              <code>_</code>) or hyphens (<code>-</code>). Never use spaces,
              colons, or slashes that break URL schemas or filesystem scripts.
            </li>
            <li>
              <strong>Mirror Ticket Summaries:</strong> Preserve identical
              domain, component, and symptom keywords between the issue title
              and the file string.
            </li>
            <li>
              <strong>Preserve Sequence & State:</strong> Explicitly append{" "}
              <code>Step1</code>, <code>Step2</code>, <code>Before</code>,{" "}
              <code>After</code>, or <code>A</code>/<code>B</code> to preserve
              the execution narrative.
            </li>
            <li>
              <strong>Chronological ISO-8601 Suffix:</strong> For time-sensitive
              failures, append a standardized UTC timestamp (e.g.,{" "}
              <code>2026-10-30T14-03-10Z</code>) for consistent chronological
              sorting.
            </li>
          </ul>

          <Callout type="warning">
            Always rename operating system defaults like{" "}
            <code>Screenshot (24).png</code> or <code>IMG_20261030.png</code>{" "}
            prior to attaching. Generic names force triage engineers to open
            files blindly and disrupt execution sequencing.
          </Callout>
        </CourseContent>

        {/* 5. Time & Timing Verification */}
        <HeroTable
          heading="5. Temporal Telemetry Matrix"
          headingLevel="h3"
          id="table-time-telemetry"
          dataTestId="table-time-telemetry"
          colorClass="lite-blue-r"
          headers={["Telemetry Anchor", "Operational Specification", "Diagnostic Purpose"]}
          accessors={["anchor", "spec", "purpose"]}
          rows={[
            {
              anchor: <strong>Host Operating System Clock</strong>,
              spec: "Retain taskbar, menu bar, or system tray showing date, hours, minutes, and seconds.",
              purpose:
                "Grounds the visual evidence in absolute local time for server log queries.",
            },
            {
              anchor: <strong>IANA Timezone Identifier</strong>,
              spec: "Document regional IANA code (e.g., America/New_York) and active DST status.",
              purpose:
                "Prevents multi-hour log search offsets across distributed global engineering teams.",
            },
            {
              anchor: <strong>Dual-Layer Telemetry</strong>,
              spec: "Capture rendered on-screen timestamps alongside backend API response timestamps.",
              purpose:
                "Separates frontend rendering bugs from host-level client clock skew.",
            },
            {
              anchor: <strong>Progressive Delta Benchmark</strong>,
              spec: "Capture at least two chronological frames (Frame A vs. Frame B) with visible timestamps.",
              purpose:
                "Provides empirical proof of timer drift, background suspension, or network timeout latency.",
            },
          ]}
        />

        {/* 6. Pre-Flight Verification Checklist */}
        <CourseContent
          id="ss-final-checklist"
          dataTestId="ss-final-checklist"
          ariaLabel="Pre-flight verification checklist for screenshots"
          heading="6. Pre-Flight Verification Checklist"
          headingLevel="h3"
          colorClass="lite-blue"
          imagePosition="left"
        >
          <ul>
            <li>
              <strong>Context & Identity:</strong> The full application window,
              address bar, page title, and route parameters remain clearly visible.
            </li>
            <li>
              <strong>Environment Anchors:</strong> Lower-environment tags
              (DEV, QA, STAGE), feature flags, and tenant IDs are preserved.
            </li>
            <li>
              <strong>Markup Semantics:</strong> Annotations follow standard
              semantics (Red = failure, Blue = context, Green = verified) with
              2-to-5 word labels positioned outside bounding boxes.
            </li>
            <li>
              <strong>Asset Quality:</strong> The image is exported as a crisp,
              lossless PNG captured at native 100% display scaling without
              compression artifacts.
            </li>
            <li>
              <strong>Data Sanitation:</strong> PII, customer accounts, payment
              tokens, and secrets are sanitized or redacted.
            </li>
            <li>
              <strong>Canonical Naming:</strong> The file is named using the
              standard schema (
              <code>App_Area_Object_Symptom_StepN.png</code>).
            </li>
            <li>
              <strong>Inline Citation:</strong> The visual attachment is
              explicitly cited within the ticket reproduction steps (e.g.,
              &ldquo;See Screenshot A&rdquo;).
            </li>
          </ul>

          <Callout type="tip">
            <strong>The Core Standard:</strong> Establish context first, then
            isolate the defect. A reviewer should determine the location, the
            operational failure, and the systemic impact in a single glance.
          </Callout>
        </CourseContent>

        {/* 7. Inquisitive Seeker-to-Expert Dialogue */}
        <PrsnUttar
          id="qa-screenshots-basics"
          dataTestId="qa-screenshots"
          ariaLabel="Questions and answers on screenshot evidence standards"
          heading="Screenshots Cheat Sheet: Visual Evidence Standards"
          headingLevel="h3"
          qaPairs={[
            {
              question:
                "When does a screenshot provide superior diagnostic value compared to written steps?",
              answer:
                "Screenshots excel whenever interface geometry, state transitions, unhandled error dialogs, or cross-platform styling discrepancies occur. A capture proves runtime reality without relying on subjective written summaries.",
            },
            {
              question:
                "Why must tight crops around failing UI elements be avoided?",
              answer:
                "Cropping away page headers, breadcrumbs, and address bars eliminates environmental and route identity. Engineers cannot tell which modal, module, or tier produced the failure without the surrounding context.",
            },
            {
              question:
                "What rule prevents visual annotations from cluttering an image?",
              answer:
                "Limit each image to a single primary focal highlight, keep labels to 2 to 5 words placed outside bounding borders, and split multi-step interactions into an ordered sequence (A → B → C) rather than overcrowding a single frame.",
            },
            {
              question:
                "Why are dual timestamps recorded during time-sensitive investigations?",
              answer:
                "Recording both client-side UI clocks and backend API payload timestamps separates application logic failures from local client workstation clock skew, browser timezone calculation errors, or network latency.",
            },
            {
              question:
                "How does canonical file naming accelerate defect remediation?",
              answer:
                "Standardized names like Web_Checkout_CartSummary_PromoRejects_Step2.png communicate the module, component, symptom, and sequence directly. Assets remain traceable across local directories, email threads, and audit archives without requiring the original ticket.",
            },
            {
              question:
                "What is the foundational standard for visual issue evidence?",
              answer:
                "Present context before focus. Every visual asset must clearly demonstrate where the execution occurred, what failure was produced, and why it represents an empirical defect.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(ScreenshotsCheatSheet);