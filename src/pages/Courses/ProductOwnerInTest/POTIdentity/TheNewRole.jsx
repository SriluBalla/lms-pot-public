import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function TheNewRole() {
  return (
    <>
      <Heading
        heading="The POT Identity: Independent Systems Interpreter"
        headingLevel="h2"
        id="pot-identity"
      />

      <CourseContent
        heading="Defining the Role: Beyond the Ticket Boundary"
        colorClass="lite-blue-r"
        id="defining-pot-role"
        imageSrc="images/why/HappyPots_Blue.png"
        imagePosition="right"
        imageAlt="The Product Owner in Test standing beside the running product"
      >
        <p>
          The <b>Product Owner in Test (POT)</b> is an independent product evaluator dedicated to the integrity, consistency, and structural truth of software[cite: 3, 12]. 
        </p>
        <p>
          Traditional software delivery embeds testers directly inside sprint delivery squads[cite: 3, 12]. In that structure, a tester’s daily priorities are dictated by sprint velocity, burndown charts, and the narrow Acceptance Criteria of assigned Jira tickets[cite: 3, 4, 12]. When testing is confined to individual tickets, nobody evaluates how independent services interact or whether data remains valid across database schemas.
        </p>
        <p>
          A Product Owner in Test does not report to sprint delivery quotas[cite: 4]. The POT operates parallel to the engineering team, focusing entirely on the product as a whole[cite: 3, 4]. While the business Product Owner decides market priorities and feature requirements, the Product Owner in Test discovers, documents, and demonstrates how the software actually behaves in execution[cite: 3, 12, 17].
        </p>
      </CourseContent>

      <Callout variant="tip">
        <strong>The Rule of Independence:</strong> Exactly <b>One POT per Product</b>. The POT does not belong to a single developer pod or feature squad[cite: 3, 4]. This structural autonomy guarantees that quality evaluations remain objective, unhurried by sprint deadlines, and free from delivery pressure[cite: 3, 4].
      </Callout>

      <CourseContent
        heading="The Three Fundamental Roles Compared"
        headingLevel="h3"
        colorClass="blue"
        id="three-roles"
      >
        <p>
          To maintain clarity across an organization, three distinct quality titles are defined:
        </p>
        <ul>
          <li>
            <b>Quality Assistant (QA):</b> A skilled specialist embedded directly within an engineering squad[cite: 3]. The Quality Assistant executes day-to-day verification tasks, runs standardized check suites, and assists developers with story-level checks inside the sprint[cite: 3, 12].
          </li>
          <li>
            <b>Software Development Engineer in Test (SDET):</b> A dedicated software engineer who writes and maintains programmatic frameworks, automation infrastructure, and CI/CD test runners[cite: 3, 4].
          </li>
          <li>
            <b>Product Owner in Test (POT):</b> An autonomous systems interpreter aligned directly with the product[cite: 3, 4, 12]. The POT explores live environments, maps end-to-end data flows, authors living Check Cases, and demonstrates system readiness to technical and business leaders[cite: 3, 4, 12].
          </li>
        </ul>
      </CourseContent>

      <PrsnUttar
        heading="The New Role"
        id="prsn-the-new-role"
        qaPairs={[
          {
            question: "Does the Product Owner in Test replace the business Product Owner (PO)?",
            answer:
              "No. The business Product Owner owns product strategy, market value, customer priorities, and release roadmap trade-offs. The Product Owner in Test owns technical product truth: discovering how the software actually executes, ensuring testability, verifying data integrity across database tables, and demonstrating product readiness.",
          },
          {
            question: "Why must a POT operate independently instead of being embedded in a Scrum squad?",
            answer:
              "When testers are embedded inside a squad, their performance is judged by whether the squad clears its sprint backlog. This creates immediate pressure to sign off on incomplete tickets. Operating independently allows the POT to inspect software objectively without sprint-velocity conflicts of interest.",
          },
          {
            question: "Why is the standard rule 'One POT per Product'?",
            answer:
              "Dividing one person across multiple products fragments attention and recreates blind spots. Conversely, assigning multiple POTs to a single product creates conflicting documentation. One dedicated POT ensures singular ownership, deep architectural understanding, and an uncompromised product map.",
          },
        ]}
      />
    </>
  );
}

export default memo(TheNewRole);