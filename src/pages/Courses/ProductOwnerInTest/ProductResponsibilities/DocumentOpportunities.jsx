import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function DocumentOpportunities() {
  const contrastColumns = [
    {
      title: "Adversarial Bug Catching",
      colorClass: "rose",
      content: (
        <ul>
          <li>Logging defects to inflate personal bug metrics and justify job security.</li>
          <li>Blaming developers for coding errors against ambiguous ticket specifications.</li>
          <li>Submitting vague titles: 'Save button broken' with zero network or database logs.</li>
          <li>Treating every unexpected behavior as a total application failure.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Opportunities for Improvement",
      colorClass: "teal",
      content: (
        <ul>
          <li>Viewing unexpected behaviors and edge anomalies as inputs for architectural refinement.</li>
          <li>Identifying systemic contradictions where meeting one requirement quietly breaks another.</li>
          <li>Attaching complete technical diagnostic packages: network HAR files, console logs, and SQL traces.</li>
          <li>Prioritizing issues collaboratively with engineering leads and product owners.</li>
        </ul>
      ),
    },
  ];

  const issueTaxonomyHeaders = [
    "Classification Category",
    "Operational Characteristic",
    "Root Diagnostic Data Required",
    "Architectural Value Gained",
  ];

  const issueTaxonomyAccessors = ["category", "characteristic", "data", "value"];

  const issueTaxonomyRows = [
    {
      category: "Functional Defect",
      characteristic: "Running binary deviates directly from baseline Check Case truth",
      data: "Type-First execution step, network payload diff, target DB state",
      value: "Restores proven product baseline integrity",
    },
    {
      category: "Systemic Contradiction",
      characteristic: "Feature A satisfies its ticket but directly invalidates Feature B's database state",
      data: "Cross-module workflow trace, conflicting schema foreign keys",
      value: "Forces alignment on cross-feature architectural business rules",
    },
    {
      category: "Product Gap / Enhancement",
      characteristic: "Software behaves predictably but exposes poor data reuse or usability traps",
      data: "User journey flow map, recommended data persistence shortcut",
      value: "Improves overall product health, speed, and customer satisfaction",
    },
    {
      category: "Performance / Resource Leak",
      characteristic: "Unindexed SQL query execution or unbounded payload returns",
      data: "Database execution plan, endpoint response latency telemetry",
      value: "Prevents production outages and high infrastructure hosting bills",
    },
  ];

  const qaPairs = [
    {
      question: "Why does the POT framework reject the traditional identity of being a 'bug catcher'?",
      answer: "Bug catching treats software testing like an adversarial police force inspecting widgets at the end of an assembly line. It encourages developers to write sloppy code expecting QA to catch it, while incentivizing testers to log trivial cosmetic bugs to hit quotas. The POT views software as an interconnected system; issues are simply the natural byproduct of thorough exploration.",
    },
    {
      question: "What is a 'Systemic Contradiction' and why are traditional ticket-based testers blind to it?",
      answer: "A systemic contradiction occurs when a developer builds exactly what an isolated user story requested, but that implementation corrupts a workflow in an adjacent module. A ticket-bound tester only checks the card and marks it passed. A POT explores the integrated application and detects the contradiction immediately.",
    },
    {
      question: "Why must internal findings and issue reports remain strictly inside the organization?",
      answer: "Product integrity data, unmasked system anomalies, and security gaps represent sensitive operational intellectual property. Exposing raw defect counts or internal system friction outside the enterprise damages corporate standing and breaches trust. Findings belong to the engineering and product team to guide internal refinement.",
    },
  ];

  return (
    <>
      <Heading
        id="documenting-opportunities"
        heading="Documenting Opportunities: Issues, Gaps, and Systemic Contradictions"
        headingLevel="h2"
      />

      <CourseContent
        id="documenting-opportunities-context"
        colorClass="lite-blue-r"
        imageSrc={`images/lms/issue/elements/IssueParts.png`}
        imagePosition="right"
        imageAlt="Reframing software defects into architectural improvements and systemic refinements"
      >
        <p>
          Traditional software environments create an adversarial relationship between development and quality assurance. Testers are incentivized to find as many defects as possible to prove their productivity, logging scores of shallow bugs while developers push back defensively. This dynamic breeds friction and fails to improve the underlying product.
        </p>
        <p>
          The Product Owner in Test documents how the product does not work through a completely different lens. Issues are opportunities for product improvement, not indictments of developer competence. The POT documents defects, functional enhancements, and systemic contradictions—situations where two separate requirements conflict with each other in runtime.
        </p>
      </CourseContent>

      <Columns
        id="opportunities-comparison"
        heading="Mindset Shift: Defect Blame vs. Product Improvement"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="tip">
        <strong>The Opportunity Axiom:</strong> An issue report is not a badge of honor for the tester; it is an actionable technical blueprint for system refinement. Every report must contain the exact payload, database state, and reproduction path so that diagnosis is immediate.
      </Callout>

      <Table
        id="issue-taxonomy-table"
        heading="System Opportunity Classification Matrix"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={issueTaxonomyHeaders}
        accessors={issueTaxonomyAccessors}
        rows={issueTaxonomyRows}
      />

      <PrsnUttar
        id="prsn-documenting-opportunities"
        heading="Inquiries: Documenting Opportunities"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(DocumentOpportunities);