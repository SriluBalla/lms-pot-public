// src/pages/LMS/IssueEvidence/ScreenshotsCheatSheet.jsx
import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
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
        {/* Title */}
        <CourseContent
          heading="📸 Screenshots Cheat Sheet (Basics)"
          headingLevel="h1"
          id="ss-cheat-title"
          dataTestId="ss-cheat-title"
          ariaLabel="Screenshots cheat sheet basics"
        >
          <p>
            A one-page reference for capturing{" "}
            <strong>clear, contextual, and trustworthy</strong> screenshot
            evidence. Covers the essentials: when to capture, how to annotate,
            what time data to show, and how to name evidence files so they
            remain useful long after the fix.
          </p>
          <Callout type="warning" compact>
            Redact PII, secrets, tokens, and customer identifiers before
            sharing. Verify legibility at ~75% zoom and in print preview.
          </Callout>
        </CourseContent>

        {/* 1. When Screenshots Help Most */}
        <HeroTable
          heading="1️⃣ When Screenshots Help Most"
          id="ss-when"
          dataTestId="ss-when"
          headers={["Scenario", "What to Capture"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "🧱 Layout / Visual Bugs",
              col2: "Full page or module with issue area highlighted (overlap, truncation, scaling). Keep header/title visible for identity.",
            },
            {
              col1: "⚠️ Error Messages / Notifications",
              col2: "Exact wording and codes + surrounding UI (trigger, field, button). Include URL or screen title.",
            },
            {
              col1: "📊 Data Display Problems",
              col2: "Wrong/missing values with labels and a correct reference in frame (e.g., total vs subtotal).",
            },
            {
              col1: "🎬 Actions Fail Visually",
              col2: "Before/After pair showing the attempted action and the unchanged/incorrect result.",
            },
            {
              col1: "🌐 Cross-Browser / Device",
              col2: "Side-by-side captures labeled (Chrome/Safari/iOS/Android) with identical scenario and viewport.",
            },
            {
              col1: "🕒 Time-Sensitive Issues",
              col2: "UI timestamp + OS clock/time zone; add server/API timestamps where possible.",
            },
          ]}
        />

        {/* 2. Capture Scope */}
        <HeroTable
          heading="2️⃣ Capture Scope (Right Frame)"
          id="ss-scope"
          dataTestId="ss-scope"
          headers={["Scope", "Use When", "Tip"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "🖥 Whole Screen",
              col2: "Multi-app/system flows.",
              col3: "Hide unrelated windows; redact PII.",
            },
            {
              col1: "🪟 Whole App",
              col2: "Header/nav/footer matter.",
              col3: "Show URL/tab title or screen title.",
            },
            {
              col1: "📐 Section / Module",
              col2: "Most issues (form, table, panel).",
              col3: "Keep enough context to orient reviewers.",
            },
            {
              col1: "🎯 Single Element",
              col2: "Typos or one control’s state.",
              col3: "Pair with a wider shot if location is unclear.",
            },
          ]}
        />

        {/* 3. Annotation Legend */}
        <HeroTable
          heading="3️⃣ Annotation Legend (Consistent & Accessible)"
          id="ss-legend"
          dataTestId="ss-legend"
          headers={["Marking", "Meaning", "Use For"]}
          accessors={["col1", "col2", "col3"]}
          rows={[
            {
              col1: "🟥 Red Box",
              col2: "Problem",
              col3: "Broken/wrong/unexpected",
            },
            {
              col1: "🟦 Blue Box",
              col2: "Context",
              col3: "Correct value, setup/env flag",
            },
            {
              col1: "🟩 Green Box",
              col2: "Resolved",
              col3: "Expected or post-fix state",
            },
            {
              col1: "➡️ Red Arrow",
              col2: "Cause → effect (fail)",
              col3: "Action that triggers defect",
            },
            {
              col1: "➡️ Green Arrow",
              col2: "Cause → effect (fix)",
              col3: "Action after fix → correct outcome",
            },
          ]}
        />
        <Callout type="note" compact>
          Pair color with labels/shapes so meaning survives dark mode, print,
          and color-blind scenarios. Place labels <strong>outside</strong> boxes
          when possible; keep arrows short and non-overlapping.
        </Callout>

        {/* 4. File Naming */}
        <CourseContent
          heading="4️⃣ File Naming (Make Evidence Searchable)"
          id="ss-naming"
          dataTestId="ss-naming"
          ariaLabel="File naming guidance for screenshots"
        >
          <p>
            A screenshot file should describe itself, just like an issue title.
            Keep names short, scannable, and consistent.
          </p>
          <p>
            <strong>Template:</strong>{" "}
            <code>App_Area_ScreenOrObject_Symptom[_State|StepN].ext</code>
          </p>
          <ul className="wrap-anywhere">
            <li>
              Use <strong>_</strong> or <strong>-</strong> consistently (avoid
              spaces/colons). Example:{" "}
              <code>Web_Checkout_CartSummary_PromoRejects_Step2.png</code>
            </li>
            <li>
              Mirror the <strong>issue title</strong> keywords
              (area/object/symptom).
            </li>
            <li>
              Add <strong>sequence or state</strong>: <code>Before</code>,{" "}
              <code>After</code>, <code>Step1</code>, <code>Step2</code>,{" "}
              <code>A</code>/<code>B</code>.
            </li>
            <li>
              Optional time suffix for sorting:{" "}
              <code>2025-09-16T14-03-10Z</code> (ISO-8601-friendly).
            </li>
          </ul>
          <Callout type="warning" compact>
            Rename default system files (e.g., <code>Screenshot (24).png</code>,
            <code>IMG_20250916.png</code>) before attaching—generic names slow
            triage and confuse sequences.
          </Callout>
        </CourseContent>

        {/* 5. Time Evidence Checklist (expanded) */}
        <CourseContent
          id="time-checklist"
          dataTestId="time-checklist"
          ariaLabel="Checklist for timestamp evidence"
          heading="5️⃣ Time Evidence Checklist"
          colorClass="check-list"
        >
          <section aria-labelledby="time-checklist" className="wrap-anywhere">
            <h3>Include ✅</h3>
            <ul>
              <li>
                <strong>Visible clock or app timestamp:</strong> Show the OS
                clock (taskbar/menubar) or the app’s timestamp to anchor the
                evidence in real time.
              </li>
              <li>
                <strong>Timezone label (IANA):</strong> Capture TZ or offset
                (e.g., <code>America/New_York</code>, <code>UTC+05:30</code>)
                for log correlation across regions.
              </li>
              <li>
                <strong>Server/API timestamp:</strong> Include API response
                fields, HTTP <code>Date</code> header, or server log time to
                align frontend with backend.
              </li>
              <li>
                <strong>Sequence order (A → B → C):</strong> Label short
                sequences to show progression and timing gaps.
              </li>
              <li>
                <strong>TTL / job interval:</strong> Note cache durations,
                validity windows, or cron intervals that define expected timing.
              </li>
              <li>
                <strong>ISO-8601 file names:</strong> Optional sortable suffix
                like <code>2025-09-16T14-03-10Z</code> for clarity.
              </li>
            </ul>

            <h3>Notes</h3>
            <ul>
              <li>
                <strong>Capture at least two points in time:</strong> One shot
                can miss drift; a second proves progression.
              </li>
              <li>
                <strong>Note DST or offsets:</strong> Boundary shifts hide bugs;
                record which rules applied.
              </li>
              <li>
                <strong>Keep timestamps unobstructed:</strong> Don’t cover
                clocks or labels with boxes/arrows.
              </li>
            </ul>

            <Callout type="tip" compact>
              If clocks might drift, add a quick reference (e.g.,{" "}
              <strong>time.is</strong>) to show skew in seconds between client
              and a reliable source.
            </Callout>
          </section>
        </CourseContent>

        {/* 6. Final Checklist */}
        <CourseContent
          heading="✅ Final Checklist"
          id="ss-checklist"
          dataTestId="ss-checklist"
          ariaLabel="Final checklist for screenshots"
        >
          <ul>
            <li>URL + tab/screen title visible when relevant.</li>
            <li>Env banner / feature flags visible if relevant.</li>
            <li>Time evidence added for time-sensitive issues.</li>
            <li>Annotations consistent: 🟥 problem, 🟦 context, 🟩 fix.</li>
            <li>Readable resolution; uncluttered highlights; high contrast.</li>
            <li>
              Descriptive file name aligned with issue name (no spaces/colons).
            </li>
            <li>PII redacted; captions in ticket reference each image.</li>
          </ul>
          <Callout type="tip" title="Golden Rule" compact>
            Show <strong>context first</strong>, then focus. One glance should
            answer:{" "}
            <strong>where you are, what happened, and why it matters</strong>.
          </Callout>
        </CourseContent>

        {/* Q&A */}
        <PrsnUttar
          id="qa-screenshots-basics"
          dataTestId="qa-screenshots"
          ariaLabel="Q&A on Screenshot Basics"
          heading="Screenshots (Basics) — Prasn Uttar"
          qaPairs={[
            {
              question: "When should I attach a screenshot to an issue?",
              answer:
                "Use screenshots for visual/stateful problems: layout breaks, error messages, incorrect data, device differences, and time-sensitive states. They deliver instant, shareable proof.",
            },
            {
              question: "How much of the screen should I capture?",
              answer:
                "Enough to prove identity and context: whole screen for cross-app flows, app for nav/header context, section for most issues, element for typos—paired with a wider shot if needed.",
            },
            {
              question: "How do I annotate without clutter?",
              answer:
                "Use a consistent legend (Red=Problem, Blue=Context, Green=Resolved). Keep arrows short and non-overlapping; place labels outside boxes; split into A/B/C if crowded.",
            },
            {
              question: "What should time evidence include?",
              answer:
                "UI timestamp, OS clock, timezone, and when possible a server/API timestamp. For timed flows, capture A → B → C and note expected vs observed timing.",
            },
            {
              question: "How should I name screenshot files?",
              answer:
                "Template: App_Area_ScreenOrObject_Symptom[_State|StepN].ext. Use underscores or hyphens, mirror issue title terms, and optionally add an ISO-8601 suffix for sorting.",
            },
            {
              question: "What’s the golden rule of screenshots?",
              answer:
                "Show context first, then focus. A reviewer should understand location, problem, and impact at a glance.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(ScreenshotsCheatSheet);
