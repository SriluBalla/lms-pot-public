import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function ScalingPOT() {
  return (
    <>
      <CourseContent
        heading="Scaling POT: Management and Multi-Product Challenges"
        headingLevel="h1"
        id="scaling-intro"
      >
        <section
          aria-labelledby="scaling-intro"
          data-testid="section--scaling-intro"
        >
          <p>
            While the ideal state is one POT per product, organizational necessity often requires scaling the role. This module explores the need for dedicated POTs for complex products and introduces the Scaled Product Owner in Test (SCPOT).
          </p>
        </section>
      </CourseContent>

      <HeroTable
        heading="The Ideal State: One POT per Product"
        id="one-pot-per-product"
        colorClass="lite-blue-r"
        headers={["Goal", "Benefit of Dedication", "Risk of Shared Ownership"]}
        accessors={["goal", "benefit", "risk"]}
        rows={[
          {
            goal: "Clear Ownership",
            benefit: "Ensures the product's quality assurance is guided by a single, accountable vision.",
            risk: "Leads to ambiguity in decision-making and accountability.",
          },
          {
            goal: "Consistent Strategy",
            benefit: "Maintains clear ownership and prevents conflicting decisions on quality strategy and standards.",
            risk: "Results in inconsistent testing strategies and potential delays due to lack of alignment.",
          },
        ]}
      />

      <CourseContent
        heading="The Scaled Product Owner in Test (SCPOT)"
        headingLevel="h2"
        id="the-scpot-role"
      >
        <section aria-labelledby="the-scpot-role">
          <p>
            The introduction of the SCPOT becomes essential as organizations adopt frameworks like SAFe and Scaled Scrum Teams.
          </p>
          <ul>
            <li>
              <strong>Coordination:</strong> The SCPOT coordinates with various Scrum teams to ensure that quality assurance practices are aligned across the entire program increment.
            </li>
            <li>
              <strong>Integration Oversight:</strong> They are responsible for integrating testing strategies into the broader agile framework, ensuring that integrated products meet high quality standards.
            </li>
            <li>
              <strong>Cross-Team Communication:</strong> The SCPOT facilitates essential quality communication between different teams, addressing cross-team dependencies and shared risks.
            </li>
          </ul>
        </section>
      </CourseContent>

      <Callout type="warning" title="Challenges of Multi-Product Management" compact>
        When a POT must manage multiple products, quality risks increase. The POT must be a master of time management and delegation, prioritizing strategic testing on the highest-risk product while ensuring that other products are stabilized through robust Automated Checking.
      </Callout>
    </>
  );
}

export default memo(ScalingPOT);