import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function QAvsPOTForensic() {
  return (
    <>
      <Heading
        heading="Product Owner in Test (POT)"
        headingLevel="h2"
        />

      <CourseContent
        heading="The Forensic Shift: Traditional QA vs. Product Owner in Test (POT)"
        colorClass="lite-blue-r"
        id="qa-vs-pot-forensic"
        imageSrc="images/why/HappyPots_Blue.png"
        imagePosition="right"
        imageAlt="The Product Owner in Test: Autonomous guardian of software integrity"
      >
        <p>
          We cannot solve recurring software quality challenges by repeating the same assembly-line patterns. Software quality is not an inspection task performed at the end of a sprint conveyor, nor is it an automated suite of brittle UI checks.
        </p>
        <p>
          The <b>Product Owner in Test (POT)</b> operates as an autonomous evaluator focused on the <b>Software Reality</b>. Operating independently of sprint delivery quotas, the POT treats the application not as a collection of Jira tickets, but as an integrated, living system.
        </p>
        <p>
          By conducting exploratory testing, authoring atomic <b>Check Cases</b>, and auditing how data moves across UI, APIs, and database schemas, the POT elevates quality from a reactive chore into an enduring business asset.
        </p>
      </CourseContent>

      <Table
        heading="Mindset & Operational Contrast: Traditional QA vs. POT"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={[
          "Operational Dimension",
          "Traditional QA / Quality Assistant",
          "Product Owner in Test (POT)",
        ]}
        accessors={["dimension", "qa", "pot"]}
        rows={[
          {
            dimension: "Primary Focus",
            qa: "Validating user stories and confirming Acceptance Criteria.",
            pot: "Illuminating software integrity, scalability, and holistic product health.",
          },
          {
            dimension: "Testing Scope",
            qa: "Granular; bounded by sprint tickets and individual tasks.",
            pot: "Entire product ecosystem: UI workflows, API contracts, and database persistence.",
          },
          {
            dimension: "Operating Method",
            qa: "Requirement-based checking, validating pass/fail criteria.",
            pot: "Empirical discovery via exploratory testing; designing atomic Check Cases.",
          },
          {
            dimension: "Position in Team",
            qa: "Embedded within the sprint delivery squad; subordinate to sprint burndown.",
            pot: "Independent from engineering; strategically aligned with Product and Architecture.",
          },
          {
            dimension: "Primary Output",
            qa: "Binary pass/fail logs, ticket sign-offs, and defect reports.",
            pot: "Living Check Cases, system health insights, and live product demonstrations.",
          },
          {
            dimension: "Timing of Entry",
            qa: "Mid-sprint during development, testing unbaked code churn.",
            pot: "When software is tangible and testable ('You cannot weigh a baby before it is born').",
          },
          {
            dimension: "View of Defects",
            qa: "Bugs: development mistakes to catch and assign.",
            pot: "Issues: architectural opportunities for product refinement and hardening.",
          },
          {
            dimension: "Release Authority",
            qa: "Ceremonial gatekeeper blamed for post-release regressions.",
            pot: "Demonstrates true product readiness without acting as an operational bottleneck.",
          },
        ]}
      />

      <PrsnUttar
        heading="Probing the POT Paradigm"
        id="prsn-pot-paradigm"
        qaPairs={[
          {
            question: "Does the Product Owner in Test replace the Scrum Product Owner?",
            answer:
              "No. The business Product Owner owns market prioritization, user stories, and commercial delivery. The Product Owner in Test owns technical product truth: discovering how the software actually executes, preserving testability, validating system boundaries, and ensuring features deliver real value.",
          },
          {
            question: "Why does the POT treat bugs as 'issues' and opportunities rather than failures?",
            answer:
              "Calling an unexpected behavior a 'bug' often triggers finger-pointing and defensive excuses. Reframing findings as technical issues and product improvement opportunities shifts the focus to architectural hardening and long-term stability.",
          },
        ]}
      />
    </>
  );
}

export default memo(QAvsPOTForensic);