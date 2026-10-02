import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ManufacturingCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-manufacturing-trap"
        label="🖨 Print Manufacturing vs Software Development"
      />

      <article className="pcs-content" id="cheat-manufacturing-trap">
        <Heading
          heading="🖨 The Manufacturing Trap & The Broken QA Landscape: Cheat Sheet"
          />
        <CourseContent
          id="manufacturing-trap-cheatsheet"
        >
          <p>
            Software is never mass-produced; it is designed and invented once. 
            This cheat sheet summarizes why borrowing assembly-line practices fails digital systems, 
            how traditional delivery models trap testing into low-ROI silos, and how the 
            <strong> Product Owner in Test (POT)</strong> reclaims holistic product integrity.
          </p>
        </CourseContent>

        <Table
          heading="⚖️ Creation vs. Reproduction: The Core Divide"
          headingLevel="h3"
          id="cheatsheet-creation-reproduction"
          colorClass="dont"
          headers={["Physical Manufacturing (Reproduction)", "Software Engineering (Invention)"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "Heavy upfront design cost; reproduction per unit is expensive.",
              col2: "Reproduction cost is zero; every feature and build is pure invention.",
            },
            {
              col1: "Material properties are invariant (steel and rubber obey static physics).",
              col2: "Dynamic execution environments (browsers, network latencies, database states).",
            },
            {
              col1: "Quality Control verifies identical tolerance against a frozen blueprint.",
              col2: "Testing investigates runtime behavior, data persistence, and system cohesion.",
            },
            {
              col1: "Defective units are thrown into scrap without altering tooling.",
              col2: "Defects reside in the logic itself; late discovery requires re-architecture.",
            },
          ]}
        />

        <Table
          heading="🏗️ The 4 SDLC Models: Assumptions, Traps & The ROI Collapse"
          headingLevel="h3"
          id="cheatsheet-sdlc-models"
          colorClass="blue"
          headers={[
            "SDLC Model",
            "Core Assumption",
            "QA Trap / Restriction",
            "The ROI Reality",
          ]}
          accessors={["model", "assumption", "restriction", "reality"]}
          rows={[
            {
              model: "Waterfall",
              assumption: "Requirements can be frozen upfront like civil blueprints.",
              restriction: "Late Phase Gate; testers isolated until code freeze.",
              reality: "Catastrophic rework costs when architectural flaws surface at release.",
            },
            {
              model: "Agile / Scrum",
              assumption: "2-week sprints and story points resolve architectural complexity.",
              restriction: "The Ticket Trap; QA limited to checking isolated story criteria.",
              reality: "Locally optimized tickets produce an uncoordinated, fractured Chimera product.",
            },
            {
              model: "Scaled Agile (SAFe)",
              assumption: "Multi-tiered PI planning aligns enterprise delivery at scale.",
              restriction: "Domain siloing; quality measured by Jira cards rather than running code.",
              reality: "Agile Theater; high ceremony costs with systemic bugs slipping between teams.",
            },
            {
              model: "DevOps & CI/CD",
              assumption: "Automated test scripts replace the need for human testing.",
              restriction: "Script Maintenance Tax; teams spend sprint bandwidth fixing flaky UI tests.",
              reality: "Green build illusion; scripts verify known paths while unexpected edge cases fail.",
            },
          ]}
        />

        <Table
          heading="🔄 Paradigm Shift: Traditional QA vs. Product Owner in Test (POT)"
          headingLevel="h3"
          id="cheatsheet-qa-vs-pot"
          colorClass="lite-blue"
          headers={["Operational Dimension", "Traditional QA Mindset", "Product Owner in Test (POT)"]}
          accessors={["dimension", "qa", "pot"]}
          rows={[
            {
              dimension: "Primary Focus",
              qa: "Checking user stories and confirming Acceptance Criteria.",
              pot: "Investigating software reality, data persistence, and holistic product health.",
            },
            {
              dimension: "Testing Scope",
              qa: "Granular; strictly bound to sprint tickets and isolated stories.",
              pot: "Entire product ecosystem: UI workflows, API contracts, and database tables.",
            },
            {
              dimension: "Timing of Entry",
              qa: "Mid-sprint during development, testing unstable code churn.",
              pot: "When software is tangible and testable ('You cannot weigh a baby before it is born').",
            },
            {
              dimension: "Primary Artifact",
              qa: "Transient pass/fail logs, ticket sign-offs, and defect lists.",
              pot: "Durable Check Cases, system diagnostic maps, and live product demonstrations.",
            },
          ]}
        />

        <Callout type="tip" title="📌 Core Mental Models & Axioms" compact>
          <strong>1. Checking Is Not Testing:</strong> Checking verifies whether an anticipated condition was coded; testing explores what the running software actually does across its full architecture.
          <br />
          <strong>2. The Settled Threshold:</strong> Do not burn time testing volatile mid-sprint code churn. Test when the feature is deployed, integrated, and tangible.
          <br />
          <strong>3. Product Over Paper:</strong> A ticket can satisfy 100% of Acceptance Criteria and still corrupt the database or create security vulnerabilities. Never let Jira replace running software truth.
        </Callout>

        <PrsnUttar
          heading="Quick Revision: Probing the Chapter Fundamentals"
          headingLevel="h3"
          id="cheatsheet-prsn-uttar"
          qaPairs={[
            {
              question: "Why does applying manufacturing QC fail in software development?",
              answer:
                "Manufacturing focuses on reproducing millions of identical physical goods from a proven, frozen blueprint. Software reproduction is free; software development is pure invention every time. Trying to inspect quality at the end of an assembly line fails because digital defects reside in the architecture and design, not in physical manufacturing tolerances.",
            },
            {
              question: "What is the Acceptance Criteria Fallacy?",
              answer:
                "The false belief that verifying a Jira ticket's acceptance criteria equals testing the product. A feature can pass all written acceptance checks while silently returning 500 errors on the backend, introducing security bypasses, or corrupting related database records.",
            },
            {
              question: "Why do automated pipelines produce a false sense of security?",
              answer:
                "Automation executes only the specific assertions programmed into the test script. A green pipeline only proves that known, pre-scripted paths did not fail. It remains blind to layout collisions, cognitive friction, unhandled payload mutations, and unexpected real-world edge cases.",
            },
            {
              question: "How does the POT avoid the 'Ticket Trap' in Agile and SAFe environments?",
              answer:
                "Instead of acting as a ticket-checking assistant for sprint cards, the POT treats their assigned module as a complete, autonomous product—verifying data integrity from UI inputs down to database schemas and validating integrations across service boundaries.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(ManufacturingCheatSheet);