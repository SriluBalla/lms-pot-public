import PrintButton from "@components/LMS/PrintButton";
import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import IssueExample from "@hero/IssueExample";
import HeroColumn from "@hero/HeroColumn";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

function SampleCourse() {
  return (
    <>
      <CourseContent
        imageSrc={`images/lms/qc/Manufacturing_QC.png`}
        imagePosition="right"
        imageAlt="Manufacturing Quality Control"
        colorClass="lite-blue-r"
        heading="Quality Control (QC) in Manufacturing"
        headingLevel="h1"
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
                    question: "question",
                    answer:
                      "answer",
                  },
                  {
                    question: "quesion",
                    answer:
                      "answer",
                  },
                  
                ]}
              />

      <HeroColumn
        colorClass="blue"
        heading="Manufacturing R&amp;D Life Cycle vs Software Development Life Cycle"
        qa={
          <>
            <b>Manufacturing R&amp;D Life Cycle:</b>
            In traditional manufacturing, the{" "}
            <strong>Research &amp; Development phase</strong> is fully completed
            before production begins.
            <ul>
              <li>
                <strong>Extensive Prototyping:</strong> Physical prototypes are
                built, tested, and refined until they meet performance, safety,
                and regulatory requirements.
              </li>
            </ul>
          </>
        }
        pot={
          <>
            <b>Software Development Life Cycle:</b>
            In software, development and refinement happen continuously,
            <ul>
              <li>
                <strong>Overlapping Phases:</strong> Requirements gathering,
                design, coding, and testing often occur in parallel — especially
                in Agile and Scrum.
              </li>
            </ul>
          </>
        }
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
