import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function ComprehensiveTesting() {
  return (
    <>
      <CourseContent
        heading="Product Level Responsibility: Comprehensive Testing"
        headingLevel="h1"
        id="comprehensive-testing"
      >
        <section
          aria-labelledby="comprehensive-testing"
          data-testid="section--comprehensive-testing"
        >
          <p>
            The POT's central duty is **Testing**. This process is continuous, exploratory, and focuses on the entire product in its entirety. It is the antithesis of the "bug catcher" role, focusing instead on developing a deep, strategic understanding of how the product truly functions.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        heading="Holistic and Exploratory Mandate"
        headingLevel="h2"
        id="holistic-mandate"
      >
        <section aria-labelledby="holistic-mandate">
          <p>
            Unlike the Quality Assistant, the POT's focus is the health of the whole system.
          </p>
          <ul>
            <li>
              <strong>Testing the Product:</strong> Most of the POT's time must be dedicated to continuous, thorough exploratory testing across all aspects of the product.
            </li>
            <li>
              <strong>Independent Exploration:</strong> Testing must be conducted with and, critically, **independently of the requirements**, to uncover unintended behaviors, dependencies, and inconsistencies.
            </li>
            <li>
              <strong>Strategic Timing:</strong> Testing should only begin after a significant portion of the product is developed, ensuring a coherent system state for proper exploration.
            </li>
          </ul>
        </section>
      </CourseContent>

      <HeroTable
        heading="Essential Resources for Independent Testing"
        id="resources-for-pot-testing"
        colorClass="lite-blue-r"
        headers={["Resource", "Provider", "Necessity for POT Success"]}
        accessors={["resource", "provider", "necessity"]}
        rows={[
          {
            resource: "Product Walkthrough",
            provider: "Product Owner / Project Manager",
            necessity: "Provides a holistic understanding of all features and functionalities, not just ticket details.",
          },
          {
            resource: "Technical Walkthroughs",
            provider: "Development Leads / Architects",
            necessity: "Details unit tests, integration tests, and data rules, giving the POT insight into the inner workings.",
          },
          {
            resource: "Full Access",
            provider: "Organization / DevOps",
            necessity: "The POT must have access to the product, database, API, and codebase to start testing independently.",
          },
        ]}
      />

      <Callout type="tip" title="The Focus is Understanding" compact>
        The POT does not stop when the system passes a requirement check. The POT stops only when they fully understand **HOW** the system behaves under every condition, intended or otherwise.
      </Callout>
    </>
  );
}

export default memo(ComprehensiveTesting);