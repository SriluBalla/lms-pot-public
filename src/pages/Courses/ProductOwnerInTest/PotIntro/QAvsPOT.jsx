import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function QAvsPOT() {
  const ticketTrapColumns = [
    {
      title: "Traditional QA: The Ticket Bubble",
      colorClass: "rose-c",
      content: (
        <ul>
          <li><strong>The Ticket Keyhole:</strong> Confined to individual Jira cards; verifying isolated Acceptance Criteria while remaining blind to cross-service integrations.</li>
          <li><strong>Velocity Pressure:</strong> Rewarded for closing cards quickly; discouraged from exploring unstated edge cases that threaten sprint commitments.</li>
          <li><strong>The Scapegoat Trap:</strong> Positioned as the ceremonial gatekeeper. Invisible during smooth deployments, but singled out the moment an unstated production failure strikes.</li>
        </ul>
      ),
    },
    {
      title: "Product Owner in Test: Product Custody",
      colorClass: "teal-c",
      content: (
        <ul>
          <li><strong>Whole-Product Custody:</strong> Evaluates the software as a complete, living system rather than a fragmented backlog of sprint cards.</li>
          <li><strong>Testing 360° Freedom:</strong> Explores running software binaries across frontend interactions, network contracts, and persistent database schemas.</li>
          <li><strong>The Advisory Model:</strong> Holds zero veto power. Unveils runtime truth with clear evidence so leadership makes informed business decisions.</li>
        </ul>
      ),
    },
  ];

  const comparisonTableHeaders = [
    "Operational Dimension",
    "Traditional Quality Assurance (QA)",
    "Product Owner in Test (POT)",
  ];

  const comparisonTableAccessors = ["dimension", "qa", "pot"];

  const comparisonTableRows = [
    {
      dimension: "Day-to-Day Unit of Work",
      qa: "The two-week sprint ticket and written Acceptance Criteria.",
      pot: "The complete, running product asset and system architecture.",
    },
    {
      dimension: "Operational Mandate",
      qa: "Confirming that code literally matches what someone wrote on a card.",
      pot: "Testing 360° to discover how software actually executes under real conditions.",
    },
    {
      dimension: "Investigation Depth",
      qa: "Primarily UI-bound; vulnerable to Blind Passes where the screen looks fine.",
      pot: "Full-stack: inspecting client interfaces, API payloads, and database tables.",
    },
    {
      dimension: "Organizational Placement",
      qa: "Embedded inside a development pod; subordinate to sprint burndown quotas.",
      pot: "Autonomous; aligned directly with Product at a ratio of One POT per Product.",
    },
    {
      dimension: "Primary Deliverable",
      qa: "Disposable test passes, checkbox compliance, and defect tallies.",
      pot: "Living Check Cases, verified test data wikis, and live system demos.",
    },
    {
      dimension: "Role in Deployment",
      qa: "End-of-line gatekeeper holding release sign-offs; acts as delivery scapegoat.",
      pot: "Advises with empirical evidence; the team collectively owns the release call.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is traditional QA structurally blocked from conducting Testing 360°?",
      answer: "Traditional QA is anchored to the sprint ticket. When evaluating a card with three acceptance criteria, looking deeper into database locks, asynchronous queues, or adjacent service impacts is discouraged because it slows sprint velocity. Living inside the ticket forces practitioners to check boxes instead of exploring the product.",
    },
    {
      question: "What is a 'Blind Pass' and how does the ticket model create it?",
      answer: "A Blind Pass occurs when the user interface shows a green confirmation banner, yet the underlying system silently fails. On a sprint ticket, verifying that the success banner appears marks the card as passed. A full-stack inspection reveals that the API returned a masked error or the database quietly dropped the record.",
    },
    {
      question: "If a POT does not sign off on releases, what prevents broken code from shipping?",
      answer: "The POT demonstrates observable reality across the UI, API, and database in live sessions. If leadership decides to deploy software that harbors known defects or data issues, the business owns that commercial decision with full awareness. Removing the tester as a sign-off barrier eliminates the scapegoat dynamic and forces delivery teams to build quality at the source.",
    },
    {
      question: "Why must there be exactly One POT per Product?",
      answer: "A single dedicated custodian ensures consistent architectural understanding, avoids conflicting check cases, and maintains clear accountability for product truth. Spreading one practitioner across multiple systems creates severe blind spots, while assigning multiple owners leads to fragmented documentation.",
    },
    {
      question: "How does a POT handle pressure from developers to just test what is on the Jira card?",
      answer: "The POT does not work for the sprint ticket; the POT works for the product. While developers verify their immediate code branch against the ticket criteria, the POT audits how that integrated change behaves against existing database schemas, external services, and established Check Cases.",
    },
    {
      question: "What happens to the existing QA team when an organization introduces a POT?",
      answer: "The POT does not replace the entire engineering team. The POT serves as the lead custodian of software integrity and living Check Cases. Existing testers or Quality Assistants often execute targeted regression suites, specialized checks, or work alongside developers on story-level checks, while guided by the POT's product blueprint.",
    },
    {
      question: "Why is a live product demonstration superior to an automated test execution report?",
      answer: "Automated execution reports only show green checkmarks for pre-scripted assertions. They remain completely blind to UI overlap, awkward workflows, performance lag, and unhandled data omissions. A live walkthrough across the UI, DevTools payloads, and database records proves actual system health in real time.",
    },
  ];

  return (
    <>
      <Heading
        id="qa-vs-pot-heading"
        heading="Quality Assurance vs. Product Owner in Test"
        headingLevel="h2"
      />

      <CourseContent
        id="qa-vs-pot-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/why/HappyPots_Blue.png"
        imagePosition="right"
        imageAlt="Traditional QA ticket verification contrasted with whole-product custody"
      >
        <p>
          In typical engineering organizations, Quality Assurance has been reduced to an isolated ticket-checking chore. Testers sit inside two-week sprint pods, wait for builds to cross the fence, verify narrow Acceptance Criteria, and log cosmetic bugs to hit sprint metrics.
        </p>
        <p>
          The core problem: <strong>no one is looking at the product as a whole</strong>.
        </p>
        <p>
          When quality is confined to individual user stories, testing becomes superficial. Meeting every Acceptance Criterion on a ticket proves that a developer coded the sentence on the card. It provides zero insight into whether database transactions persist cleanly, whether microservice contracts hold, or whether user workflows make sense.
        </p>
        <p>
          The <strong>Product Owner in Test (POT)</strong> discards the ticket keyhole. Operating independently of delivery quotas, the POT takes ownership of software reality. The POT explores running code across the entire architecture, codifies observable truth into living Check Cases, and demonstrates unvarnished facts so the delivery team makes informed release decisions.
        </p>
      </CourseContent>

      <Columns
        id="ticket-trap-columns"
        heading="The Ticket Keyhole vs. Whole-Product Custody"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={ticketTrapColumns}
      />

      <Table
        id="qa-vs-pot-table"
        heading="Traditional QA vs. Product Owner in Test"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={comparisonTableHeaders}
        accessors={comparisonTableAccessors}
        rows={comparisonTableRows}
      />

      <CourseContent
        id="unveiling-truth-narrative"
        heading="The Advisory Model"
        headingLevel="h3"
        colorClass="blue"
      >
        <p>
          Traditional QA is routinely placed in the role of release gatekeeper. This creates an adversarial bottleneck: delivery teams push code to meet deadlines, and testers are pressured to rubber-stamp tickets. When an escaped defect hits production, the tester becomes the convenient scapegoat.
        </p>
        <p>
          The POT framework replaces gatekeeping with an <strong>Advisory Model</strong>. The POT holds zero veto power and never signs off on releases. Instead, the POT conducts live demonstrations across the UI, network payloads, and database records.
        </p>
        <p>
          If leadership chooses to deploy an unpolished feature or accept known technical risks, that choice belongs entirely to business and engineering decision-makers. The POT unveils system reality; the team collectively owns the decision.
        </p>
      </CourseContent>

      <Callout type="warning">
        <strong>The Autonomy Principle:</strong> Exactly <strong>One POT per Product</strong>. Operating outside sprint velocity pressures allows software evaluations to remain objective, empirical, and focused on whole-product integrity.
      </Callout>

      <PrsnUttar
        id="prsn-qa-vs-pot"
        heading="QA vs. Product Owner in Test"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(QAvsPOT);