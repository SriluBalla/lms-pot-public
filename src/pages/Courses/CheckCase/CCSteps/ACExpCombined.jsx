import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

const BASE = import.meta.env.BASE_URL;

function ACExpCombined() {
  const comparisonHeaders = [
    "Poor Step (Intent / Speculative)",
    "POT Integrated Step (The Empirical Truth)",
  ];
  const comparisonAccessors = ["bad", "good"];
  const comparisonRows = [
    {
      bad: "Check if the login works.",
      good: (
        <>
          Click <em>button</em> <strong>Login</strong> =&gt; Lands on <em>URL Path</em> = <strong>/product-info</strong>; <em>Heading level 1</em> displays <strong>Product Info</strong>.
        </>
      ),
    },
    {
      bad: "Test the search bar.",
      good: (
        <>
          Type in <em>field</em> <strong>Search</strong> = &apos;Invoice&apos; =&gt; Search result grid renders 5 matching rows; non-matching records are excluded.
        </>
      ),
    },
    {
      bad: "Verify the icon rendering.",
      good: (
        <>
          Navigate to <strong>Dashboard</strong> =&gt; <em>Icon</em> <strong>Alert</strong> renders in red (HEX: #FF0000).
        </>
      ),
    },
    {
      bad: "Make sure the user can save.",
      good: (
        <>
          Click <em>button</em> <strong>Save</strong> =&gt; <em>Confirmation banner</em> <strong>Settings Saved</strong> renders; Database table <code>users</code> updates row record.
        </>
      ),
    },
  ];

  const matrixHeaders = [
    "Action (Atomic Movement)",
    "Expected Result (360° Product Truth)",
  ];
  const matrixAccessors = ["action", "result"];
  const matrixRows = [
    {
      action: (
        <>
          Type in <em>field</em> <strong>First Name</strong> = &apos;Srilu&apos;
        </>
      ),
      result: (
        <>
          In <em>field</em> <strong>First Name</strong>, text value reflects <strong>Srilu</strong>.
        </>
      ),
    },
    {
      action: (
        <>
          Select from <em>ddl</em> <strong>Billing Cycle</strong> = <em>option</em> <strong>Monthly</strong>
          <br />
          Click <em>button</em> <strong>Update</strong>
        </>
      ),
      result: (
        <>
          <em>Label</em> <strong>Total Price</strong> updates to <strong>$29.99</strong>.
        </>
      ),
    },
    {
      action: (
        <>
          Toggle <em>checkbox</em> <strong>Enable MFA</strong> to &apos;Checked&apos;
        </>
      ),
      result: (
        <>
          Switch toggle renders green; <em>field</em> <strong>Secret Key</strong> mounts and becomes visible.
        </>
      ),
    },
    {
      action: (
        <>
          Click <em>button</em> <strong>Save</strong>
        </>
      ),
      result: (
        <>
          <em>Confirmation banner</em> <strong>Settings Updated</strong> displays for 3 seconds before auto-dismissing.
        </>
      ),
    },
    {
      action: (
        <>
          Execute SQL query on table <code>users</code> for active user record
        </>
      ),
      result: (
        <>
          Database column <code>user_status</code> updates to <code>1</code> (Active).
        </>
      ),
    },
    {
      action: (
        <>
          Click <em>link</em> <strong>View Details</strong> on row 1
        </>
      ),
      result: (
        <>
          Sidebar flyout expands; panel title displays <strong>Record Detail</strong>.
        </>
      ),
    },
    {
      action: (
        <>
          Slide <em>range slider</em> <strong>Threshold</strong> to <strong>80%</strong>
        </>
      ),
      result: (
        <>
          Indicator <em>label</em> reads <strong>80%</strong>; metric chart updates color fill to amber.
        </>
      ),
    },
    {
      action: (
        <>
          Click <em>button</em> <strong>Confirm Purchase</strong>
        </>
      ),
      result: (
        <>
          API network call returns <strong>HTTP 201 Created</strong>; browser redirects to <em>URL Path</em> = <strong>/receipt-portal</strong>.
        </>
      ),
    },
    {
      action: (
        <>
          Type in <em>field</em> <strong>Promo Code</strong> = &apos;SAVE20&apos;
          <br />
          Click <em>button</em> <strong>Apply</strong>
        </>
      ),
      result: (
        <>
          <em>Snackbar</em> <strong>20% Discount Applied</strong> mounts; <em>Label</em> <strong>Order Total</strong> recalculates down by 20%.
        </>
      ),
    },
    {
      action: (
        <>
          Click <em>button</em> <strong>Logout</strong>
        </>
      ),
      result: (
        <>
          Session tokens in <em>LocalStorage</em> are purged; application redirects to <em>URL Path</em> = <strong>/login</strong>.
        </>
      ),
    },
  ];

  const qaPairs = [
    {
      question: "What is the structural difference between Navigation breadcrumbs and Action steps?",
      answer:
        "Navigation steps represent skimmable routing breadcrumbs (bulleted points) designed to reach the target test point efficiently. Action steps represent the atomic, numbered execution core where business logic is triggered and multi-tier product truth is asserted.",
    },
    {
      question: "Why must Check Case steps strictly avoid branching or 'If/Else' logic?",
      answer:
        "Steps must remain strictly linear and deterministic. Branching logic obscures failure paths and complicates automated translation into Playwright tests. If a feature branches across different states, separate Check Cases are authored for each distinct journey.",
    },
    {
      question: "How do integrated action steps eliminate the 'Intent Trap'?",
      answer:
        "Traditional steps articulate speculative aspirations (e.g., 'Test the search component'). POT integrated steps document concrete user movements (e.g., 'Type in field Search = Invoice') paired with immediate system assertions, eliminating tribal folklore and subjective interpretation.",
    },
    {
      question: "Why are arbitrary 'Wait 5 seconds' steps prohibited?",
      answer:
        "Hardcoded timers introduce test flakiness and runtime bloat. Steps must define explicit observable state transitions instead, such as 'Wait until loading spinner unmounts' or 'Wait until button Save becomes active.'",
    },
    {
      question: "How are frequent UI label changes managed within Check Case documentation?",
      answer:
        "Because a Check Case operates as the functional blueprint of the running binary, label modifications require immediate updates to the Check Case. This ensures the document remains an authoritative specification across the entire development lifecycle.",
    },
    {
      question: "Why does the POT standard enforce Type-First nomenclature (e.g., 'button Save')?",
      answer:
        "Specifying the element type prior to the label establishes the control pattern immediately for human executors and maps directly to locator strategies for automation engineers scripting in Playwright.",
    },
    {
      question: "Why must Expected Results include network and database assertions alongside UI states?",
      answer:
        "Presentation layers frequently produce Blind Passes, displaying green confirmation banners while background network requests fail or database transactions silently roll back. Documenting 360° truth ensures complete end-to-end integrity.",
    },
    {
      question: "How do integrated action steps accelerate automated checking?",
      answer:
        "Precision Check Cases serve as turn-key functional specifications. By providing explicit locator types, atomic movements, and concrete assertions, SDETs and automation engineers can script suites in Playwright without requiring exploratory clarification sessions.",
    },
  ];

  return (
    <>
      <Heading
        heading="Avoiding the Intent Trap"
        id="bad-check-steps-head"
        headingLevel="h2"
      />

      <CourseContent
        heading="The Flaw of Intent-Driven Steps"
        headingLevel="h3"
        id="bad-check-steps"
      >
        <section>
          <p>
            Traditional test steps prioritize speculative <strong>Intent</strong> (what an actor hopes to accomplish) over <strong>Execution</strong> (how the deployed software responds). Ambiguous steps introduce procedural drift during manual runs and lead to fragile automated scripts.
          </p>
        </section>
      </CourseContent>

      <Table
        heading="Examples of Poor vs. Integrated Steps"
        headingLevel="h3"
        id="bad-vs-good-comparison"
        colorClass="lite-blue-r"
        headers={comparisonHeaders}
        accessors={comparisonAccessors}
        rows={comparisonRows}
      />


      <Table
        heading="Recommended Action & Result Matrix"
        id="action-result-matrix"
        colorClass="lite-blue"
        headers={matrixHeaders}
        accessors={matrixAccessors}
        rows={matrixRows}
      />

      <Callout type="tip" title="The 'Type-First' Principle" compact>
        Element types (<strong>button</strong>, <strong>field</strong>, <strong>ddl</strong>) always precede element labels. This syntax prepares the executor and automation harness for the exact locator strategy required before evaluating label strings.
      </Callout>

      <CourseContent
        colorClass="lite-blue-r"
        heading="Standardizing Product Truth"
        id="integrated-steps-conclusion"
      >
        <p>
          Integrated Action Steps establish the authoritative blueprint of software behavior. By capturing atomic physical interactions paired with observable multi-layer assertions, teams eliminate ambiguity, eradicate tribal knowledge, and maintain <strong>Product Truth</strong> as the definitive standard.
        </p>
      </CourseContent>

      <PrsnUttar
        heading="Action Steps & Expected Results"
        id="qa-master-action-results"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ACExpCombined);