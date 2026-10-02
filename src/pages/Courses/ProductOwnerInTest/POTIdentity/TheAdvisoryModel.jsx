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
        imageSrc="images/why/bomb.png"
        imagePosition="right"
        imageAlt="Breaking free from the gatekeeping bottleneck"
      >
        <p>
          In traditional IT delivery, the QA team is placed at the end of the release pipeline as a <b>gatekeeper</b>[cite: 3, 27]. This creates an adversarial environment: developers push to deploy, business managers demand speed, and testers are forced to sign off under extreme pressure[cite: 3, 22, 27]. When defects reach production, the gatekeeper becomes the convenient scapegoat[cite: 3, 4, 27].
        </p>
        <p>
          The POT model completely eliminates the gatekeeper role. The Product Owner in Test operates under an <b>Advisory Model</b>[cite: 4].
        </p>
        <p>
          The decision to release software is a business risk decision owned collectively by the business Product Owner and engineering leaders[cite: 3, 4, 22]. The POT does not block pipelines or issue unilateral vetos[cite: 3, 4, 22]. Instead, the POT provides clear, uncompromised visibility into product readiness through live system demonstrations and documented Check Cases[cite: 3, 4, 12, 17].
        </p>
      </CourseContent>

      <CourseContent
        heading="The Mandatory Product Demonstration"
        headingLevel="h3"
        colorClass="blue"
        id="product-demo"
      >
        <p>
          Instead of sending static test spreadsheets or ticket burnup charts, the POT conducts a live <b>Product Demonstration</b> prior to major releases[cite: 3, 4, 12]:
        </p>
        <ul>
          <li><b>Executing Check Cases Live:</b> Demonstrating real user journeys directly in the staging environment[cite: 3, 4].</li>
          <li><b>Explaining Data Flow:</b> Showing how information is created, stored, transformed, and retrieved in the database[cite: 3, 4].</li>
          <li><b>Highlighting Open Issues:</b> Objectively presenting system limitations and risks without defensive blame[cite: 3, 4, 12].</li>
        </ul>
      </CourseContent>

      <Callout variant="tip">
        <strong>The Boundary Principle:</strong> The POT is not a QA manager, not an acceptance criteria validator, not a bug catcher, and not a release gatekeeper[cite: 3, 4, 22]. The POT is the objective source of truth regarding how the software functions[cite: 3, 5, 22].
      </Callout>

      <PrsnUttar
        heading="The Advisory Model"
        id="prsn-advisory-model"
        qaPairs={[
          {
            question: "If the POT is not a release gatekeeper, who decides whether to deploy software to production?",
            answer:
              "The deployment decision belongs jointly to the business Product Owner and the Engineering Lead. The POT supplies the unvarnished facts, documented risks, and live demonstration data so that business leaders make an informed decision.",
          },
          {
            question: "Why shouldn't testing teams hold release veto power?",
            answer:
              "Giving testing teams veto power creates a bottleneck and makes them the natural scapegoat whenever timelines slip or post-release bugs appear. Quality is a shared responsibility of the entire development organization, not a stamp of approval from an isolated gatekeeper.",
          },
        ]}
      />
    </>
  );
}

export default memo(TheAdvisoryModel);