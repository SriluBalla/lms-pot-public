import { memo } from "react";
import PrintButton from "@/components/Button/PrintButton";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Callout from "@/components/Course/Callout";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";

function CCCheatSheet() {
  const writingStandardRows = [
    {
      element: <strong>Binary Directives</strong>,
      standard: "Actionable commands with zero subjective interpretation.",
      example: <code>Type in field Email = test@domain.com</code>,
    },
    {
      element: <strong>Present Tense</strong>,
      standard: "Technical manual voice; documents immediate runtime observation.",
      example: <code>Observe Modal Title = Welcome</code>,
    },
    {
      element: <strong>Physical Precision</strong>,
      standard: "States layout reality (elements, counts, visual states).",
      example: <code>Table OrderList displays 1 record</code>,
    },
    {
      element: <strong>Justified Data</strong>,
      standard: "Dynamic SQL locators or API seed criteria proving DB connectivity.",
      example: <code>SELECT email FROM users WHERE role_id = 1 LIMIT 1;</code>,
    },
  ];

  const mapHierarchyRows = [
    {
      level: <strong>Hierarchy</strong>,
      def: "Pages > Elements > Flows > Functions > Features",
      val: "Exposes unverified Dark Spots across system surface area.",
    },
    {
      level: <strong>Pathing</strong>,
      def: "Chronologically sequenced (End State A ≈ Start Breadcrumbs B).",
      val: "Cuts execution time by eliminating repetitive logins and restarts.",
    },
    {
      level: <strong>Triage</strong>,
      def: "Coordinates isolate Build vs. Data vs. Platform issues.",
      val: "Pinpoints root causes for instant routing without triage delays.",
    },
  ];

  const lifecycleRows = [
    {
      action: <strong>1. Explore</strong>,
      desc: "Investigating live running binaries across UI, API, and DB.",
      prevention: "The Specification Trap (documenting intent before code lands).",
    },
    {
      action: <strong>2. Design</strong>,
      desc: "Assigning hierarchical functional addresses within the Product Map.",
      prevention: "Unorganized flat test lists and ticket-bound scripts.",
    },
    {
      action: <strong>3. Integrate</strong>,
      desc: "Grounding setups with explicit SQL locators or data sheets.",
      prevention: "The Dependency Trap and fragile assumed data.",
    },
    {
      action: <strong>4. Revise</strong>,
      desc: "Continuous gardening; updating, merging, or deleting retired checks.",
      prevention: "Blind Passes (passing tests that no longer guard live reality).",
    },
    {
      action: <strong>5. Map</strong>,
      desc: "Visualizing protected product coordinates and uncovered dark spots.",
      prevention: "False comfort from raw pass/fail percentage metrics.",
    },
  ];

  const prsnUttarPairs = [
    {
      question:
        "Why is a Check Case treated as an architectural asset rather than a test script?",
      answer:
        "Traditional test cases are created for temporary sprint tickets and discarded or neglected once the release ships. A Check Case belongs to the living application architecture. It maps the permanent as-built behavior of the software, serving as an autonomous technical manual that remains valid across multiple years of product maintenance.",
    },
    {
      question:
        "What distinguishes a Blind Pass from a valid verification pass?",
      answer:
        "A Blind Pass occurs when a legacy test continues returning green because its specific selectors exist, even though underlying business rules, database schemas, or API payloads have drifted completely. Continuous gardening eliminates Blind Passes by updating assertions to mirror live system realities.",
    },
    {
      question:
        "How do autonomous checks maintain high speed without creating execution chains?",
      answer:
        "By pairing Autonomy with Optimized Pathing. Each check carries its own setup query and data criteria in the Product Data Sheet so it can run completely independently during isolated bug verifications. During full regression runs, the execution order follows natural user flow transitions to cut out redundant browser restarts without creating hard dependencies.",
    },
    {
      question:
        "Why route triage by coordinate rather than logging all failures to a general QA queue?",
      answer:
        "General bug queues force developers to spend hours investigating whether a failure was caused by bad test data, infrastructure outages, or broken code. Classifying failures at the exact coordinate immediately routes database setup issues to data teams, platform timeouts to DevOps, and functional regressions directly to the responsible feature developer.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#checkcase-cheatsheet"
        label="🖨 Print Check Case Cheat Sheet"
      />

      <article
        className="pcs-content"
        id="checkcase-cheatsheet"
        data-testid="checkcase-cheatsheet-root"
      >
        <Heading
          heading="Check Case Reference"
          headingLevel="h2"
          id="cc-cheatsheet-heading"
        />

        <CourseContent id="cc-cheatsheet-intro">
          <p>
            A Check Case is an authoritative, as-built functional blueprint of
            the live software. It acts as an autonomous technical manual that
            preserves system knowledge, eliminating reliance on stale ticket
            paperwork and passive assumptions.
          </p>
        </CourseContent>

        {/* 1. Testing vs Checking */}
        <Callout
          type="info"
          title="Testing vs. Checking"
          data-testid="cc-philosophy"
          compact
        >
          <p>
            <strong>Testing (Human Exploration):</strong> Investigating live,
            integrated software across UI, API, and DB layers to discover how
            the system actually behaves at the Settled Threshold.
            <br />
            <strong>Checking (Deterministic Assertion):</strong> Binary,
            repeatable verification of known, settled product reality.
            <br />
            <em>Empirical verification documents the landing, not the flight plan.</em>
          </p>
        </Callout>

        {/* 2. The Core Pillars */}
        <Callout
          type="tip"
          title="The Core Pillars of Truth"
          data-testid="cc-pillars-recap"
          compact
        >
          <ul>
            <li>
              <strong>Product Belonging:</strong> Documentation belongs to the
              permanent product architecture, not an ephemeral sprint ticket.
            </li>
            <li>
              <strong>Autonomy:</strong> Every check carries the operational
              burden of its own truth—no test chains, no assumed magic data.
            </li>
            <li>
              <strong>The Map:</strong> Total surface area visibility that
              replaces vague bug guessing with precise coordinate triage.
            </li>
          </ul>
        </Callout>

        {/* 3. Writing Standards Table */}
        <Table
          heading="Writing Standards: The Technical Manual"
          headingLevel="h3"
          id="cc-writing-standards"
          colorClass="lite-blue-r"
          headers={["Standard", "Operational Rule", "Example"]}
          accessors={["element", "standard", "example"]}
          rows={writingStandardRows}
        />

        {/* 4. The Product Map & Pathing Hierarchy Table */}
        <Table
          heading="The Product Map & Rapid Triage Hierarchy"
          headingLevel="h3"
          id="cc-map-hierarchy"
          colorClass="lite-blue"
          headers={["Dimension", "Operational Structure", "Systemic Value"]}
          accessors={["level", "def", "val"]}
          rows={mapHierarchyRows}
        />

        {/* 5. Rapid Triage: 4 Failure Types */}
        <Callout
          type="danger"
          title="Rapid Triage: The 4 Failure Types"
          data-testid="cc-triage"
          compact
        >
          <ul>
            <li>
              <strong>Build Issue:</strong> Broken UI element or code logic error.{" "}
              <em>(Route directly to: Feature Developer)</em>
            </li>
            <li>
              <strong>Data Issue:</strong> Setup query or seed records failed
              criteria check.{" "}
              <em>(Route directly to: Data Engineer / Database Lead)</em>
            </li>
            <li>
              <strong>Platform Issue:</strong> Infrastructure drop, CDN latency, or
              gateway failure.{" "}
              <em>(Route directly to: Platform / DevOps Engineer)</em>
            </li>
            <li>
              <strong>Regression:</strong> Previously settled and stable behavior
              broken by new commits.{" "}
              <em>(Route directly to: Product Owner and Tech Lead)</em>
            </li>
          </ul>
        </Callout>

        {/* 6. Lifecycle Management Table */}
        <Table
          heading="Check Case Life Cycle & Gardening"
          headingLevel="h3"
          id="cc-lifecycle-management"
          colorClass="lite-blue-r"
          headers={["Stage", "Operational Action", "Debt Prevented"]}
          accessors={["action", "desc", "prevention"]}
          rows={lifecycleRows}
        />

        {/* 7. Non-Negotiable Quality Checklist */}
        <Callout
          type="warning"
          title="Check Case Construction Checklist"
          data-testid="cc-checklist"
          compact
        >
          <ul>
            <li>
              Was it authored after reaching the <strong>Settled Threshold</strong>?
            </li>
            <li>
              Is it <strong>Autonomous</strong> (criteria queries defined, zero
              chained test blocks)?
            </li>
            <li>
              Is it <strong>Binary</strong> (exact interaction directives, zero
              speculative narration)?
            </li>
            <li>
              Is it written in the <strong>Present Tense</strong> (observable
              system truth)?
            </li>
            <li>
              Does execution follow <strong>Optimized Pathing</strong> without
              redundant setups?
            </li>
            <li>
              Does it hold an unambiguous coordinate on <strong>The Product Map</strong>?
            </li>
          </ul>
        </Callout>

        <PrsnUttar
          id="cc-cheatsheet-prsn"
          heading="Check Case Reference"
          headingLevel="h3"
          qaPairs={prsnUttarPairs}
        />
      </article>
    </>
  );
}

export default memo(CCCheatSheet);