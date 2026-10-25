import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function ElementsOfCheckCase() {
  const elementsArchitectureData = [
    {
      title: "Core Elements (Mandatory)",
      colorClass: "green-c",
      content: (
        <div>
          <p>The non-negotiable structural minimum of a Functional Contract:</p>
          <ul>
            <li>
              <strong>Name:</strong> The canonical address; strictly hierarchical, functional, and environment-agnostic.
            </li>
            <li>
              <strong>Order of Execution:</strong> Explicit chronological sequencing establishing data continuity and state progression.
            </li>
            <li>
              <strong>Navigation Steps + Expected Result:</strong> Bulleted path breadcrumbs verifying application routing before the test point.
            </li>
            <li>
              <strong>Action Steps + Expected Result:</strong> Atomic numbered interactions using Type-First syntax with immediate 360° truth assertions.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "Supporting Elements (Decoupled)",
      colorClass: "lite-blue",
      content: (
        <div>
          <p>Auxiliary assets that accelerate execution without cluttering functional logic:</p>
          <ul>
            <li>
              <strong>Screenshots / UI References:</strong> Visual Golden State references defining target layout, error banners, or component states.
            </li>
            <li>
              <strong>Product Data Sheet:</strong> Centralized external home for environment URLs, rotating passwords, credentials, and test IDs.
            </li>
            <li>
              <strong>Active Setup / SQL Criteria:</strong> Queries and programmatic setup steps required to build or verify prerequisite records.
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const coreSpecificationHeaders = ["Core Element", "Operational Role", "Ground Truth Rule"];
  const coreSpecificationAccessors = ["element", "role", "rule"];
  const coreSpecificationRows = [
    {
      element: "Name",
      role: "The Address",
      rule: "Product: Module / Feature: Scenario: Verification. Omit browsers, devices, and Jira keys.",
    },
    {
      element: "Order of Execution",
      role: "The Sequence",
      rule: "Chains user journeys so yesterday's verified pass establishes today's starting data.",
    },
    {
      element: "Navigation",
      role: "The Validated Path",
      rule: "Bulleted breadcrumbs with intermediate checkpoints. Routing failures are triaged as Blocked, not Failed.",
    },
    {
      element: "Action",
      role: "The Atomic Truth",
      rule: "Numbered Type-First actions paired immediately with observable consequences across UI, API, and DB layers.",
    },
  ];

  const qaPairs = [
    {
      question: "Why does the POT framework define Check Cases as Functional Contracts rather than test cases?",
      answer: "Traditional test cases are disposable, narrative checklists drafted against speculative requirements before code is written. A Check Case is an immortal functional contract derived from running, deployed software, serving as an unambiguous specification for manual executors and Playwright automation alike."
    },
    {
      question: "Why is Order of Execution elevated to a mandatory core element alongside Name, Navigation, and Action?",
      answer: "Order models the state machine of the application. By following chronological lifecycles, verified output from one check provides clean prerequisite state for the next, eliminating artificial test mocks and repetitive database wipe-and-reload overhead."
    },
    {
      question: "How does separating Navigation breadcrumbs from Action steps isolate root causes during triage?",
      answer: "If a navigation breadcrumb fails to resolve, execution halts and the check is marked Blocked due to an environmental, deployment, or routing defect. If an action step fails, the check is marked Failed due to a functional product defect, immediately narrowing the investigation scope."
    },
    {
      question: "Why must expected results be integrated into every step rather than placed in a summary section at the bottom?",
      answer: "Tacking expected results onto the end of a narrative forces the executor to guess which interaction caused a state change. In POT, every single navigation and action step states its observable truth immediately using the arrow indicator. Without an immediate expected result, an interaction is an assumption rather than a check."
    },
    {
      question: "Why must credentials and environment URLs live in external Product Data Sheets instead of the check steps?",
      answer: "Hardcoding ephemeral data like admin passwords or staging domains guarantees documentation rot the moment an environment refreshes. Decoupling data criteria keeps the functional logic of the Check Case immortal while credentials update once in a single central document."
    },
    {
      question: "What is the difference between writing against acceptance criteria versus documenting deployed product truth?",
      answer: "Acceptance criteria represent human intent drafted weeks before implementation. Deployed binaries dictate empirical reality. Check Cases document verified software behavior across the UI, network payloads, and database commits, preventing Blind Passes where incomplete ticket criteria pass while core integrations fail."
    }
  ];

  return (
    <>
      <Heading
        id="elements-of-check-case"
        heading="Elements of a Check Case"
        headingLevel="h2"
      />

      <CourseContent
        id="cc-architecture-overview"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/pot/elements/anatomy.png"
        imageAlt="Anatomy and core architecture of a Check Case"
      >
        <p>
          In the Product Owner in Test architecture, software verification abandons disposable test cases in favor of <strong>Functional Contracts</strong>.
        </p>
        <p>
          A professional Check Case is not a subjective to-do list; it is a durable blueprint that documents the <strong>Product Truth</strong> with zero ambiguity across every operational layer.
        </p>
      </CourseContent>

      <Columns
        id="cc-elements-architecture"
        heading="Check Case Architecture: Core vs. Supporting"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={elementsArchitectureData}
      />

      <Table
        id="core-elements-specification-table"
        heading="The Required Core Elements Specification"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={coreSpecificationHeaders}
        accessors={coreSpecificationAccessors}
        rows={coreSpecificationRows}
      />

      <Callout type="warning">
        <strong>The Integration Rule:</strong> Expected Results are not a separate section tacked onto the end of a script. In the POT architecture, they are integrated directly into <strong>every</strong> Navigation and Action step. If an interaction does not define an immediate observable result, it is an assumption rather than a check.
      </Callout>

      <CourseContent
        id="check-case-purpose-refined"
        heading="The Purpose: Documenting the Product Truth"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/checkcase/elements/CCPurpose.png"
        imageAlt="The Product Owner in Test Purpose"
      >
        <p>
          A Check Case is the <strong>ultimate technical contract</strong> of a software feature. It is not a blind echo of a requirement ticket; it is the documented reality captured after thorough exploration of running code, network APIs, and database schemas.
        </p>
        <ul>
          <li>
            <strong>Define the Source of Truth:</strong> Establish the definitive, repeatable path for how a feature functions in reality, capturing observable system truth over speculative hopes.
          </li>
          <li>
            <strong>Maximize Execution Speed:</strong> A decoupled architecture linking external Product Data Sheets eliminates repetitive setup bloat and accelerates execution without sacrificing verification depth.
          </li>
          <li>
            <strong>Build Deep Product Knowledge:</strong> Authoring a Check Case requires auditing full-stack operations, including database row insertions, API status codes, and schema constraints.
          </li>
          <li>
            <strong>Document Full Integration:</strong> Verification avoids superficial visual checks by validating 360-degree truth across presentation, network contracts, and persistent database storage.
          </li>
          <li>
            <strong>Guard Against Regressions:</strong> Living Check Cases create a resilient functional inventory. If a backend refactor silently breaks a database trigger, integrated multi-layer assertions catch the failure immediately.
          </li>
        </ul>
      </CourseContent>

      <Callout type="tip">
        <strong>The POT Mindset:</strong> Never rely blindly on static requirements tickets. Explore the deployed feature, uncover how the system actually operates, and document that ground truth as the permanent standard for manual triage and automated pipelines.
      </Callout>

      <PrsnUttar
        id="prsn-elements-checkcase"
        heading="Elements of a Check Case"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ElementsOfCheckCase);