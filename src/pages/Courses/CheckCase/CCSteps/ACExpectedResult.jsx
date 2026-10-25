import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

const BASE = import.meta.env.BASE_URL;

function ACExpectedResult() {
  const qaPairs = [
    {
      question: "What distinguishes an Expected Result in a Check Case from an Expected Result on a defect ticket?",
      answer:
        "On an issue ticket, an expected result simply contrasts an isolated deviation against a broken behavior. In a Check Case, the Expected Result serves as an immutable architectural contract. It defines the permanent, 360° product truth across the presentation layer, network response payloads, and database records."
    },
    {
      question: "Why is verifying surface UI feedback insufficient for a reliable Expected Result?",
      answer:
        "Relying solely on green banners or toast notifications creates Blind Passes. A front-end framework can display a visual success confirmation even when background API calls fail with HTTP 500 errors or database transactions rollback. True Expected Results assert observable proof across all three tiers: UI confirmation, HTTP 200/201 network status, and persistent database commits."
    },
    {
      question: "How does Type-First syntax eliminate ambiguity in verification steps?",
      answer:
        "Leading with the interface component type (e.g., button, link, field, dialog) immediately informs human executors and automated Playwright runners what element locator to target before reading the label. This eliminates confusion when screens contain links and action buttons sharing identical text strings."
    },
    {
      question: "Where should the Expected Result physically reside in the Check Case layout?",
      answer:
        "Every atomic action step must be coupled immediately with an inline expected result using the arrow indicator (=>). Deferring verification to an unlinked list at the end of an execution chain hides where failures originate and prevents deterministic step-by-step triage."
    },
    {
      question: "What is the rule when handling asynchronous background tasks like email dispatch or webhook delivery?",
      answer:
        "Expected Results must declare objective, verifiable criteria with explicit boundary windows (e.g., 'Worker queues task and dispatches webhook within 30 seconds'). When asynchronous latency cannot be asserted synchronously on the interface, the result points to message broker events or database queue state tables."
    },
    {
      question: "How do explicit Expected Results accelerate root-cause triage when automated suites fail?",
      answer:
        "When an automated check fails against a step stating 'Network POST /api/v1/orders returns 201 AND orders table persists row', triage teams immediately recognize whether the failure is a presentation routing glitch, an API schema contract break, or a persistence failure, bypassing speculative back-and-forth debugging."
    }
  ];

  return (
    <>
      <Heading
        id="expected-results-head"
        heading="Expected Results: Action Steps"
        headingLevel="h2"
      />

      <CourseContent
        id="expected-results-overview"
        colorClass="lite-blue-r"
        imageSrc={`${BASE}images/lms/checkcase/steps/ExpectedResults.png`}
        imageAlt="Advantages of documenting expected results in check cases"
        imagePosition="right"
      >
        <p>
          Documenting the <strong>Expected Result</strong> is the central operational mandate of the Check Case architecture. While an issue report documents an expected result merely to highlight an isolated defect, a Check Case uses it to establish the definitive <strong>Product Truth</strong>. It provides an empirical standard that allows developers, release managers, and automation engineers to understand how the system is designed to behave under explicit conditions.
        </p>

        <p>
          Clear expectations serve as the executable specification of the software. They remove assumptions and establish an objective boundary for functionality. When application behavior is undocumented or contradictory, the Expected Result establishes an authoritative baseline, requiring engineering stakeholders to confirm or refine the verified source of truth.
        </p>

        <p>
          Without unambiguous expected outcomes, delivery teams guess at operational correctness. This leads to subjective verification and flaky automation suites. High-precision expected results guarantee that software behavior is continuously evaluated against stable, observable outcomes.
        </p>
      </CourseContent>

      <CourseContent
        id="why-expected-results-matter"
        heading="Benefits of Defining Product Truth"
        headingLevel="h3"
        colorClass="lite-blue"
      >
        <p>
          Codifying observable outcomes across the functional hierarchy delivers systemic advantages:
        </p>
        <ul>
          <li>
            <strong>Establishes the Standard:</strong> Defines exactly how a feature operates, eliminating speculative team debates.
          </li>
          <li>
            <strong>Eliminates Ambiguity:</strong> Replaces conversational assumptions between development and test practitioners with empirical proof.
          </li>
          <li>
            <strong>Provides Blueprints for Automation:</strong> Formulates the exact assertion criteria and locators required for automated Playwright test scripts.
          </li>
          <li>
            <strong>Refines Architectural Knowledge:</strong> Forces engineering teams to confront unhandled edge conditions and contradictory business rules during active exploration.
          </li>
          <li>
            <strong>Accelerates Team Onboarding:</strong> Enables new engineers to understand system behavior by auditing documented truth rather than deciphering tribal folklore.
          </li>
          <li>
            <strong>Preserves Historical System Integrity:</strong> Produces a durable operational record of functionality that survives team turnover, platform migrations, and sprint cycles.
          </li>
        </ul>

        <Callout type="note" title="Inline Expected Results">
          Check Case architecture requires inline checkpoints to demonstrate cause and effect.
          <br />
          <em>Example:</em> <strong>Click button Login =&gt; Dashboard loads; Header UserBadge displays active username.</strong>
        </Callout>
      </CourseContent>

      <CourseContent
        id="drawbacks-expected-results"
        heading="Common Pitfalls in Documenting Expectations"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <p>
          Subjective or passive language undermines verification. If an outcome cannot be observed and evaluated by an independent third party, it cannot function as product truth:
        </p>

        <ul>
          <li>
            <strong>&ldquo;Functions as expected&rdquo;</strong>
            <ul>
              <li>
                <strong className="anno-red">Why it fails:</strong> Defines zero measurable criteria. Expectations vary across individuals.
              </li>
              <li>
                <strong className="anno-green">POT Standard:</strong> &ldquo;Dashboard renders the User Profile card, Account Balance widget, and the latest 10 ledger entries.&rdquo;
              </li>
            </ul>
          </li>

          <li>
            <strong>&ldquo;Page loads&rdquo;</strong>
            <ul>
              <li>
                <strong className="anno-red">Why it fails:</strong> A blank white canvas with a broken bundle technically loads. It lacks layout, data, and performance criteria.
              </li>
              <li>
                <strong className="anno-green">POT Standard:</strong> &ldquo;Reports view mounts within 2 seconds, displaying the Date Range dropdown and the Transactions data grid.&rdquo;
              </li>
            </ul>
          </li>

          <li>
            <strong>&ldquo;Search works&rdquo;</strong>
            <ul>
              <li>
                <strong className="anno-red">Why it fails:</strong> Fails to define match parameters, case sensitivity, pagination, or blank state handling.
              </li>
              <li>
                <strong className="anno-green">POT Standard:</strong> &ldquo;Searching for &apos;Invoice&apos; returns matching records with target substrings highlighted in bold; non-matching records are excluded.&rdquo;
              </li>
            </ul>
          </li>

          <li>
            <strong>&ldquo;Notification is sent&rdquo;</strong>
            <ul>
              <li>
                <strong className="anno-red">Why it fails:</strong> Omits the transport channel, payload structure, delivery SLA, and target recipient.
              </li>
              <li>
                <strong className="anno-green">POT Standard:</strong> &ldquo;Push notification &apos;Payment Received&apos; delivers to the registered device within 60 seconds of invoice payment.&rdquo;
              </li>
            </ul>
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        id="expected-results-examples"
        heading="Recommended Examples of Observable Truth"
        headingLevel="h3"
        colorClass="lite-blue"
      >
        <p>
          In the POT framework, system truth is declared using <strong>Type-First</strong> nomenclature. Specifying the component type prepares the executor or automated script for the locator structure before identifying the element label:
        </p>

        <ol>
          <li>Lands on <em>URL Path</em> = <strong>/payment-portal</strong>.</li>
          <li>Document title displays <strong>Payment Portal</strong>.</li>
          <li>Heading level 1 displays <strong>Payments</strong>.</li>
          <li>The <em>button</em> <strong>Submit</strong> is disabled / inactive.</li>
          <li>The <em>button</em> <strong>Submit</strong> is enabled / active.</li>
          <li>The <em>radio buttons</em> <strong>Email</strong> and <strong>SMS</strong> are selectable.</li>
          <li>Below the input field, validation text renders in red: <strong>&ldquo;Field is required&rdquo;</strong>.</li>
          <li>The <em>button</em> label reads <strong>Confirm Purchase</strong>.</li>
          <li>The <em>link</em> <strong>Continue</strong> appears below the <strong>Terms and Conditions</strong> container.</li>
          <li>Page body renders UTF-8 characters without encoding artifacts.</li>
          <li>Search grid records render sorted by <strong>Newest First</strong> by default.</li>
          <li>Viewport presents no horizontal scrollbars at 1920x1080 resolution.</li>
          <li>Database table <code>orders</code> contains a newly committed record with <code>status = &apos;processed&apos;</code>.</li>
          <li>Confirmation banner displays <strong>&ldquo;Settings Updated&rdquo;</strong> for 3 seconds before unmounting.</li>
          <li>Current session URL enforces the secure <strong>https://</strong> protocol.</li>
          <li>File stream triggers a download named <strong>Report_Export.csv</strong>.</li>
          <li>Dashboard header displays the current system timestamp in <strong>MM/DD/YYYY</strong> format.</li>
        </ol>

        <Callout type="info" title="The 'Type-First' Specification Rules">
          <ul>
            <li><strong>Type Identifiers:</strong> Always lead with the structural control type (e.g., <code>button</code>, <code>link</code>, <code>field</code>, <code>modal</code>).</li>
            <li><strong>State & Visual Indicators:</strong> Declare functional visual states (e.g., active, disabled, hidden) whenever they define behavioral truth.</li>
            <li><strong>Literal String Matching:</strong> Wrap literal UI strings in bold tags to distinguish displayed labels from descriptive text.</li>
            <li><strong>Relative Spatial Anchors:</strong> Reference spatial coordinates (e.g., &ldquo;below the Terms container&rdquo;) to remove DOM scanning ambiguity.</li>
          </ul>
        </Callout>

        <p>
          In modern software systems, the Expected Result is not a guess—it is the documented reality of the software build. Providing concise, measurable, and observable outcomes transforms the Check Case into an immortal operational blueprint.
        </p>
      </CourseContent>

      <PrsnUttar
        id="qa-expected-results"
        heading="Expected Results: Action Steps"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ACExpectedResult);