import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

function ScreenshotsCheatSheetAdvanced() {
  return (
    <>
      <PrintButton
        target="#cheat-screenshots-advanced"
        label="🖨 Print Advanced Screenshots Checklist"
      />

      <article className="pcs-content" id="cheat-screenshots-advanced">
        {/* Title */}
        <CourseContent
          colorClass="head-color"
          heading="📸 Advanced Screenshots Cheat Sheet"
          headingLevel="h1"
          id="ss-adv-title"
        >
          <p>
            A one-page reference for{" "}
            <strong>complex, multi-step, multi-system</strong> evidence:
            DevTools side-by-side, accessibility modes, workflow collages, data
            persistence, multi-browser/device diffs, time-sensitive captures,
            caching/version-drift, localization, UI/UX deltas, and error
            messaging. Optimize for <strong>reproducibility</strong>,{" "}
            <strong>traceability</strong>, and <strong>speed-to-fix</strong>.
          </p>
        </CourseContent>

        {/* 1. When Advanced Screenshots Are Essential */}
        <HeroTable
          heading="1️⃣ When Advanced Screenshots Are Essential"
          id="ss-adv-when"
          colorClass="course-color"
          headers={["Advanced Scenario", "What to Capture (at a glance)"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "🛠 Side-by-Side DevTools",
              col2: "UI + Console/Network/CSS; highlight errors, failed requests, specificity overrides.",
            },
            {
              col1: "♿ Accessibility Mode",
              col2: "Screen reader output, focus order, forced-colors/high-contrast; normal vs a11y side-by-side (cite WCAG).",
            },
            {
              col1: "🧱 Multi-App Workflow",
              col2: "Admin → DB/Logs → Front-End collage or sequence; arrows show dependencies and breakpoints.",
            },
            {
              col1: "🔁 Data Persistence / Session / Tokens",
              col2: "Before → Action → After; network payloads, DB before/after, cookie/session expiry, request IDs.",
            },
            {
              col1: "🌐 Multi-Browser / Device Matrix",
              col2: "Same state across Chrome/Firefox/Safari + iOS/Android; identical viewport/zoom; browser headers/versions visible.",
            },
            {
              col1: "📱 Responsive Breakpoints",
              col2: "Mobile/Tablet/Desktop triad; failing widths (e.g., 375/414/768); show orientation.",
            },
            {
              col1: "🕒 Time-Sensitive / Cron / TTL",
              col2: "UI timestamp + OS clock (+ server if applicable); capture pre/during/post job or expiry.",
            },
            {
              col1: "🧩 Feature Flags / A/B Variants",
              col2: "Env + flag ID/variant; A vs B side-by-side; request headers carrying experiment bucketing.",
            },
            {
              col1: "🧮 Caching / Version Drift",
              col2: "Disable-cache vs cached; hard reload; resource versions/ETags; stale vs fresh UI diff.",
            },
            {
              col1: "🚦 Permissions / Roles",
              col2: "Role banner, restricted control states, API 401/403; redact sensitive claims.",
            },
            {
              col1: "🎨 UI/UX Deltas vs Mock",
              col2: "Build vs mock/tokens; numeric deltas for type/spacing/colors; overlays or side-by-sides.",
            },
            {
              col1: "🌍 Localization / RTL",
              col2: "Source vs target locale; locale tag; formats (date/currency); RTL mirroring; translation keys/IDs.",
            },
            {
              col1: "❗ Error Messages (UI)",
              col2: "Trigger + exact text + placement (toast/inline/banner/modal) + surrounding UI; IDs/timestamps if shown.",
            },
          ]}
        />

        {/* 2. Capture Patterns (Choose the Right Pattern) */}
        <HeroTable
          heading="2️⃣ Capture Patterns (Choose the Right Pattern)"
          id="ss-adv-patterns"
          colorClass="course-color"
          headers={["Pattern", "Use When", "Pro Tips"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "🧭 Workflow Collage (Annotated)",
              col2: "Short flows (≤4 screens) where arrows/labels clarify relationships.",
              col3: "Minimal annotations; consistent zoom; align Admin→DB→UI.",
            },
            {
              col1: "🔢 Sequential Screenshots",
              col2: "Long/branching flows (≥5 screens) or cluttered collages.",
              col3: "Number steps; include timestamps; preserve same dataset.",
            },
            {
              col1: "🛠 DevTools Side-by-Side",
              col2: "Root cause needs Console/Network/CSS evidence.",
              col3: "Expand request details; include status, payload, request/correlation ID.",
            },
            {
              col1: "🧪 Multi-Browser Grid",
              col2: "Rendering or API diffs across browsers/devices.",
              col3: "Lock scenario and viewport; label each tile clearly (e.g., Chrome 128, iOS 17.3).",
            },
            {
              col1: "🎨 Build vs Mock Overlay",
              col2: "Pixel/spacing/typography/color disputes.",
              col3: "Overlay or side-by-side; annotate numeric deltas (px, rem, hex).",
            },
            {
              col1: "🌍 Source vs Locale Side-by-Side",
              col2: "Translation/format/RTL issues.",
              col3: "Show locale tag; call out formats; include translation key/ID.",
            },
            {
              col1: "♿ Accessibility Dual View",
              col2: "A11y-specific gaps.",
              col3: "Normal vs accessibility mode; include screen reader output and focus order.",
            },
            {
              col1: "📱 Breakpoint Matrix",
              col2: "Responsive layout behavior.",
              col3: "Triad of widths; same data; show orientation and failing breakpoint label.",
            },
            {
              col1: "⏱ Time-Series",
              col2: "Cron, TTL, token expiry, delayed jobs.",
              col3: "Pre → During → Post; include OS clock + UI timestamp (+ server if relevant).",
            },
            {
              col1: "🎥 Short Video (MP4)",
              col2: "Intermittent, multi-step, or motion-dependent issues.",
              col3: "Keep under 30s; call out timestamps; pair with one or two annotated stills.",
            },
          ]}
        />

        {/* 3. Evidence Enrichment (Add the Signals Devs Need) */}
        <HeroTable
          heading="3️⃣ Evidence Enrichment (Add the Signals Devs Need)"
          id="ss-adv-enrichment"
          colorClass="course-color"
          headers={["Signal", "Why It Helps", "Where It Lives"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "URL + Tab Title",
              col2: "Locates exact route/version.",
              col3: "Browser chrome / address bar.",
            },
            {
              col1: "Env / Feature Flag / Variant",
              col2: "Explains conditional behavior.",
              col3: "UI banner, headers, query params.",
            },
            {
              col1: "Browser + Version",
              col2: "Cross-browser specificity.",
              col3: "Browser header/about dialog.",
            },
            {
              col1: "OS / Device Model (Mobile)",
              col2: "Device-specific repro.",
              col3: "Settings/About screen.",
            },
            {
              col1: "Viewport / Breakpoint / Orientation",
              col2: "Responsive root cause.",
              col3: "DevTools rulers, device emulation, status bars.",
            },
            {
              col1: "Timestamps (UI + OS + Server)",
              col2: "Correlates with logs/jobs/TTL.",
              col3: "UI clock, OS menubar/Taskbar, server response.",
            },
            {
              col1: "Request/Correlation IDs",
              col2: "Trace in logs/APM.",
              col3: "Network panel, headers, response body.",
            },
            {
              col1: "Payloads / Status Codes",
              col2: "Explains success/failure.",
              col3: "DevTools Network > Preview/Response.",
            },
            {
              col1: "Cache/ETag/Version",
              col2: "Explains stale UIs.",
              col3: "Response headers; disable-cache toggle.",
            },
            {
              col1: "Design Tokens / Spec Values",
              col2: "Removes subjectivity.",
              col3: "Figma/Zeplin/Design docs; DevTools computed styles.",
            },
            {
              col1: "Screen Reader Output / Focus Order",
              col2: "Makes a11y gaps testable.",
              col3: "SR speech viewer; keyboard nav recording.",
            },
            {
              col1: "Locale Tag / Keys / Formats",
              col2: "Prevents translation/format guesswork.",
              col3: "UI language picker; resource keys; Intl output.",
            },
          ]}
        />

        <Callout type="danger" title="Protect Secrets">
          Redact/blur{" "}
          <strong>PII, tokens, JWTs, internal hostnames, card data</strong>.
          Share only what’s essential to reproduce and diagnose.
        </Callout>

        <Callout type="info" title="Ephemeral Messages">
          Short-lived toasts/alerts are best captured as{" "}
          <strong>video clips</strong>; see the <strong>Video</strong> section.
        </Callout>

        {/* 4. Annotation Legend (keep consistent across the org) */}
        <HeroTable
          heading="4️⃣ Annotation Legend (Consistent Across Tickets)"
          id="ss-adv-legend"
          colorClass="course-color"
          headers={["Marking", "Meaning", "Use For"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "🟥 Red Box",
              col2: "Problem area",
              col3: "Broken/incorrect state",
            },
            {
              col1: "🟦 Blue Box",
              col2: "Reference/Context",
              col3: "Correct value, env/flag, source/locale",
            },
            {
              col1: "🟩 Green Box",
              col2: "Expected/Fixed",
              col3: "Post-fix evidence",
            },
            {
              col1: "➡️ Red Arrow",
              col2: "Cause → effect (fail)",
              col3: "Trigger → defect",
            },
            {
              col1: "➡️ Green Arrow",
              col2: "Cause → effect (ok)",
              col3: "Trigger → correct outcome",
            },
            {
              col1: "🔢 Step Labels",
              col2: "Sequence clarity",
              col3: "1, 2, 3… in sequential sets",
            },
          ]}
        />
        <Callout type="note" compact>
          Use the same legend org-wide so reviewers don’t relearn conventions
          per ticket.
        </Callout>

        {/* 5. File Naming for Advanced Evidence */}
        <CourseContent
          colorClass="course-color"
          heading="5️⃣ File Naming (Advanced Evidence)"
          headingLevel="h2"
          id="ss-adv-naming"
        >
          <p>
            Make filenames self-describing and traceable to runs/variants.
            Include step numbers for sequences.
          </p>
          <p>
            <strong>Pattern:</strong>{" "}
            <code>
              App(Env-Flag/Variant):Browser/OS/Device:Module:UserOrDataID:IssueOrFlow:_Step01[_DevTools|_A|_B|_Pre|_Post].png
            </code>
          </p>
          <ul>
            <li>
              Append <code>_DevTools</code> for side-by-side captures;{" "}
              <code>_A</code>/<code>_B</code> for variants.
            </li>
            <li>
              Use <code>_Pre</code>, <code>_During</code>, <code>_Post</code>{" "}
              for time-series around jobs/TTL.
            </li>
            <li>
              For videos: same base name (<code>.mp4</code>); keep &lt;30s;
              include a companion still frame.
            </li>
          </ul>
        </CourseContent>

        {/* 6. Final Advanced Checklist */}
        <CourseContent
          colorClass="check-list"
          heading="✅ Final Advanced Checklist"
          headingLevel="h2"
          id="ss-adv-checklist"
        >
          <ul>
            <li>
              Same dataset + viewport across comparisons; URL + tab title
              visible.
            </li>
            <li>
              Browser header/version shown; on mobile, attach device/OS/app
              version.
            </li>
            <li>
              UI timestamp + OS clock (and server time if relevant) for
              time-sensitive flows.
            </li>
            <li>
              DevTools: relevant tab expanded (Console/Network/CSS); request IDs
              visible.
            </li>
            <li>
              Localization: locale tag + source vs target; formats
              (date/currency) and keys/IDs.
            </li>
            <li>
              Accessibility: SR output/focus order; forced-colors/high-contrast;
              cite WCAG when obvious.
            </li>
            <li>
              Error messages: trigger + exact text + placement + surrounding UI;
              paste verbatim in ticket.
            </li>
            <li>
              Responsive: portrait/landscape and failing breakpoint labels
              (375/414/768).
            </li>
            <li>
              Caching/version drift: cache disabled vs enabled; ETag/resource
              version diffs.
            </li>
            <li>
              UI/UX: numeric measurements; overlay/side-by-side against
              mock/tokens.
            </li>
            <li>
              Annotations follow legend; filenames mirror flow/sequence; redact
              sensitive data.
            </li>
          </ul>
        </CourseContent>

        <Callout type="tip" title="Golden Rule (Advanced)" compact>
          Start with a <strong>concise collage or grid</strong> to tell the
          story at a glance, then add{" "}
          <strong>sequential steps + DevTools</strong> for root cause and
          reproducibility.
        </Callout>

        {/* Q&A (Advanced) */}
        <PrsnUttar
          id="qa-screenshots-advanced"
          dataTestId="qa-screenshots-advanced"
          ariaLabel="Q&A on Advanced Screenshots"
          heading="Advanced Screenshots"
          qaPairs={[
            {
              question: "When do I pick Annotated Collage vs Sequential?",
              answer:
                "Use Annotated Collage for short flows (≤4 screens). If annotations get dense or the flow branches, switch to Sequential with clear step labels.",
            },
            {
              question: "What DevTools details matter most?",
              answer:
                "Console errors; Network status, payload, and request/correlation IDs; CSS specificity/overrides; cache headers (ETag); timing/waterfall for perf.",
            },
            {
              question: "How do I prove a persistence bug?",
              answer:
                "Capture before → action → after with timestamps; include API/DB before/after. If intermittent, repeat the same steps 2–3 times to show pattern.",
            },
            {
              question: "What should an accessibility capture include?",
              answer:
                "Normal vs a11y side-by-side: screen reader output, focus indicators, forced-colors/high-contrast, and touch target sizes. Reference WCAG criteria where obvious.",
            },
            {
              question: "How do I show multi-browser problems reliably?",
              answer:
                "Lock viewport/zoom and dataset; present a labeled grid (Chrome/Firefox/Safari/iOS/Android) with the same state and steps.",
            },
            {
              question: "How do I document caching/version drift?",
              answer:
                "Show cache disabled vs enabled, hard reload, resource versions/ETags, and the visual or behavioral differences they cause.",
            },
            {
              question: "What about feature flags and A/B tests?",
              answer:
                "Include env, flag/variant ID, and any bucketing headers/cookies. Provide A vs B side-by-side with identical steps/data.",
            },
            {
              question: "Can I include sensitive data for clarity?",
              answer:
                "Redact/blur PII, secrets, and internal hostnames. If a value is essential (e.g., order ID), include a partial or masked form.",
            },
            {
              question: "When do I prefer video over stills?",
              answer:
                "For intermittent issues, animations, or gesture flows. Keep it short (<30s) and pair with one or two annotated still frames for key moments.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(ScreenshotsCheatSheetAdvanced);
