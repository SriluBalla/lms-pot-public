import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function RecommendDelegate() {
  const contrastColumns = [
    {
      title: "The Administrative QA Lead Trap",
      colorClass: "rose",
      content: (
        <ul>
          <li>Spending entire days approving PTO, assigning tickets, and compiling status reports.</li>
          <li>Demanding 100% end-to-end UI automation for every single user story.</li>
          <li>Treating specialized testing (security, load) as personal administrative fiefdoms.</li>
          <li>Inspecting finished code at the end of the line like a factory supervisor.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Architectural Enablement",
      colorClass: "teal",
      content: (
        <ul>
          <li>Maintaining full ownership of product integrity while delegating execution tasks.</li>
          <li>Guiding the test automation pyramid: writing unit/integration checks where most effective.</li>
          <li>Recommending specialized testing (performance, security) to qualified experts.</li>
          <li>Reviewing code and schema changes with developers to ensure testability hooks exist.</li>
        </ul>
      ),
    },
  ];

  const delegationMatrixHeaders = [
    "Testing Domain",
    "POT Architectural Responsibility",
    "Execution Delegate",
    "Operational Hand-off Artifact",
  ];

  const delegationMatrixAccessors = ["domain", "responsibility", "delegate", "artifact"];

  const delegationMatrixRows = [
    {
      domain: "Unit & Component Logic",
      responsibility: "Identify untested boundary calculations and fragile algorithms",
      delegate: "Feature Developers / Core Engineers",
      artifact: "Check Case scenario specifying inputs, edge cases, and mathematical constraints",
    },
    {
      domain: "Automated Regression Checking",
      responsibility: "Define stable user journeys and atomic locators; avoid UI flakiness",
      delegate: "Quality Assistants (QAs) / SDETs",
      artifact: "Living Check Case blueprint and Playwright test architecture specification",
    },
    {
      domain: "Performance & Stress Testing",
      responsibility: "Identify high-traffic endpoints, database query bottlenecks, and SLAs",
      delegate: "DevOps / Infrastructure Specialists",
      artifact: "Volumetric model defining concurrent user loads, data sizes, and response ceilings",
    },
    {
      domain: "Security & Penetration Audits",
      responsibility: "Map role-based access control (RBAC) boundaries and unauthenticated routes",
      delegate: "Dedicated InfoSec / Penetration Testers",
      artifact: "Threat surface map highlighting authorization handshakes and sensitive data endpoints",
    },
  ];

  const qaPairs = [
    {
      question: "Why is the Product Owner in Test not considered a QA Manager when delegating tasks?",
      answer: "A QA Manager performs administrative human-resource management: approving vacation, assigning daily sprint tasks, conducting appraisals, and reporting vanity bug metrics. The POT delegates work architecturally identifying which testing discipline is needed and providing living Check Cases to Quality Assistants or SDETs without managing their employment.",
    },
    {
      question: "How does the POT prevent the creation of brittle, unmaintainable UI automation suites?",
      answer: "By applying the testing pyramid with engineering leadership. Instead of automating hundreds of slow, brittle browser steps via the UI, the POT recommends verifying mathematical logic and business rules at the unit and API contract level, reserving UI automation (via Playwright) for essential end-to-end customer workflows.",
    },
    {
      question: "Why should the POT write unit or integration tests directly if time permits?",
      answer: "A POT possesses code literacy and understands software architecture. When an integration seam or critical data calculation lacks verification, writing targeted unit or component checks directly proves the behavior instantly, eliminating repetitive manual verification and increasing overall engineering velocity.",
    },
    {
      question: "What is the Nexus delegation model when a software application is too large for one person?",
      answer: "Rather than creating a bureaucratic management hierarchy, the product is divided into sovereign modules. Each module is owned by a dedicated POT. The POTs establish a peer-to-peer working rhythm (the Nexus model) to align on shared API contracts, cross-module dependencies, and unified release dates.",
    },
  ];

  return (
    <>
      <Heading
        id="recommending-and-delegating"
        heading="Recommending and Delegating: Strategic Quality Enablement"
        headingLevel="h2"
      />

      <CourseContent
        id="recommending-delegating-context"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/product-responsibilities/Recommend.png"
        imagePosition="right"
        imageAlt="POT guiding the testing pyramid across unit, integration, and specialized security disciplines"
      >
        <p>
          When applications expand in size and complexity, one individual cannot execute every check or run every performance audit alone. Traditional organizations respond by creating layers of QA management, turning senior testers into spreadsheet administrators who spend their days assigning tasks rather than understanding software.
        </p>
        <p>
          The POT remains an active technical practitioner while delegating tasks strategically. By recommending custom test pyramid allocations, the POT ensures that repetitive checks are pushed down to unit and integration layers. When specialized disciplines like penetration testing or stress modeling are required, the POT provides clear architectural specifications to experts, maintaining ultimate ownership of the product's holistic integrity.
        </p>
      </CourseContent>

      <Columns
        id="delegating-comparison"
        heading="Operational Posture: Administrative Management vs. Technical Enablement"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="warning">
        <strong>The Quality Ownership Mandate:</strong> The POT may delegate the execution of test cases or specialized audits to Quality Assistants and SDETs, but the POT never delegates responsibility for understanding the product. The POT remains the definitive authority on how the product functions as a cohesive system.
      </Callout>

      <Table
        id="delegation-matrix-table"
        heading="Architectural Delegation & Recommendation Matrix"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={delegationMatrixHeaders}
        accessors={delegationMatrixAccessors}
        rows={delegationMatrixRows}
      />

      <PrsnUttar
        id="prsn-recommending-delegating"
        heading="Inquiries: Recommending and Delegating"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(RecommendDelegate);