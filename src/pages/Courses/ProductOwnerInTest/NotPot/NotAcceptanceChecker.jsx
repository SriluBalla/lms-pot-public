import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function NotAcceptanceChecker() {
  const acContrast = [
    {
      title: "Ticket-Level AC Checking",
      colorClass: "red-c",
      content:
        "Validates the initial functional baseline against sprint user stories. Serves as a vital starting check to confirm that basic developer intent was built, but remains confined to narrow ticket boundaries.",
    },
    {
      title: "System Exploration",
      colorClass: "green-c",
      content:
        "Uses acceptance criteria as an entry point, then explores deep into the integrated runtime. Investigates end-to-end workflows, cross-service dependencies, unhandled error states, and database persistence across the whole product.",
    },
  ];

  const acTableHeaders = [
    "Investigation Layer",
    "Acceptance Criteria Scope (The Baseline)",
    "POT Exploration Scope (Beyond the Card)",
  ];

  const acTableAccessors = ["layer", "acScope", "potScope"];

  const acTableRows = [
    {
      layer: "Trigger & Context",
      acScope: "Written user stories and explicit Jira card parameters.",
      potScope: "Integrated running software deployed to lower environments.",
    },
    {
      layer: "Verification Boundary",
      acScope: "Evaluates isolated criteria (e.g., 'Filter list by date range').",
      potScope: "Audits adjacent services, database locking, and multi-user concurrency.",
    },
    {
      layer: "System Layer Focus",
      acScope: "Primarily verifies UI inputs and visible expected outputs.",
      potScope: "360° stack audit: UI state, HTTP status payloads, and SQL data persistence.",
    },
    {
      layer: "Primary Deliverable",
      acScope: "Sprint card sign-off and ticket state transition to 'Done'.",
      potScope: "Permanent, living Check Cases documenting end-to-end product truth.",
    },
  ];

  const qaPairs = [
    {
      question: "Are Acceptance Criteria considered useless in the POT framework?",
      answer:
        "No. Acceptance criteria are valuable for establishing the team's initial direction and confirming that basic feature requirements were built. The failure occurs when teams treat meeting AC as the finish line of testing.",
    },
    {
      question: "Why can't testing stop once all acceptance criteria are verified?",
      answer:
        "Acceptance criteria reflect human expectations written weeks before code exists. A feature can satisfy every written requirement perfectly while corrupting database records, failing under latency, or breaking an unmentioned upstream workflow.",
    },
    {
      question: "How does a POT use acceptance criteria during testing?",
      answer:
        "The POT reviews acceptance criteria to understand initial business intent. Once those baseline behaviors are observed in working software, the POT moves past the ticket to explore data boundaries, session states, and cross-module interactions.",
    },
    {
      question: "Who owns signing off on sprint tickets if not the POT?",
      answer:
        "The active Scrum delivery pod developers, technical leads, and Quality Assistants validates sprint tickets and confirms that the code branch satisfies the agreed user story.",
    },
    {
      question: "What happens when exploration reveals behavior contradictory to the AC?",
      answer:
        "The POT documents the empirical behavior across the UI, API payloads, and database tables. The findings are reviewed with the business Product Owner to determine whether the acceptance criteria were incomplete or if the software requires refinement.",
    },
  ];

  return (
    <>
      <Heading
        id="not-acceptance-validator"
        heading="Not an Acceptance Criteria Checker"
        headingLevel="h2"
      />

      <CourseContent
        id="ac-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/not-pot/NotACChecker.png"
        imagePosition="right"
        imageAlt="Acceptance criteria validation serves as a baseline, not the finish line"
      >
        <p>
          Acceptance criteria provides essential clarity for a delivery team. They establish the
          initial scope of a user story, align developers on expected behavior, and provide
          a clear baseline for in-sprint validation.
        </p>
        <p>
          Verifying that code meets these criteria is important, but stopping there creates
          a false sense of security. A card can pass every written condition while
          triggering silent API failures, locking database tables, or breaking cross-module
          journeys.
        </p>
        <p>
          A Product Owner in Test does not exist merely to check off ticket boxes. The POT
          uses acceptance criteria as a launching point, then pushes deeper into the running
          software exploring how the entire product behaves when integrated, under stress, and
          across real-world state transitions.
        </p>
      </CourseContent>

      <Columns
        id="ac-exploration-columns"
        heading="Baseline vs. Exploration"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={acContrast}
      />

      <Table
        id="ac-vs-pot-table"
        heading="Scope Comparison"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={acTableHeaders}
        accessors={acTableAccessors}
        rows={acTableRows}
      />

      <Callout type="warning">
        <strong>The Exploration Standard:</strong> Acceptance criteria define the baseline;
        exploratory testing uncovers the reality. In-sprint checking confirms that a feature
        was built. The Product Owner in Test investigates how the wider product actually functions.
      </Callout>

      <PrsnUttar
        id="prsn-not-ac"
        heading="Acceptance Criteria & Exploration"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NotAcceptanceChecker);