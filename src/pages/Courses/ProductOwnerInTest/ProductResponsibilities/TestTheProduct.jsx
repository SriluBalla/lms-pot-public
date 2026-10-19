import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function TestTheProduct() {
  const contrastColumns = [
    {
      title: "Reactive Ticket Verification",
      colorClass: "rose",
      content: (
        <ul>
          <li>Spending hours in daily standups and backlog refinements waiting for code handoffs.</li>
          <li>Confining testing strictly to the Acceptance Criteria typed inside a Jira card.</li>
          <li>Testing mid-sprint code churn while developers continuously push unstable commits.</li>
          <li>Ignoring adjacent screens, background microservices, and database states.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Whole-Product Exploration",
      colorClass: "teal",
      content: (
        <ul>
          <li>Majority of daily time dedicated directly to hands-on exploration of the running system.</li>
          <li>Evaluating the product holistically with and independently of written requirements.</li>
          <li>Enforcing the Settled Threshold: testing begins once integrated code lands in lower environments.</li>
          <li>360° stack inspection across UI elements, API network calls, and database persistence.</li>
        </ul>
      ),
    },
  ];

  const lifecycleStrategyHeaders = [
    "Product Lifecycle Phase",
    "System Reality",
    "Primary Investigation Target",
    "POT Operational Focus",
  ];

  const lifecycleStrategyAccessors = ["phase", "reality", "target", "focus"];

  const lifecycleStrategyRows = [
    {
      phase: "Genesis (MVP / Greenfield)",
      reality: "Fluid specifications, unmapped edge cases, fast code churn",
      target: "Direct source code diffs, API endpoints, local database tables",
      focus: "Establishing initial Check Cases and sanity baselines before technical debt accumulates",
    },
    {
      phase: "Growth (Active Expansion)",
      reality: "Cross-service dependencies, microservice growth, high commit volume",
      target: "Shared API contracts, message queues, relational database foreign keys",
      focus: "Preventing regressions across module boundaries and protecting core user flows",
    },
    {
      phase: "Maturity (Legacy / Support)",
      reality: "Departed original authors, undocumented tribal knowledge, brittle areas",
      target: "Historic issue backlogs, database schema triggers, third-party integrations",
      focus: "Reverse-engineering operational reality into permanent Check Cases and functional maps",
    },
  ];

  const qaPairs = [
    {
      question: "Why must a Product Owner in Test spend the majority of their time actively exploring the software?",
      answer: "Requirements and architecture diagrams document human intentions; running software dictates empirical truth. Developers understand their isolated pull requests, and product managers understand intended market outcomes. The POT is the sole practitioner dedicated to discovering how the integrated application actually behaves in execution.",
    },
    {
      question: "What is the concrete failure mechanism of testing before the Settled Threshold?",
      answer: "Testing mid-sprint code churn burns hours logging defects against unfinished branches that developers overwrite an hour later. The team enters a stalling loop where findings are dismissed as 'work in progress.' Waiting until working software is deployed to a test environment yields indisputable, actionable facts.",
    },
    {
      question: "How does the POT approach testing when joining an application already in production for five years?",
      answer: "The POT does not wait for new feature tickets. Exploration begins on the running production or staging build: tracing critical revenue journeys, auditing database transactions, inspecting API network traffic, and transforming unwritten tribal knowledge into living Check Cases.",
    },
    {
      question: "What separates holistic exploratory testing from aimless ad-hoc clicking?",
      answer: "Aimless clicking checks the glass surface without system awareness. Holistic exploration simultaneously inspects DevTools network payloads, executes targeted SQL queries against the database to confirm persistence, and intentionally tests contradictory system boundaries.",
    },
  ];

  return (
    <>
      <Heading
        id="testing-the-product"
        heading="Testing the Product: Whole-System Exploration"
        headingLevel="h2"
      />

      <CourseContent
        id="testing-product-context"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/product-responsibilities/TestProduct.png"
        imagePosition="right"
        imageAlt="Product Owner in Test exploring the full stack across UI, API, and Database layers"
      >
        <p>
          In traditional delivery structures, testing is reduced to an administrative afterthought: an embedded tester waits for a sprint ticket to move into a QA column, checks whether the feature satisfies five bullet points of Acceptance Criteria, moves the card to Done, and sits idle. That approach evaluates isolated developer tasks while leaving the wider system completely unverified.
        </p>
        <p>
          The primary responsibility of the Product Owner in Test is to test the product. The POT dedicates the majority of their time to deep, continuous exploration of the running application. Rather than serving as an Acceptance Criteria validator, the POT investigates the integrated ecosystem auditing UI presentation, API contracts, and database mutations.
        </p>
      </CourseContent>

      <Columns
        id="testing-product-comparison"
        heading="Operational Contrast: Ticket Checking vs. Product Exploration"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="warning">
        <strong>The Settled Threshold:</strong> One cannot weigh a baby before it is born. The POT does not police mid-sprint developer branches or attend grooming sessions to argue over preliminary assumptions. Testing begins when working, integrated code is deployed to a lower environment.
      </Callout>

      <Table
        id="lifecycle-testing-table"
        heading="Exploratory Strategy Across Product Lifecycle Stages"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={lifecycleStrategyHeaders}
        accessors={lifecycleStrategyAccessors}
        rows={lifecycleStrategyRows}
      />

      <PrsnUttar
        id="prsn-testing-product"
        heading="Inquiries: Whole-Product Exploration"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(TestTheProduct);