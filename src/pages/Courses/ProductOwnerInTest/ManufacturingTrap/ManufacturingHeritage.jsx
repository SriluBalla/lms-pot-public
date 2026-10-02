import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import HeroTable from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import { memo } from "react";

function ManufacturingCheatSheet() {
  return (
    <>
      <Heading
        heading="SDLC Models: Core Assumptions, Traps & ROI Reality"
        headingLevel="h3"
        id="cheat-sdlc-matrix"
      / >

      <HeroTable
        heading="The 4 SDLC Models at a Glance"
        colorClass="blue"
        headers={[
          "SDLC Model",
          "Core Assumption",
          "QA Trap / Restriction",
          "Expected Value",
          "The ROI Collapse Reality",
        ]}
        accessors={["model", "assumption", "restriction", "expected", "reality"]}
        rows={[
          {
            model: "Waterfall",
            assumption: "Requirements can be frozen upfront like civil blueprints.",
            restriction: "Downstream Phase Gate; testers isolated until code freeze.",
            expected: "Total defect prevention prior to release.",
            reality: "Late discovery of architectural defects; high rework costs and launch delays.",
          },
          {
            model: "Agile / Scrum",
            assumption: "2-week sprints and story points solve architectural complexity.",
            restriction: "The Ticket Trap; QA limited to checking isolated story Acceptance Criteria.",
            expected: "Rapid sprint burndown and verified incremental features.",
            reality: "Locally optimized tickets produce an uncoordinated Chimera product with deep regressions.",
          },
          {
            model: "Scaled Agile (SAFe)",
            assumption: "Corporate PI planning and Release Trains coordinate enterprise quality.",
            restriction: "Domain siloing; quality evaluated via dependency boards rather than running code.",
            expected: "Predictable enterprise alignment and cross-team synchronicity.",
            reality: "High ceremony overhead with minimal stability gains; systemic gaps go undetected between squads.",
          },
          {
            model: "DevOps & CI/CD",
            assumption: "Writing automated scripts to check every path replaces human testing.",
            restriction: "Script Maintenance Tax; engineering bandwidth spent fixing flaky UI checks.",
            expected: "Continuous, zero-touch deployment with high confidence.",
            reality: "Green build illusion; scripts verify known paths while unexpected production edge cases fail.",
          },
        ]}
      />

      <div style={{ marginTop: "2rem" }}>
        <Callout variant="tip">
          <strong>Key Mental Models for Module 1:</strong>
          <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem", lineHeight: "1.6" }}>
            <li><strong>Creation vs. Reproduction:</strong> In manufacturing, design cost is upfront and reproduction is expensive. In software, reproduction is free and every feature is pure invention.</li>
            <li><strong>Checking vs. Testing:</strong> Checking is algorithmic confirmation of known criteria. Testing is empirical, human exploration of how the running product behaves.</li>
            <li><strong>The Settled Threshold:</strong> You cannot weigh a baby before it is born. The POT tests working software deployed in lower environments, avoiding mid-sprint code churn.</li>
            <li><strong>The Ticket Trap:</strong> Optimizing individual Jira tickets without looking across services creates an uncoordinated Chimera system.</li>
          </ul>
        </Callout>
      </div>
      </>
      );
}

      export default memo(ManufacturingCheatSheet);