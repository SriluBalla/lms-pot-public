import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ACExpectedResult() {
  return (
    <>
      <hr />
      <CourseContent
        heading="Expected Results: Action Steps"
        headingLevel="h1"
        id="expected-results-head"
        colorClass="head-color"
      ></CourseContent>

      <CourseContent 
      imageSrc={`images/lms/checkcase/steps/ExpectedResults.png`}
        imageAlt="Advantages of documenting expected results in check cases"
      id="expected-results">
        <p>
          Documenting the <strong>Expected Result</strong> is the core of the POT mission.
          While an Issue report uses expected results to highlight a failure, a Check Case
          uses them to define the <strong>Product Truth</strong>. It provides the definitive
          standard that anyone—from a new developer to a stakeholder—can use to understand
          how the functionality is designed to behave.
        </p>

        <p>
          Clear expectations act as the application's manual. They remove assumptions and
          provide a precise checkpoint for functionality. When the product behavior is
          undocumented or unclear, the POT uses the Expected Result to establish a
          baseline, allowing subject-matter experts to refine and confirm the "Source of Truth."
        </p>

        <p>
          Without a well-defined expected result, the team is forced to guess what "correct"
          looks like. This leads to subjective testing and inconsistent automation.
          Clear, testable expectations ensure that the product is always measured against
          a stable, observable outcome.
        </p>

        <p>
          In short: the <strong>Expected Result</strong> is the yardstick of functionality.
          It must be concise, specific, and measurable, serving as the definitive record
          of the product's intended state.
        </p>
      </CourseContent>

      <CourseContent
        heading="Why Expected Results Matter"
        id="why-expected-results-matter"
      >
        <section>
          <h3>Benefits of Defining the Product Truth</h3>
          <ul>
            <li>
              <strong>Establishes the Standard:</strong> Define exactly how a
              feature functions, team jargons.
            </li>
            <li>
              <strong>Eliminates Ambiguity:</strong> Remove the "I think it works like this"
              conversations between Dev and QA.
            </li>
            <li>
              <strong>Blueprints for Automation:</strong> Provide the exact assertion
              logic needed for automated check scripts.
            </li>
            <li>
              <strong>Refines Product Knowledge:</strong> Force the team to
              confront and resolve unclear logic during the documentation phase.
            </li>
            <li>
              <strong>Accelerates Onboarding:</strong> Allow new team members
              to learn the product by reading the "Source of Truth" rather than
              guessing.
            </li>
            <li>
              <strong>Durable Reference:</strong> Create a historical record of
              functionality that survives team rotations and project shifts.
            </li>
          </ul>

          <Callout type="note" title="Inline Expected Results ✍️" compact>
            In modern Check Case design, we often use inline checkpoints to show progress.
            Example: <strong>Click <strong>Login</strong> =&gt; Dashboard loads;
              Username displays in header</strong>.
          </Callout>
        </section>
      </CourseContent>

      <CourseContent
        colorClass="drawback"
        heading="Common Pitfalls in Documenting Expectations"
        id="drawbacks-expected-results"
      >
        <section aria-labelledby="drawbacks-expected-results">
          <p>
            Avoid vague or subjective language. If the result isn't observable,
            it isn't a "Truth." Here are weak statements versus POT standards.
          </p>

          <ul>
            <li>
              <strong>“Functions as expected”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> It defines
                  nothing. "Expected" is subjective and changes between people.
                </li>
                <li>
                  <strong className="anno-green">POT Truth:</strong> “After login,
                  the dashboard displays the User Profile, Account Balance, and
                  recent transaction history.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Page loads”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> A blank page
                  technically "loads." It lacks content and performance criteria.
                </li>
                <li>
                  <strong className="anno-green">POT Truth:</strong> “The Reports
                  page renders within 2 seconds, displaying the Date Range filter
                  and the Results table.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Search works”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> Does it
                  work for partial matches? Is it case-sensitive?
                </li>
                <li>
                  <strong className="anno-green">POT Truth:</strong> “Searching for
                  'Invoice' returns all records where the title contains the
                  string, with the term highlighted in bold.”
                </li>
              </ul>
            </li>

            <li>
              <strong>“Notification is sent”</strong>
              <ul>
                <li>
                  <strong className="anno-red">Why it’s weak:</strong> Missing
                  the channel, the timing, and the content.
                </li>
                <li>
                  <strong className="anno-green">POT Truth:</strong> “A push
                  notification 'Payment Received' is delivered to the mobile app
                  within 60 seconds of the transaction.”
                </li>
              </ul>
            </li>
          </ul>
        </section>
      </CourseContent>

      <CourseContent
        colorClass="course-color"
        heading="Recommended Examples of Expected Results"
        id="expected-results-examples"
      >
        <section>
          <p>
            In a Check Case, we describe the <strong>Product Truth</strong> using a "Type First"
            approach. This prepares the executor (or the automation script) for the nature of
            the element before they identify its label.
          </p>

          <ol>
            <li>
              Lands on <em>URL Path</em> = <strong>/payment-portal</strong>.
            </li>
            <li>
              The <em>Document title</em> = <strong>Payment Portal</strong>.
            </li>
            <li>
              The <em>Heading</em> reads <strong>Payments</strong>.
            </li>
            <li>
              The <em>button</em> <strong> Submit</strong> is inactive / not clickable.
            </li>
            <li>
              The <em>button</em> <strong> Submit</strong> is active.
            </li>
            <li>
              The <em>radio buttons</em> <strong>Email</strong> and <strong>SMS</strong> are selectable.
            </li>
            <li>
              Below the <em>input field</em>, an error message displays in RED: <strong>"Field is required"</strong>.
            </li>
            <li>
              The <em>button</em> reads <strong>Confirm Purchase</strong>.
            </li>
            <li>
              The <em>link</em> <strong>Continue</strong> appears below the <strong>Terms and Conditions</strong> section.
            </li>
            <li>
              The <em>page content</em> renders with <strong>UTF-8</strong> characters correctly.
            </li>
            <li>
              The <em>Search results</em> display sorted by <strong>Newest First</strong> by default.
            </li>
            <li>
              The <em>application window</em> displays no vertical scroll bar on a 1920x1080 resolution.
            </li>
            <li>
              The <em>Database record</em> exists for the submitted entry.
            </li>
            <li>
              A <em>confirmation banner</em> reads <strong>"Settings Updated"</strong> for 3 seconds then fades out.
            </li>
            <li>
              The <em>URL</em> begins with the secure <strong>https://</strong> protocol.
            </li>
            <li>
              The <em>File download</em> initiates with the name <strong>Report_Export.csv</strong>.
            </li>
            <li>
              The <em>Dashboard header</em> displays the current date in <strong>MM/DD/YYYY</strong> format.
            </li>
          </ol>



          <Callout
            type="info"
            title="The 'Type First' Logic"
            compact
            listItems={[
              "Type Identifiers: Always lead with the element type (e.g., button, link, field).",
              "Visual Cues: Mention colors or states (e.g., RED, active, disabled) when they define the truth.",
              "Precision: Use exact strings found in the UI inside <strong>tags</strong>.",
              "Placement: Use relative positions (e.g., 'below the section') to guide the eye."
            ]}
          />
        </section>
      </CourseContent>

      <CourseContent
        colorClass="course-color"
        heading="🔑 Conclusion"
        id="expected-result-conclusion"
      >
        <p>
          In the POT framework, the Expected Result is not a guess — it is the documented reality of the product. By providing specific, measurable, and observable outcomes, you create a durable "Source of Truth" that stabilizes the product's functionality for the entire team.
        </p>
      </CourseContent>

      <PrsnUttar
        heading="Expected Results"
        id="qa-expected-results"
        qaPairs={[
          {
            question: "What is the primary goal of an Expected Result in a Check Case?",
            answer:
              "The goal is to document the 'Product Truth.' It provides a stable, measurable standard for how functionality actually behaves, serving as a reference for the entire team."
          },
          {
            question: "How does this differ from just 'testing a requirement'?",
            answer:
              "Testing a requirement is reactive and often limited by the original ticket. Documenting functionality is proactive—it captures the current state of the product, including nuances that may not have been in the original requirement."
          },
          {
            question: "Why should I avoid vague phrases like 'works as intended'?",
            answer:
              "Subjectivity is the enemy of quality. What is 'intended' by one person might be a bug to another. Precise descriptions remove this ambiguity."
          },
          {
            question: "Where is the best place to put the Expected Result?",
            answer:
              "It should be clearly linked to the Action Step. Using inline checkpoints (=>) is excellent for workflow state, while a final Expected Result defines the ultimate success of the check."
          },
          {
            question: "How do Expected Results help Automation Engineers?",
            answer:
              "They provide the exact assertion logic. An engineer knows exactly what text to look for or what DB state to verify without needing to ask the POT for clarification."
          }
        ]}
      />
    </>
  );
}

export default memo(ACExpectedResult);