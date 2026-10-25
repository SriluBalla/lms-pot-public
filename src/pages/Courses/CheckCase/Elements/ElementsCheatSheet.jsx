import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function ElementsCheatSheet() {
  const coreElementsRows = [
    {
      element: "1. Name (Address)",
      syntax: "Product: Module / Feature: Scenario: Verification",
      purpose: "Environment-agnostic functional coordinate. Omits browsers, devices, and sprint tickets.",
    },
    {
      element: "2. Order (Sequence)",
      syntax: "Chronological pipeline index (001, 002, 003...)",
      purpose: "Establishes system state progression. Yesterday's verified pass becomes today's setup.",
    },
    {
      element: "3. Navigation (Path)",
      syntax: "• Path > SubPath => Landing State",
      purpose: "Bulleted breadcrumbs with intermediate checkpoints. Isolates routing blocks from feature bugs.",
    },
    {
      element: "4. Action (Truth)",
      syntax: "1. Action Target => 360° Observable Truth",
      purpose: "Numbered Type-First interactions asserting immediate UI, API, and database persistence.",
    },
  ];

  const namingReferenceRows = [
    {
      pattern: <code>Product: Module / Feature: Scenario: Verification</code>,
      standard: "Retail: Cart / Quantity Mutation: Increase Item: Persist Total to DB",
      avoid: "Check if cart quantity button works properly",
    },
    {
      pattern: <code>Product: Component / Feature: State: Verification</code>,
      standard: "LMS: Auth / Session Access: Valid Admin: Redirect to Dashboard",
      avoid: "Verify login area for sprint 45",
    },
    {
      pattern: <code>Product: Service / Boundary: Payload: Observable Result</code>,
      standard: "Billing: Invoicing / PDF Export: Paid Status: Stream Document Payload",
      avoid: "Test PDF download button on Android Chrome",
    },
  ];

  const orderStrategyRows = [
    {
      dos: "Mirror the chronological user lifecycle (e.g., Register > Login > Profile > Checkout).",
      avoids: "Default alphabetical sorting, which fragments linked user journeys.",
    },
    {
      dos: "Pad numbered prefixes (010, 020, 030) to allow inline check insertion without renumbering.",
      avoids: "Placing teardown, archive, or delete checks before data-dependent usage checks.",
    },
    {
      dos: "Chain state dependencies so entity creation cleanly provisions downstream test steps.",
      avoids: "Fragmented execution forcing redundant browser restarts and repetitive logins.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is the Order of Execution classified as a Core Element?",
      answer:
        "Order establishes the application's runtime state machine. Chronological sequencing allows yesterday's verified pass to serve as today's prerequisite setup, eliminating redundant configuration time and preserving data continuity across the suite.",
    },
    {
      question: "What is an Integrated Expected Result?",
      answer:
        "It is the immediate cause-and-effect contract denoted by the arrow indicator. In the POT architecture, verification is not deferred to a summary section at the end; every single navigation and action step states its observable truth across UI, API, and database layers.",
    },
    {
      question: "Why are Navigation steps bulleted while Action steps are numbered?",
      answer:
        "Navigation represents setup pathing to reach the target view quickly. Bulleted breadcrumbs enable rapid scanning. Numbering is reserved strictly for atomic action steps where the core feature logic and product truth are asserted.",
    },
    {
      question: "How does this structure directly support Playwright test automation?",
      answer:
        "It separates application routing from functional assertions. Bulleted navigation maps cleanly to reusable Page Object models, while numbered Type-First actions and integrated results translate into deterministic Playwright action directives and assertions.",
    },
    {
      question: "Why must test data, credentials, and hostnames remain decoupled from the Check Case?",
      answer:
        "Hardcoding ephemeral URLs, passwords, or seed IDs binds checks to volatile infrastructure. Decoupling data into a centralized Product Data Sheet keeps the functional Check Case permanent while environment configurations update in a single central document.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-elements-check"
        label="🖨 Print Elements of a Check Case Cheat Sheet"
      />

      <article
        className="pcs-content"
        id="cheat-elements-check"
        aria-labelledby="elements-cheatsheet-title"
      >
        <Heading
          id="elements-cheatsheet-title"
          heading="Elements of a Check Case: Executive Reference"
          headingLevel="h2"
        />

        <CourseContent id="elements-cheatsheet-intro" colorClass="lite-blue-r">
          <p>
            A Check Case is an authoritative <strong>Functional Contract</strong>. These foundational elements ensure the <strong>Product Truth</strong> is codified with zero ambiguity, serving as a durable technical blueprint for manual executors, automation engineers, and product stakeholders alike.
          </p>
        </CourseContent>

        <Table
          id="cheat-core-elements-table"
          heading="The Core Four Elements"
          headingLevel="h3"
          colorClass="lite-blue"
          headers={["Core Element", "Syntax Standard", "Operational Purpose"]}
          accessors={["element", "syntax", "purpose"]}
          rows={coreElementsRows}
        />

        <Table
          id="cheat-naming-table"
          heading="Naming Standards: Hierarchical Addresses vs. Sentential Prose"
          headingLevel="h3"
          colorClass="lite-blue-r"
          headers={["Coordinate Pattern", "POT Standard Coordinate", "Fragile Sentential Title (Avoid)"]}
          accessors={["pattern", "standard", "avoid"]}
          rows={namingReferenceRows}
        />

        <Table
          id="cheat-order-table"
          heading="Order of Execution: Path Optimization vs. Alphabetical Fragmentation"
          headingLevel="h3"
          colorClass="lite-blue"
          headers={["Path Optimization (Standards)", "Execution Fragmentation (Avoid)"]}
          accessors={["dos", "avoids"]}
          rows={orderStrategyRows}
        />

        <CourseContent
          id="check-case-governance-checklist"
          heading="Core Elements Architectural Checklist"
          headingLevel="h3"
          colorClass="lite-blue-r"
        >
          <ul>
            <li>
              <strong>Functional Address:</strong> Does the name lead with the Product name and follow the canonical hierarchy without devices, browsers, or Jira keys?
            </li>
            <li>
              <strong>Path Optimization:</strong> Is the check sequenced chronologically so yesterday&apos;s verified pass establishes today&apos;s prerequisite data?
            </li>
            <li>
              <strong>Validated Breadcrumbs:</strong> Are navigation steps formatted as bulleted breadcrumbs that isolate routing blocks from feature defects?
            </li>
            <li>
              <strong>Atomic Type-First Actions:</strong> Does every numbered action use Type-First syntax paired immediately with an integrated observable truth (<code>=&gt;</code>)?
            </li>
            <li>
              <strong>Decoupled Product Data:</strong> Are ephemeral URLs, accounts, vault keys, and SQL locators referenced from the centralized Product Data Sheet?
            </li>
          </ul>
        </CourseContent>

        <Callout type="tip">
          <strong>The No-Ask Standard:</strong> A Check Case is an authoritative functional blueprint. Author it so an automation engineer can build a Playwright script directly from the steps without asking a single clarifying question.
        </Callout>

        <PrsnUttar
          id="qa-elements-cheatsheet"
          heading="Elements of a Check Case: Executive Reference"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(ElementsCheatSheet);