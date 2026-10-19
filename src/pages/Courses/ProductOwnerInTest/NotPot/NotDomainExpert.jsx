import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function NotDomainExpert() {
  const comparisonColumns = [
    {
      title: "Domain Specialist / Business SME",
      colorClass: "blue-c",
      content:
        "Deeply versed in industry-specific lore: statutory tax nuances, clinical trial workflows, specialized maritime shipping tariffs, or legal compliance mandates. Focuses on what business logic the product is supposed to model.",
    },
    {
      title: "Product Owner in Test (POT)",
      colorClass: "green-c",
      content:
        "Master of software mechanics, data flow contracts, and runtime systems integrity. Focuses on how the application functions against known requirements, the chosen tech stack, and sound engineering standards.",
    },
  ];

  const technicalEvaluationTableHeaders = [
    "Evaluation Dimension",
    "Domain SME Focus (Business Purpose)",
    "POT Architectural Focus (Software Reality)",
  ];

  const technicalEvaluationTableAccessors = ["dimension", "sme", "pot"];

  const technicalEvaluationTableRows = [
    {
      dimension: "Known Requirements",
      sme: "Validates statutory regulatory compliance, market terminology, and business edge rules.",
      pot: "Tests deterministic boundaries, session state lifecycles, and input/output error trapping.",
    },
    {
      dimension: "Underlying Tech Stack",
      sme: "Unfamiliar with language constructs, memory limits, or asynchronous concurrency.",
      pot: "Audits gateway timeouts, Redis cache invalidation, connection pools, and container resource limits.",
    },
    {
      dimension: "Engineering Standards",
      sme: "Assumes passing UI buttons confirm that calculations are safe and accurate.",
      pot: "Verifies relational schema normalization, foreign-key constraints, API idempotency, and SQL rollbacks.",
    },
    {
      dimension: "Discovery of Flaws",
      sme: "Notes whether a commercial feature fulfills an industry-specific user workflow.",
      pot: "Unveils payload contract drift, unhandled 500 status codes, and silent database mutations.",
    },
  ];

  const qaPairs = [
    {
      question:
        "Why is it stated that the POT's primary focus is on known requirements, the tech stack, and engineering standards rather than pure domain expertise?",
      answer:
        "Software breaks at technical seams, not in conceptual business intent. A healthcare application and a banking platform must both persist data cleanly, maintain transaction atomicity, enforce role-based access, and handle service timeouts. The POT focuses on structural software mechanics and technical durability; domain-specific business lore is supplied as an input by Product Owners and domain experts.",
    },
    {
      question:
        "Why must the POT maintain a hands-off approach while the Product and Tech teams shape a feature into existence?",
      answer:
        "Software creation is an iterative, evolving craft. Decisions shift as engineers write code, discover technical trade-offs, and collaborate with Product Managers. Micro-monitoring or policing every pull request and mid-sprint commit is impractical, creates friction, and wastes energy evaluating temporary code churn. Giving both teams space allows them to do what they do best until the software crosses the Settled Threshold.",
    },
    {
      question:
        "What happens when a feature that looked great on paper turns out awkward, fragile, or unusable once built?",
      answer:
        "That emergence is a natural reality of software development. The POT never justifies or assures that an awkward feature is acceptable just to meet a deadline. Instead, the POT uncovers the runtime truth and holds up an objective mirror demonstrating the exact user friction, network payloads, and database states so the product team can make an informed pivot before the build reaches Production.",
    },
    {
      question:
        "How can a POT effectively test complex systems like clinical trials or actuarial ledgers without holding degrees in medicine or finance?",
      answer:
        "By evaluating software against known requirements, data contracts, and technical specifications. When domain-specific test vectors or regulated calculations are needed, the POT partners with the business Product Owner or SME for authoritative input recipes, then verifies how the runtime stack processes, transforms, and stores those inputs.",
    },
    {
      question:
        "Why should the POT avoid taking over the Product Owner's authority when observing bad feature UX during exploration?",
      answer:
        "Usurping the Product Owner's mandate compromises the POT's role as an objective systems custodian. The business PO owns commercial roadmap tradeoffs, user priorities, and feature viability. The POT's strength lies in illuminating empirical software behavior with unvarnished evidence, leaving the strategic decision with the team.",
    },
    {
      question:
        "How does holding up an objective mirror protect the team from catastrophic production failures?",
      answer:
        "Paper requirements reflect ideal human wishes, while running binaries expose empirical reality. By revealing exactly how the software behaves across UI, API, and database layers at the Settled Threshold, the POT ensures that leadership and engineering see the real software, including its flaws and limitations long before live customer data is exposed.",
    },
  ];

  return (
    <>
      <Heading
        id="not-a-domain-expert"
        heading="Not a Domain Expert"
        headingLevel="h2"
      />

      <CourseContent
        id="domain-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/not-pot/NotDomainExpert.png"
        imagePosition="right"
        imageAlt="Focusing on software behavior and system integrity over specialized domain lore"
      >
        <p>
          A common organizational mistake is demanding that a software tester possess ten years of specialized domain lore in healthcare, banking, or logistics before touching an application.
        </p>
        <p>
          A Product Owner in Test does not need to be a certified accountant, clinician, or maritime broker. The primary focus is on how software functions against known requirements, the underlying tech stack, and sound engineering standards. Software mechanics remain consistent across industries: a database truncation, a dropped session token, a race condition, or an unhandled null payload behaves identically in an insurance claims platform as it does in an e-commerce checkout.
        </p>
        <p>
          The POT does not take over the Product Owner's commercial role or the engineering team's design responsibilities. The strength of the role lies in allowing both disciplines to work independently and collaboratively to shape a feature into existence.
        </p>
      </CourseContent>

      <CourseContent
        id="hands-off-unveiling"
        heading="The Hands-Off Stance & The Empirical Mirror"
        headingLevel="h3"
        colorClass="blue"
      >
        <p>
          Software development is an ever-evolving craft. Decisions about a feature evolve naturally throughout conception and development as engineers discover hidden complexities and product teams learn what is technically feasible. The product team must have the freedom to make empirical decisions based on what emerges during construction.
        </p>
        <p>
          The POT practices a disciplined, hands-off approach during early development. Policing or monitoring every mid-sprint commit, ticket status, or design tweak is neither practical nor productive. It burns energy evaluating temporary code churn that will mutate before release.
        </p>
        <p>
          Once working software settles in deployed lower environments, the POT steps in to unveil system truth. Frequently, something that looked great on paper looks clumsy, contradictory, or structurally flawed once assembled into running software. The POT never justifies, rationalizes, or assures that a compromised feature is acceptable. The sole mandate is to uncover system behavior and hold up an objective mirror across the 360° stack allowing the delivery and product teams to make their own informed decisions before the build reaches Production.
        </p>
      </CourseContent>

      <Columns
        id="domain-columns"
        heading="Separation of Concerns: Domain Lore vs. Technical Truth"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={comparisonColumns}
      />

      <Table
        id="technical-evaluation-matrix"
        heading="Evaluation Boundaries: SME Business Focus vs. POT System Exploration"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={technicalEvaluationTableHeaders}
        accessors={technicalEvaluationTableAccessors}
        rows={technicalEvaluationTableRows}
      />

      <Callout type="tip">
        <strong>The Technical Standard:</strong> Domain experts supply the business intent and specialized inputs; the Product Owner in Test investigates how the software behaves against known requirements, the tech stack, and engineering standards. Exploration is hands-off during creation, followed by an unvarnished unveiling of system reality before code touches production.
      </Callout>

      <PrsnUttar
        id="prsn-not-domain"
        heading="Not Domain Expert"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NotDomainExpert);