import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function ManufacturingHangover() {
  const nineTrapsColumns = [
    {
      title: "Structural & Methodological Traps",
      colorClass: "red-c",
      content: (
        <ul>
          <li><strong>Agile Framework Omission:</strong> Popular Agile methodologies do not explicitly recognize or define the QA role in their core frameworks.</li>
          <li><strong>Confined Ticket Scope:</strong> QA activity is restricted to narrow Acceptance Criteria, ignoring whole-system integrations.</li>
          <li><strong>End-of-Line Bottleneck:</strong> Testing is treated as an isolated final hurdle right before deployment.</li>
        </ul>
      ),
    },
    {
      title: "Cultural & Organizational Traps",
      colorClass: "rose-c",
      content: (
        <ul>
          <li><strong>Lack of Empowerment:</strong> System recommendations and quality findings made by QA professionals are regularly overridden or ignored.</li>
          <li><strong>The Scapegoat Cycle:</strong> Quality is ignored during development, yet QA is singled out the moment an escaped defect hits production.</li>
          <li><strong>Defect Bounty Mindset:</strong> Practitioners are pigeonholed merely as reactive bug finders rather than architectural partners.</li>
        </ul>
      ),
    },
    {
      title: "Technical & Process Traps",
      colorClass: "lite-blue",
      content: (
        <ul>
          <li><strong>Automation Overreliance:</strong> Running scripted checks is mistakenly viewed as superior to human empirical investigation.</li>
          <li><strong>Process Confusion:</strong> Inability to distinguish between verifying Acceptance Criteria and truly testing system integrity.</li>
          <li><strong>Lack of Artifact Standards:</strong> Test cases and bug tickets written by one person cannot be executed, understood, or maintained by another.</li>
        </ul>
      ),
    },
  ];

  const qaPairs = [
    {
      question: "Why did software engineering adopt manufacturing quality control practices in the first place?",
      answer: "Early computing borrowed delivery structures from physical factory assembly lines. In factories, the formula is static, research is complete, and Quality Control verifies identical copies against a checklist. Software is developed once and changes with every commit, rendering physical assembly-line models obsolete.",
    },
    {
      question: "Why does verifying 100% of Jira ticket Acceptance Criteria fail to guarantee software quality?",
      answer: "Acceptance Criteria describe human expectations written weeks before implementation. Real software fails across unstated system boundaries: database race conditions, network dropouts, payload mutations, and unhandled edge cases that never appear on a sprint ticket.",
    },
    {
      question: "How does the POT break the cycle of QA being treated as a delivery scapegoat?",
      answer: "By disconnecting evaluation from sprint burndown quotas and removing the illusion that a tester signs off on quality. The POT demonstrates observable runtime truth, turning release decisions into shared business risk calls owned collectively by the delivery team.",
    },
  ];

  return (
    <>
      <Heading
        id="manufacturing-hangover-heading"
        heading="The Manufacturing Hangover & The Ticket Trap"
        headingLevel="h2"
      />

      <CourseContent
        id="manufacturing-hangover-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/manufacturing/Manufacturing.png"
        imagePosition="right"
        imageAlt="Manufacturing Quality Control checklist compared with modern software systems"
      >
        <p>
          Quality Assurance practices in software development were borrowed directly from industrial manufacturing methodologies. In a physical factory, production begins only after extensive research, prototyping, and tooling are complete. The manufacturing formula remains fixed for months or years, and Quality Control simply evaluates finished widgets against a static checklist to ensure reproduction fidelity.
        </p>
        <p>
          Software development operates under the exact opposite reality. Software is never mass-produced in batches; it is invented fresh with every commit, schema migration, API endpoint, and UI element. Applying static factory inspection checklists to an exploratory engineering discipline creates systemic blindness.
        </p>
        <p>
          Confining testers to Jira tickets and sprint card checklists guarantees that nobody is evaluating the product as a whole. Software breaks across services, unhandled database mutations, and asynchronous network calls—places ticket descriptions never mention.
        </p>
      </CourseContent>

      <Columns
        id="nine-agile-traps-columns"
        heading="The 9 Systemic Traps of Traditional QA"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={nineTrapsColumns}
      />

      <Callout type="warning">
        <strong>The Manufacturing Mismatch:</strong> Factory quality control inspects identical copies of a proven design. Software testing investigates a continually mutating system. Forcing assembly-line inspection onto software delivery guarantees brittle releases and endless finger-pointing.
      </Callout>

      <PrsnUttar
        id="prsn-manufacturing-hangover"
        heading="The Manufacturing Hangover & The Ticket Trap"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ManufacturingHangover);