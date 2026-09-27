import PrintButton from "@components/Button/PrintButton";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function IPCheatSheet() {
  return (
    <article
      className="pcs-content"
      id="issue-prioritization-cheatsheet"
      data-testid="issue-prioritization-cheatsheet"
      aria-label="Software Issue Prioritization Cheat Sheet"
    >
      <PrintButton
        target="#issue-prioritization-cheatsheet"
        label="🖨 Print Issue Prioritization Cheat Sheet"
      />

      <CourseContent
        heading="📑 Software Issue Prioritization Cheat Sheet"
        id="issue-prioritization-checklist"
        headingLevel="h1"
      >
        <p>
          Use this cheat sheet to quickly triage issues by considering{" "}
          <strong>Scope</strong> (what is affected), <strong>Severity</strong>{" "}
          (how bad it is), and the resulting <strong>Final Priority</strong>{" "}
          (when it must be fixed). This framework is a guide only — always apply
          judgment based on context, users, and business needs.
        </p>
      </CourseContent>

      <HeroTable
        heading="🔎 Issue Scope (Rows)"
        id="scope-table"
        headers={["Scope", "Examples"]}
        accessors={["scope", "examples"]}
        rows={[
          {
            scope: "🎨 UI",
            examples:
              "Typos, broken icons, spacing/alignment issues, missing favicon",
          },
          {
            scope: "🧭 UX",
            examples:
              "Confusing flows, poor responsiveness, ambiguous error messages",
          },
          {
            scope: "📊 Data",
            examples:
              "Incorrect totals, corrupted records, failures saving or loading data",
          },
          {
            scope: "⚙️ Function",
            examples:
              "Broken form submissions, failed document generation, bad search filters",
          },
          {
            scope: "💻 System",
            examples:
              "Server crash, API/db failure, widespread login failure, major security bug",
          },
        ]}
      />

      <HeroTable
        heading="📉 Issue Severity (Columns)"
        id="severity-table"
        headers={["Severity", "Definition / Examples"]}
        accessors={["severity", "definition"]}
        rows={[
          {
            severity: "🟢 Minor",
            definition:
              "Cosmetic issues (typos, color mismatch). Workarounds trivial.",
          },
          {
            severity: "🟡 Average",
            definition:
              "Small defects or inconsistencies. Workaround = extra click or refresh.",
          },
          {
            severity: "🟠 Major",
            definition:
              "Significant non-critical failure. Workarounds non-trivial (switch tools, contact support).",
          },
          {
            severity: "🔴 Critical",
            definition:
              "Core feature unavailable, risk of data loss, severe degradation for many users.",
          },
          {
            severity: "⛔ Blocker",
            definition:
              "System or mission-critical feature unusable with no workaround. Demands immediate fix.",
          },
        ]}
      />

      <HeroTable
        heading="🚦 Final Priority (Cells)"
        id="priority-table"
        headers={["Priority", "Action / Resolution Target"]}
        accessors={["priority", "action"]}
        rows={[
          {
            priority: "🟢 Low",
            action:
              "Fix during maintenance or polishing. Target: 7–30 days (next sprint or maintenance window).",
          },
          {
            priority: "🟡 Medium",
            action:
              "Fix within the current sprint. Target: 3–7 days. Maintains trust/confidence.",
          },
          {
            priority: "🔴 High",
            action:
              "Fix immediately. Target: 24h–3 days. Pause features if needed, assign resources.",
          },
          {
            priority: "✨ Trivial",
            action:
              "Polish cosmetic/text issues. Low risk, but important for brand professionalism.",
          },
          {
            priority: "⚠️ Danger (Security)",
            action:
              "Prioritize urgently even if users are not blocked. Security vulnerabilities demand immediate patching.",
          },
        ]}
      />
    </article>
  );
}

export default memo(IPCheatSheet);
