import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function DefectEvolution() {
  return (
    <>
      <CourseContent
        id="defect-evolution"
        heading="Defect Evolution: Issues as Structural Opportunities for Improvement"
        headingLevel="h2"
        colorClass="head-color"
      >
        <p>
          In traditional quality assurance, bugs are viewed as defective manufacturing scrap to be logged, assigned, and "squashed" while pointing fingers. The focus is combative: find fault, hit ticket quotas, and close cards.
        </p>
        <p>
          In the Product Owner in Test model, an issue is an <strong>opportunity to improve</strong>.
        </p>
        <p>
          Requirements articulate what someone wanted to happen under ideal conditions. Bugs document what is actually occurring across live networks, shared database pools, and dynamic user viewports. Rushing to squash an issue without understanding its context misses a vital learning opportunity.
        </p>
        <p>
          Bugs are an inevitable byproduct of exploration, not the primary goal or KPI of testing. A tester whose sole goal is logging bugs stops exploring as soon as a quota is met. A POT explores to illuminate product truth, author living Check Cases, and uncover systemic insights that help the delivery team harden the architecture.
        </p>
      </CourseContent>

      <Callout variant="warning">
        <strong>Requirements vs. Defects:</strong> Requirements tell what was wanted in a product; bugs reveal what is actually happening. Every defect is an empirical learning moment to harden system architecture and update the product blueprint.
      </Callout>

      <PrsnUttar
        id="prsn-defect-evolution"
        heading="Defects as Learning Opportunities"
        qaPairs={[
          {
            question: "Q: Why are bugs called byproducts rather than the primary goal of testing?",
            answer:
              "A: Aiming only for bugs produces reactive ticket-counters who stop exploring as soon as an issue is logged. The durable asset of testing is the Check Case library—the verified blueprint of the software. Bugs are simply what falls out during thorough exploration.",
          },
          {
            question: "Q: How does a POT communicate issues without sparking defensive arguments?",
            answer:
              "A: By presenting objective cause-and-effect evidence across the full stack: UI presentation, network payload, and database record. Issues are presented neutrally as structural insights to harden the product, not as developer mistakes.",
          },
          {
            question: "Q: What happens after an issue is resolved by engineering?",
            answer:
              "A: Once the structural fix settles, the POT updates or authors the permanent Check Case for that path. The verified reality is permanently documented and added to the automated checking suite.",
          },
        ]}
      />
    </>
  );
}

export default memo(DefectEvolution);