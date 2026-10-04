import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import PrintButton from "@components/Button/PrintButton";
import { memo } from "react";

function SoftwareUniqueCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-software-unique"
        label="🖨 Software is Unique Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-software-unique">
        <Heading
          heading="Software is Unique: Cheat Sheet"
          headingLevel="h3"
          id="illusion-of-repetition"
        />

        <CourseContent id="software-unique-summary">
          <p>
            Software is never a stamped widget—it represents pure design and invention every day. Keep these operational realities close to evaluate products against runtime truth rather than paper checklists.
          </p>
        </CourseContent>

        <Table
          heading="Comparison Matrix: Physical Manufacturing (QC) vs. Software Reality (POT)"
          headingLevel="h3"
          id="cheatsheet-manufacturing-vs-pot"
          colorClass="blue"
          headers={[
            "Dimension",
            "Physical Manufacturing (QC)",
            "Software Reality (POT)",
          ]}
          accessors={["dimension", "qc", "pot"]}
          rows={[
            {
              dimension: "R&D and Design",
              qc: "Exhaustive upfront R&D; designs and dies are frozen before mass production begins.",
              pot: "Continuous invention; application logic and contracts evolve with every sprint and commit.",
            },
            {
              dimension: "Reproduction Cost",
              qc: "High mechanical cost per unit (sheet metal, machine wear, tooling labor).",
              pot: "Zero dollars ($0) per unit (instant artifact copy, container spin-up, or cloud deploy).",
            },
            {
              dimension: "Component Behavior",
              qc: "Standardized physical parts (10mm bolts) behave identically under static physical laws.",
              pot: "Reused components mutate dynamically based on browser runtime, network latency, and shared state.",
            },
            {
              dimension: "Verification Mechanism",
              qc: "Checklists and calipers measuring tolerance deviations on identical physical units.",
              pot: "Empirical exploration auditing UI, network payloads, API contracts, and database persistence.",
            },
            {
              dimension: "Failure Resolution",
              qc: "Throw defective part into a scrap bin; the assembly line continues rolling uninterrupted.",
              pot: "Requires architectural demolition—refactoring database schemas, payload contracts, and state engines.",
            },
          ]}
        />

        <Table
          heading="The Component Reality: The Unit Pass vs. Runtime Breakdown"
          headingLevel="h3"
          id="cheatsheet-component-breakdown"
          colorClass="dont"
          headers={[
            "Reused Component",
            "Isolated Unit Assertion (Green)",
            "Integrated Runtime Reality (Breakdown)",
            "Operational Impact",
          ]}
          accessors={["component", "isolated", "reality", "impact"]}
          rows={[
            {
              component: "Date Picker & Localization",
              isolated: "Asserts input displays formatted date string correctly.",
              reality: "Emits timezone-naive ISO strings; server offsets midnight to previous day.",
              impact: "Acceptance criteria pass, but users arrive for bookings 24 hours early.",
            },
            {
              component: "Debounced Auto-Save Input",
              isolated: "Waits 500ms and asserts success checkmark renders in DOM.",
              reality: "Out-of-order asynchronous network packets overwrite fresh edits with stale data.",
              impact: "UI displays 'Saved', but database records an incomplete or wrong address.",
            },
            {
              component: "Auth Modal / Session Handler",
              isolated: "Asserts redirect to login route when session token expires.",
              reality: "Clears front-end state but leaves HTTP-only cookie active on legacy backend services.",
              impact: "Next user on shared machine views prior session data, triggering a PII leak.",
            },
          ]}
        />

        <Callout type="tip">
          <strong>Core Axioms to Remember:</strong>
          <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem", lineHeight: "1.6" }}>
            <li>
              <strong>The Settled Threshold:</strong> <em>&quot;You cannot weigh a baby before it is born.&quot;</em> Testing begins when working software is tangible and deployed to an integrated environment. Avoid burning cognitive energy on mid-sprint code churn.
            </li>
            <li>
              <strong>Requirements Are Hypotheses:</strong> A requirement captures business intent, not system reality. A feature can satisfy every Jira Acceptance Criterion while silently failing at the database level.
            </li>
            <li>
              <strong>Reusability Gives Zero Guarantees:</strong> A proven component in a new codebase creates an unproven product. Integration uncovers operational truth; it never confirms assumptions.
            </li>
            <li>
              <strong>Flaws Live in the Blueprint:</strong> There are no scrap bins in software. A defect requires opening the architecture, migrating data schemas, and rewriting logic under deadline pressure.
            </li>
          </ul>
        </Callout>

        <PrsnUttar
          heading="Software is Unique"
          headingLevel="h3"
          id="cheatsheet-prsn-living-entity"
          qaPairs={[
            {
              question: "Why can't an Acceptance Criteria checklist serve as an effective verification blueprint?",
              answer:
                "An acceptance checklist only measures what was anticipated on paper before construction began. It cannot evaluate race conditions, network latency drops, database locking deadlocks, or cross-browser rendering flaws. Verifying a checklist is deterministic checking; it is not exploring how the live software actually operates.",
            },
            {
              question: "If a component library has 100% test coverage, why do checkout flows still fail in production?",
              answer:
                "Unit test coverage only proves code works in an isolated sandbox with mocked dependencies. Mocks cannot replicate real network lag, database transaction rollbacks, or state collisions with adjacent scripts. 100% component coverage only proves the part behaves when isolated from the rest of the application.",
            },
            {
              question: "Why is testing mid-sprint code churn considered wasted engineering effort?",
              answer:
                "Testing unstable local branches burns cognitive energy on transient implementations. Locators change, endpoints shift, and state models get refactored before release. As the axiom states, 'You cannot weigh a baby before it is born'—empirical testing begins once code crosses the Settled Threshold and deploys into a testable lower environment.",
            },
            {
              question: "How does a Product Owner in Test (POT) inspect software as a living entity?",
              answer:
                "The POT inspects the running product across the full 360° stack: observing UI presentation, intercepting network payloads and status codes in DevTools, querying database tables directly via SQL, and documenting verified behavior into permanent Check Cases.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(SoftwareUniqueCheatSheet);