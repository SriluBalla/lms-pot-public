import PrintButton from "@components/Button/PrintButton";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import { memo } from "react";

function TestingVsCheckingCheatSheet() {
  const masterMatrixRows = [
    {
      dimension: "Primary Question",
      checking: "Does output B match expected value A right now?",
      testing: "How does it work? Can it be improved?",
    },
    {
      dimension: "Dominant Volume",
      checking: "~90% of traditional QA activity (Passive compliance)",
      testing: "Core exploratory activity discovering software reality",
    },
    {
      dimension: "Operating Agency",
      checking: "Deterministic machine assertions & automated runners",
      testing: "Human critical thinking, context, and intuition",
    },
    {
      dimension: "Planning Cadence",
      checking: "Scriptable, linear, easily estimated into pipelines",
      testing: "Timeboxed, risk-prioritized, non-linear discovery",
    },
    {
      dimension: "Primary Deliverable",
      checking: "Binary Pass/Fail telemetry logs",
      testing: "Authoritative Check Case library (Product Blueprint)",
    },
    {
      dimension: "View of Defects",
      checking: "Flags regressions against already-known behavior",
      testing: "Structural learning opportunities to harden architecture",
    },
  ];

  return (
    <section id="testing-checking-cheatsheet" className="cheatsheet-container" style={{ marginTop: "3rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h2 style={{ margin: 0 }}>Testing vs. Checking: Executive Reference Sheet</h2>
        <PrintButton targetId="testing-checking-cheatsheet-print-area" label="Print Reference" />
      </div>

      <div id="testing-checking-cheatsheet-print-area">
        <Table
          id="testing-vs-checking-master-matrix"
          heading="Comparative Master Matrix: Checking vs. Testing"
          colorClass="lite-blue"
          headers={["Operating Dimension", "Checking (Deterministic Assertion)", "Testing (Empirical Exploration)"]}
          accessors={["dimension", "checking", "testing"]}
          rows={masterMatrixRows}
        />

        <Callout variant="tip">
          <strong>Core POT Axioms:</strong>
          <ul>
            <li>
              <strong>Checking is 90% of Industry Activity:</strong> Waiting for someone else to declare the correct result before executing a script is checking. Automation only checks; only humans test.
            </li>
            <li>
              <strong>Requirement Met = PASS is an Illusion:</strong> A feature can pass 100% of Acceptance Criteria while failing usability, accessibility, layout stability, and backend database security.
            </li>
            <li>
              <strong>Check Cases are the Goal; Bugs are Byproducts:</strong> The primary deliverable of human testing is the living Check Case. Bugs are what falls out during thorough exploration.
            </li>
            <li>
              <strong>Defects are Learning Signals:</strong> Requirements define what was wanted on paper; defects reveal what is actually happening in the live system.
            </li>
          </ul>
        </Callout>
      </div>
    </section>
  );
}

export default memo(TestingVsCheckingCheatSheet);