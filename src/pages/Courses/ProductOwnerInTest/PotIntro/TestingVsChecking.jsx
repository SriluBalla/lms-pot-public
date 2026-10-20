import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function TestingVsChecking() {
  const comparisonHeaders = [
    "Operating Dimension",
    "Checking (Deterministic Machine Assertion)",
    "Testing 360° (Human Empirical Exploration)",
  ];

  const comparisonAccessors = ["dimension", "checking", "testing"];

  const comparisonRows = [
    {
      dimension: "Primary Question",
      checking: "Does output B match expected value A right now?",
      testing: "How does this system actually work? Can it be improved?",
    },
    {
      dimension: "Cognitive Agency",
      checking: "Mechanical compliance, automated scripts, binary pass/fail runners.",
      testing: "Critical thinking, technical intuition, architectural investigation across the stack.",
    },
    {
      dimension: "Scope of Evaluation",
      checking: "Strictly confined to known specifications and explicit assertions.",
      testing: "Extends beyond written requirements into dependencies, APIs, and data flows.",
    },
    {
      dimension: "Primary Output",
      checking: "Binary Pass/Fail logs and pipeline telemetry.",
      testing: "Living Check Cases that document observable product truth.",
    },
    {
      dimension: "View of Defects",
      checking: "Flags regressions against already-documented conditions.",
      testing: "Structural learning opportunities that harden architecture.",
    },
  ];

  const qaPairs = [
    {
      question: "Why can't automated scripts perform Testing 360° on their own?",
      answer: "Automated tooling only executes deterministic checks against pre-programmed rules. A script can confirm that a button returns a 200 OK status, but it cannot evaluate whether the resulting database write dropped critical customer data or if the workflow is intuitive. Automation checks; only humans test.",
    },
    {
      question: "What is the difference between a legacy Test Case and a POT Check Case?",
      answer: "Legacy test cases are speculative procedural scripts written before code exists, often blending environment navigation with hardcoded data. A Check Case is an authoritative, living blueprint authored after exploring running software, designed with Type-First actions and decoupled data so anyone can verify system state.",
    },
    {
      question: "Why should bugs be viewed as opportunities for improvement rather than failures?",
      answer: "Treating bugs as failures creates a culture of fear, ticket-padding, and finger-pointing. Defects represent empirical system telemetry showing where architecture, requirements, or data rules diverge from reality. Reframing bugs as improvement signals leads to stronger software.",
    },
  ];

  return (
    <>
      <Heading
        id="testing-vs-checking-heading"
        heading="Testing 360° vs. Checking"
        headingLevel="h2"
      />

      <CourseContent
        id="testing-vs-checking-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/checking/POT-Improve.png"
        imagePosition="right"
        imageAlt="Comparison between pass/fail checking and deep exploratory testing"
      >
        <p>
          A fundamental source of confusion in modern software delivery is the conflation of testing with checking. Any process focused on evaluating binary PASS/FAIL criteria is checking. Unit checks, API assertions, integration runs, regression sweeps, and smoke pipelines evaluate known conditions of a system.
        </p>
        <p>
          Testing is about understanding <em>how</em> software behaves under real conditions. The only genuine form of testing is exploratory testing performed by humans, with or without tools. Testing 360° explores beyond written tickets to uncover undocumented dependencies, schema inconsistencies, asynchronous race conditions, accessibility friction, and architectural weaknesses.
        </p>
        <p>
          Once human exploration reveals how a feature actually works, reliable and repeatable steps are codified into living Check Cases. Automation is then applied to turn those steps into Automated Checking suites.
        </p>
      </CourseContent>

      <Table
        id="testing-vs-checking-table"
        heading="Checking vs. Testing 360°"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={comparisonHeaders}
        accessors={comparisonAccessors}
        rows={comparisonRows}
      />

      <Callout type="warning">
        <strong>The Vocabulary Mandate:</strong> Stop calling automated runners &quot;automated tests.&quot; They are automated checks. They cannot evaluate system fitness; they merely verify that pre-programmed assertions continue to return matching values.
      </Callout>

      <PrsnUttar
        id="prsn-testing-vs-checking"
        heading="Testing 360° vs. Checking"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(TestingVsChecking);