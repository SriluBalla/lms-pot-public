import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function ProductDemonstration() {
  return (
    <>
      <CourseContent
        heading="Product Level Responsibility: The Product Demonstration"
        headingLevel="h1"
        id="product-demonstration"
      >
        <section
          aria-labelledby="product-demonstration"
          data-testid="section--product-demonstration"
        >
          <p>
            The POT's product demonstration is a formal review used to showcase the product's functionality and health based on rigorous testing. It ensures that everyone involved has a clear understanding of the product's current state and its readiness for release.
          </p>
        </section>
      </CourseContent>

      <HeroTable
        heading="Demo Requirements: Execution, Data, and Health"
        id="demo-requirements"
        colorClass="lite-blue-r"
        headers={["Requirement", "POT Action", "Goal"]}
        accessors={["requirement", "action", "goal"]}
        rows={[
          {
            requirement: "Comprehensive Demonstration",
            action: "Conduct the product demo with the engineering and product teams (stakeholders optional).",
            goal: "Showcase the product's features and functionality in a transparent, organized manner.",
          },
          {
            requirement: "Rigorous Validation",
            action: "Execute every Check Case during the demo to demonstrate the product features inside and out.",
            goal: "Transform the demo from a feature showcase into a verifiable, trustworthy validation exercise.",
          },
          {
            requirement: "Data Flow Explanation",
            action: "Explain how data is stored, processed, and reused within the application (e.g., API interactions, database storage).",
            goal: "Ensure technical transparency and build collective understanding of the product's systemic integrity.",
          },
        ]}
      />

      <CourseContent
        heading="Assessing Readiness"
        headingLevel="h2"
        id="assessing-readiness"
      >
        <section aria-labelledby="assessing-readiness">
          <p>
            The demo is the final crucial step before release consideration. This hands-on approach, demonstrating Check Cases and describing any remaining issues, helps the team collaboratively determine the product's readiness and overall health.
          </p>
        </section>

        <Callout type="tip" title="Focus on 'How,' Not Just 'What'" compact>
          Unlike the Product Owner's demo, which focuses on <strong>what</strong> the user sees, the POT's demo focuses on <strong>how</strong> the system reliably handles data, errors, and edge cases. This distinction is vital for quality assurance.
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(ProductDemonstration);