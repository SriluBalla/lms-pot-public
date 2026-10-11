import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function ArtifactsAndData() {
  return (
    <>
      <CourseContent
        heading="Living Artifacts: Check Cases and Reusable Data"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="artifacts-and-data"
        imageSrc="images/why/HappyPots_Blue.png"
        imagePosition="right"
        imageAlt="The Check Case Library as the authoritative blueprint of the product"
      >
        <p>
          In traditional testing, test cases are written for unreleased stories, executed once or twice, and then left to rot in test management tools. When the UI changes, those tests break and get abandoned, leaving teams without clear documentation of how the software functions.
        </p>
        <p>
          The primary deliverable of a Product Owner in Test is not a mountain of disposable bug tickets—it is the <b>Check Case library</b>. Check Cases are permanent, atomic, environment-agnostic blueprints that describe observable system reality.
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
            <b>The Address (Naming):</b> A strictly functional, environment-agnostic hierarchy (e.g., <code>Billing: Invoice: Multi-Currency: Generates PDF with Tax Breakdown</code>) free of browser names, device types, or temporary Jira keys.
          </li>
          <li>
            <b>The Sequence (Order):</b> Arranged chronologically so that prior validations serve as the baseline setup for subsequent checks.
          </li>
          <li>
            <b>Navigation Breadcrumbs:</b> Clear pathing (<code>• Path &gt; SubPath =&gt; Landing State</code>) to separate application routing from feature functionality.
          </li>
          <li>
            <b>Type-First Actions:</b> Plain, standardized action syntax (<code>Click button Save</code>, <code>Type in field Email</code>) paired directly with observable results using <code>=&gt;</code> across the UI, API, and database.
          </li>
        </ul>
      </CourseContent>

      <Callout variant="tip">
        <strong>Decoupling Test Data:</strong> A POT never hardcodes disposable user records or sensitive customer details into test cases. Test data belongs in centralized SQL seed scripts and data wikis. If a test step requires an active enterprise user, the Check Case points to the seed query rather than hardcoding arbitrary credentials.
      </Callout>

      <PrsnUttar
        heading="Inquiry & Reality: Artifacts and Data"
        id="prsn-artifacts-and-data"
        qaPairs={[
          {
            question: "Q: Why call them 'Check Cases' instead of 'Test Cases'?",
            answer:
              "A: Testing is open-ended exploration by a human to understand system behavior. Once that behavior is discovered and documented into repeatable steps with known outcomes, it becomes a Check Case. A Check Case confirms known system states; testing is the exploratory process that revealed them.",
          },
          {
            question: "Q: How do living Check Cases prevent documentation rot?",
            answer:
              "A: By decoupling test data from functional steps and organizing checks by system capabilities rather than ephemeral sprint tickets. When a feature evolves, its corresponding Check Case is updated as part of the system map, keeping documentation aligned with running code.",
          },
          {
            question: "Q: Why should test data instructions live in external wikis or scripts?",
            answer:
              "A: Hardcoding test accounts into test steps causes immediate failures whenever environments refresh or data gets scrubbed. Keeping data creation scripts in central wikis lets any engineer or assistant seed matching records on demand without breaking the underlying Check Case.",
          },
        ]}
      />
    </>
  );
}

export default memo(ArtifactsAndData);