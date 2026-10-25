import { memo } from "react";
import Heading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import PrsnUttar from "@/components/Course/PrsnUttar";

function CheckCaseLifeCycle() {
  const prsnUttarPairs = [
    {
      question: "Why must empirical exploration precede Check Case authoring?",
      answer:
        "Checking is deterministic assertion, whereas testing is empirical human exploration. Codifying verification steps before observing running software results in authoring wishful requirement tickets rather than verifiable product reality. Exploration establishes the Settled Threshold where software behavior becomes tangible and stable.",
    },
    {
      question:
        "Is the Revise phase necessary if product features remain unchanged?",
      answer:
        "Active revision is routine gardening. As suites expand, adjacent Check Cases can be consolidated into optimized diagnostic sequences, redundant setup paths pruned, and obsolete verifications removed. Without active gardening, documentation debt accumulates as Zombie Check Cases.",
    },
    {
      question:
        "Why avoid drafting Check Cases during active sprint development?",
      answer:
        "Testing cannot weigh a baby before it is born. Drafting verifications during active code churn wastes engineering effort rewriting steps against transient states. Verifications are codified only after code integrates and settles in an environment.",
    },
    {
      question:
        "Why enforce explicit data setup criteria and seed queries instead of assuming test data?",
      answer:
        "Assuming pre-existing accounts or records creates execution blockers the moment environments refresh or databases reset. Specifying dynamic SQL locators or referencing centralized Product Data Sheets ensures checks remain autonomous and repeatable across any test cycle.",
    },
    {
      question:
        "How is the Product Map maintained when an existing feature is deprecated?",
      answer:
        "When an underlying feature is decommissioned, its corresponding Check Case is removed immediately. A product map reflecting non-existent paths creates false security and distorts diagnostic coordinates.",
    },
  ];

  return (
    <>
      <Heading
        heading="The Check Case Life Cycle"
        id="cc-lifecycle-heading"
        headingLevel="h2"
      />

      <CourseContent
        imageSrc="images/lms/checkcase/intro/CCLifeCycle.png"
        imageAlt="The 5 Stages of the Check Case Life Cycle"
        id="check-case-lifecycle-section"
      >
        <p>
          The Check Case Life Cycle transitions a feature from development
          volatility to verified architectural documentation. Following this
          continuous loop ensures documentation reflects the live, integrated
          software binary rather than speculative requirement tickets.
        </p>
      </CourseContent>

      <CourseContent
        heading="Explore: Empirical Discovery"
        id="lifecycle-explore"
      >
        <p>
          Before authoring a single verification step, the feature is explored
          hands-on within a deployed environment. Code execution paths,
          interfaces, network payloads, and database records are investigated to
          determine actual system behavior rather than assumed intent.
        </p>
        <ul>
          <li>
            <strong>The Objective:</strong> Reach the Settled Threshold—the
            point where code churn ceases, features integrate into a running
            binary, and functional behavior stabilizes.
          </li>
          <li>
            <strong>The Execution:</strong> Exploration uncovers interface
            quirks, API responses, status codes, and database triggers that
            formal requirement tickets fail to document.
          </li>
        </ul>
        <Callout type="warning" title="The Standard" compact>
          A baby cannot be weighed before it is born. Authoring a Check Case
          before reaching the Settled Threshold wastes engineering cycles on
          transient code states.
        </Callout>
      </CourseContent>

      <CourseContent
        heading="Design: Architectural Codification"
        id="lifecycle-design"
      >
        <p>
          Once runtime behavior is settled, the Check Case is constructed. This
          is not a casual task checklist; it is an authoritative, living
          functional blueprint of the system.
        </p>
        <ul>
          <li>
            <strong>The Objective:</strong> Establish an environment-agnostic,
            repeatable specification of product truth.
          </li>
          <li>
            <strong>The Execution:</strong> The Check Case is assigned a
            standard hierarchical address (e.g.,{" "}
            <code>Product: Module / Feature: Scenario: Verification</code>)
            stripped of transient variables like browser names or Jira ticket
            keys.
          </li>
        </ul>
        <Callout type="info" title="The Standard" compact>
          Every Check Case must have a precise functional home in the product
          hierarchy. If no logical place exists, the product map itself is
          incomplete.
        </Callout>
      </CourseContent>

      <CourseContent
        heading="Integrate: Data Grounding & 360° Verification"
        id="lifecycle-integrate"
      >
        <p>
          An abstract test step without defined system state is unusable.
          Integration grounds the Check Case with explicit data criteria and
          environment context to ensure autonomous execution.
        </p>
        <ul>
          <li>
            <strong>The Objective:</strong> Absolute repeatability across all
            environments without reliance on tribal knowledge.
          </li>
          <li>
            <strong>The Execution:</strong> Static inputs are decoupled from
            test steps into centralized Product Data Sheets, while dynamic state
            criteria are grounded via explicit SQL seed queries or API
            payloads.
          </li>
        </ul>
        <Callout type="danger" title="The Standard" compact>
          No magic data. Passive prerequisite statements like &quot;User is an
          Admin&quot; are replaced with runnable queries or centralized data
          sheet references that actively construct or locate required state.
        </Callout>
      </CourseContent>

      <CourseContent
        heading="Revise: Suite Gardening & Maintenance"
        id="lifecycle-revise"
      >
        <p>
          Software evolves continuously; static documentation rots. The Revise
          stage represents deliberate suite gardening to eliminate documentation
          debt and keep execution high-speed.
        </p>
        <ul>
          <li>
            <strong>The Objective:</strong> Preserve an accurate, lean suite of
            high-value functional verifications.
          </li>
          <li>
            <strong>The Execution:</strong> Check Case suites are evaluated to
            merge fragmented steps, update path changes, and prune obsolete
            checks. When a feature is decommissioned, its Check Case is deleted.
          </li>
        </ul>
        <Callout type="tip" title="The Standard" compact>
          Without continuous gardening, suites accumulate Zombie Check Cases.
          Regular pruning ensures the repository reflects exactly 100% of the
          deployed product surface area.
        </Callout>
      </CourseContent>

      <CourseContent
        heading="MAP: Surface Coverage & Diagnostic Visibility"
        id="lifecycle-map"
      >
        <p>
          The final stage aggregates individual checks into a structured,
          high-resolution diagnostic dashboard representing total product
          coverage.
        </p>
        <ul>
          <li>
            <strong>The Objective:</strong> Provide immediate visibility into
            verified surface area and expose unverified dark spots.
          </li>
          <li>
            <strong>The Execution:</strong> The application is structured into a
            traceable coordinate hierarchy: Pages &gt; Elements &gt; Flows &gt;
            Functions &gt; Features. Failures pinpoint exact functional
            coordinates for rapid engineering triage.
          </li>
        </ul>
        <Callout type="info" title="The Standard" compact>
          The Map serves as the operational dashboard of software health. It
          shifts conversations from &quot;Are tickets checked?&quot; to &quot;What
          coordinates of product surface area are protected?&quot;
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="The Check Case Life Cycle"
        id="lifecycle-qa"
        qaPairs={prsnUttarPairs}
      />
    </>
  );
}

export default memo(CheckCaseLifeCycle);