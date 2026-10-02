import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import PrsnUttar from "@components/Course/PrsnUttar";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import { memo } from "react";

function ManufacturingCheatSheet() {
  return (
    <>
      <Heading
        heading="SDLC Models: Assumptions, Traps & ROI Reality"
        headingLevel="h2"
        id="cheat-sdlc-matrix"
      />

      <CourseContent
        heading="The 1960s Mainframe Pivot & The Borrowed Factory Blueprint"
        colorClass="lite-blue-r"
        id="manufacturing-heritage"
        imageSrc="images/why/qcBefore.png"
        imagePosition="right"
        imageAlt="Quality Control in physical manufacturing vs digital software"
      >
        <p>
          Quality Assurance (QA) has long been accepted as an established phase in software engineering. Yet delivery frameworks across six decades—from early Waterfall to modern Agile, Scrum, and CI/CD pipelines—did not formulate an indigenous theory of software quality. They borrowed their operating models directly from <b>physical manufacturing assembly lines and civil engineering blueprints</b>.
        </p>
        <p>
          During the dawn of commercial mainframe computing in the 1960s, programming transitioned from an academic novelty to mission-critical infrastructure in defense, transportation, and banking. Hardware was physically unyielding, punch cards allowed zero margin for error, and deployment failures cost hundreds of thousands of dollars to recompile.
        </p>
        <p>
          Lacking an established paradigm for abstract logic, engineering directors reached for the only proven industrial discipline available: <b>Frederick Taylor’s scientific management and industrial division of labor</b>. The premise was simple: spend months drafting blueprints up front, freeze requirements, assign modular assembly tasks to programmers, and place <b>Quality Control (QC)</b> at the tail end of the conveyor belt to inspect identical outputs against a static checklist.
        </p>
      </CourseContent>

      <Callout variant="warning">
        <strong>The Assembly Line Fallacy:</strong> In a factory, Quality Control checks reproduction fidelity on identical units. In software, reproduction is instantaneous and free. Applying assembly-line inspection checklists to a living, evolving digital product optimizes for ticket sign-offs while systematically blinding teams to architectural stability and runtime context.
      </Callout>

      <Table
        heading="The 4 SDLC Models at a Glance"
        headingLevel="h3"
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

      <div>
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

      <PrsnUttar
        heading="Probing the Factory Heritage"
        id="prsn-manufacturing-heritage"
        qaPairs={[
          {
            question: "Why did software engineering borrow from manufacturing instead of creating its own methodology?",
            answer:
              "In the 1960s, software had no precedent. Large enterprises were spending millions building mainframe programs with punch cards. Engineering managers came from mechanical, electrical, or civil engineering backgrounds. To justify budgets to corporate boards, they mapped software to civil blueprints and factory assembly lines because it was the only management language industry executives understood.",
          },
          {
            question: "Is Quality Control bad in physical manufacturing?",
            answer:
              "No, it is remarkably effective for physical goods. If Toyota stamps out 10,000 car doors, verifying that door #4,200 matches the blueprint tolerance to 0.01 mm ensures high quality. The failure is not in QC itself, but in pretending that writing creative, mutating software code is the same thing as stamping identical steel doors.",
          },
        ]}
      />
    </>
  );
}

export default memo(ManufacturingCheatSheet);