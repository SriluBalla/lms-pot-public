import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function ActionSteps() {
  const qaPairs = [
    {
      question: "What is the structural difference between Navigation breadcrumbs and Action steps?",
      answer:
        "Navigation steps are skimmable setup breadcrumbs (formatted with bullets) designed to position the executor at the test point quickly. Action steps represent the atomic core of the check (formatted with numbers), executing discrete interactions where product logic and system truth are asserted directly."
    },
    {
      question: "Why is 'If/Else' branch logic strictly prohibited in Check Case action steps?",
      answer:
        "Check Cases are deterministic functional contracts, not exploratory session notes. A contract must remain linear and predictable. When a feature supports divergent paths—such as a Guest checkout versus an Authenticated Member checkout—each pathway demands its own dedicated Check Case to prevent ambiguity during execution."
    },
    {
      question: "What constitutes an 'Atomic' action step in the POT framework?",
      answer:
        "An atomic step executes a single, indivisible movement—one click, one keystroke entry, or one dropdown selection. Atomic isolation ensures that failures pinpoint the exact DOM element, API call, or database mutation that broke, providing an unambiguous blueprint for automated Playwright scripts."
    },
    {
      question: "How do explicit UI component names eliminate reliance on tribal knowledge?",
      answer:
        "Generic phrases like 'Submit the form' force executors to guess which element triggers the action. Prepending the component type and exact visible label—such as 'Click button Save'—ensures that any engineer or automated runner executes the step with zero prior exposure to the application."
    },
    {
      question: "Why is Type-First nomenclature mandatory when authoring action steps?",
      answer:
        "Leading with the element type—such as 'button', 'field', 'ddl', or 'radio button'—identifies the control type before declaring its label. This syntax mirrors modern automation primitives like Playwright locators, eliminating translation friction between manual documentation and automated test harnesses."
    },
    {
      question: "Why must every single action step declare an immediate expected result?",
      answer:
        "Traditional test management treats expected results as a passive summary at the end of a long narrative. In the POT architecture, every atomic action causes an immediate state delta across the UI, API, or database layers. If an action does not declare an observable consequence, it is noise rather than verification."
    },
    {
      question: "Where should complex, multi-step environment setups live if action steps must remain concise?",
      answer:
        "If a prerequisite state requires fewer than five atomic steps, it remains directly inline. If the setup demands multi-tier data seeding, third-party provisioning, or administrative database mutations, the instructions are decoupled into the centralized Product Data Sheet to protect the Check Case from maintenance debt."
    }
  ];

  return (
    <>
      <Heading
        id="action-steps-heading"
        heading="Action Steps & Expected Results"
        headingLevel="h2"
      />

      <CourseContent
        id="steps-hierarchy"
        colorClass="lite-blue-r"
        imageSrc="images/lms/checkcase/steps/ActionSteps.png"
        imageAlt="Steps involved in executing a check case"
        imagePosition="right"
      >
        <p>
          To keep Check Cases maintainable and executable, the architecture enforces a strict division between <strong>Navigation</strong> and <strong>Actions</strong>.
        </p>
        <ul>
          <li>
            <strong>Navigation:</strong> Lightweight breadcrumbs designed to move the executor to the target view quickly.
            <br />
            <em>Example: • Navigate to Settings &gt; Profile =&gt; Page Profile Settings loads.</em>
          </li>
          <li>
            <strong>Actions:</strong> Numbered, atomic movements where core product logic is exercised and verified.
            <br />
            <em>Example: 1. Click button Update =&gt; Database record persists with status = 1.</em>
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        id="integrated-steps-head"
        heading="Atomic Movements as Functional Contracts"
        colorClass="lite-blue"
      >
        <p>
          In the POT framework, software verification abandons informal to-do lists in favor of <strong>Functional Contracts</strong>. Action Steps and Expected Results are inseparable. Every discrete movement triggers an immediate, observable system response. If an interaction does not produce an observable result across the UI, the network, or the database, it represents execution noise.
        </p>
      </CourseContent>

      <CourseContent
        id="check-steps"
        heading="Best Practices for Authoring Action Steps"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <p>
          While the canonical name provides the address of a check, the <strong>Action Steps</strong> construct its executable vector. These steps establish a deterministic path for human practitioners and automated runners alike, measuring software behavior against an objective standard.
        </p>

        <ul>
          <li>
            <strong>Keep Steps Atomic and Precise:</strong> Document each interaction exactly as presented by the interface, referencing literal labels for buttons, inputs, links, and selections.
          </li>
          <li>
            <strong>Eliminate Ambiguous Phrasing:</strong> Replace subjective summaries such as <em>&quot;Submit the form&quot;</em> with explicit binary commands: <em>&quot;Click button Save.&quot;</em>
          </li>
          <li>
            <strong>Eradicate Tribal Knowledge:</strong> Identify interface elements by exact component type and label so that third parties execute without verbal onboarding.
          </li>
          <li>
            <strong>Focus on State Transitions:</strong> Document the actor&apos;s progression through functional product logic rather than subjective implementation details.
          </li>
        </ul>

        <Callout type="tip">
          <strong>Single-Action Focus:</strong> Every numbered step represents a single atomic interaction. Isolating actions makes failures straightforward to triage, speeds up Playwright automation, and keeps walkthroughs focused on unambiguous system behavior.
        </Callout>
      </CourseContent>

      <CourseContent
        id="bad-check-steps"
        heading="Examples of Fragile Action Steps"
        colorClass="red"
      >
        <p>
          Weakly specified action steps generate flaky execution, cognitive fatigue, and unreliable results. Common anti-patterns include:
        </p>
        <ol>
          <li>Check the application numbers area and make sure they are correct.</li>
          <li>Go to the board and verify the icon rendering.</li>
          <li>Test the search bar for special characters.</li>
          <li>Try using URLs with spaces.</li>
          <li>Test the password change feature with old passwords.</li>
          <li>Remove a user&apos;s access and check their group status.</li>
          <li>Verify that the portal sync job is working.</li>
          <li>Verify that frequencies are submitted correctly for schedules.</li>
          <li>Ensure configuration attributes can be added to the system.</li>
          <li>Filter the departments and look for results.</li>
        </ol>
        <p>
          These examples represent <strong>unverified intentions</strong> rather than <strong>executable movements</strong>. Without explicit, repeatable interactions, functional truth remains locked inside tribal assumptions.
        </p>
      </CourseContent>

      <CourseContent
        id="foundation-action-steps"
        heading="The Foundation of Product Knowledge"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <p>
          Structured action steps preserve system knowledge over time. While drafting explicit interactions demands discipline during development, it prevents documentation debt across multi-year product lifecycles.
        </p>
        <p>
          In complex enterprise architectures spanning distributed services, relying on human memory introduces operational risk. Detailed, standardized steps allow practitioners to transition between disparate modules without relearning fundamental workflows.
        </p>
        <p>
          Furthermore, precise action steps serve as direct blueprints for Playwright automation. An automation engineer can convert standardized Type-First steps into deterministic locators and assertions without scheduling clarification meetings.
        </p>
      </CourseContent>

      <CourseContent
        id="recommended-check-steps"
        heading="Recommended Action Step Patterns"
        colorClass="green"
      >
        <p>
          <strong>
            When drafting a Check Case, specify the exact interactions required to reach the verification boundary.
          </strong>{" "}
          Execution vectors must remain linear, deterministic, and free of speculative logic.
        </p>

        <p>
          <strong>Standard Formatting:</strong> Action steps link the input movement directly to its immediate observable consequence (<code>=&gt;</code>), establishing a verifiable cause-and-effect contract across the full stack.
        </p>

        <p><strong>Executable Linear Vector:</strong></p>
        <ol>
          <li>Go to <em>page</em> <strong>Profile</strong></li>
          <li>Type in <em>field</em> <strong>First Name</strong> = <code>&quot;Srilu&quot;</code></li>
          <li>Click <em>button</em> <strong>Save</strong></li>
          <li>Select from <em>ddl</em> <strong>Month</strong> = <em>option</em> <strong>January</strong></li>
          <li>From section On/OFF, select <em>radio button</em> <strong>OFF</strong></li>
        </ol>

        <ul>
          <li>
            <strong>Use Precise Labels:</strong> Reference controls by exact visible typography (e.g., <strong>button Submit Data</strong>).
          </li>
          <li>
            <strong>Declare the Persona:</strong> Explicitly state required access tiers (e.g., <code>Admin</code>, <code>Auditor</code>, or <code>Guest</code>).
          </li>
          <li>
            <strong>Define Entry State:</strong> Document necessary runtime preconditions (e.g., <em>&quot;Authenticated session with empty cart&quot;</em>).
          </li>
          <li>
            <strong>Manage Test Data Boundaries:</strong> Inline lightweight inputs directly; reference complex schemas from the centralized Product Data Sheet.
          </li>
        </ul>

        <Callout type="tip">
          <ul>
            <li>Provide SQL locators in the setup criteria so prerequisites are proven before execution begins.</li>
            <li>Use bulleted breadcrumbs for navigation to separate routing checks from feature logic.</li>
            <li>Avoid arbitrary time delays; write explicit assertions such as <em>&quot;Wait until element is visible.&quot;</em></li>
          </ul>
        </Callout>

        <Callout type="warning">
          <strong>Linear Logic Rule:</strong> Action steps must follow a single path—either a defined happy path or an explicit error condition. Avoid conditional branching (<em>&quot;If / Else&quot;</em>) inside steps; if a workflow diverges, author two distinct Check Cases.
        </Callout>
      </CourseContent>

      <PrsnUttar
        id="qa-action-steps"
        heading="Action Steps & Expected Results"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ActionSteps);