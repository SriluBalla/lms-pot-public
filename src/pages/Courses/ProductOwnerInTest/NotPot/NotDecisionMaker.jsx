import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function NotDecisionMaker() {
  const comparisonColumns = [
    {
      title: "Product & Engineering Leadership",
      colorClass: "blue-c",
      content:
        "Owns commercial vision, roadmap tradeoffs, and architectural design. Navigates fluid business constraints and decides which features are built, iterated, or retired.",
    },
    {
      title: "Product Owner in Test (POT)",
      colorClass: "green-c",
      content:
        "Operates hands-off during feature construction, then acts as an empirical mirror. Uncovers runtime behavior against known requirements, tech stack, and engineering standards without approving or vetoing scope.",
    },
  ];

  const decisionTableHeaders = [
    "Lifecycle Dimension",
    "Product Management & Engineering",
    "Product Owner in Test (POT)",
  ];

  const decisionTableAccessors = ["dimension", "team", "pot"];

  const decisionTableRows = [
    {
      dimension: "Feature Conception",
      team: "Identifies customer needs, writes user stories, and iterates on fluid scope.",
      pot: "Hands-off; allows teams space to explore trade-offs without procedural policing.",
    },
    {
      dimension: "Active Construction",
      team: "Builds application logic, updates pull requests, and adjusts designs as software evolves.",
      pot: "Refrains from micro-monitoring in-flight code; awaits the Settled Threshold.",
    },
    {
      dimension: "Runtime Discovery",
      team: "Reviews empirical results to evaluate whether the built capability meets business intent.",
      pot: "Unveils software reality across UI, API, and DB layers; holds up an objective mirror.",
    },
    {
      dimension: "Scope & Pivot Decisions",
      team: "Decides whether to redesign an awkward UX flow, accept technical compromises, or ship.",
      pot: "Provides objective diagnostic findings; never signs off or justifies poor implementations.",
    },
  ];

  const qaPairs = [
    {
      question:
        "Why must a POT avoid making the final decision on whether a feature is ready for customers?",
      answer:
        "Decisions regarding commercial scope, market timing, and customer trade-offs belong to the business Product Owner and engineering leaders. The POT does not know every commercial pressure or business priority. Stepping into the decision-maker role compromises impartiality and drags the evaluator into roadmap politics.",
    },
    {
      question:
        "Why shouldn't the POT police or monitor every commit, ticket comment, and code churn during active development?",
      answer:
        "Continuous policing during development is impractical and creates friction. Software creation is iterative; specifications shift as engineers write logic and product designers evaluate working prototypes. The POT maintains a hands-off approach during mid-sprint churn, stepping in only when integrated software settles in lower environments.",
    },
    {
      question:
        "What happens when a feature that looked brilliant in wireframes turns out clumsy or broken in working software?",
      answer:
        "That emergence is a natural part of software evolution. The POT never justifies or sugarcoats an awkward implementation to appease a deadline. The POT simply demonstrates the runtime truth the friction, the confusing states, the database payloads so the product team can decide whether to refine it or pivot.",
    },
    {
      question:
        "If a POT does not validate ticket requirements, what does the POT evaluate software against?",
      answer:
        "The POT evaluates runtime behavior against known requirements, the chosen tech stack, and established engineering standards. This includes verifying whether the database preserves relational constraints, API endpoints conform to contract payloads, error boundaries handle failures gracefully, and user journeys remain coherent.",
    },
    {
      question:
        "Can a POT recommend that a feature design be altered or removed entirely?",
      answer:
        "Yes, as an objective technical advisor. When empirical exploration reveals dead-end states, performance bottlenecks, or security hazards, the POT highlights the risk and documents how the system could work better. The authority to change scope remains entirely with the business Product Owner.",
    },
    {
      question:
        "How does leaving decisions to the delivery team protect the POT from historical QA scapegoating?",
      answer:
        "Legacy QA was trapped because testers were forced to sign off on product decisions they had no authority to control. When a POT illuminates the facts without issuing sign-offs, the responsibility for shipping half-baked or flawed software remains with the leaders who decided to deploy it.",
    },
  ];

  return (
    <>
      <Heading
        id="not-product-decision-maker"
        heading="Not the Product Decision Maker"
        headingLevel="h2"
      />

      <CourseContent
        id="decision-maker-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/not-pot/NotDecisionMaker.png"
        imagePosition="right"
        imageAlt="The POT provides objective system facts; Product Owner drives business decisions; Tech lead owne code quality"
      >
        <p>
          Software development is an evolving craft. Ideas that look brilliant in design
          mockups or acceptance criteria documents often reveal awkward friction, data anomalies,
          or performance bottlenecks once assembled into running code.
        </p>
        <p>
          The primary focus of the Product Owner in Test is not taking over product management or
          steering engineering. The primary focus is uncovering and demonstrating how software
          functions against known requirements, the tech stack, and sound engineering standards.
        </p>
        <p>
          A POT practices a hands-off stance during active development. Policing every line of
          in-flight code or attending endless grooming debates wastes bandwidth and disrupts creative
          problem-solving. Once software settles in deployed lower environments, the POT
          holds up an objective mirror to the running build.
        </p>
        <p>
          The POT never justifies an awkward flow, stamps ceremonial approvals, or promises that a
          flawed feature is acceptable. The POT unveils system truth, providing product and
          engineering teams the clarity they need to make empirical, informed decisions.
        </p>
      </CourseContent>

      <Columns
        id="decision-boundary-columns"
        heading="Separation of Concerns"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={comparisonColumns}
      />

      <Table
        id="decision-matrix-table"
        heading="Lifecycle Alignment"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={decisionTableHeaders}
        accessors={decisionTableAccessors}
        rows={decisionTableRows}
      />

      <Callout type="warning">
        <strong>The Autonomy Standard:</strong> Product teams must retain the freedom to evolve
        features based on what emerges during development. The POT never signs off on feature
        viability or dictates scope. The POT reveals observable software behavior across UI,
        API, and database layers so leaders decide with open eyes.
      </Callout>

      <PrsnUttar
        id="prsn-not-decision-maker"
        heading="Product Decisions & The Empirical Mirror"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NotDecisionMaker);