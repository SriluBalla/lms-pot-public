import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function SystemCustodian() {
  return (
    <>
      <Heading
        heading="Introducing Product Owner in Test"
        headingLevel="h2"
        id="introducing-product-owner-in-test"
      />

      <CourseContent
        heading="Beyond the Sprint Card: The System Custodian"
        colorClass="lite-blue-r"
        id="system-custodian-intro"
        imageSrc="images/why/HappyPots_Blue.png"
        imagePosition="right"
        imageAlt="The Product Owner in Test standing beside the running system"
      >
        <p>
          The <b>Product Owner in Test (POT)</b> is an autonomous product evaluator dedicated to software truth. While the commercial Product Owner focuses on user demand, market schedules, and business priorities, the POT focuses on how the deployed system actually runs, stores data, responds to edge conditions, and recovers from errors.
        </p>
        <p>
          Traditional software delivery traps testing inside isolated two-week sprints. Testers become task checkers whose time is dictated by sprint burndown quotas and the narrow text written inside individual Jira cards. Verifying isolated acceptance criteria proves that a developer met the literal wording on a card, but it tells you nothing about whether the wider application holds together or whether records are being dropped in the database.
        </p>
        <p>
          A Product Owner in Test does not report to sprint delivery quotas. The POT operates parallel to engineering pods, taking ownership of the product as a complete, integrated asset. The POT learns how the system behaves, authors living Check Cases to document that behavior, and demonstrates actual operational reality to engineers and executives.
        </p>
      </CourseContent>

      <Callout variant="tip">
        <strong>The Rule of Independence:</strong> Exactly <b>One POT per Product</b>. The POT does not belong to an individual feature pod or report to a Scrum Master. This separation ensures evaluations remain grounded in observable software behavior, free from sprint delivery compromises.
      </Callout>

      <CourseContent
        heading="The Settled Threshold: Testing Tangible Code"
        headingLevel="h3"
        colorClass="blue"
        id="settled-threshold-rule"
      >
        <p>
          You cannot inspect software that only exists as a whiteboard sketch or an in-flight branch changing every two hours. A core principle of the POT framework is the <b>Settled Threshold</b>: testing begins when working, integrated code is deployed to lower environments.
        </p>
        <p>
          Chasing unmerged code mid-sprint burns engineering hours verifying temporary assumptions that get discarded by the afternoon. The POT steps in once software reaches an integrated environment where API endpoints respond, data can be written to tables, and end-to-end user workflows can be tested directly.
        </p>
      </CourseContent>

      <PrsnUttar
        heading="Inquiry & Reality: The POT Mindset"
        id="prsn-system-custodian"
        qaPairs={[
          {
            question: "Q: Does the Product Owner in Test replace the business Product Owner (PO)?",
            answer:
              "A: No. The business Product Owner owns commercial strategy, product priorities, roadmap tradeoffs, and stakeholder alignment. The Product Owner in Test owns software truth: discovering how the software behaves under real conditions, maintaining testability, verifying database persistence, and demonstrating system readiness.",
          },
          {
            question: "Q: Why must a POT be independent instead of sitting inside a Scrum pod?",
            answer:
              "A: When a tester is embedded inside a squad, their work is judged by sprint velocity and whether cards move to the Done column. This creates immediate pressure to overlook broader system issues to keep the sprint on schedule. Operating independently allows the POT to report system health without conflicts of interest.",
          },
          {
            question: "Q: Why is the rule strictly 'One POT per Product'?",
            answer:
              "A: Spreading one person across four unrelated products divides their attention and creates blind spots. Conversely, placing multiple POTs on a single product leads to conflicting documentation and fragmented accountability. One dedicated POT guarantees deep architectural understanding and a single source of product truth.",
          },
        ]}
      />
    </>
  );
}

export default memo(SystemCustodian);