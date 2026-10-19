import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function LeverageAI() {
  const workflowHeaders = [
    "Engineering Workflow Seam",
    "Pragmatic AI Acceleration & Training",
    "The Mandatory Human Audit (Empirical Reality Check)",
  ];

  const workflowRows = [
    {
      step: "Test Data Generation",
      aiWork:
        "Prompting an LLM with sanitized schema DDL to generate 50 relational mock records and foreign key seed scripts.",
      humanAudit:
        "Executing the SQL script in a local lower-environment container to verify constraint enforcement, unique indexes, and non-null column boundaries.",
    },
    {
      step: "Check Case Scaffolding",
      aiWork:
        "Feeding feature requirements, API JSON specs, and PR summaries into an LLM to generate initial Type-First draft steps.",
      humanAudit:
        "Walking the deployed running build directly to verify actual DOM locators, network request routes, and persisted database commits.",
    },
    {
      step: "SQL Queries & Regex Patterns",
      aiWork:
        "Generating complex SQL multi-table JOINs, regex log filters, or payload sanitization scripts.",
      humanAudit:
        "Testing boundary strings in a local terminal and verifying database query execution plans to prevent table locking.",
    },
    {
      step: "Root-Cause Stack Analysis",
      aiWork:
        "Pasting console stack traces and server container log streams to locate probable source code failure points.",
      humanAudit:
        "Auditing the active git repository branch to verify line numbers, modified methods, and actual variable scopes.",
    },
    {
      step: "Playwright Automation Scaffolding",
      aiWork:
        "Translating approved Check Cases into initial Playwright TypeScript assertions and locator bindings.",
      humanAudit:
        "Running the script against real browsers to eliminate flakiness, verify dynamic wait states, and prevent Blind Passes.",
    },
  ];

  const aiColumns = [
    {
      title: "Where AI Accelerates Delivery (The Digital Co-Pilot)",
      colorClass: "green-c",
      content: (
        <ul>
          <li>
            <strong>Eliminating Boilerplate:</strong> Rapidly drafts initial
            outlines of Check Cases, synthetic data templates, and repeatable SQL
            seed structures.
          </li>
          <li>
            <strong>Query &amp; Regex Generation:</strong> Produces regular
            expressions, payload parsing routines, and complex database join
            syntax within seconds.
          </li>
          <li>
            <strong>Schema Simulation:</strong> Scaffolds mock JSON payloads to
            probe edge-case payloads, malformed inputs, and contract boundaries.
          </li>
          <li>
            <strong>Log &amp; Trace Triage:</strong> Parses voluminous server
            logs to cluster identical error codes and trace call-stack patterns.
          </li>
        </ul>
      ),
    },
    {
      title: "Where Blind Trust Causes Failure (The Paperwork Trap)",
      colorClass: "red-c",
      content: (
        <ul>
          <li>
            <strong>The 'Blind Pass' Vulnerability:</strong> AI assumes product
            documentation and tickets describe reality. Code frequently violates
            documentation.
          </li>
          <li>
            <strong>Hallucinated State &amp; Selectors:</strong> Language models
            invent plausible-looking UI buttons, API parameters, and database
            columns that do not exist in the binary.
          </li>
          <li>
            <strong>Zero Empirical Awareness:</strong> AI models cannot execute
            code, witness layout collapse, feel user friction, or inspect
            asynchronous database deadlocks.
          </li>
          <li>
            <strong>Data Privacy Breaches:</strong> Feeding raw customer PII or
            proprietary credentials into unvetted public models violates data
            sanctity.
          </li>
        </ul>
      ),
    },
  ];

  const qaPairs = [
    {
      question:
        "Can an AI model be trained to autonomously explore software and replace human empirical testing?",
      answer:
        "No. AI operates through statistical text prediction and algorithmic pattern recognition. Software testing is an empirical discipline requiring sensory observation, human empathy, and tactical curiosity across the full stack. AI cannot experience layout friction, observe unhandled race conditions, or evaluate whether a workflow makes practical sense to a customer. Only humans test; tools and models check.",
    },
    {
      question:
        "What is the operational standard for incorporating AI into Check Case authoring?",
      answer:
        "AI is treated like an efficient assistant. Requirements, API specifications, and database schemas may be provided to an LLM to generate an initial draft of Type-First steps. However, no Check Case enters the permanent library until an experienced practitioner walks the running software, verifies every action step, audits network payloads, and confirms database persistence.",
    },
    {
      question:
        "How does blind reliance on AI reinforce the 'Blind Pass' phenomenon?",
      answer:
        "AI generates assertions based on pre-existing documentation and ticket expectations. If a requirement states that clicking 'Save' displays a confirmation toast, the AI drafts an assertion verifying that toast. It remains blind to whether the background API dropped the payload or threw an internal error. Trusting AI assertions without full-stack verification reproduces the exact flaws of legacy checking.",
    },
    {
      question:
        "What guardrails must be maintained when using AI to produce SQL test data?",
      answer:
        "All table schemas and seed scripts must be sanitized of real customer identities and sensitive credentials before model interaction. Furthermore, AI-generated SQL must be executed in an isolated lower environment to confirm foreign key cascade integrity, unique constraints, and schema indexes before integration into team-wide data wikis.",
    },
    {
      question:
        "Why is code-level literacy required when using AI to diagnose production defects?",
      answer:
        "AI can parse a stack trace and propose plausible code fixes. Without code-reading literacy, pull request comprehension, and systems architecture knowledge, determining whether the proposed fix repairs the root cause or simply masks the symptom with a superficial catch block is impossible.",
    },
  ];

  return (
    <>
      <Heading
        id="leveraging-ai-overview"
        heading="Leveraging AI: Acceleration Without Blind Faith"
        headingLevel="h2"
      />

      <CourseContent
        id="ai-co-pilot-intro"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/qualification/LeverageAI.png"
        imagePosition="right"
        imageAlt="Product Owner in Test auditing AI scaffolding against live running software"
      >
        <p>
          Artificial intelligence serves as a significant force multiplier for a
          Product Owner in Test, but only when paired with uncompromising
          engineering skepticism. Models are trained and prompted to eliminate
          repetitive drafting, scaffold test data, and parse system logs not to
          make product decisions or declare release readiness.
        </p>
        <p>
          Language models generate text based on statistical probability.
          Software systems break due to asynchronous race conditions, memory
          leaks, dropped database transactions, and network latency. Drafting
          may be accelerated through AI, but every artifact must face empirical
          evaluation against working code deployed at the Settled Threshold.
        </p>
        <Callout type="note">
          <strong>The Operational Rule:</strong> Treat artificial intelligence as
          a tireless junior assistant. Boilerplate drafting, regular
          expressions, and mock data generation can be delegated to the model, but
          architectural assessment and empirical verification remain strictly
          human responsibilities.
        </Callout>
      </CourseContent>

      <Columns
        id="ai-acceleration-vs-trust"
        heading="The AI Operational Balance"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={aiColumns}
      />

      <Callout type="warning">
        <strong>The Iron Law of Verification:</strong> Never certify a Check
        Case, SQL query, or automation script generated by an AI model until it
        has been executed directly against the running software binary. Systemic
        integrity belongs to the practitioner, not the language model.
      </Callout>

      <CourseContent
        id="training-the-model"
        heading="Prompting &amp; Training AI on System Contracts"
        headingLevel="h3"
      >
        <p>
          Unstructured prompts produce generic, superficial outputs. To leverage
          AI effectively, models are provided with structured, domain-specific
          contracts:
        </p>
        <ul>
          <li>
            <strong>Providing Architectural Schemas:</strong> Supplying
            anonymized database DDL, OpenAPI definitions, and payload schemas so
            generated scripts respect system data types and relational rules.
          </li>
          <li>
            <strong>Enforcing Type-First Syntax:</strong> Training prompt
            templates to follow standard POT action conventions (such as{" "}
            <code>Click button Save</code> and <code>Type in field Email</code>),
            preventing narrative step bloat.
          </li>
          <li>
            <strong>Decoupled Data Boundaries:</strong> Directing the model to
            isolate prerequisite data from action sequences, ensuring steps
            reference central data wikis rather than hardcoded transient values.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        id="human-auditing-standard"
        heading="The Human Verification Standard: UI, API, and DB"
        headingLevel="h3"
        colorClass="lite-blue-r"
      >
        <p>
          AI-generated artifacts must undergo the four-layer audit before
          entering production repositories:
        </p>
        <ul>
          <li>
            <strong>UI Presentation Check:</strong> Verifying that drafted
            navigation breadcrumbs and component names correspond to actual DOM
            elements rather than speculative ticket text.
          </li>
          <li>
            <strong>Network Seam Inspection:</strong> Ensuring that drafted
            payload assertions reflect the actual JSON response structures, HTTP
            status codes, and auth token lifetimes.
          </li>
          <li>
            <strong>Database State Querying:</strong> Executing generated SQL
            queries against lower environments to verify data mutation, index
            utilization, and foreign key constraints.
          </li>
          <li>
            <strong>Living Blueprint Archival:</strong> Incorporating verified
            outputs into the permanent Check Case library, providing deterministic
            assets for automated regression runners.
          </li>
        </ul>
      </CourseContent>

      <Table
        id="ai-workflow-matrix"
        heading="Pragmatic AI Acceleration &amp; Verification Matrix"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={workflowHeaders}
        accessors={["step", "aiWork", "humanAudit"]}
        rows={workflowRows}
      />

      <PrsnUttar
        id="prsn-leverage-ai"
        heading="Direct Inquiries: Pragmatic AI Collaboration"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(LeverageAI);