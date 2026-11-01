import { memo } from "react";
import Heading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";

function IssueTriageStage() {
  const stakeholderColumns = [
    {
      title: "Product & Business Leadership",
      colorClass: "blue-c",
      content: (
        <ul>
          <li>Facilitates evaluation against delivery roadmap milestones.</li>
          <li>Weighs market urgency, contract SLAs, and user sentiment.</li>
          <li>Owns the commercial business risk of shipping versus holding.</li>
        </ul>
      ),
    },
    {
      title: "Engineering Architecture Leads",
      colorClass: "purple-c",
      content: (
        <ul>
          <li>Assesses underlying codebase complexity and remediation effort.</li>
          <li>Identifies architectural blast radius and side-effect risks.</li>
          <li>Flags dependencies across microservices and shared libraries.</li>
        </ul>
      ),
    },
    {
      title: "Testing & Forensic Specialists",
      colorClass: "green-c",
      content: (
        <ul>
          <li>Presents deterministic reproduction steps and data seeds.</li>
          <li>Supplies runtime evidence: console logs, HAR traces, DB rows.</li>
          <li>Clarifies failure boundaries across browsers and viewports.</li>
        </ul>
      ),
    },
    {
      title: "Customer & Support Operations",
      colorClass: "lite-blue-c",
      content: (
        <ul>
          <li>Provides empirical metrics on real-world customer incident rates.</li>
          <li>Identifies customer friction points and operational workarounds.</li>
          <li>Assesses visibility on high-traffic public interfaces.</li>
        </ul>
      ),
    },
  ];

  const triageMeetingStepsHeaders = [

    "Phase",
    "Operational Movement",
    "Expected Output",
  ];
  const triageMeetingStepsAccessors = ["phase", "movement", "output"];
  const triageMeetingStepsRows = [
    {

      phase: "Pre-Filter",
      movement:
        "Triage lead queries incoming queue for duplicates, missing data, and invalid requests.",
      output:
        "Clear queue; unvetted or incomplete tickets bounced back before the meeting.",
    },
    {

      phase: "Empirical Review",
      movement:
        "The defect is introduced in 30–60s: observable failure, target environment, and log proof.",
      output:
        "Shared understanding of the defect mechanism without speculative solution debate.",
    },
    {

      phase: "Severity & Priority",
      movement:
        "Evaluate technical blast radius (Severity) and business urgency (Priority) independently.",
      output:
        "Dual-matrix rating assigned (e.g., High Severity / Low Priority).",
    },
    {

      phase: "Disposition & Routing",
      movement:
        "Assign an explicit status (Assigned, Deferred, Duplicate, Won't Fix, or Rejected) and owner.",
      output:
        "Ticket updated immediately with decision rationale, milestone tag, and owner.",
    },
  ];

  const severityVsPriorityHeaders = [
    "Dimension",
    "Measurement Focus",
    "High Rating Example",
    "Low Rating Example",
  ];
  const severityVsPriorityAccessors = ["dimension", "focus", "high", "low"];
  const severityVsPriorityRows = [
    {
      dimension: "Severity",
      focus: "Technical impact, data integrity, and system stability.",
      high: "Unhandled server crash, deadlocked database pool, memory leak.",
      low: "Misaligned text banner, minor CSS padding discrepancy.",
    },
    {
      dimension: "Priority",
      focus: "Business urgency, release scheduling, and operational delivery.",
      high: "Typo on primary marketing checkout button during high-traffic campaign.",
      low: "Severe crash in deprecated legacy feature scheduled for sunset.",
    },
  ];

  const outcomesTableHeaders = [
    "Status Outcome",
    "Criteria for Assignment",
    "Immediate Action Step",
    "Audit & Documentation Rule",
  ];
  const outcomesTableAccessors = ["status", "criteria", "action", "rule"];
  const outcomesTableRows = [
    {
      status: "❌ Rejected",
      criteria:
        "Not a valid defect: user operation error, intended functionality, or out of scope.",
      action: "Close ticket with explanation of actual system behavior.",
      rule: "Document reference requirements, user documentation, or architectural spec.",
    },
    {
      status: "🚫 Won't Fix",
      criteria:
        "Confirmed defect, but remediation cost, regression risk, or upcoming deprecation overrides value.",
      action: "Retire ticket from development backlog.",
      rule: "Record commercial and architectural rationale signed off by leads.",
    },
    {
      status: "📑 Duplicate",
      criteria:
        "Identical symptom or shared root cause already logged in an active or historical ticket.",
      action: "Migrate unique logs/steps to original ticket; close duplicate.",
      rule: "Cross-link ticket IDs to consolidate technical context and prevent split effort.",
    },
    {
      status: "⏸️ Deferred",
      criteria:
        "Confirmed valid defect, but postponed due to sprint capacity, low severity, or external blockers.",
      action: "Move ticket to backlog milestone review.",
      rule: "Assign revisit milestone and note specific prerequisite blockers.",
    },
    {
      status: "📂 Assigned",
      criteria:
        "Reproducible, high-priority defect scoped with complete logs, environment parameters, and steps.",
      action: "Route to development pod with milestone tag and assignee.",
      rule: "Ensure clear acceptance criteria and verifiable reproduction instructions.",
    },
  ];

  const qaPairs = [
    {
      question: "What is triage and why does it matter?",
      answer:
        "Triage is the focused evaluation and prioritization of reported issues so engineering teams work on the most impactful problems first. It preserves team capacity, keeps the product backlog healthy, and improves time-to-fix for high-value issues.",
    },
    {
      question: "Who should attend the triage review?",
      answer:
        "The Project or Product Manager facilitates and aligns decisions with the product roadmap. Lead developers assess implementation complexity and technical risk. QA and testing leads provide context on reproduction steps and user impact. Customer support representatives share customer frequency and sentiment.",
    },
    {
      question: "How often should triage be scheduled?",
      answer:
        "A weekly cadence serves regular operations. The frequency increases to daily or ad-hoc sessions during high intake, active release stabilization windows, or following major production incidents.",
    },
    {
      question: "What inputs are needed before triage begins?",
      answer:
        "A complete ticket requires a clear title, problem statement, numbered reproduction steps, expected versus actual results, target environment, data used, evidence files (screenshots, video, console logs), and affected software versions.",
    },
    {
      question: "What does reproducible mean in triage?",
      answer:
        "Following documented steps using the specified data and environment consistently triggers the reported behavior. If an issue cannot be reproduced, it cannot be reliably fixed.",
    },
    {
      question: "How should non-reproducible issues be handled?",
      answer:
        "Request missing details from the reporter, gather server telemetry or console logs, test alternate environments or timing windows, add diagnostics, or mark the ticket as Deferred with specific data requests and a recheck date.",
    },
    {
      question: "What is the difference between severity and priority?",
      answer:
        "Severity measures technical impact, such as a full crash versus a cosmetic defect. Priority measures business urgency and scheduling. A high-severity crash in a rare edge case may carry low priority, while a low-severity typo on an active marketing homepage can require high priority.",
    },
    {
      question: "What are the standard triage outcomes?",
      answer:
        "The primary outcomes are Rejected, Won't Fix, Duplicate, Deferred, and Assigned (Ready for Development). Each reflects a definitive decision and next action.",
    },
    {
      question: "When is an issue Rejected?",
      answer:
        "When investigation confirms the report is not a valid defect, such as operator error, intended software behavior, a duplicate of an existing ticket, or an out-of-scope scenario.",
    },
    {
      question: "When is an issue marked Won't Fix?",
      answer:
        "When an issue is a confirmed defect, but remediation is not justified due to high risk, excessive complexity, disproportionate cost, or an upcoming redesign that renders the feature obsolete.",
    },
    {
      question: "How should duplicate reports be managed?",
      answer:
        "Link the new report directly to the primary ticket, migrate any unique evidence or logs to that primary record, and close the duplicate to consolidate knowledge and eliminate split effort.",
    },
    {
      question: "What qualifies an issue as Deferred?",
      answer:
        "A confirmed defect not prioritized for the active sprint or release due to lower impact, external dependencies, or higher-priority deliverables. Deferrals require written rationale and a target milestone.",
    },
    {
      question: "What must be confirmed before marking an issue Assigned?",
      answer:
        "The defect must be reproducible, scoped for implementation, assigned explicit severity and priority, verified against a target environment, and linked to an accountable owner with acceptance criteria.",
    },
    {
      question: "What is the expected sequence inside the triage meeting?",
      answer:
        "Pre-filter obvious invalids and duplicates prior to the call, review each ticket with a 30- to 60-second summary of observable facts, agree on severity and priority, assign the outcome and owner, and update the ticket immediately.",
    },
    {
      question: "Which fields must be updated after a triage decision?",
      answer:
        "Status outcome, owner, severity, priority, target environments, affected versions, component labels, recheck dates, and a concise decision note for auditability.",
    },
    {
      question: "How are intermittent issues evaluated?",
      answer:
        "Intermittent issues receive lower priority unless the failure mode causes critical data loss. Teams attach diagnostic logging, gather further runtime telemetry, and schedule follow-up reviews once patterns emerge.",
    },
    {
      question: "How should client-visible or time-critical defects be handled?",
      answer:
        "Escalate priority, establish explicit resolution SLAs, alert impacted stakeholders, fast-track engineering assignment, and document communication checkpoints on the ticket record.",
    },
    {
      question: "What common triage anti-patterns should be avoided?",
      answer:
        "Debating speculative code patches instead of deciding next steps, leaving outcomes ambiguous, failing to assign clear owners, bypassing evidence verification, and allowing duplicate tickets to fragment information.",
    },
    {
      question: "What metrics indicate a healthy triage process?",
      answer:
        "Time-to-triage, percentage of reproducible tickets at intake, duplicate discovery rate, ratio of outcomes, and rework rates caused by ambiguous decisions.",
    },
    {
      question: "How are triage decisions communicated across teams?",
      answer:
        "Update the ticket with the final disposition, technical justification, assigned owner, and next steps. High-impact blockers are summarized directly in shared engineering channels.",
    },
  ];

  return (
    <>
      <Heading heading="Issue Triage" id="issue-triage-title" />

      <CourseContent
        id="issue-stage-triage"
        imageSrc="images/lms/issue/lifecycle/IssueTriage.png"
        imageAlt="Triage stage in the issue life cycle"
        colorClass="lite-blue-r"
      >
        <p>
          Triage is the evaluation and prioritization gate for issues after
          initial reporting. Rather than following an ad-hoc path, triage operates
          as a structured review where key stakeholders analyze incoming defects
          and establish explicit next steps. This gatekeeper mechanism protects
          engineering capacity, maintains backlog health, and directs focus
          toward critical system issues.
        </p>

        <p>
          The triage session is a recurring evaluation, typically held weekly or
          daily during release crunches, bringing together leads responsible for
          product quality and delivery milestones.
        </p>

        <p>
          Reproducibility is mandatory before assigning engineering effort. If an
          issue cannot be reproduced, it cannot be deterministically resolved.
          Documented reproduction steps are executed against target environments
          to confirm identical failure outcomes. Intermittent or unverified
          issues require diagnostic instrumentation rather than immediate code
          churn.
        </p>
      </CourseContent>

      <Columns
        id="triage-stakeholder-roles"
        heading="Triage Core Disciplines"
        colorClass="lite-blue"
        columns={stakeholderColumns}
      />

      <Table
        id="table-triage-meeting-steps"
        heading="The Four-Step Triage Meeting Cadence"
        colorClass="lite-blue-r"
        headers={triageMeetingStepsHeaders}
        accessors={triageMeetingStepsAccessors}
        rows={triageMeetingStepsRows}
      />

      <Table
        id="table-severity-vs-priority"
        heading="Severity vs. Priority Matrix"
        colorClass="lite-blue"
        headers={severityVsPriorityHeaders}
        accessors={severityVsPriorityAccessors}
        rows={severityVsPriorityRows}
      />

      <Callout type="tip" title="Triage Process">
        <p>
          🔎 Pre-filter → 🗂️ Review → ⚖️ Severity &amp; Priority → ✅ Decision
          &amp; Update
        </p>
      </Callout>

      <CourseContent
        id="issue-triage-outcomes"
        imageSrc="images/lms/issue/lifecycle/TOutcomes.png"
        imageAlt="Triage outcomes in the issue life cycle"
        colorClass="lite-blue-r"
        heading="Triage Outcomes"
      >
        <p>
          Every evaluated ticket exits triage with a distinct, auditable status.
          Decisions balance technical impact, system safety, and customer
          delivery commitments:
        </p>

        <ul>
          <li>
            <strong>❌ Rejected:</strong> Confirmed not to be a valid defect,
            including operator error, intended software behavior, or duplicate
            tickets.
          </li>
          <li>
            <strong>🚫 Won't Fix:</strong> Confirmed defects where remediation
            is declined due to disproportionate complexity, excessive regression
            risk, or imminent architectural deprecation.
          </li>
          <li>
            <strong>📑 Duplicate:</strong> An identical root cause or symptom
            matches an existing tracking record. Unique logs are migrated and the
            secondary ticket is closed.
          </li>
          <li>
            <strong>⏸️ Deferred:</strong> Confirmed valid defects postponed to a
            future milestone due to lower priority, external vendor dependencies,
            or sprint capacity limits.
          </li>
          <li>
            <strong>📂 Assigned (Open / Ready for Dev):</strong> Confirmed
            reproducible, prioritized, and scoped defects transition into active
            development queues with complete technical evidence.
          </li>
        </ul>
      </CourseContent>

      <Table
        id="table-triage-outcomes"
        heading="Triage Outcome Specifications"
        colorClass="lite-blue"
        headers={outcomesTableHeaders}
        accessors={outcomesTableAccessors}
        rows={outcomesTableRows}
      />

      <Callout type="tip" title="Triage Outcomes">
        <p>
          ❌ Rejected → 🚫 Won’t Fix → 📑 Duplicate → ⏸️ Deferred → 🧑‍💻
          Assigned
        </p>
      </Callout>

      <PrsnUttar id="issue-triage-qa" qaPairs={qaPairs} />
    </>
  );
}

export default memo(IssueTriageStage);