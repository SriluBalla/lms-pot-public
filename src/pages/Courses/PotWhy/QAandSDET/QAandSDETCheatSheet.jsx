import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@/components/Course/Heading";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function QAandSDETCheatSheet() {
  const masterMatrixHeaders = [
    "Evaluation Dimension",
    "Traditional Quality Assurance (QA)",
    "Software Development Engineer in Test (SDET)",
  ];

  const masterMatrixRows = [
    [
      "Primary Mandate",
      "Validate user story Acceptance Criteria inside downstream sprint queues.",
      "Automate manual browser clicks and maintain test runner pipelines.",
    ],
    [
      "Operating Scope",
      "Single user story boundary inside the sprint conveyor belt.",
      "Volatile presentation layer (DOM selectors, wait states, Page Objects).",
    ],
    [
      "Core Mechanism",
      "Manual happy-path checking against ticket bullet points.",
      "Scripted browser automation (e.g., Playwright end-to-end runs).",
    ],
    [
      "Daily Bottleneck",
      "Sprint-end testing crunches, queue pileups, and release gatekeeper blame.",
      "Flaky test triage, broken CSS locators, and relentless script maintenance.",
    ],
    [
      "The Critical Blindspot",
      "Learned helplessness; blind to holistic UI/UX and cross-service databases.",
      "Automates the ticket instead of inspecting underlying architecture.",
    ],
    [
      "Economic Reality",
      "Headcount scales with developer volume without improving quality.",
      "High salaries spent scripting 3-line UI changes into 80 lines of test code.",
    ],
  ];

  const failureModeRows = [
    [
      "The Lone Failsafe (1:6–8)",
      "Assign one QA per squad to verify all developer pull requests.",
      "Tester context-switches across 15 tickets, checking only happy paths to clear the board.",
      "QA becomes the release bottleneck and the designated scapegoat when production breaks.",
    ],
    [
      "The Generous Ratio (1:2)",
      "Add more testing headcount to prevent downstream queue pileups.",
      "More people check isolated cards without architectural visibility or system access.",
      "Payroll inflates; cross-service data corruption and UI inconsistencies still ship.",
    ],
    [
      "The Full-Stack Unicorn",
      "Hire an engineer to verify tickets manually and write automation suites.",
      "Sprint burndown quotas force manual card verification; framework work is postponed.",
      "Automation repo rots, test scripts break, and the engineer burns out.",
    ],
    [
      "The High-Cost Clicker",
      "Hire an SDET to automate the manual regression checklist.",
      "Scripts mimic human clicks through brittle HTML locators with zero API/DB assertions.",
      "The Checking Tax hits: teams spend 40% of their sprint maintaining tests rather than testing.",
    ],
  ];

  const capstoneQAPairs = [
    {
      question: "Why can't organizations solve testing bottlenecks by hiring more testers?",
      answer:
        "Headcount does not fix orientation. Adding downstream inspectors to an overloaded assembly line only expands the waiting room. Whether a team has a 1:8 or 1:2 ratio, testers confined to isolated Jira cards still lack the architectural mandate, tooling access, and time to evaluate living software across the full stack.",
    },
    {
      question: "Why does the ticket queue create learned helplessness in QA?",
      answer:
        "Agile delivery rewards closing story points, not exploring software reality. When a tester identifies UX inconsistencies, unhandled network lag, or conflicting workflows, they are told to 'stick to the ticket.' Over time, testers learn that critical thinking slows sprint velocity. They switch off their brains and verify only the words on the card.",
    },
    {
      question: "Why is the title 'Quality Assurance' a semantic contradiction?",
      answer:
        "Because downstream verification can neither build quality nor guarantee assurance. Quality is established by architecture, schemas, and code design weeks before a build is cut; observation cannot repair fragile foundations. Assurance is an impossible promise because testing only proves that pre-scripted checks did not fail.",
    },
    {
      question: "Why did modern Agile teams fail in their use of SDETs?",
      answer:
        "SDETs originated at Microsoft to write code to test complex systems code (compilers, kernels, memory leaks). Agile teams misunderstood the role, treating SDETs as programmers hired to execute manual browser clicks at machine speed. Highly paid engineers were reduced to fighting fragile DOM locators and flaky pipelines.",
    },
    {
      question: "What is the 'Checking Tax' in day-to-day SDET operations?",
      answer:
        "The ongoing maintenance cost required to keep automated browser scripts green. When a 3-line frontend layout change demands updating 80 lines of Page Object code, selectors, and wait thresholds, engineering bandwidth is drained babysitting tests rather than evaluating system resilience.",
    },
    {
      question: "What is the primary operational takeaway from the Chapter QA & SDET?",
      answer:
        "Neither traditional QA nor SDET models protect product health when trapped downstream in sprint queues. Checking Acceptance Criteria is administrative compliance, green browser runs create false security, and automating superficial steps only speeds up shallow checking. True software integrity requires evaluating running software across the full stack.",
    },
  ];

  return (
    <>
      <PrintButton
        label="🖨️ Print QA & SDET Cheat Sheet"
        targetId="chapter4-cheatsheet"
      />

      <article className="pcs-content" id="chapter4-cheatsheet">
        <Heading
          heading="QA & SDET: Cheat Sheet"
          headingLevel="h2"
          id="qa-sdet-cheatsheet-heading"
        />

        <Callout type="note" title="QA & SDET Reference">
          <p>
            A practitioner reference dismantling the failure modes of traditional quality roles—from staffing ratio traps and Jira ticket silos to learned helplessness, semantic contradictions, and the SDET automation tax.
          </p>
        </Callout>

        <Table
          id="qa-sdet-comparison-matrix"
          heading="Master Matrix: Traditional QA vs. Modern SDET"
          headingLevel="h3"
          headers={masterMatrixHeaders}
          rows={masterMatrixRows}
        />

        <Table
          id="staffing-and-role-failure-modes"
          heading="Role Archetypes & Failure Modes in Action"
          headingLevel="h3"
          colorClass="lite-blue"
          headers={[
            "Staffing / Role Model",
            "The Management Expectation",
            "The Day-to-Day Breakdown",
            "The Production Outcome",
          ]}
          rows={failureModeRows}
        />

        <Callout type="warning" title="QA & SDET are not set up for Testing">
          <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem", lineHeight: "1.6" }}>
            <li>
              <strong>Headcount Does Not Fix Quality:</strong> Shifting ratios from 1:8 to 1:2 only enlarges the downstream waiting room; it does not change isolated ticket-checking mechanics.
            </li>
            <li>
              <strong>The Ticket Is a Trap:</strong> Checking off every Acceptance Criteria bullet point on a Jira card does not prove the product works in production.
            </li>
            <li>
              <strong>Quality Cannot Be Injected Downstream:</strong> A tester observing deployed code cannot inspect structural integrity into broken architecture.
            </li>
            <li>
              <strong>The Scapegoat Cycle Is Structural:</strong> When releases succeed, velocity is praised; when unpredicted defects escape, downstream QA is blamed for missing what was never in the ticket.
            </li>
            <li>
              <strong>Automating the Ticket Is Low ROI:</strong> Writing 80 lines of brittle browser automation to verify a 3-line frontend change wastes engineering bandwidth on shallow checks.
            </li>
            <li>
              <strong>Learned Helplessness Destroys Critical Thinking:</strong> Constantly telling testers to &quot;stick to the ticket&quot; conditions them to turn off their brains and ignore whole-system health.
            </li>
          </ul>
        </Callout>

        <PrsnUttar
          id="prsn-chapter4-capstone"
          heading="QA & SDET"
          qaPairs={capstoneQAPairs}
        />
      </article>
    </>
  );
}

export default memo(QAandSDETCheatSheet);