import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function SignatureMindset() {
  const mindsetColumns = [
    {
      title: "Clerical Sign-Off (The Weak Habit)",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Treats retesting as an isolated Jira transition from 'In QA' to 'Done'.",
        "Validates only the happy-path symptom without inspecting adjacent runtime layers.",
        "Omits payload evidence, network traces, and relational database snapshots.",
        "Relies on unrecorded verbal confirmations or vague 'works on my machine' assumptions.",
        "Enables 'The Blind Pass' where silent runtime failures slip into deployment builds.",
      ],
    },
    {
      title: "The Signature Certification (The POT Standard)",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Certifies the change as a personal, professional endorsement on the permanent record.",
        "Validates full-stack behavior: UI presentation, API contracts, and database mutations.",
        "Attaches immutable telemetry: commit hashes, payloads, status codes, and environment IDs.",
        "Refuses closure on unresolved boundary anomalies, keeping findings visible.",
        "Leaves an audit trail that any engineer can independently verify months later.",
      ],
    },
  ];

  const certificationMatrixHeaders = [
    "Verification Scenario",
    "Operational Risk",
    "Required Forensic Evidence",
    "Sign-Off Protocol",
  ];

  const certificationMatrixAccessors = [
    "scenario",
    "risk",
    "evidence",
    "protocol",
  ];

  const certificationMatrixRows = [
    {
      scenario: "Self-Reported Ticket (Same Day)",
      risk: "Confirmation bias and assumption of static system state.",
      evidence: "Re-executed reproduction steps with identical parameters and fresh runtime logs.",
      protocol: "Autonomous POT verification.",
    },
    {
      scenario: "Historical Ticket (Months Dormant)",
      risk: "Context decay, schema drifts, and changed environment configs.",
      evidence: "Full baseline re-evaluation, schema diff verification, and fresh network traces.",
      protocol: "Autonomous POT verification with PR diff cross-reference.",
    },
    {
      scenario: "Peer-Authored Ticket",
      risk: "Ambiguous failure definitions and undocumented prerequisites.",
      evidence: "Independent step isolation against PR diff and side-by-side behavioral logs.",
      protocol: "POT verification with reporter alignment if steps diverge.",
    },
    {
      scenario: "Cross-Service Mutation",
      risk: "Silent downstream broker failures and asynchronous timeout drops.",
      evidence: "Network 200 payload, message queue ack logs, and target database state change.",
      protocol: "Mandatory joint sign-off with owning engineering lead.",
    },
    {
      scenario: "Data Migration / Schema Fix",
      risk: "Orphaned foreign keys, null pointer exceptions, and unindexed full-table locks.",
      evidence: "Pre/post SQL snapshots, rollback execution logs, and API response timing.",
      protocol: "Mandatory joint sign-off with backend lead or DBA.",
    },
  ];

  const qaPairs = [
    {
      question: "What constitutes ownership during a retest?",
      answer:
        "Ownership treats the retest outcome as a formal signature. It mandates confirming target environments, seeding clean data, executing the exact failure steps, and attaching immutable proof across UI, network, and database layers so any engineer can reproduce the verification independently.",
    },
    {
      question: "What evidence must accompany a sign-off?",
      answer:
        "Proof requires side-by-side verification captures, exact input payloads, relevant application logs, commit or build hashes, environment parameters, and direct links to associated pull requests or tickets.",
    },
    {
      question: "When is multi-party sign-off required?",
      answer:
        "Secondary sign-off is mandatory for core financial or transactional flows, security-sensitive remediations, multi-service asynchronous boundaries, and fixes altering shared database schemas.",
    },
    {
      question: "How is verification uncertainty handled?",
      answer:
        "Status transitions halt immediately. Findings are posted with the exact blocking behavior and payload traces, leaving the ticket in an active investigation state until the owning engineer clarifies system intent.",
    },
    {
      question: "How are partial fixes documented?",
      answer:
        "Partial resolutions document settled layers versus remaining failures using step-by-step traces. The ticket remains open or blocked, preventing premature closure while preserving the progress log.",
    },
    {
      question: "What information belongs in retest notes?",
      answer:
        "Executed reproduction steps, seed identifiers, build versions, observed versus contract behavior, attached telemetry artifacts, and adjacent boundary checks performed to rule out regressions.",
    },
    {
      question: "Why is a green automated test pass insufficient for closing a defect?",
      answer:
        "Automated assertions check only pre-scripted conditions and known assertions. They cannot evaluate unexpected layout shifts, subtle race conditions, or unhandled asynchronous broker failures that human exploration surfaces during an empirical retest.",
    },
    {
      question: "How does the POT avoid 'The Blind Pass' during defect verification?",
      answer:
        "The Blind Pass is prevented by inspecting the full operational stack: confirming the browser network tab returned a valid 200 OK with expected JSON structure, querying the database directly to confirm state persistence, and validating that adjacent modules were not impacted by the code change.",
    },
    {
      question: "What should be done when an engineering note states 'Cannot Reproduce' after a fix commit?",
      answer:
        "The ticket status is not updated blindly. The environment, database seed, and configuration parameters used in the developer's attempt are compared directly against the original reproduction steps. If the discrepancy persists, a live dual-terminal trace is conducted to isolate environment drift.",
    },
    {
      question: "Why should verification notes avoid phrases like 'seems fixed' or 'looks good'?",
      answer:
        "Subjective phrases provide zero forensic value in an engineering audit. Defect closure requires deterministic, binary statements grounded in observable truth: endpoints returned, records updated, and contract schemas validated.",
    },
  ];

  return (
    <>
      <Heading heading="Retesting With Purpose" id="retesting-with-purpose" />

      <CourseContent
        imageSrc="images/lms/issue/retest/Bug-SignOff.png"
        imageAlt="Tester carefully validating a ticket before sign-off"
        colorClass="lite-blue-r"
        id="retesting-context"
      >
        <p>
          Retesting is not a clerical checkbox. It represents the point where
          product stability, operational credibility, and tester accountability
          converge. Verification context varies across everyday entry points:
        </p>

        <ul>
          <li>
            Retesting a <strong>ticket filed hours earlier</strong> by the same
            investigator.
          </li>
          <li>
            Revisiting a ticket <strong>months later</strong> with zero retained
            mental cache of the original failure state.
          </li>
          <li>
            Validating <strong>a peer's ticket</strong> as an independent
            non-reporter.
          </li>
          <li>
            Navigating <strong>segregated team topologies</strong> where
            engineering notes are terse or fragmented.
          </li>
        </ul>

        <p>
          Each entry point carries operational risk. Context fades or goes
          missing entirely. In every scenario, the responsibility is to rebuild
          clarity and validate against observable system state.
        </p>

        <p>
          Setting ticket status after a retest is a technical certification.
          Standard fixes resolve through isolated empirical checks. High-risk,
          cross-boundary mutations require multi-party review and joint
          sign-off to guarantee confidence.
        </p>

        <p>
          Marking an issue &quot;Fixed&quot; without tangible runtime evidence
          creates a liability that fails under audit scrutiny, customer
          escalations, or regression suites. Sign-off serves as a durable,
          permanent engineering record.
        </p>

        <Callout type="warning" title="Sign-Off Permanence">
          Ticket sign-off joins the permanent engineering record. Rushed status
          changes without attached runtime proof degrade system reliability and
          erode verification credibility.
        </Callout>
      </CourseContent>

      <Columns
        heading="Mindset Breakdown"
        id="signature-mindset-breakdown"
        colorClass="lite-blue"
        columns={mindsetColumns}
      />

      <CourseContent
        heading="The Four Pillars of Verification"
        colorClass="green-r"
        id="four-pillars-verification"
      >
        <p>
          Retesting is not a formality. It is an explicit <strong>signature</strong>{" "}
          vouching for product integrity. Closing an issue certifies that the
          underlying binary conforms to verified behavior across four pillars:
        </p>

        <ul>
          <li>
            <strong>Ownership:</strong> The runtime fix is explicitly vouched
            for with reproducible telemetry.
          </li>
          <li>
            <strong>Integrity:</strong> If an edge condition remains broken, the
            ticket stays open.
          </li>
          <li>
            <strong>Clarity:</strong> Verification notes make actions, inputs,
            and observed outcomes reproducible without external walkthroughs.
          </li>
          <li>
            <strong>Durable Record:</strong> The audit trail remains standalone
            and self-explanatory months later.
          </li>
        </ul>

        <p>
          Closing is certifying. Every status update reflects professional
          reputation and requires empirical rigor.
        </p>
      </CourseContent>

      <Table
        heading="Certification Matrix"
        id="retest-certification-matrix"
        colorClass="lite-blue"
        headers={certificationMatrixHeaders}
        accessors={certificationMatrixAccessors}
        rows={certificationMatrixRows}
      />

      <PrsnUttar
        heading="Retesting With Purpose"
        id="signature-mindset-inquiry"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SignatureMindset);