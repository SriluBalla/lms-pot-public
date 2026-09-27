import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
// import { L } from "vitest/dist/chunks/reporters.d.BFLkQcL6.js";

function LogsFilesCheatSheet() {
  return (
    <>
      <PrintButton
        target="#logs-files-cheatsheet"
        label="🖨 Print Logs & Files
      Checklist"
      />
      <article className="pcs-content" id="logs-files-cheetsheet-anchor">
        <CourseContent
          heading="📑 Logs & Files Cheat Sheet"
          headingLevel="h1"
          id="logs-files-cheatsheet"
        >
          <p>
            Use the right artifact for the question you’re answering, keep it
            <strong> machine-readable</strong>, and{" "}
            <strong>time-aligned</strong>.
          </p>
        </CourseContent>

        <HeroTable
          heading="📸 Screenshots / Videos"
          id="artifact-screenshots"
          colorClass="course-color"
          headers={[
            "When to Use",
            "What to Capture",
            "How to Collect",
            "Examples",
          ]}
          accessors={["when", "captures", "collect", "examples"]}
          rows={[
            {
              when: "UI issues (static)",
              captures: "Single visual state",
              collect:
                "OS snip tool / built-in screenshot; highlight problem area",
              examples: "Error banner, misaligned button, missing icon",
            },
            {
              when: "Workflows (multi-step)",
              captures: "Sequence of actions",
              collect:
                "Screen recorder (OBS, Loom, QuickTime); trim unrelated steps",
              examples: "Checkout failing step 3; login redirect loop",
            },
            {
              when: "Transient/timing-sensitive",
              captures: "Brief UI changes",
              collect: "Short GIF or MP4; loop if useful",
              examples:
                "Tooltip flicker; spinner freeze; dropdown not expanding",
            },
          ]}
        />
        <Callout
          type="tip"
          title="Best Practices for Screenshots & Recordings"
          listItems={[
            "Keep captures focused and concise.",
            "Use annotations (red=problem, blue=context, green=fix).",
            "Prefer GIFs for micro interactions.",
            "Show timestamps/system clock if timing matters.",
          ]}
        />

        <HeroTable
          heading="📜 Log Files"
          id="artifact-logs"
          colorClass="course-color"
          headers={[
            "When to Use",
            "What to Capture",
            "How to Collect",
            "Examples",
          ]}
          accessors={["when", "captures", "collect", "examples"]}
          rows={[
            {
              when: "Frontend errors",
              captures: "JS errors, stack traces",
              collect: "DevTools → Console → Save as .log",
              examples: "TypeError; CORS/auth failure",
            },
            {
              when: "Network/API issues",
              captures: "Req/resp + correlation IDs",
              collect: "DevTools → Network → Save all as HAR (with content)",
              examples: "401 on /api/payments; 500 upload with requestId",
            },
            {
              when: "Backend crashes (if accessible)",
              captures: "Server error logs by time/request",
              collect: "Export snippet or from observability tool",
              examples: "Null reference in thumbnail generator",
            },
          ]}
        />
        <Callout
          type="tip"
          title="Best Practices for Log & HAR Attachments"
          listItems={[
            "Use a clean session (incognito) to reduce noise.",
            "Include correlation IDs for fast backend trace.",
            "Redact secrets, tokens, and PII.",
            "Prefer .log or .har files over screenshots.",
          ]}
        />

        <HeroTable
          heading="📊 Exported Data"
          id="artifact-exported-data"
          colorClass="course-color"
          headers={[
            "When to Use",
            "What to Capture",
            "How to Collect",
            "Examples",
          ]}
          accessors={["when", "captures", "collect", "examples"]}
          rows={[
            {
              when: "Totals mismatch",
              captures: "CSV/XLSX rows vs UI totals",
              collect: "Export with same filters; attach raw file",
              examples: "UI $10,000 vs export $9,850",
            },
            {
              when: "Missing/duplicate records",
              captures: "Export vs UI count",
              collect: "Export and compare; highlight discrepancy",
              examples: "UI 25 users vs export 20 rows",
            },
            {
              when: "Compliance/audit",
              captures: "System-of-record export",
              collect: "Attach export with timestamp; redact PII",
              examples: "Audit list; missing trail entries",
            },
          ]}
        />
        <Callout
          type="tip"
          title="Best Practices for Exported Data"
          listItems={[
            "Note the export time.",
            "Apply the same filters in UI and export.",
            "Include formulas (SUM/COUNT) to show mismatch.",
            "Redact PII before sharing externally.",
          ]}
        />

        <HeroTable
          heading="⚙️ Config / Env Files"
          id="artifact-config"
          colorClass="course-color"
          headers={[
            "When to Use",
            "What to Capture",
            "How to Collect",
            "Examples",
          ]}
          accessors={["when", "captures", "collect", "examples"]}
          rows={[
            {
              when: "API/base URL issues",
              captures: "Endpoint values",
              collect: "Share .env snippet; redact secrets",
              examples: "Prod points to old-api.company.com",
            },
            {
              when: "Feature flag mismatches",
              captures: "Flag diffs across envs",
              collect: "Export config.json; highlight changes",
              examples: "FEATURE_NEW_DASHBOARD missing in QA",
            },
            {
              when: "Build/env failures",
              captures: "Env variables/build configs",
              collect: "Attach relevant .env/config section",
              examples: "Missing DB string; wrong OAuth client",
            },
          ]}
        />
        <Callout
          type="tip"
          title="Best Practices for Config / Env Files"
          listItems={[
            "Share only minimal snippets.",
            "Always redact credentials.",
            "Include environment name + build version.",
            "Add a diff for clarity.",
          ]}
        />

        <HeroTable
          heading="🛢️ DB Snapshots / Queries"
          id="artifact-db"
          colorClass="course-color"
          headers={[
            "When to Use",
            "What to Capture",
            "How to Collect",
            "Examples",
          ]}
          accessors={["when", "captures", "collect", "examples"]}
          rows={[
            {
              when: "Data not persisting",
              captures: "Before/after results",
              collect: "Read-only SELECT; export; timestamp",
              examples: "UI success but DB old value",
            },
            {
              when: "Duplicate/phantom records",
              captures: "Duplicate rows",
              collect: "SELECT + ORDER BY; export to CSV/TXT",
              examples: "Duplicate order rows",
            },
            {
              when: "Cross-env validation",
              captures: "Same query across envs",
              collect: "Run in QA/Prod; highlight mismatch",
              examples: "DB $975 vs dashboard $1,000",
            },
          ]}
        />
        <Callout
          type="tip"
          title="Best Practices for Database Queries"
          listItems={[
            "Run queries in read-only mode.",
            "Timestamp queries to align with report time.",
            "Export as CSV/TXT (not images).",
            "Capture before/after for change flows.",
          ]}
        />

        <HeroTable
          heading="🧩 API Requests / Responses"
          id="artifact-api"
          colorClass="course-color"
          headers={[
            "When to Use",
            "What to Capture",
            "How to Collect",
            "Examples",
          ]}
          accessors={["when", "captures", "collect", "examples"]}
          rows={[
            {
              when: "Missing fields",
              captures: "Full response JSON",
              collect: "DevTools Network; export HAR/copy JSON",
              examples: "Profile missing address",
            },
            {
              when: "Wrong status codes",
              captures: "Req+resp status",
              collect: "DevTools/Postman; save pair",
              examples: "500 vs 409 for duplicate",
            },
            {
              when: "Bad payloads",
              captures: "Request body + headers",
              collect: "Postman or curl logs; export",
              examples: "Missing token; nulls in fields",
            },
          ]}
        />
        <Callout
          type="tip"
          title="Best Practices for API Evidence"
          listItems={[
            "Include status codes and headers.",
            "Use HAR/Postman export.",
            "Redact tokens and PII.",
            "Capture 2–3 failures if intermittent.",
          ]}
        />

        <HeroTable
          heading="💥 Crash Dumps"
          id="artifact-crash"
          colorClass="course-color"
          headers={[
            "When to Use",
            "What to Capture",
            "How to Collect",
            "Examples",
          ]}
          accessors={["when", "captures", "collect", "examples"]}
          rows={[
            {
              when: "Mobile app crash",
              captures: "Device crash file",
              collect: "iOS: Xcode; Android: logcat/tombstones",
              examples: "EXC_BAD_ACCESS on upload",
            },
            {
              when: "Desktop client crash",
              captures: "OS crash dump",
              collect: "Windows .dmp; macOS crash log",
              examples: "NullReference in ReportGenerator.dll",
            },
            {
              when: "Intermittent crash",
              captures: "Multiple dumps",
              collect: "Compress; attach 2–3 dumps",
              examples: "Leak after ~10 min",
            },
          ]}
        />
        <Callout
          type="tip"
          title="Best Practices for Crash Dumps"
          listItems={[
            "Include timestamp + app version.",
            "Compress large dumps.",
            "Add steps to reproduce.",
            "Limit sharing if memory contains sensitive data.",
          ]}
        />

        <HeroTable
          heading="🧑‍🎨 Design References"
          id="artifact-design"
          colorClass="course-color"
          headers={[
            "When to Use",
            "What to Capture",
            "How to Collect",
            "Examples",
          ]}
          accessors={["when", "captures", "collect", "examples"]}
          rows={[
            {
              when: "Styling mismatches",
              captures: "UI vs spec",
              collect: "Screenshot vs Figma; annotate",
              examples: "Grey button vs blue rounded",
            },
            {
              when: "Flow differences",
              captures: "Expected vs actual path",
              collect: "Screen recording + wireframe link",
              examples: "Post-login lands on Settings",
            },
            {
              when: "Accessibility/branding",
              captures: "Design system vs UI",
              collect: "Export rules; annotated screenshot",
              examples: "Font size/color off",
            },
          ]}
        />
        <Callout
          type="tip"
          title="Best Practices for Design References"
          listItems={[
            "Include design version/date.",
            "Use annotations for clarity.",
            "Side-by-side comparisons help.",
            "Capture multiple screen sizes for responsive issues.",
          ]}
        />

        <HeroTable
          heading="✉️ Email & Chat Histories"
          id="artifact-email-chat"
          colorClass="course-color"
          headers={[
            "When to Use",
            "What to Capture",
            "How to Collect",
            "Examples",
          ]}
          accessors={["when", "captures", "collect", "examples"]}
          rows={[
            {
              when: "Context reference",
              captures: "Key suggestion/fix/clarification",
              collect: "Summarize in ticket; attach .eml/screenshot",
              examples: "Slack workaround; PM clarification",
            },
            {
              when: "Decision preservation",
              captures: "Decision + owner",
              collect: "Quote minimal excerpt; redact sensitive info",
              examples: "QA Lead approved change",
            },
            {
              when: "Supporting evidence",
              captures: "Relevant excerpt",
              collect: "Attach thread with highlight",
              examples: "Feature flag mismatch thread",
            },
          ]}
        />
        <Callout
          type="tip"
          title="Best Practices for Email/Chat References"
          listItems={[
            "Always summarize the key point in the ticket.",
            "Mention who said it.",
            "Use as reference, not primary evidence.",
            "Redact private/sensitive info.",
          ]}
        />

        <HeroTable
          heading="📜 Other Artifacts"
          id="artifact-other"
          colorClass="course-color"
          headers={[
            "When to Use",
            "What to Capture",
            "How to Collect",
            "Examples",
          ]}
          accessors={["when", "captures", "collect", "examples"]}
          rows={[
            {
              when: "External system proof",
              captures: "Third-party confirmations",
              collect: "Attach email/SMS/tool output",
              examples: "Payment success UI vs decline email",
            },
            {
              when: "Infra/resource issues",
              captures: "Hardware/infra stats",
              collect: "Monitoring screenshot; export logs",
              examples: "CPU 99% during freeze",
            },
            {
              when: "Audit/compliance",
              captures: "Audit logs/approvals",
              collect: "Export trails; signed records",
              examples: "Missing approval record",
            },
          ]}
        />
        <Callout
          type="tip"
          title="Best Practices for Supporting Artifacts"
          listItems={[
            "Attach only relevant portions.",
            "Use timestamps to align across artifacts.",
            "Cross-verify with a second artifact.",
            "Annotate mismatches clearly.",
          ]}
        />

        <HeroTable
          heading="✅ Attachments: Do’s & Don’ts"
          id="logs-files-dos-donts"
          colorClass="course-color"
          headers={["Do", "Don’t"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "Use machine-readable formats (.log, .har, .csv).",
              col2: "Don’t screenshot console or data tables.",
            },
            {
              col1: "Include timestamps & correlation IDs.",
              col2: "Don’t leave times vague or omit IDs.",
            },
            {
              col1: "Redact PII/secrets and mark redactions.",
              col2: "Don’t share tokens or personal data.",
            },
            {
              col1: "Link each attachment in the description.",
              col2: "Don’t dump files without context.",
            },
          ]}
        />

        <Callout type="tip" title="Golden Rule" compact>
          <strong>Every attachment should reduce guesswork.</strong> If it
          doesn’t make reproduction or debugging easier, refine or add context.
        </Callout>
      </article>
    </>
  );
}

export default memo(LogsFilesCheatSheet);
