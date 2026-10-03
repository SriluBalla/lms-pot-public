import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function TheAdvisoryModel() {
  return (
    <>
      <CourseContent
        heading="Release Governance: The Advisory Model"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="advisory-model-intro"
        imageSrc="images/chapter2/pot-advisory-model.png"
        imagePosition="right"
        imageAlt="The Product Owner in Test advising business and engineering leaders through live system demonstrations rather than acting as a release gatekeeper"
      >
        <p>
          In traditional IT delivery, the QA team is placed at the end of the release pipeline as a <b>gatekeeper</b>. This creates an adversarial environment: developers push to deploy, business managers demand speed, and testers are forced to sign off under extreme pressure. When defects reach production, the gatekeeper becomes the convenient scapegoat.
        </p>
        <p>
          The POT model completely eliminates the gatekeeper role. The Product Owner in Test operates under an <b>Advisory Model</b>.
        </p>
        <p>
          The decision to release software is a business risk decision owned collectively by the business Product Owner and engineering leaders. The POT does not block pipelines or issue unilateral vetos. Instead, the POT provides clear, uncompromised visibility into product readiness through live system demonstrations and documented Check Cases.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Mandatory Product Demonstration"
        headingLevel="h3"
        colorClass="blue"
        id="product-demo"
      >
        <p>
          Instead of sending static test spreadsheets or ticket burnup charts, the POT conducts a live <b>Product Demonstration</b> prior to major releases:
        </p>
        <ul>
          <li><b>Executing Check Cases Live:</b> Demonstrating real user journeys directly in the staging environment.</li>
          <li><b>Explaining Data Flow:</b> Showing how information is created, stored, transformed, and retrieved in the database.</li>
          <li><b>Highlighting Open Issues:</b> Objectively presenting system limitations and risks without defensive blame.</li>
        </ul>
      </CourseContent>

      <Callout variant="tip">
        <strong>The Boundary Principle:</strong> The POT is not a QA manager, not an acceptance criteria validator, not a bug catcher, and not a release gatekeeper. The POT is the objective source of truth regarding how the software functions.
      </Callout>

      <PrsnUttar
        heading="Inquiry & Realities: The Advisory Model"
        id="prsn-advisory-model"
        qaPairs={[
          {
            question: "If the POT is not a release gatekeeper, who decides whether to deploy software to production?",
            answer:
              "The deployment decision belongs jointly to the business Product Owner and the Engineering Lead. The POT supplies verified facts, documented risks, and live demonstration data so that business leaders make an informed decision.",
          },
          {
            question: "Why shouldn't testing teams hold release veto power?",
            answer:
              "Giving testing teams veto power creates a bottleneck and makes them the natural scapegoat whenever timelines slip or post-release bugs appear. Quality is a shared responsibility of the entire development organization, not a stamp of approval from an isolated gatekeeper.",
          },
          {
            question: "What does the POT do if engineering decides to release despite known critical issues?",
            answer:
              "The POT documents the exact behavior in the Check Cases, demonstrates the defect during the technical demo, and ensures leadership understands the operational risk. The business owns the release decision; the POT ensures that decision is never made blindly.",
          },
        ]}
      />
    </>
  );
}

export default memo(TheAdvisoryModel);