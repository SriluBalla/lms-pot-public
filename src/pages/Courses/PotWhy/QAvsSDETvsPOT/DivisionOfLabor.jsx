import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function DivisionOfLabor() {
  return (
    <>
      <Heading
        heading="The Quality Triad: Division of Labor"
        headingLevel="h2"
        id="division-of-labor"
      />

      <CourseContent
        heading="The Blender Model Failure"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="blender-model-failure"
        imageSrc="images/pot/lms/qa-sdet/blender-model.png"
        imagePosition="right"
        imageAlt="Traditional QA blender model trapping testers inside isolated sprint tickets"
      >
        <p>
          In most software shops, everyone with the word <i>quality</i> or <i>test</i> in their job title gets thrown into the exact same blender. A single human being is expected to attend daily Scrum standups, verify five Jira story tickets before the sprint burndown closes, maintain Playwright automation suites, investigate database records, and give ceremonial release sign-offs on Friday afternoon under intense delivery pressure.
        </p>
        <p>
          That blender model fails because those tasks require fundamentally conflicting scopes, mindsets, and operating incentives. When an engineer is measured by whether a two-week sprint burndown reaches zero, they will naturally check only the narrow words written on the ticket. They have neither the time nor the mandate to investigate whether the database quietly dropped a record or broke an analytics pipeline three screens over.
        </p>
        <p>
          The POT framework establishes three distinct disciplines: established <b>Quality Assurance (QA)</b> for in-sprint checking, the <b>SDET</b> for programmatic automation platforms, and the <b>Product Owner in Test (POT)</b> for whole-product integrity.
        </p>
      </CourseContent>

      <Columns
        id="triad-breakdown"
        heading="The Three Roles at a Glance"
        headingLevel="h3"
        notes="No role replaces another. Each role solves a completely different operational problem and answers to different metrics."
        columns={[
          {
            title: "Quality Assurance (QA)",
            colorClass: "blue-c",
            itemsAs: "ul",
            marker: "dash",
            items: [
              <><strong>Mandate:</strong> Tactical in-sprint checking and Acceptance Criteria compliance.</>,
              <><strong>Scope:</strong> Embedded directly inside the Scrum sprint pod.</>,
              <><strong>Method:</strong> Deterministic checks on active story branches and local edge cases.</>,
              <><strong>Output:</strong> Jira card moves, sprint defect tickets, and local checklists.</>,
              <><strong>Measure of Success:</strong> Unblocking developers and preventing branch regressions.</>,
            ],
          },
          {
            title: "SDET",
            colorClass: "blue-c",
            itemsAs: "ul",
            marker: "dash",
            items: [
              <><strong>Mandate:</strong> Automation infrastructure, CI/CD test runners, and synthetic monitors.</>,
              <><strong>Scope:</strong> Shared platform engineering or DevOps tooling squads.</>,
              <><strong>Method:</strong> Writing programmatic Playwright suites, mocks, and pipeline gates.</>,
              <><strong>Output:</strong> Automation repositories, CI runner configurations, and execution telemetry.</>,
              <><strong>Measure of Success:</strong> Fast build execution, high reliability, zero flakiness.</>,
            ],
          },
          {
            title: "Product Owner in Test (POT)",
            colorClass: "green-c",
            itemsAs: "ul",
            marker: "check",
            items: [
              <><strong>Mandate:</strong> Software integrity, whole-product truth, and data sanctity.</>,
              <><strong>Scope:</strong> Autonomous custodian aligned directly to the product.</>,
              <><strong>Method:</strong> Human exploratory testing across the full 360° stack (UI, API, DB).</>,
              <><strong>Output:</strong> Living Check Cases, test data seed wikis, and live product demos.</>,
              <><strong>Measure of Success:</strong> Accurate product maps, zero system blind spots.</>,
            ],
          },
        ]}
      />

      <CourseContent
        heading="Quality Assurance: The Requirement Bubble"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="qa-deep-dive"
      >
        <p>
          Established <b>Quality Assurance (QA)</b> is a direct hand-me-down from manufacturing Quality Control. In a factory, an inspector measures parts at the end of the line against a frozen blueprint. In software, QA was positioned to verify that the code matches the paper specification.
        </p>
        <p>
          Because QA is embedded directly inside agile sprint teams, their daily focus is chained to Jira cards. If the card states that a button must turn blue upon submission, QA verifies that the button turns blue and marks the ticket passed. They work in a requirement bubble: verifying what someone wrote down before the code was built, rather than evaluating whether the whole system functions properly in reality.
        </p>
      </CourseContent>

      <CourseContent
        heading="SDET: The Automation Platform Harness"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="sdet-deep-dive"
      >
        <p>
          The <b>Software Development Engineer in Test (SDET)</b> emerged when teams realized manual checking could not keep pace with two-week release cycles. The industry assumed that writing automated scripts against requirements would keep software rock-solid.
        </p>
        <p>
          The SDET is a software engineer whose product is test software. They build the programmatic scaffolding that keeps delivery pipelines fast:
        </p>
        <ul>
          <li>Authoring and maintaining Playwright UI automation suites.</li>
          <li>Constructing API integration harnesses and mock services for isolated environments.</li>
          <li>Wiring automated checks into GitHub Actions or GitLab CI runners to block broken pull requests.</li>
          <li>Monitoring execution telemetry and removing flaky locator scripts.</li>
        </ul>
        <p>
          However, the SDET operates in an automation bubble: writing code to replay existing, known paths over and over, rather than discovering how the software behaves under real-world conditions.
        </p>
      </CourseContent>

      <CourseContent
        heading="Product Owner in Test: Custodian of Product Integrity"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="pot-deep-dive"
        imageSrc="images/pot/lms/qa-sdet/pot-custodian.png"
        imagePosition="left"
        imageAlt="Product Owner in Test exploring working software across the complete stack"
      >
        <p>
          The <b>Product Owner in Test (POT)</b> is neither a sprint card checker nor an automation scripter. The POT is the custodian of how the entire product functions in reality across its full lifecycle.
        </p>
        <p>
          While the business Product Owner dictates what the software <i>should</i> do commercially, the POT discovers and documents what the software <i>actually does</i>:
        </p>
        <ul>
          <li><b>Probes Working Software:</b> Explores live, deployed environments across user interactions, network payloads, and database tables to surface system contradictions.</li>
          <li><b>Authors Living Check Cases:</b> Documents durable, declarative functional contracts using Type-First syntax so anyone on the team can execute or automate them.</li>
          <li><b>Protects Test Data Sanctity:</b> Authors SQL seed scripts and data wikis so lower environments remain clean, consistent, and repeatable.</li>
          <li><b>Leads Live Demos:</b> Demonstrates verified software reality directly to architects, tech leads, and leadership before milestones.</li>
        </ul>
      </CourseContent>

      <Callout
        type="tip"
        heading="The Core Axiom"
        id="core-axiom-callout"
      >
        <p>
          Bugs are transient anomalies that get fixed and forgotten. Living Check Cases are enduring assets that capture how the product actually behaves across its entire lifecycle.
        </p>
      </Callout>

      <PrsnUttar
        id="prsn-division-of-labor"
        heading="Division of Labor"
        headingLevel="h3"
        qaPairs={[
          {
            question: "Why can't an SDET design the Check Cases while writing the automation code?",
            answer:
              "Writing code to automate a path is an implementation task. Determining what the product does and discovering edge cases across the database is an exploratory investigation. When SDETs design test cases, they naturally focus on what is easy to locate in the DOM, leaving complex business logic and database state contradictions uninspected.",
          },
          {
            question: "Why can't an embedded QA tester also act as the POT for their squad?",
            answer:
              "Incentives dictate behavior. An embedded tester reports to a sprint team judged on velocity and burndown. If that tester pauses to conduct deep exploratory testing across services on a Friday afternoon, they are viewed as a blocker to closing sprint points. Autonomous alignment to the product is the only structure that protects whole-system truth.",
          },
          {
            question: "Does the POT manage Quality Assurance testers or SDETs?",
            answer:
              "No. The POT is an individual contributor of product integrity, not an administrative people manager. The POT provides the architectural blueprint—the living Check Cases and test data wikis—which SDETs automate and QA teams use for regression runs.",
          },
        ]}
      />
    </>
  );
}

export default memo(DivisionOfLabor);