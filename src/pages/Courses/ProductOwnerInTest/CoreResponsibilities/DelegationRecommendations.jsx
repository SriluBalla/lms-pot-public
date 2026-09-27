import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function DelegationRecommendations() {
  return (
    <>
      <CourseContent
        heading="Product Level Responsibility: Recommendations & Delegation"
        headingLevel="h1"
        id="recommendations-delegation"
      >
        <section
          aria-labelledby="recommendations-delegation"
          data-testid="section--recommendations-delegation"
        >
          <p>
            The POT is an expert advisor and strategic delegator. This role ensures that specialized testing needs are met using the right resources, without forcing the POT to personally execute every type of check.
          </p>
        </section>
      </CourseContent>

      <HeroTable
        heading="The Advisory Role in Specialized Testing"
        id="advisory-role"
        colorClass="lite-blue-r"
        headers={["Testing Type", "POT Action", "Outcome"]}
        accessors={["type", "action", "outcome"]}
        rows={[
          {
            type: "Specialized Tests (Security, Performance, Accessibility)",
            action: "Recommends additional testing based on product risk and systemic stability discovered during exploration.",
            outcome: "Allows the team to make the decision while ensuring critical quality concerns are raised and addressed.",
          },
          {
            type: "Enhancing Automation",
            action: "Recommends specific unit, integration, and functional tests to be added to increase coverage and confidence.",
            outcome: "Reduces the need for redundant manual checks, freeing up Quality Assistants for more exploratory work.",
          },
        ]}
      />

      <CourseContent
        heading="Delegating Execution, Retaining Oversight"
        headingLevel="h2"
        id="delegation-vs-management"
      >
        <section aria-labelledby="delegation-vs-management">
          <p>
            For large or complex applications, delegation is a necessity, but it is not management.
          </p>
          <ul>
            <li>
              <strong>Delegation:</strong> The POT may delegate Check Case execution and specialized testing (like regression testing) to **Quality Assistants**.
            </li>
            <li>
              <strong>Oversight:</strong> The POT always retains the responsibility for **overseeing the overall quality of the entire product** and integrating the results of all delegated tasks into the final health assessment.
            </li>
          </ul>
        </section>

        <Callout type="warning" title="Not a QA Manager" compact>
          When the POT delegates tasks, it is crucial to understand that this does not equate to a QA managerial role. The POT's focus remains on product quality and integrity, not the performance review or resource management of the delegated staff.
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(DelegationRecommendations);