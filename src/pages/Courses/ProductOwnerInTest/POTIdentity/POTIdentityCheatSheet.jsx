import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IntroducingPOTCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-introducing-pot"
        label="🖨 Print Introducing Product Owner in Test Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-introducing-pot">
        <Heading
          heading="🖨 Introducing Product Owner in Test: Cheat Sheet"
        />

        <CourseContent id="introducing-pot-cheatsheet-intro">
          <p>
            The <strong>Product Owner in Test (POT)</strong> is an autonomous product evaluator dedicated to holistic software integrity, runtime behavior, and structural truth. This cheat sheet summarizes the operational boundaries, the tripartite quality structure, full-stack exploration layers, and the governance advisory model.
          </p>
        </CourseContent>

        <Table
          heading="🏛️ The Quality Triad: Structural Boundaries"
          headingLevel="h3"
          id="cheatsheet-quality-triad"
          colorClass="blue"
          headers={[
            "Dimension",
            "Quality Assurance (QA)",
            "SDET / Automation Engineer",
            "Product Owner in Test (POT)",
          ]}
          accessors={["dimension", "qa", "sdet", "pot"]}
          rows={[
            {
              dimension: "Operational Alignment",
              qa: "Embedded inside active Scrum delivery squads.",
              sdet: "Platform engineering or shared automation pods.",
              pot: "Autonomous product custodian; parallel to engineering squads.",
            },
            {
              dimension: "Primary Objective",
              qa: "Story verification and sprint backlog burndown.",
              sdet: "Test automation infrastructure and pipeline speed.",
              pot: "Full-stack software truth and system integrity.",
            },
            {
              dimension: "Primary Deliverable",
              qa: "Bug reports and in-sprint card sign-offs.",
              sdet: "Playwright test suites, CI runners, and mocks.",
              pot: "Living Check Cases, Diagnostic Maps, and product demos.",
            },
            {
              dimension: "Scope Limit",
              qa: "Confined to the isolated Jira ticket boundary.",
              sdet: "Confined to code-level test harnesses and scripts.",
              pot: "Entire integrated application across UI, API, and DB.",
            },
          ]}
        />

        <Table
          heading="🔍 360° Product Exploration vs. Surface Checking"
          headingLevel="h3"
          id="cheatsheet-360-exploration"
          colorClass="lite-blue"
          headers={["Architectural Layer", "Focus of Investigation", "Systemic Trap Uncovered"]}
          accessors={["layer", "focus", "trap"]}
          rows={[
            {
              layer: "User Interface (UI)",
              focus: "Visual layout, interaction states, input handling, and usability.",
              trap: "Surface cosmetic validation hiding broken backend transactions.",
            },
            {
              layer: "Network & API",
              focus: "HTTP payloads, status codes, response timing, and contract schemas.",
              trap: "The 'Zombie 200' where the UI indicates success despite an API failure.",
            },
            {
              layer: "Database & Persistence",
              focus: "Direct SQL queries, foreign key constraints, audit logs, and table mutations.",
              trap: "Data loss, null state writes, and dropped records that bypass the UI.",
            },
            {
              layer: "Codebase & Logic",
              focus: "Read-only PR reviews, migration scripts, and application service logic.",
              trap: "Undocumented assumptions and hidden regression paths.",
            },
          ]}
        />

        <Table
          heading="⚖️ Governance: Gatekeeper vs. Advisory Model"
          headingLevel="h3"
          id="cheatsheet-governance-models"
          colorClass="dont"
          headers={["Governance Factor", "The Broken Gatekeeper Model", "The POT Advisory Model"]}
          accessors={["factor", "gatekeeper", "advisory"]}
          rows={[
            {
              factor: "Authority Dynamic",
              gatekeeper: "QA holds release veto power at pipeline end.",
              advisory: "Release is a business risk decision owned by PO and Tech Lead.",
            },
            {
              factor: "Team Relationship",
              gatekeeper: "Adversarial; high friction against sprint delivery.",
              advisory: "Collaborative; provides objective truth and risk evaluation.",
            },
            {
              factor: "Failure Accountability",
              gatekeeper: "QA is made the convenient scapegoat for release bugs.",
              advisory: "Quality and risk are collective organizational responsibilities.",
            },
            {
              factor: "Release Channel",
              gatekeeper: "Static spreadsheets and burndown clearance emails.",
              advisory: "Live product demonstrations with running software.",
            },
          ]}
        />

        <Callout type="tip" title="📌 Core Operational Axioms" compact>
          <strong>1. One POT per Product:</strong> Structural autonomy requires independence from individual developer squads to avoid sprint-velocity conflicts of interest.
          <br />
          <strong>2. The Settled Threshold:</strong> Testing begins only when working, integrated software is deployed and tangible—not during mid-sprint code churn.
          <br />
          <strong>3. The Primary Asset:</strong> Bugs are an inevitable byproduct of exploration, not the goal. The primary deliverable is the <strong>Check Case</strong>—the living blueprint of product truth.
        </Callout>

        <PrsnUttar
          heading="Introducing the POT"
          headingLevel="h3"
          id="cheatsheet-introducing-pot-prsn"
          qaPairs={[
            {
              question: "Why can't the POT report directly to the Scrum Master or Engineering Lead?",
              answer:
                "Reporting inside sprint delivery creates an immediate structural conflict of interest. Sprint metrics incentivize rapid card closure over architectural depth. Autonomous positioning ensures evaluations remain objective.",
            },
            {
              question: "What is the Settled Threshold rule?",
              answer:
                "The principle that software must be working, integrated, and deployed before deep exploratory testing occurs. Testing premature code churn burns hours on throwaway assertions.",
            },
            {
              question: "How does the POT prevent the Zombie 200 trap?",
              answer:
                "By validating frontend actions simultaneously across the browser network tab, API payload responses, and direct SQL queries in the database.",
            },
            {
              question: "What is the purpose of the mandatory Product Demonstration?",
              answer:
                "To walk business and technical leaders through living Check Cases in running environments, revealing system reality, data flow, and operational risks firsthand.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(IntroducingPOTCheatSheet);