import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function ArtifactsAndData() {
  const qaPairs = [
    {
      question: "Why call them 'Check Cases' instead of 'Test Cases'?",
      answer: "Testing is open-ended exploration by a human to understand system behavior. Once that behavior is discovered and documented into repeatable steps with known outcomes, it becomes a Check Case. A Check Case confirms known system states; testing is the exploratory process that revealed them.",
    },
    {
      question: "How do living Check Cases prevent documentation rot?",
      answer: "By decoupling test data from functional steps and organizing checks by system capabilities rather than ephemeral sprint tickets. When a feature evolves, its corresponding Check Case is updated as part of the system map, keeping documentation aligned with running code.",
    },
    {
      question: "Why should test data instructions live in external wikis or scripts?",
      answer: "Hardcoding test accounts into test steps causes immediate failures whenever environments refresh or data gets scrubbed. Keeping data creation scripts in central wikis lets any engineer or assistant seed matching records on demand without breaking the underlying Check Case.",
    },
  ];

  return (
    <>
      <Heading
        id="artifacts-and-data-heading"
        heading="Living Blueprints: Check Cases & Decoupled Data"
        headingLevel="h2"
      />

      <CourseContent
        heading="The Check Case Library"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="artifacts-and-data-narrative"
        imageSrc="images/lms/checkcase/steps/ActionSteps.png"
        imagePosition="right"
        imageAlt="The Check Case Library as the authoritative blueprint of the product"
      >
        <p>
          In traditional testing, test cases are written for unreleased stories, executed once or twice, and then left to rot in test management tools. When the UI changes, those tests break and get abandoned, leaving teams without clear documentation of how the software functions.
        </p>
        <p>
          The primary deliverable of a Product Owner in Test is not a mountain of disposable bug tickets—it is the <strong>Check Case library</strong>. Check Cases are permanent, atomic, environment-agnostic blueprints that describe observable system reality.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Anatomy of a Check Case"
        headingLevel="h3"
        colorClass="blue"
        id="anatomy-of-check-case"
      >
        <p>
          Check Cases replace vague, narrative testing steps with standardized, predictable structures:
        </p>
        <ul>
          <li>
            <strong>The Address (Naming):</strong> A strictly functional, environment-agnostic hierarchy (e.g., <code>Billing: Invoice: Multi-Currency: Generates PDF with Tax Breakdown</code>) free of browser names, device types, or temporary Jira keys.
          </li>
          <li>
            <strong>The Sequence (Order):</strong> Arranged chronologically so that prior validations serve as the baseline setup for subsequent checks.
          </li>
          <li>
            <strong>Navigation Breadcrumbs:</strong> Clear pathing (<code>• Path &gt; SubPath =&gt; Landing State</code>) to separate application routing from feature functionality.
          </li>
          <li>
            <strong>Type-First Actions:</strong> Plain, standardized action syntax (<code>Click button Save</code>, <code>Type in field Email</code>) paired directly with observable results using <code>=&gt;</code> across the UI, API, and database.
          </li>
        </ul>
      </CourseContent>

      <Callout type="tip">
        <strong>Decoupling Test Data:</strong> A POT never hardcodes disposable user records or sensitive customer details into test cases. Test data belongs in centralized SQL seed scripts and data wikis. If a test step requires an active enterprise user, the Check Case points to the seed query rather than hardcoding arbitrary credentials.
      </Callout>

      <PrsnUttar
        heading="Check Cases & Decoupled Data"
        id="prsn-artifacts-and-data"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ArtifactsAndData);