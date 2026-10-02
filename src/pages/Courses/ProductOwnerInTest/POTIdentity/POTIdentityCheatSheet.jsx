import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import HeroTable from "@components/Course/Table";
import PrintButton from "@components/Button/PrintButton";
import { memo } from "react";

function POTIdentityCheatSheet() {
  return (
    <>
      <CourseContent
        heading="Chapter 2 Cheat Sheet: The POT Identity & Architectural Mission"
        headingLevel="h2"
        colorClass="head-color"
        id="pot-identity-cheatsheet"
      >
        <p>
          A consolidated operational summary of the Product Owner in Test (POT) role, core boundaries, daily routines, full-stack exploration rules, and governance models[cite: 3, 4, 8]. Designed for rapid review and high-retention study[cite: 8, 17].
        </p>
        <div style={{ margin: "1rem 0" }}>
          <PrintButton targetId="pot-cheatsheet-print-area" />
        </div>
      </CourseContent>

      <div id="pot-cheatsheet-print-area">
        {/* Core Identity & Rules */}
        <Callout variant="tip">
          <strong>Fundamental POT Axioms:</strong>
          <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem", lineHeight: "1.6" }}>
            <li>
              <strong>One POT per Product:</strong> Ensures singular vision, deep ownership, and an uncompromised product map[cite: 3, 4].
            </li>
            <li>
              <strong>Structural Autonomy:</strong> Operates parallel to the engineering delivery squads, not within sprint delivery quotas or ticket burn-downs[cite: 3, 4, 8].
            </li>
            <li>
              <strong>Truth Over Requirements:</strong> Testing investigates the living software reality independently of written tickets or static PRD claims[cite: 4, 10, 20].
            </li>
            <li>
              <strong>Primary Deliverable:</strong> The Check Case—an authoritative functional blueprint documenting actual system behavior[cite: 3, 10]. Defects are treated as opportunities for improvement rather than performance metrics[cite: 3, 10, 20].
            </li>
            <li>
              <strong>The Advisory Gate:</strong> Releases are a joint business-engineering decision[cite: 3, 4]. The POT provides clear risk profiles and live demos without acting as a bottleneck gatekeeper[cite: 3, 4, 22].
            </li>
          </ul>
        </Callout>

        {/* 3 Quality Roles Matrix */}
        <HeroTable
          heading="The Three Quality Disciplines Compared"
          headingLevel="h3"
          colorClass="blue"
          headers={["Role", "Structural Placement", "Core Focus", "Primary Artifact"]}
          accessors={["role", "placement", "focus", "artifact"]}
          rows={[
            {
              role: "Quality Assistant (QA)",
              placement: "Embedded in sprint delivery squad[cite: 3, 8].",
              focus: "Ticket-level verification and story Acceptance Criteria[cite: 3, 4].",
              artifact: "Pass/Fail logs, bug tickets, story checklists[cite: 3, 8].",
            },
            {
              role: "SDET",
              placement: "Engineering / Tooling squad[cite: 3, 4].",
              focus: "Automation infrastructure, test runners, CI/CD pipeline checks[cite: 3, 4].",
              artifact: "Test harness frameworks, automated check suites[cite: 3, 4].",
            },
            {
              role: "Product Owner in Test (POT)",
              placement: "Autonomous / Aligned directly to Product[cite: 3, 4].",
              focus: "End-to-end product integrity, cross-service workflows, data truth[cite: 3, 4, 8].",
              artifact: "Living Check Cases, verified test data wikis, product demos[cite: 3, 4, 8].",
            },
          ]}
        />

        {/* Daily Routine Matrix */}
        <HeroTable
          heading="Daily Operations: Embedded QA vs. POT"
          headingLevel="h3"
          colorClass="lite-blue"
          headers={["Operational Dimension", "Embedded QA", "Product Owner in Test (POT)"]}
          accessors={["dimension", "qa", "pot"]}
          rows={[
            {
              dimension: "Morning Routine",
              qa: "Standup status sync, checking assigned Jira tickets[cite: 4].",
              pot: "Audits server logs, queries DB records, reviews PR merges[cite: 4, 14].",
            },
            {
              dimension: "Execution Scope",
              qa: "Acceptance Criteria on current sprint stories[cite: 3, 4].",
              pot: "Exploratory testing across end-to-end user journeys[cite: 3, 4].",
            },
            {
              dimension: "Code Access",
              qa: "Rarely inspects repo; relies on packaged builds[cite: 4].",
              pot: "Read-only repo access to inspect schemas, logic, and PR diffs[cite: 4, 14].",
            },
            {
              dimension: "Handling Blockers",
              qa: "Flags ticket as 'Blocked' and waits for developers[cite: 4].",
              pot: "Inspects network payloads and DB state to isolate breakdown root causes[cite: 4, 14].",
            },
            {
              dimension: "Sprint Milestone",
              qa: "Burndown to zero tickets closed[cite: 4].",
              pot: "Live system demo showing data flows and Check Case readiness[cite: 3, 4, 14].",
            },
          ]}
        />

        {/* 360 Full-Stack Audit Protocol */}
        <HeroTable
          heading="The 360° Software Integrity Layers"
          headingLevel="h3"
          colorClass="blue"
          headers={["Layer", "Verification Target", "Inspection Method", "Risk Uncovered"]}
          accessors={["layer", "target", "method", "risk"]}
          rows={[
            {
              layer: "User Interface (UI)",
              target: "Visual layout, interactivity, user state[cite: 4, 25].",
              method: "Direct exploratory interaction[cite: 4, 25].",
              risk: "Broken workflows, visual overlap, cognitive friction[cite: 4, 20].",
            },
            {
              layer: "Network & API",
              target: "HTTP status codes, headers, JSON payloads[cite: 4, 14].",
              method: "DevTools Network tab, Postman/cURL[cite: 4, 14].",
              risk: "Zombie 200 OKs, payload drops, unhandled 500 errors[cite: 4, 14, 20].",
            },
            {
              layer: "Database (Persistence)",
              target: "Record integrity, foreign keys, audit timestamps[cite: 4, 14].",
              method: "Direct read-only SQL queries[cite: 4, 14].",
              risk: "Data corruption, orphaned records, silent write drops[cite: 4, 14].",
            },
            {
              layer: "Codebase & Logic",
              target: "PR diffs, migrations, service schemas[cite: 4, 14].",
              method: "Read-only repository access[cite: 4, 14].",
              risk: "Hidden edge cases, unhandled nulls, untested branches[cite: 4, 14].",
            },
          ]}
        />

        {/* Boundary Rules */}
        <HeroTable
          heading="Enterprise Boundaries: What POT Is vs. Is NOT"
          headingLevel="h3"
          colorClass="lite-blue"
          headers={["Dimension", "What the POT IS", "What the POT IS NOT"]}
          accessors={["dimension", "is", "isNot"]}
          rows={[
            {
              dimension: "Defect Responsibility",
              is: "System documentarian and explorer of product truth[cite: 3, 4, 25].",
              isNot: "Dedicated bug hunter or ticket sign-off clerk[cite: 3, 4, 25].",
            },
            {
              dimension: "Acceptance Criteria",
              is: "Explores software behavior beyond written specs[cite: 3, 4, 20].",
              isNot: "Validator of sprint ticket acceptance criteria[cite: 3, 4, 25].",
            },
            {
              dimension: "Release Authority",
              is: "Advises leaders via live demos and risk profiles[cite: 3, 4, 25].",
              isNot: "Deployment gatekeeper or sole owner of product quality[cite: 3, 4, 25].",
            },
            {
              dimension: "Team Hierarchy",
              is: "Independent systems interpreter[cite: 3, 4, 8].",
              isNot: "QA manager or direct supervisor of sprint engineers[cite: 3, 4, 25].",
            },
          ]}
        />
      </div>
    </>
  );
}

export default memo(POTIdentityCheatSheet);