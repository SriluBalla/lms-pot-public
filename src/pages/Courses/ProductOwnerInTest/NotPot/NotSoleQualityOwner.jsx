import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function NotSoleQualityOwner() {
  const qualityDimensions = [
    {
      title: "UI & Presentation Layer",
      colorClass: "blue",
      content:
        "Visual alignment, accessibility tags, layout responsiveness, and localized content. While immediately visible, the user interface represents only the outer surface of software health.",
    },
    {
      title: "Code Quality & Hygiene",
      colorClass: "green-c",
      content:
        "Disciplined modularity, automated unit checks, adherence to coding standards, and continuous refactoring. Flawed code logic cannot be remediated by testing after development finishes.",
    },
    {
      title: "Architecture & Data Integrity",
      colorClass: "lite-blue",
      content:
        "Database constraints, schema normalization, ACID transaction boundaries, and resilient API contracts. System stability is decided here long before code hits an environment.",
    },
    {
      title: "Deployment & Infrastructure",
      colorClass: "orange-c",
      content:
        "Deterministic CI/CD build scripts, sanitization pipelines, cloud resource provisioning, and staging parity. Infrastructure resilience dictates runtime uptime and operational reliability.",
    },
  ];

  const lifecycleTableHeaders = [
    "Phase",
    "Active Contributors",
    "Core Quality Responsibility",
    "Role Lifecycle Transition",
  ];

  const lifecycleTableAccessors = [
    "phase",
    "contributors",
    "responsibility",
    "transition",
  ];

  const lifecycleTableRows = [
    {
      phase: "1. Inception & Product Discovery (PDLC)",
      contributors: "Product Managers, Domain SMEs, Business Stakeholders.",
      responsibility: "Validating market viability, problem definition, and initial scope constraints.",
      transition: "Hands over verified problem statement and functional intent to architecture.",
    },
    {
      phase: "2. Architectural Blueprinting & Design (SDLC)",
      contributors: "System Architects, Principal Engineers, Database Admins.",
      responsibility: "Designing data models, service boundaries, authentication patterns, and failure modes.",
      transition: "Defines contracts and data schemas before feature implementation begins.",
    },
    {
      phase: "3. Construction & Implementation (SDLC)",
      contributors: "Software Engineers, Quality Assistants.",
      responsibility: "Writing resilient logic, in-sprint unit checks, code reviews, and API implementations.",
      transition: "Merges tested branches into integrated builds at the Settled Threshold.",
    },
    {
      phase: "4. Deployment & Infrastructure (SDLC)",
      contributors: "DevOps, SREs, Infrastructure Engineers.",
      responsibility: "Build automation, container security, schema migrations, and environment provisioning.",
      transition: "Stabilizes running environments for full-stack exploration.",
    },
    {
      phase: "5. Exploration & Custodianship (PDLC/SDLC)",
      contributors: "Product Owner in Test (POT).",
      responsibility: "Full-stack system exploration across UI, API, and DB to build living Check Cases.",
      transition: "Reflects software truth back to engineering and business leads.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is it an error to hold a single role accountable for the final product's quality?",
      answer:
        "A software product is the composite result of business decisions, system architecture, database hygiene, code readability, deployment automation, and testing. Because each discipline's active contribution begins and concludes at different points in the SDLC and PDLC, quality is an emergent property of the entire system. Blaming or crediting one role ignores the reality of how software is engineered.",
    },
    {
      question: "What is meant by the assertion that quality is not UI-deep?",
      answer:
        "A web page or mobile screen can render clean layouts and display positive alerts while silently failing at the seams. True quality resides beneath the presentation layer: in maintainable source code, proper database isolation levels, idempotent API contracts, predictable deployment pipelines, and consistent cross-feature interaction rules.",
    },
    {
      question: "If quality is a whole-team obligation, what specific guarantee does the POT provide?",
      answer:
        "The POT guarantees transparent, empirical truth. Rather than operating as a manufacturing-style quality inspector who stamps approvals, the POT explores the running application end-to-end, authors durable Check Cases, and demonstrates unvarnished system behavior so the entire team acts on facts.",
    },
    {
      question: "How does the traditional QA role become an organizational scapegoat?",
      answer:
        "When leadership treats testing as a final inspection gate, delivery teams push unverified, rushed code down the line under sprint deadline pressures. If the release proceeds smoothly, development and product management claim success; if an unpredicted defect emerges in production, the tester is singled out for failing to catch it.",
    },
    {
      question: "How does acknowledging the transition points of roles improve team health?",
      answer:
        "Recognizing when each role's primary responsibility activates and concludes prevents late-stage dumping. Product owners focus on scope definition, architects establish robust data boundaries, developers maintain code hygiene and unit checks, DevOps secures release pipelines, and the POT explores system integrity. Accountability and credit remain shared across the entire life cycle.",
    },
    {
      question: "Can an application have high-quality test coverage while still suffering from poor product quality?",
      answer:
        "Yes. If underlying architecture is brittle, database tables lack foreign keys, or deployment scripts fail intermittently, hundreds of passing UI or unit checks will not prevent system outages or data corruption. Testing documents state; engineering discipline creates stability.",
    },
  ];

  return (
    <>
      <Heading
        id="not-sole-quality-owner"
        heading="Not Responsible for Overall Quality"
        headingLevel="h2"
      />

      <CourseContent
        id="quality-owner-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/not-pot/NotSolo.png"
        imagePosition="right"
        imageAlt="Quality is a collective engineering and lifecycle outcome"
      >
        <p>
          Software is not a physical commodity inspected at the end of an assembly
          conveyor. It is an evolving digital system where product conception,
          architectural design, code implementation, infrastructure configuration, and
          testing converge.
        </p>
        <p>
          Quality is far deeper than the visual interface. It is embedded in clean
          code architecture, database transaction boundaries, standardized feature
          behaviors, repeatable CI/CD deployment scripts, and dependable runtime
          environments. No single role can guarantee or own these diverse
          operational dimensions.
        </p>
        <p>
          Every role on a team carries importance, with active responsibilities that
          begin, peak, and transition across distinct phases of the SDLC and PDLC.
          Holding a tester or POT solely accountable for the end product creates an
          adversarial scapegoat dynamic. When a product succeeds, the whole team
          earned it; when an architectural defect surfaces, the whole team owns the
          remediation.
        </p>
      </CourseContent>

      <Columns
        id="quality-dimensions-grid"
        heading="The Dimensions of Software Quality"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={qualityDimensions}
      />

      <Table
        id="lifecycle-responsibility-table"
        heading="Lifecycle Contributions Across SDLC & PDLC"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={lifecycleTableHeaders}
        accessors={lifecycleTableAccessors}
        rows={lifecycleTableRows}
      />

      <Callout type="warning">
        <strong>The Systemic Truth:</strong> Quality cannot be inspected into software
        after construction finishes. Product managers establish viable scope, developers
        build robust code, architects secure data schemas, and operations maintain
        deployment pipelines. The Product Owner in Test illuminates actual runtime
        behavior across the full stack, but overall quality remains a shared team
        discipline.
      </Callout>

      <PrsnUttar
        id="prsn-not-quality-owner"
        heading="Shared Accountability & Deep Quality"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NotSoleQualityOwner);