import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

function SSAdv2CheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-screenshots-advanced-2"
        label="🖨 Print Advanced Screenshots (Part 2) Reference"
      />

      <article className="pcs-content" id="cheat-screenshots-advanced-2">
        {/* Module Title */}
        <CourseContent
          heading="📸 Advanced Screenshots Reference: Runtime Telemetry & Environmental Variability"
          headingLevel="h1"
          colorClass="white"
          id="ss-adv2-title"
        >
          <p>
            An operational reference for capturing{" "}
            <strong>deep runtime telemetry, environmental divergence, and client variability</strong>:
            DevTools side-by-side inspection, database state persistence, cross-browser
            engine matrices (Blink vs. WebKit vs. Gecko), mobile device viewports,
            WCAG accessibility modes, and internationalization (I18n/L10n) layout shifts.
            Optimized for <strong>ground truth isolation</strong>, <strong>reproducibility</strong>,
            and <strong>traceable defect root causes</strong>.
          </p>
        </CourseContent>

        {/* 1. Core Capture Domains */}
        <HeroTable
          heading="1️⃣ Capture Domains (Part 2 Scope)"
          id="ss-adv2-domains"
          colorClass="course-color"
          headers={["Forensic Scenario", "What to Capture (at a glance)"]}
          accessors={["scenario", "evidence"]}
          rows={[
            {
              scenario: "🛠 Side-by-Side Browser DevTools",
              evidence:
                "UI paired in one frame with Console (stack trace), Network (status, headers, payload, correlation ID), or Computed CSS rules.",
            },
            {
              scenario: "🔁 Data Persistence & Storage Integrity",
              evidence:
                "Canonical sequence: Before UI → Action Trigger → After UI; paired with API payloads, DB query rows (updated_at/version), or sessionStorage state.",
            },
            {
              scenario: "🌐 Multi-Browser Rendering Matrix",
              evidence:
                "Side-by-side composite across Blink (Chrome/Edge), WebKit (Safari), and Gecko (Firefox) locking viewport, 100% zoom, and seed data.",
            },
            {
              scenario: "📱 Physical Device & Responsive Viewports",
              evidence:
                "Full-screen capture retaining native OS status bar, notch/home rails, soft keyboard emergence, and explicit CSS breakpoints (375/414/768px).",
            },
            {
              scenario: "♿ Accessibility & Assistive Modalities",
              evidence:
                "Screen reader speech viewer (VoiceOver/NVDA), chronological Tab order overlays, high-contrast/forced-colors mode, and measured WCAG contrast ratios.",
            },
            {
              scenario: "🌍 Localization (L10n) & RTL Layout Shifts",
              evidence:
                "Source vs. target locale side-by-side, locale tag (e.g., de-DE, ar-SA), translation keys, character expansion wrapping, and mirrored RTL containers.",
            },
          ]}
        />

        {/* 2. Capture Patterns & Analytical Frameworks */}
        <HeroTable
          heading="2️⃣ Capture Patterns (Choose the Right Pattern)"
          id="ss-adv2-patterns"
          colorClass="course-color"
          headers={["Pattern", "Use When", "Operational Rules"]}
          accessors={["pattern", "useWhen", "rules"]}
          rows={[
            {
              pattern: "🛠 Unified DevTools Side-by-Side",
              useWhen:
                "Root cause is technical: API 4xx/5xx failures, unhandled JS TypeErrors, CORS preflights, or style specificity overrides.",
              rules:
                "Never crop away the UI; expand failing Network request tabs (Headers, Payload, Response) or expand Console stack traces.",
            },
            {
              pattern: "🔁 Three-State Persistence Audit",
              useWhen:
                "Data vanishes on page refresh, autosave silently fails, or split-brain session states overwrite customer records.",
              rules:
                "Capture 01-Before → 02-Action → 03-After; link to DB table queries with matching entity IDs and server timestamps.",
            },
            {
              pattern: "🧪 Cross-Engine Comparative Grid",
              useWhen:
                "CSS styling, form buttons, table columns, or event handling differs between Chrome, Safari, and Firefox.",
              rules:
                "Display top browser headers/versions; isolate a single variable (engine only); keep URL, account, and viewports identical.",
            },
            {
              pattern: "📱 Hardware Chrome & Dual Orientation",
              useWhen:
                "Native soft keyboard covers submit buttons, or rotating between portrait and landscape breaks container reflow.",
              rules:
                "Test on physical hardware; preserve native OS status bar and navigation indicators; attach Settings > About specs.",
            },
            {
              pattern: "♿ Dual View A11y & Speech Transcript",
              useWhen:
                "Missing accessible labels, keyboard focus traps, or color-only status indicators violate WCAG criteria.",
              rules:
                "Place default view next to high-contrast or speech viewer transcript; overlay numbered badges (①, ②, ③) for tab order.",
            },
            {
              pattern: "🌐 Golden Wiki Locale Composite",
              useWhen:
                "German text expansion breaks button boundaries or Arabic/Hebrew RTL flips fail to mirror navigation rails.",
              rules:
                "Pair default English with target locale; show active locale tag and translation key; verify against the Visual Wiki.",
            },
          ]}
        />

        {/* 3. Essential Environmental Signals */}
        <HeroTable
          heading="3️⃣ Technical Signals Developers Need"
          id="ss-adv2-signals"
          colorClass="course-color"
          headers={["Diagnostic Signal", "Why It Eliminates Guesswork", "Capture Placement"]}
          accessors={["signal", "why", "placement"]}
          rows={[
            {
              signal: "Browser Engine & Version",
              why: "Confirms WebKit vs. Blink vs. Gecko build versions and vendor patch levels.",
              placement: "Top browser chrome, window header, or about:support dialog.",
            },
            {
              signal: "Device Model & OS Build",
              why: "Identifies physical GPU compositing, safe-area insets, and vendor OS quirks.",
              placement: "Settings > About screen or device header.",
            },
            {
              signal: "Request / Correlation IDs",
              why: "Allows backend and SRE squads to trace failed transactions across distributed logs.",
              placement: "DevTools Network response headers (e.g., x-request-id).",
            },
            {
              signal: "Database Entity Timestamp",
              why: "Proves whether a write committed to disk or merely reflected in optimistic client cache.",
              placement: "SQL query results: updated_at, version, or now() timestamps.",
            },
            {
              signal: "WCAG Contrast / ARIA Roles",
              why: "Provides objective, legal compliance measurement rather than subjective visual opinion.",
              placement: "DevTools Accessibility pane, Contrast picker, or Speech Viewer.",
            },
            {
              signal: "Locale Code & Text Keys",
              why: "Prevents translation guesswork and locates the broken string in translation dictionaries.",
              placement: "Language switcher, HTML lang attribute, or i18n resource keys.",
            },
          ]}
        />

        <Callout type="danger" title="Redact Secrets, Retain Structural Anchors">
          Redact Personal Identifiable Information (PII), payment card details, JWT authorization
          headers, and internal staging hostnames. Retain entity key structures, endpoint paths,
          and SQL table columns intact so engineering can reproduce the state deterministically.
        </Callout>

        <Callout type="warning" title="The Emulation & Caching Trap">
          Resizing desktop DevTools does not test physical mobile keyboards, hardware gestures, or
          OS safe-area insets. Always validate client bugs on physical hardware, toggle &ldquo;Disable Cache&rdquo;
          during network triage, and verify whether persisted state lives in memory or client storage.
        </Callout>

        {/* 4. Standardized Visual Markup Legend */}
        <HeroTable
          heading="4️⃣ Annotation Legend (Standard Across Teams)"
          id="ss-adv2-legend"
          colorClass="course-color"
          headers={["Visual Marking", "Semantic Meaning", "Operational Application"]}
          accessors={["marking", "meaning", "application"]}
          rows={[
            {
              marking: "🟥 Red Box / Border",
              meaning: "Defect / Runtime Failure",
              application:
                "Surrounds Console errors, failed Network calls (500/404), clipped text, or contrast drops.",
            },
            {
              marking: "🟦 Blue Box / Border",
              meaning: "Baseline / Environmental Context",
              application:
                "Frames valid passing browser, OS version, DevTools request payload, or baseline LTR layout.",
            },
            {
              marking: "🟩 Green Box / Border",
              meaning: "Expected / Persisted State",
              application:
                "Highlights confirmed DB records, WCAG-compliant contrast tokens, or post-fix verification.",
            },
            {
              marking: "➡️ Red Arrow",
              meaning: "Causal Failure Flow",
              application:
                "Points from UI interaction directly to resulting Console stack trace or failing API call.",
            },
            {
              marking: "🔢 Step Number Badges",
              meaning: "Order / Tab Sequence",
              application:
                "Traces keyboard Tab progression (① → ② → ③) or persistence sequence (01, 02, 03).",
            },
          ]}
        />

        {/* 5. File Naming Standard */}
        <CourseContent
          colorClass="course-color"
          heading="5️⃣ Canonical File Naming Standard"
          headingLevel="h2"
          id="ss-adv2-naming"
        >
          <p>
            Asset names must communicate testing tier, runtime environment, entity identifiers,
            and inspection mode when downloaded locally or referenced in automation runs.
          </p>
          <p>
            <strong>Pattern:</strong>{" "}
            <code>
              App_Module_Scenario_TargetContext_StepN[_Mode].ext
            </code>
          </p>
          <ul>
            <li>
              <strong>DevTools Side-by-Side:</strong>{" "}
              <code>Billing_Checkout_Payment500_Chrome128_NetworkDevTools.png</code>
            </li>
            <li>
              <strong>Data Persistence Sequence:</strong>{" "}
              <code>01_Profile_FormBefore_User482.png</code>,{" "}
              <code>02_Profile_NetworkPUT_422.png</code>,{" "}
              <code>03_Profile_DBQuery_Unchanged.png</code>
            </li>
            <li>
              <strong>Multi-Browser Matrix:</strong>{" "}
              <code>Retail_Catalog_ButtonRadius_Chrome128-vs-Safari17.png</code>
            </li>
            <li>
              <strong>Device & Breakpoints:</strong>{" "}
              <code>Portal_Nav_KeyboardCollision_iPhone14Pro_Portrait.png</code>
            </li>
            <li>
              <strong>Accessibility & Assistive Tech:</strong>{" "}
              <code>Auth_LoginModal_FocusTrap_WCAG-2-1-2_VoiceOver.png</code>
            </li>
            <li>
              <strong>Localization & RTL:</strong>{" "}
              <code>Cart_CheckoutSummary_ExpansionWrap_DE-vs-EN.png</code>
            </li>
          </ul>
        </CourseContent>

        {/* 6. Execution Verification Checklist */}
        <CourseContent
          colorClass="check-list"
          heading="✅ Verification Checklist (Before Attaching Part 2 Evidence)"
          headingLevel="h2"
          id="ss-adv2-checklist"
        >
          <ul>
            <li>
              DevTools captures show both the visible UI defect and the technical panel (Console/Network/Elements) in a single frame.
            </li>
            <li>
              Network failures include the selected request with Method, Status, Headers, Payload, and Response tabs visible.
            </li>
            <li>
              Data persistence reports provide the three-state sequence (Before → Action → After) paired with SQL query or storage proof.
            </li>
            <li>
              Multi-browser matrices maintain identical viewports, 100% zoom, and identical seed data across all engines.
            </li>
            <li>
              Browser headers, versions, or physical device Settings &gt; About screens are visible to prove the execution environment.
            </li>
            <li>
              Responsive layout issues document exact CSS breakpoint widths (375/414/768px) and both portrait/landscape orientations.
            </li>
            <li>
              Accessibility evidence includes screen reader Speech Viewer output, visible focus indicators, and cited WCAG criteria.
            </li>
            <li>
              Localization captures pair the target locale against the baseline Wiki, displaying locale codes and translation keys.
            </li>
            <li>
              All sensitive customer credentials, JWT bearer tokens, and internal staging domains are sanitized before upload.
            </li>
          </ul>
        </CourseContent>

        {/* 7. Pragmatic Inquiry-Driven Dialogue */}
        <PrsnUttar
          id="qa-screenshots-advanced-2"
          dataTestId="qa-screenshots-advanced-2"
          ariaLabel="Q&A on Runtime Telemetry and Environmental Variability Visual Evidence"
          heading="Advanced Screenshots: Runtime Telemetry & Environment Variability"
          qaPairs={[
            {
              question:
                "Why must the browser UI and DevTools panel be captured in the exact same frame?",
              answer:
                "Cropping DevTools into a separate disconnected image severs causality. A single unified frame proves the direct link between the visible UI breakdown and the underlying HTTP 500 status code, unhandled TypeError, or CSS specificity override.",
            },
            {
              question:
                "How do three-state captures expose false 200 OK success toasts in persistence bugs?",
              answer:
                "Client applications frequently display green success banners optimistically while the backend rejects the write with an unhandled validation error. Documenting Before, Action (Network payload), and After (direct database query row) proves whether state committed to disk.",
            },
            {
              question:
                "Why is attaching an isolated screenshot of a broken Safari page considered an anti-pattern?",
              answer:
                "A single failing browser screenshot leaves triage squads wondering if the entire release is broken or if the test account has corrupt data. A side-by-side matrix contrasting failing WebKit against passing Blink proves the failure is an engine rendering bug.",
            },
            {
              question:
                "Why is desktop viewport resizing inadequate for mobile verification?",
              answer:
                "DevTools window toggles only simulate CSS pixel dimensions. They do not spin up physical WebKit mobile engines, spawn native software keyboards that obscure form buttons, or replicate physical touch gesture boundaries.",
            },
            {
              question:
                "What makes an accessibility visual capture undeniable to engineering?",
              answer:
                "Displaying the screen reader Speech Viewer window directly adjacent to the focused element. This proves whether an input announces generic 'edit text' or its proper accessible label, removing design ambiguity against WCAG criteria.",
            },
            {
              question:
                "How does maintaining a Visual Localization Wiki accelerate bug triage?",
              answer:
                "Text expands 30% to 50% in languages like German, while Arabic flips layouts Right-to-Left. Comparing a live interface to an approved 'Golden State' Wiki image proves immediately whether text clipping is a known layout compromise or a genuine regression.",
            },
            {
              question:
                "When should a short video clip accompany static runtime screenshots?",
              answer:
                "For timing-sensitive and motion defects: keyboard focus traps cycling infinitely, autosave race conditions, transient notification toasts that dismiss in seconds, and mobile drawer gesture physics.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(SSAdv2CheatSheet);