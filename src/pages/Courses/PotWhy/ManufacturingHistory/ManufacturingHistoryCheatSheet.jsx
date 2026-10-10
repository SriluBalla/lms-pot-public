import PrintButton from "@components/Button/PrintButton";
import Callout from "@components/Course/Callout";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

function ManufacturingHistoryCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-manufacturing-history"
        label="🖨 Print Manufacturing History Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-manufacturing-history">
        <Heading
          heading="The Manufacturing History: Cheat Sheet"
          headingLevel="h2"
          id="manufacturing-history-summary"
       / >
        <CourseContent>
          <p>
            Software is never mass-produced; it is pure design and invention every day. 
            This cheat sheet summarizes sixty years of borrowed industrial modelsfrom 19th-century Taylorism to modern automated pipelinesand 
            highlights why treating living application logic like stamped steel systematically breaks the testing discipline.
          </p>
        </CourseContent>

        <Table
          heading="Creation vs. Reproduction: The Fundamental Mismatch"
          headingLevel="h3"
          id="cheatsheet-creation-reproduction"
          colorClass="dont"
          headers={["Physical Manufacturing (Reproduction)", "Software Engineering (Invention)"]}
          rows={[
            [
              "Massive upfront tooling cost; reproducing identical units is mechanical and expensive.",
              "Reproduction cost is zero (file copy); every commit, PR, and feature is brand-new invention.",
            ],
            [
              "Materials follow static physical laws (steel, rubber, and glass never rewrite their chemistry).",
              "Dynamic runtime context (browsers, network latencies, database locks, and mutable state).",
            ],
            [
              "Standardized parts: a 10mm steel bolt performs identically in every chassis.",
              "The reusability myth: importing a UI widget or auth library behaves differently in every service.",
            ],
            [
              "Downstream QC scraps defective parts into bins without halting factory machinery.",
              "Digital defects live in the blueprint; late catches require tearing down schemas and APIs.",
            ],
          ]}
        />

        <Table
          heading="The 4 Borrowed SDLCs: Industrial Origins, Assumptions & Traps"
          headingLevel="h3"
          id="cheatsheet-sdlc-models"
          colorClass="blue"
          headers={[
            "SDLC Model",
            "Industrial Origin",
            "Core Factory Assumption",
            "QA Restriction & ROI Collapse",
          ]}
          rows={[
            [
              "Waterfall",
              "Civil Construction & Blueprints (1960s)",
              "Requirements can be completely frozen upfront before construction begins.",
              "Quarantined behind a late phase gate; catching architectural flaws at release costs 100x.",
            ],
            [
              "Agile & Scrum",
              "Toyota Production System (TPS) & Lean Batches (1986–1995)",
              "Small batches and takt times prevent inventory waste and expose defects quickly.",
              "The Ticket Trap: testers verify isolated acceptance criteria while shipping a fractured Chimera app.",
            ],
            [
              "Scaled Agile (SAFe)",
              "Multi-Tier Industrial Supply Chains (2010s)",
              "Multi-tier coordination calendars align hundreds of suppliers predictably.",
              "Agile Theater: managing paper dependency yarn boards while siloed squads ignore cross-service seams.",
            ],
            [
              "DevOps & CI/CD",
              "Robotic Assembly Arms & Optical Sorting (2010s–Present)",
              "Automated optical sensors eliminate the need for human inspection on the line.",
              "The Automation Delusion: teams drown in selector maintenance while green pipelines ship broken flows.",
            ],
          ]}
        />

        <Callout type="tip">
          <strong>Core Axioms to Remember:</strong>
          <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem", lineHeight: "1.6" }}>
            <li><strong>Checking Is Not Testing:</strong> An automated script or checklist only <i>checks</i> pre-programmed conditions. Only a human <i>tests</i> runtime context, UX friction, and exploratory edge cases.</li>
            <li><strong>The Settled Threshold:</strong> "You cannot weigh a baby before it is born." Testing begins only after working, integrated software is tangible and deployed; assessing volatile mid-sprint code churn produces throwaway effort.</li>
            <li><strong>The Ticket Trap:</strong> 100% sprint velocity does not equal a working product. A feature can satisfy every Jira acceptance criterion while silently corrupting database tables.</li>
            <li><strong>Code Is Not Stamped Steel:</strong> Quality cannot be inspected into software at the end of a sprint conveyor belt. Quality is established by understanding real architecture across UI, API, and Database.</li>
          </ul>
        </Callout>

        <PrsnUttar
          heading="Prsn Uttar: Manufacturing History Quick Revision"
          id="cheatsheet-prsn-uttar"
          qaPairs={[
            {
              question: "Why did software development borrow its management models from manufacturing?",
              answer:
                "In the 1960s, computing had no established management playbook. Mainframes were wildly expensive, punch cards were unforgiving, and the engineering directors running data centers came from civil, mechanical, and electrical disciplines. Leadership mapped software to blueprints, assembly lines, and inspection gates because it was the only framework corporate boards understood and funded.",
            },
            {
              question: "Why does small-batch Lean manufacturing fail when translated directly to software sprints?",
              answer:
                "In a car plant, small batches work because stamping sheet metal into a hood is an identical physical act every time. In software, development is pure invention. No two features, API integrations, or bug fixes are identical. Forcing unpredictable logic into rigid two-week shifts just turns sprints into twenty-six miniature Waterfall conveyor belts every year.",
            },
            {
              question: "What is the danger of relying entirely on CI/CD automation suites for quality?",
              answer:
                "Automation suffers from the 'Automation Delusion.' Scripts only confirm what the suite was specifically programmed to assert. A green pipeline only proves that yesterday's locators did not throw an error. Automated runners cannot observe visual layout collisions, detect unhandled payload mutations, or explore realistic human failure modes.",
            },
            {
              question: "How does the Product Owner in Test (POT) break free from these historical traps?",
              answer:
                "The POT rejects the end-of-line inspector role. Instead of checking off isolated Jira acceptance criteria, the POT waits for working, integrated software (The Settled Threshold), explores across the full 360-degree stack (UI, API, DB), and authors durable, living Check Cases that serve as the definitive functional blueprints of the product.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(ManufacturingHistoryCheatSheet);