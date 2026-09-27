import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function DefiningPOT() {
  return (
    <>\
      <CourseContent
        heading="Defining POT vs. QA vs. Quality Assistant"
        headingLevel="h1"
        id="defining-roles"
      >
        <section
          aria-labelledby="defining-roles"
          data-testid="section--defining-roles"
        >
          <p>
            To address the gaps in traditional quality assurance, we must redefine and separate the roles involved in product quality. The goal is to move beyond the limited scope of the traditional QA and establish a strategic, independent function: the <strong>Product Owner in Test (POT)</strong>.
          </p>
          <p>
            The POT is similar to the Product Owner; they are empowered to learn, explain, and reflect on the product's quality, owning its integrity. 
          </p>
        </section>
      </CourseContent>

      <HeroColumn
        colorClass="blue"
        heading="The Philosophical Divide: Independence vs. Execution"
        qa={
          <>
            <b>Quality Assistant (QA)</b>
            <p>
              The QA role is embedded <strong>within the engineering team</strong>, focusing on the day-to-day execution of quality tasks related to sprint work.
            </p>
            <ul>
              <li><strong>Focus:</strong> Handling the operational aspects of quality assurance.</li>
              <li><strong>Scope:</strong> Validation of features defined in tickets/user stories.</li>
              <li><strong>Role:</strong> Executer of Check Cases and detailed bug reporter.</li>
            </ul>
          </>
        }
        pot={
          <>
            <b>Product Owner in Test (POT)</b>
            <p>
              The POT operates <strong>independent of the engineering team</strong>, ensuring unbiased, holistic product evaluation.
            </p>
            <ul>
              <li><strong>Focus:</strong> Strategic oversight of the product's overall quality and integrity.</li>
              <li><strong>Scope:</strong> Evaluation of the entire product ecosystem and organizational standards.</li>
              <li><strong>Role:</strong> Strategic advisor and exploratory tester.</li>
            </ul>
          </>
        }
      />

      <HeroTable
        heading="Core Distinctions: POT, QA, and SDET"
        id="core-role-distinctions"
        colorClass="lite-blue-r"
        headers={["Factor", "POT (Owner)", "Quality Assistant (Executer)", "SDET (Engineer)"]}
        accessors={["factor", "pot", "qa", "sdet"]}
        rows={[
          {
            factor: "Team Affiliation",
            pot: "Independent (One POT per Product)",
            qa: "Embedded within an Engineering/Scrum Team",
            sdet: "Embedded within Engineering, focused on tools",
          },
          {
            factor: "Primary Activity",
            pot: "Testing (Exploratory, Understanding)",
            qa: "Checking (Validation, Pass/Fail)",
            sdet: "Automated Checking (Unit/Integration Tests)",
          },
          {
            factor: "Scope of Responsibility",
            pot: "The Entire Product & Organizational Standards",
            qa: "Assigned Tickets/Features and Test Case Execution",
            sdet: "Automation Infrastructure and Code Quality",
          },
          {
            factor: "Decision-Making",
            pot: "Provides Recommendations & Veto Power on Quality Standards",
            qa: "Follows documented Check Cases and processes",
            sdet: "Decides on tool selection and automation strategies",
          },
        ]}
      />

      <Callout type="tip" title="One POT Per Product" compact>
        To maintain clear ownership and avoid conflicting decisions, the POT must be dedicated to a single product. When managing multiple products, a Scaled POT role (Topic 15) is necessary for coordination.
      </Callout>
    </>
  );
}

export default memo(DefiningPOT);