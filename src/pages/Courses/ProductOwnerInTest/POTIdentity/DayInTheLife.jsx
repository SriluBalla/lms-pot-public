import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function DayInTheLife() {
  return (
    <>
      <CourseContent
        heading="A Day in the Life: Embedded QA vs. Product Owner in Test"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="day-in-the-life-intro"
      >
        <p>
          The difference between traditional Quality Assurance and a Product Owner in Test is not a title change[cite: 3, 22]. It is a complete transformation of daily focus, operating rhythm, and primary deliverables[cite: 3, 4, 12].
        </p>
        <p>
          While an embedded tester spends their morning unblocking sprint tickets and attending agile ceremonies, a POT audits real system behavior, queries persistent databases, inspects network error logs, and maps cross-service workflows[cite: 3, 4, 14].
        </p>
      </CourseContent>

      <Table
        heading="Daily Operational Comparison"
        headingLevel="h3"
        colorClass="blue"
        headers={[
          "Daily Dimension",
          "Embedded Quality Assistant (QA)",
          "Product Owner in Test (POT)",
        ]}
        accessors={["dimension", "qa", "pot"]}
        rows={[
          {
            dimension: "Morning Routine",
            qa: "Attends sprint standup, asks developers for testable builds, updates ticket statuses.",
            pot: "Reviews application logs, inspects recent pull request merges, audits database tables.",
          },
          {
            dimension: "Scope of Execution",
            qa: "Validates Acceptance Criteria on assigned Jira tickets within the current sprint.",
            pot: "Conducts exploratory testing across end-to-end user workflows and shared services.",
          },
          {
            dimension: "Primary Work Artifact",
            qa: "Pass/Fail logs, bug tickets linked to stories, test execution checklists.",
            pot: "Living Check Cases, verified test data sets, root-cause issue logs.",
          },
          {
            dimension: "Interaction with Code",
            qa: "Rarely accesses repository; relies on compiled builds provided by developers.",
            pot: "Maintains read-only access to source code to verify logic paths and API schemas.",
          },
          {
            dimension: "Handling of Blockers",
            qa: "Moves ticket to 'Blocked' and waits for a developer to reassign it.",
            pot: "Inspects network payloads and server logs to identify the exact point of breakdown.",
          },
          {
            dimension: "End-of-Sprint Goal",
            qa: "Close all assigned tickets so the team burndown chart reads zero.",
            pot: "Demonstrate working software to stakeholders and verify end-to-end data continuity.",
          },
        ]}
      />

      <Callout variant="warning">
        <strong>The Primary Output:</strong> In traditional testing, the primary output is a bug report[cite: 3, 10]. In POT, bugs are merely an incidental byproduct of exploration[cite: 3, 10, 20]. The primary output of the POT is the <b>Check Case</b>—an authoritative functional blueprint that documents how the product actually operates[cite: 3, 9, 10].
      </Callout>

      <PrsnUttar
        heading="A Day in the Life"
        id="prsn-day-in-the-life"
        qaPairs={[
          {
            question: "Why doesn't the POT attend daily sprint standups as a core participant?",
            answer:
              "Sprint standups are operational syncs for the engineering delivery squad to manage two-week sprint tasks. Because the POT is independent and focused on the entire product across its full life cycle, spending hours in team-level agile ceremonies pulls attention away from system exploration and architectural mapping.",
          },
          {
            question: "If finding bugs is not the primary purpose of a POT, what is?",
            answer:
              "The primary purpose is to establish and document product truth. Finding defects is a natural byproduct of using and testing the software thoroughly. The real goal is to create permanent, living Check Cases and verify that the system handles data cleanly across all layers.",
          },
        ]}
      />
    </>
  );
}

export default memo(DayInTheLife);