import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function RuleOfIndependence() {
  return (
    <>
      <Heading
        heading="The Rule of Independence & Scaling Boundaries"
        headingLevel="h2"
        id="rule-of-independence"
      />

      <CourseContent
        heading="Why Structural Independence Is Mandatory"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="why-independence-mandatory"
      >
        <p>
          A tester embedded inside a Scrum sprint pod faces an unavoidable conflict of interest. The sprint team is measured by delivery velocity moving tickets across the board before the two-week iteration ends.
        </p>
        <p>
          When an embedded tester finds an edge-case contradiction or an unhandled database condition on a Thursday afternoon, they are placed under immediate delivery pressure. If they report the issue, the team misses its velocity commitment; if they look the other way, broken software ships to customers.
        </p>
        <p>
          To protect software truth, the Product Owner in Test operates parallel to the engineering delivery pods. The POT answers to product integrity and architectural stability, never to sprint velocity quotas.
        </p>
      </CourseContent>

      <Callout
        type="warning"
        heading="The Cardinal Rule"
        id="cardinal-rule-callout"
      >
        <p>
          <strong>Exactly One POT per Product.</strong> Spreading one POT thin across four applications divides focus and creates dangerous blind spots. Conversely, assigning three POTs to the same application produces conflicting documentation and fragmented product maps. One unified product must have exactly one dedicated custodian.
        </p>
      </Callout>

      <CourseContent
        heading="Scaling the Model Across Enterprise Systems"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="enterprise-scaling"
      >
        <p>
          What happens when an enterprise operates a large platform consisting of dozens of services, hundreds of engineers, and multiple delivery teams?
        </p>
        <p>
          You do not abandon the rule. Instead, you apply <b>Modular Product Sovereignty</b>:
        </p>
        <ul>
          <li>
            <b>Decompose into Autonomous Sub-Products:</b> Massive platforms are partitioned into clear, self-contained functional modules (such as Identity &amp; Access, Billing &amp; Invoicing, or Ingestion &amp; Analytics).
          </li>
          <li>
            <b>One Component POT per Sub-Product:</b> Each module is treated as its own complete product with a dedicated Component POT who owns its Check Cases, data seeds, and functional integrity.
          </li>
          <li>
            <b>The Lead POT:</b> A Lead POT aligns cross-module boundaries, verifies shared API integration contracts, and ensures end-to-end user journeys remain seamless across domain seams.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="Scaling Architecture, Not People Management"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="scaling-architecture"
      >
        <p>
          The Lead POT does not act as a traditional QA Director or test manager. They do not write performance reviews, manage time sheets, or assign daily tickets.
        </p>
        <p>
          Scaling in the POT model is purely architectural. It focuses on harmonizing Check Case standards, ensuring test data environments remain sanitized across teams, and preventing silent integration regressions between distributed services.
        </p>
      </CourseContent>

      <PrsnUttar
        id="prsn-rule-of-independence"
        heading="The Rule of Independence"
        headingLevel="h3"
        qaPairs={[
          {
            question: "If a company has six Scrum teams building one product, do they need six POTs?",
            answer:
              "No. You have six squads writing code, but there is still only one unified product being delivered to the customer. You have exactly one POT who maps the entire product across those squads. Individual squads may have Quality Assistants for in-sprint checking, but the POT ensures the integrated product doesn't collapse at the seams.",
          },
          {
            question: "How do you define a 'Product' when deciding whether to add another POT?",
            answer:
              "A product is a bounded system with its own user personas, core data model, and standalone value proposition. If a subsystem can be deployed, reasoned about, and operated independently (like a payment gateway or identity platform), it can be designated as a sub-product with its own Component POT.",
          },
          {
            question: "Who does the POT report to if they don't report to the sprint engineering manager?",
            answer:
              "The POT typically aligns with Product Leadership or Architectural Governance. This structural separation ensures the POT's findings remain objective and immune to sprint burndown pressures.",
          },
        ]}
      />
    </>
  );
}

export default memo(RuleOfIndependence);