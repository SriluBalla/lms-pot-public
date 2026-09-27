import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import IssueExample from "@/components/Course/IssueExample";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SampleCourse() {
  return (
    <>
    <CourseContent
        colorClass="head-color"
        heading="Quality Control (QC) in Manufacturing"
        headingLevel="h1"
        id="manufacturing-qc"
      >      </CourseContent>
      {/* Default heading - h2, colorClass = color-course, image side = right*/}
      <CourseContent
        imageSrc={`images/lms/qc/Manufacturing_QC.png`}
        imageAlt="Manufacturing Quality Control"
        heading="Quality Control (QC) in Manufacturing"
        id="manufacturing-qc"
      >
        <p>Something</p>

        <Callout type="note" title="Note" compact>
          Note
        </Callout>

        <Callout type="tip" title="Pro Tip" compact>
          Pro Tip
        </Callout>

        <Callout type="info" title="Information" compact>
          Information
        </Callout>

        <Callout type="warning" title="Warning" compact>
          Warning
        </Callout>

        <Callout type="danger" title="Danger" compact>
          Danger
        </Callout>
      </CourseContent>

      <HeroTable
        colorClass="course-color"
        heading="Do's and Don'ts — Minimizing Human Error in Testing"
        id="human-error-dodont"
        headers={["Area", "✅ Do", "⛔ Don’t"]}
        accessors={["area", "do", "dont"]}
        data-testid="hero-table--human-error-dodont"
        rows={[
          {
            area: "Database State",
            do: (
              <ul data-testid="list--do--database-state">
                <li>
                  Inspect and validate critical DB entries before running tests.
                </li>
              </ul>
            ),
            dont: (
              <ul data-testid="list--dont--database-state">
                <li>Assume the database already contains expected values.</li>
              </ul>
            ),
          },
          {
            area: "Test Data",
            do: (
              <ul data-testid="list--do--test-data">
                <li>
                  Store data in controlled locations and re-verify before use.
                </li>
                <li>Use version control for test data where possible.</li>
              </ul>
            ),
            dont: (
              <ul data-testid="list--dont--test-data">
                <li>
                  Rely blindly on shared fixtures or sample data that may
                  change.
                </li>
              </ul>
            ),
          },
          {
            area: "Configuration Settings",
            do: (
              <ul data-testid="list--do--config">
                <li>
                  Document feature flags and environment variables per
                  environment.
                </li>
                <li>Verify configurations at the start of each test cycle.</li>
              </ul>
            ),
            dont: (
              <ul data-testid="list--dont--config">
                <li>
                  Ignore small config changes that can shift system behavior.
                </li>
              </ul>
            ),
          },
          {
            area: "Build Stability",
            do: (
              <ul data-testid="list--do--build-stability">
                <li>
                  Confirm build stability with developers before executing
                  tests.
                </li>
              </ul>
            ),
            dont: (
              <ul data-testid="list--dont--build-stability">
                <li>
                  Test against unstable builds with partial or experimental
                  code.
                </li>
              </ul>
            ),
          },
          {
            area: "Business Requirements",
            do: (
              <ul data-testid="list--do--requirements">
                <li>
                  Track requirement changes and align tests to the latest specs.
                </li>
              </ul>
            ),
            dont: (
              <ul data-testid="list--dont--requirements">
                <li>
                  Use outdated requirements that may mislabel correct behavior
                  as an issue.
                </li>
              </ul>
            ),
          },
          {
            area: "Design Files",
            do: (
              <ul data-testid="list--do--design">
                <li>
                  Verify that design files are the latest approved versions.
                </li>
              </ul>
            ),
            dont: (
              <ul data-testid="list--dont--design">
                <li>
                  Reference outdated mock-ups or prototypes during UI/UX
                  testing.
                </li>
              </ul>
            ),
          },
        ]}
      />
      <PrsnUttar
        heading="Quick Reference: Data & Prerequisites"
        id="cheatsheet-qacontent"
        qaPairs={[
          {
            question: <>question</>,
            answer:
              <>answer</>,
          },
          {
            question: <>question</>,
            answer:
              <>answer</>,
          },
          {
            question: <>question</>,
            answer:
              <>answer</>,
          },

        ]}
      />

      <HeroColumn
        heading="Scope of Work"
        colorClass="lite-blue"
        notes="The scope for POT is not 'Does this ticket pass?' — but 'How does this entire product behave, fail, succeed, and scale?'"
        columns={[
          {
            title: "Traditional QA focuses on:",
            colorClass: "red-c",
            content: (
              <>
                <ul>
                  <li>Writing and executing test cases</li>
                  <li>Logging issues</li>
                  <li>Performing manual and automated tests</li>
                  <li>Validating acceptance criteria</li>
                </ul>
              </>
            ),
          },
          {
            title: "Whereas the POT:",
            colorClass: "green-c",
            content: (
              <>
                <ul>
                  <li>
                    Performs exploratory testing to understand how the
                    product truly works
                  </li>
                  <li>
                    Designs “check cases” after gaining full insight into
                    the product
                  </li>
                  <li>
                    Documents comprehensive test wikis, test data guides,
                    and system behaviors
                  </li>
                  <li>
                    Demonstrates the product to stakeholders to validate
                    readiness
                  </li>
                  <li>
                    Collaborates with architects/devs to understand
                    architecture and data flow
                  </li>
                </ul>
              </>
            ),
          },
        ]}
      />

      <IssueExample
        heading="Before: Incomplete Preconditions in Issue"
        HeadingTag="h3"
        className="issue-list"
        symptom="Login loop after password reset reminder."
        evidence="Screenshot attached (loop.png)."
        impact="User cannot log in; potential lockout."
        why="Unknown."
        attach="loop.png"
        issueTitle="User stuck in login loop"
        expected={`User logs in successfully after entering correct credentials.`}
        actual={`User is redirected back to login screen repeatedly.`}
      />

      <PrintButton
        target="#cheat-elements-core"
        label="🖨 Print Core Elements"
      />
    </>
  );
}

export default memo(SampleCourse);
