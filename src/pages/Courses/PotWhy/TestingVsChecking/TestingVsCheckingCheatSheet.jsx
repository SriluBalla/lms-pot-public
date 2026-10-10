import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import PrintButton from "@components/Button/PrintButton";
import { memo } from "react";

function TestingVsCheckingCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-testing-checking"
        label="🖨 Testing vs. Checking Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-testing-checking">
        <Heading
          heading="Testing vs. Checking: Cheat Sheet"
          headingLevel="h2"
          id="illusion-of-verification"
        />

        <CourseContent id="testing-checking-summary">
          <p>
            Checking verifies whether an anticipated condition was coded on paper; testing investigates how the running system actually behaves across the full stack. Keep these operational realities close to evaluate products against runtime truth rather than ticket checklists.
          </p>
        </CourseContent>

        <Table
          heading="Comparison Matrix: Checking (Deterministic Assertion) vs. Testing (Empirical Exploration)"
          headingLevel="h3"
          id="cheatsheet-checking-vs-testing"
          colorClass="blue"
          headers={[
            "Dimension",
            "Checking (Deterministic Assertion)",
            "Testing (Empirical Exploration)",
          ]}
          accessors={["dimension", "checking", "testing"]}
          rows={[
            {
              dimension: "Primary Question",
              checking: "Does output B match expected value A right now?",
              testing: "How does it actually work? Can it be improved?",
            },
            {
              dimension: "Operating Agency",
              checking: "Automated runners, machines, and passive script followers.",
              testing: "Human critical thinking, sensory observation, and technical curiosity.",
            },
            {
              dimension: "Working Scope",
              checking: "Surface ticket boundary; verifying explicit Acceptance Criteria lines.",
              testing: "The running system across UI viewports, API contracts, and database tables.",
            },
            {
              dimension: "Execution Cadence",
              checking: "Scriptable, mechanical, repetitive, easily plugged into CI/CD pipelines.",
              testing: "Timeboxed, risk-prioritized, non-linear empirical discovery.",
            },
            {
              dimension: "View of Defects",
              checking: "Bounty count to hit quotas; creates perverse incentives to keep bugs high.",
              testing: "Opportunities to improve; structural signals to harden system architecture.",
            },
            {
              dimension: "Primary Deliverable",
              checking: "Disposable Pass/Fail logs and closed Jira ticket checkboxes.",
              testing: "The living Check Case library—the definitive functional blueprint.",
            },
          ]}
        />

        <Table
          heading="The Reality Breakdown: Paper Check vs. Integrated Runtime Breakdown"
          headingLevel="h3"
          id="cheatsheet-four-reality-gaps"
          colorClass="dont"
          headers={[
            "Operational Area",
            "Isolated Ticket Check (Pass)",
            "Integrated Runtime Reality (Breakdown)",
            "Systemic Impact",
          ]}
          accessors={["area", "isolated", "reality", "impact"]}
          rows={[
            {
              area: "Upstream Network Latency",
              isolated: "Mock returns 200 OK; welcome SMS marked as sent.",
              reality: "Live carrier gateway latency blocks the UI thread synchronously.",
              impact: "Acceptance criteria pass, but users stare at an infinite loading spinner.",
            },
            {
              area: "Data Volume & Memory Limits",
              isolated: "Exports 10 sample records to CSV cleanly within 200ms.",
              reality: "Unpaginated query on 150,000 records exhausts container memory.",
              impact: "Feature is marked PASS in staging, but crashes the production service instance.",
            },
            {
              area: "Concurrency & Race Conditions",
              isolated: "Applying promo code credits $25 discount to ledger.",
              reality: "Rapid multi-tab clicks bypass uncoordinated locks, crediting $75.",
              impact: "Single-use promotion is triple-applied without triggering any API validation errors.",
            },
            {
              area: "Platform & Viewport Drift",
              isolated: "Form container width auto-scales to responsive viewport.",
              reality: "Virtual soft keyboard pushes submit action off-screen with scrolling disabled.",
              impact: "Automated checks pass, but mobile users are physically blocked from submitting.",
            },
          ]}
        />

        <Callout type="tip">
          <strong>Core Axioms to Remember:</strong>
          <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem", lineHeight: "1.6" }}>
            <li>
              <strong>Checking Is Not Testing:</strong> Checking verifies whether an anticipated condition was coded. Automation only checks; only humans test.
            </li>
            <li>
              <strong>The Thermostat Trap:</strong> A wall sensor can confirm 72°F while water leaks and the window stands wide open. Checking confirms pre-calculated parameters; it cannot uncover the unknown.
            </li>
            <li>
              <strong>The AC = TC Clerical Mirror:</strong> Test cases that simply mirror Jira bullet points create shallow checkboxes. Acceptance criteria document what someone remembered on paper, not live database schemas or API resilience.
            </li>
            <li>
              <strong>Bugs Are Opportunities to Improve:</strong> Measuring QA by bug counts creates a perverse incentive to preserve buggy code. A Product Owner in Test treats bugs as signals to harden architecture with database constraints and idempotency keys.
            </li>
            <li>
              <strong>Check Cases Are the Real Asset:</strong> Bug tickets are disposable artifacts that get closed and forgotten. The enduring output of human testing is the living Check Case library—the permanent blueprint of software truth.
            </li>
          </ul>
        </Callout>

        <PrsnUttar
          heading="Testing vs. Checking"
          headingLevel="h3"
          id="cheatsheet-prsn-testing-checking"
          qaPairs={[
            {
              question: "Why does verifying 100% of Acceptance Criteria fail to guarantee product quality?",
              answer:
                "Acceptance Criteria are written on paper weeks before code runs. They document ideal human intent, not runtime reality. A ticket can pass every acceptance check while the UI drops below a mobile soft keyboard, unencrypted tokens leak in query params, or the backend throws a silent 500 Zombie Pass.",
            },
            {
              question: "How does the POT break the traditional 'bug catcher' incentive trap?",
              answer:
                "By refusing to measure value through defect quotas. Instead of celebrating dozens of petty UI nits to justify headcount, the POT brings full-stack evidence (UI, API payload, DB row) to the team, turning defects into opportunities to harden the architecture and codifying verified truth into permanent Check Cases.",
            },
            {
              question: "Why can't automated test suites perform empirical testing?",
              answer:
                "Automation executes deterministic instructions written by humans. It evaluates binary pass/fail assertions with zero critical thinking, context, or sensory empathy. Automation protects settled ground by checking regressions; only humans explore live systems to uncover new truths.",
            },
            {
              question: "What is the relationship between testing and checking in the POT framework?",
              answer:
                "Testing explores settled software, asking 'How does it work?' and 'Can it be improved?' Once runtime behavior is understood, that verified truth is codified into a permanent Check Case and delegated to automated runners like Playwright. Checking holds the line on what is already built so humans can explore what is new.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(TestingVsCheckingCheatSheet);