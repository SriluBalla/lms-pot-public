import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function NotQAManager() {
  const comparisonColumns = [
    {
      title: "The QA Management Hierarchy",
      colorClass: "rose",
      content: (
        <ul>
          <li>Trapped in quota politics, ticket tallies, and fighting sprint deadlines against Dev and Product.</li>
          <li>Enforces top-down checking mandates regardless of whether they serve the running product or technical reality.</li>
          <li>Operates as an administrative personnel buffer consumed by timesheets, performance reviews, and resource fights.</li>
          <li>Treats testers as a team of resources to herd, monitor, and assign across sprint queues.</li>
        </ul>
      ),
    },
    {
      title: "The POT Peer Collaboration Model",
      colorClass: "teal",
      content: (
        <ul>
          <li>An autonomous practitioner equipped with the tools and freedom to illuminate true system reality.</li>
          <li>Recommends custom verification layers (unit, integration, performance) based purely on technical risk.</li>
          <li>Collaborates with other sovereign POTs as peers, sharing specialized expertise without administrative overhead.</li>
          <li>Delegates tasks architecturally without turning testing into a managerial bottleneck.</li>
        </ul>
      ),
    },
  ];

  const delegationTableHeaders = [
    "Operating Dimension",
    "QA Management Bureaucracy",
    "POT Architectural Collaboration",
  ];

  const delegationTableAccessors = ["dimension", "qa", "pot"];

  const delegationTableRows = [
    {
      dimension: "Operating Incentives",
      qa: "Meeting arbitrary ticket quotas, test-case completion targets, and burndown commitments.",
      pot: "Uncovering runtime truth and keeping living Check Cases synchronized with working software.",
    },
    {
      dimension: "Cross-Role Relationship",
      qa: "Adversarial friction: QA managers disputing ticket scope and bug severity with Dev and Product.",
      pot: "Unfiltered mirror: demonstrating observable UI, API, and database behavior to inform decisions.",
    },
    {
      dimension: "Scaling Larger Systems",
      qa: "Adding layers of test leads, assigning queues, and micromanaging execution schedules.",
      pot: "Recommending targeted check layers and collaborating peer-to-peer with sovereign module POTs.",
    },
    {
      dimension: "Handling Specialized Checks",
      qa: "Carving out managerial fiefdoms for separate load, security, and manual test squads.",
      pot: "Architectural triage: defining data contracts and telemetry needs, then handing execution to specialists.",
    },
    {
      dimension: "Working Relationship with Testers",
      qa: "Herding resources, tracking timesheets, and running performance reviews.",
      pot: "Peer-to-peer partnership: collaborating with fellow experts who own their own product slices.",
    },
  ];

  const qaPairs = [
    {
      question:
        "Why has the traditional QA department structure become an adversarial bottleneck?",
      answer:
        "Traditional QA setups impose rigid quotas, mandatory sign-off gates, and vanity metrics that do not reflect working software. The QA manager is forced into constant conflict with Product and Development over bug severity, sprint velocity, and schedule delays. This turns quality into an administrative battlefield instead of an engineering discipline.",
    },
    {
      question:
        "If a POT is still a tester, how is the role different from an embedded QA lead?",
      answer:
        "The POT remains a hands-on technical practitioner, but operates with structural freedom. The POT does not report to sprint burndowns, take orders from a delivery quota, or referee ticket disputes. The focus is exclusively on uncovering how the integrated software actually runs across UI, network payloads, and database records, showing Product and Engineering what has never been visible on Jira cards.",
    },
    {
      question:
        "How does a POT handle testing when a system grows too large for one person?",
      answer:
        "The POT identifies where additional verification belongs recommending that developers strengthen unit checks, advising SDETs on API integration boundaries, or requesting dedicated performance runs. When additional POTs step in, they are not managed as subordinates; each POT takes full, sovereign ownership of their assigned functional module.",
    },
    {
      question:
        "Why is delegating specialized tests (such as security or load runs) not considered QA management?",
      answer:
        "Delegation in the POT model is an architectural triage skill, not personnel administration. A lead software engineer delegates database migration scripts without becoming an HR manager. Similarly, a POT defines volumetric models and threat boundaries, routes execution to domain specialists, and stays focused on product integrity.",
    },
    {
      question:
        "What does it mean that other POTs are treated as peers rather than 'cats for herding'?",
      answer:
        "In enterprise ecosystems, products are divided into sovereign subsystems (such as Billing, Search, or Authentication). Each area is stewarded by its own POT. When POTs collaborate, they align on shared API schemas, integration points, and release cadence as equals. Nobody assigns daily work or acts as an administrative supervisor.",
    },
  ];

  return (
    <>
      <Heading
        id="not-a-qa-manager"
        heading="Not a QA Manager"
        headingLevel="h2"
      />

      <CourseContent
        id="qa-manager-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/not-pot/NotQAManager.png"
        imagePosition="right"
        imageAlt="Technical delegation and peer collaboration NOT administrative management"
      >
        <p>
          Working inside a conventional QA hierarchy comes with heavy shackles.
          Testers are forced to meet arbitrary execution numbers, check mandatory
          ticket quotas, and comply with legacy templates regardless of whether
          those activities protect the product or support the technical team.
        </p>
        <p>
          In those structures, the QA manager is locked in constant friction arguing
          with development leads over defect severity and battling product managers
          over sprint deadlines. That dynamic turns software quality into a political
          negotiation where everyone defends their metrics and no one looks at the
          running system.
        </p>
        <p>
          A Product Owner in Test remains a hands-on tester, but operates with the
          autonomy and diagnostic tools required to help the team effectively.
          Instead of policing Jira workflows, the POT unveils the runtime product
          across UI, network payloads, and database transactions in ways the product
          team has rarely seen.
        </p>
      </CourseContent>

      <CourseContent
        id="delegation-and-peers"
        heading="Technical Enablement vs. Herding Resources"
        headingLevel="h3"
        colorClass="blue"
      >
        <p>
          When an enterprise product expands in scope, a single practitioner cannot
          run every check manually or trace every data path alone. The POT responds
          not by building an administrative empire, but by recommending architectural
          checks where they deliver the highest value: advising developers on unit-level
          boundary logic, guiding API integration tests, or scoping performance and
          security audits.
        </p>
        <p>
          When additional POTs join to support large enterprise platforms, they are
          not treated as junior resources to herd and assign across sprint tickets.
          Each POT operates as an autonomous peer who takes direct ownership of a
          sovereign product module. They collaborate through shared schemas, integration
          points, and unified standards bringing their own expertise to unveil system
          truth without administrative bureaucracy.
        </p>
      </CourseContent>

      <Columns
        id="manager-vs-peer-columns"
        heading="Operational Models: Hierarchy vs. Peer Collaboration"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={comparisonColumns}
      />

      <Table
        id="delegation-breakdown-table"
        heading="Structural Differences: Management vs. Technical Enablement"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={delegationTableHeaders}
        accessors={delegationTableAccessors}
        rows={delegationTableRows}
      />

      <Callout type="warning">
        <strong>The Practitioner Standard:</strong> The Product Owner in Test is a
        hands-on technical evaluator, not an administrative manager. Recommending
        checks and delegating specialized tasks ensures full-stack coverage without
        turning the role into a managerial bottleneck.
      </Callout>

      <PrsnUttar
        id="prsn-not-qa-manager"
        heading="Technical Delegation, Autonomy & Peer Collaboration"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NotQAManager);