import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function QualificationsCheatSheet() {
  const compHeaders = [
    "Core Competency Domain",
    "Operational Standard & Daily Deliverable",
    "Pragmatic AI Acceleration (Co-Pilot)",
    "Mandatory Human Audit (Ground Truth)",
  ];

  const compRows = [
    {
      domain: "5+ Years Systems Experience",
      standard:
        "Full-stack architecture evaluation, pull request diff tracing, and blast-radius mapping.",
      aiUse:
        "Summarizing PR changes, identifying modified routes, and parsing service topology.",
      humanAudit:
        "Inspect the live codebase and running lower environment to confirm actual dependencies and schema mutations.",
    },
    {
      domain: "Whole-Product Truth Demonstrations",
      standard:
        "Unscripted live product demos showing end-to-end user journeys alongside DevTools and database state.",
      aiUse:
        "Drafting realistic persona flows, workflow outlines, and demonstration agendas.",
      humanAudit:
        "Execute running software directly in front of engineering and product stakeholders without canned slides.",
    },
    {
      domain: "Living Check Case Design",
      standard:
        "Declarative, Type-First functional contracts with integrated 360° expected results.",
      aiUse:
        "Scaffolding initial draft action steps and navigation breadcrumbs from feature specifications.",
      humanAudit:
        "Walk the live UI, audit network payloads, and query persistent database tables before check cases are archived.",
    },
    {
      domain: "Data Setup & Living Wikis",
      standard:
        "Maintaining centralized SQL seed wikis, decoupled test data, and enforcing Production Data Sanctity.",
      aiUse:
        "Generating synthetic, anonymized relational mock datasets and SQL insert templates.",
      humanAudit:
        "Execute seeds in isolated lower-tier databases to ensure foreign key cascades, unique indexes, and schema constraints hold.",
    },
    {
      domain: "Codebase Literacy & Root-Cause Triage",
      standard:
        "Isolating failures across the stack using browser DevTools, server container logs, and git diffs.",
      aiUse:
        "Parsing complex stack traces and log streams to suggest potential failure points.",
      humanAudit:
        "Verify against active repository lines and reproduce failures with deterministic cURL or database commands.",
    },
  ];

  const candidateArchetypesHeaders = [
    "Role Archetype",
    "Suitability Verdict",
    "Underlying Skill Alignment",
    "Primary Risk or Limitation",
  ];

  const candidateArchetypesRows = [
    {
      role: "SDET (Software Development Engineer in Test)",
      verdict: "Desirable Match",
      alignment:
        "Deep fluency with underlying application runtimes, API contracts, automated harnesses, and database states.",
      risk: "Must avoid automating shallow, ticket-bound checks; must focus on exploratory systems evaluation.",
    },
    {
      role: "Software Developer / Backend Engineer",
      verdict: "Desirable Match",
      alignment:
        "Code literacy, pull request diff comprehension, relational schema design, and transactional data flow expertise.",
      risk: "Must resist the impulse to immediately author production code; requires cultivating exploratory testing patience.",
    },
    {
      role: "Systems Architect / Platform Engineer",
      verdict: "Desirable Match",
      alignment:
        "Distributed microservice literacy, message brokers, network seams, and infrastructure dependencies.",
      risk: "Must remain engaged with end-user interaction workflows and visual presentation states.",
    },
    {
      role: "Traditional Manual QA Tester",
      verdict: "Surface-Level (Not a Match)",
      alignment:
        "Familiar with user story acceptance criteria and sprint ticket mechanics.",
      risk: "Trapped at the surface UI DOM layer; lacks database querying depth, API tracing skill, and codebase literacy.",
    },
    {
      role: "Agile Product Owner (PO)",
      verdict: "Surface-Level (Not a Match)",
      alignment:
        "Understands commercial business value, customer personas, and roadmap priority trade-offs.",
      risk: "Lacks technical architecture comprehension; cannot audit pull requests, parse logs, or verify database persistence.",
    },
    {
      role: "Scrum Master / Agile Delivery Lead",
      verdict: "Surface-Level (Not a Match)",
      alignment:
        "Focuses on agile ceremonies, sprint velocity metrics, and burndown delivery tracking.",
      risk: "Completely decoupled from runtime binaries, technical architectures, and hands-on system verification.",
    },
  ];

  const quickRefColumns = [
    {
      title: "Core Qualifications & Deliverables",
      colorClass: "blue-c",
      content: (
        <ul>
          <li>
            <strong>Minimum 5 Years Experience:</strong> Hands-on technical background in QA, SDET, or software development engineering teams.
          </li>
          <li>
            <strong>Whole-Product Architecture:</strong> Tracing component interactions, network boundaries, and database persistence.
          </li>
          <li>
            <strong>Live System Demonstrations:</strong> Conducting unscripted walkthroughs of running software across UI, API, and DB layers.
          </li>
          <li>
            <strong>Living Check Cases:</strong> Authoring declarative, Type-First contracts that define permanent system truth.
          </li>
          <li>
            <strong>Centralized Data Wikis:</strong> Documenting repeatable SQL seeds and enforcing strict Production Data Sanctity.
          </li>
        </ul>
      ),
    },
    {
      title: "Pragmatic AI Collaboration Guardrails",
      colorClass: "red-c",
      content: (
        <ul>
          <li>
            <strong>Never Trust AI Blindly:</strong> Language models predict strings based on documents; only working binaries hold runtime truth.
          </li>
          <li>
            <strong>Scaffold, Never Conclude:</strong> Use AI to draft steps, regex, and seed templates, never to sign off on product quality.
          </li>
          <li>
            <strong>Prevent the Zombie Pass:</strong> Verify that green UI toasts generated or scripted by AI match live backend state.
          </li>
          <li>
            <strong>Enforce Data Privacy:</strong> Sanitize all schemas, table names, and test payloads before sending data to external models.
          </li>
          <li>
            <strong>Mandatory Human Audit:</strong> Every AI-generated check case and SQL script must be executed against running software.
          </li>
        </ul>
      ),
    },
  ];

  const summaryQA = [
    {
      question:
        "What defines the professional standard of a qualified Product Owner in Test?",
      answer:
        "A Product Owner in Test operates as an autonomous custodian of product truth. Grounded in at least five years of engineering experience, the role evaluates the full 360° stack, authors living Check Cases, maintains clean test data wikis, leads live product demos, and uses AI as a drafting assistant while retaining sole human ownership over quality decisions.",
    },
    {
      question:
        "Why are technical roles like SDET and Software Developer natural pipelines for the POT role, while commercial Product Owners and manual testers are not?",
      answer:
        "The POT role requires daily investigation below the graphical user interface. SDETs and developers are comfortable inspecting code diffs, database transactions, network payloads, and error logs. Commercial Product Owners focus on business value rather than architectural execution, and traditional manual testers are often habituated to surface-level ticket verification without backend visibility.",
    },
    {
      question:
        "How does the POT balance AI acceleration with engineering skepticism?",
      answer:
        "AI is treated as a tireless junior assistant. It rapidly produces initial drafts of Check Cases, generates complex SQL joins, and formats synthetic test datasets. However, no AI output enters the permanent product record without being executed and audited against working software deployed at the Settled Threshold.",
    },
    {
      question:
        "Why is live demonstration prioritized over test management dashboards and status reports?",
      answer:
        "Dashboards and pass rates often mask critical system breakdowns behind green numbers. Executing running software live across the browser, API network tab, and database tables provides an unvarnished view of operational readiness, allowing leadership to make decisions based on empirical evidence rather than speculation.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-qualifications"
        label="🖨 Print Qualifications Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-qualifications">
        <Heading
          heading="Qualifications & Core Competencies: Cheat Sheet"
          headingLevel="h3"
          id="qualifications-cheatsheet-heading"
        />

        <Callout type="note" id="cheatsheet-header-overview">
          <strong>Practitioner Reference:</strong> A consolidated operational
          guide detailing the foundational qualifications, candidate archetypes,
          daily deliverables, and AI collaboration guardrails for the Product
          Owner in Test.
        </Callout>

        <Columns
          id="quick-glance-summary"
          heading="Core Qualifications & AI Operating Guardrails"
          headingLevel="h3"
          colorClass="lite-blue"
          columns={quickRefColumns}
        />

        <Table
          id="competency-deliverables-matrix"
          heading="Competency Domains, Daily Deliverables & AI Verification Matrix"
          headingLevel="h3"
          colorClass="lite-blue-r"
          headers={compHeaders}
          accessors={["domain", "standard", "aiUse", "humanAudit"]}
          rows={compRows}
        />

        <Table
          id="candidate-archetypes-matrix"
          heading="Candidate Archetype Evaluation: Technical Depth vs. Surface Roles"
          headingLevel="h3"
          colorClass="lite-blue"
          headers={candidateArchetypesHeaders}
          accessors={["role", "verdict", "alignment", "risk"]}
          rows={candidateArchetypesRows}
        />

        <Callout type="tip">
          <strong>The Core Mandate:</strong> Tools, models, and frameworks evolve,
          but running software remains the ultimate ground truth. A Product Owner
          in Test bridges technical architecture and product integrity through
          empirical, full-stack exploration.
        </Callout>

        <PrsnUttar
          id="prsn-qualifications-capstone"
          heading="Qualifications & Core Competencies"
          headingLevel="h3"
          qaPairs={summaryQA}
        />
      </article>
    </>
  );
}

export default memo(QualificationsCheatSheet);