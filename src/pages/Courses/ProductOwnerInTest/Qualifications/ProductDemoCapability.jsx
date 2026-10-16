import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function ProductDemoCapability() {
  const qaPairs = [
    {
      question:
        "Why must the POT be prepared to run a live demonstration on short notice instead of sharing test metrics?",
      answer:
        "Test pass rates and percentage dashboards often mask critical architectural failures behind green numbers. A live execution of running software exposes true latency, layout stability, API error codes, and database persistence. Running unscripted walkthroughs provides engineering and business leadership with an unvarnished view of operational readiness.",
    },
    {
      question:
        "How does documenting 'how it could work' differ from logging traditional bug tickets?",
      answer:
        "Traditional bug logging frequently deteriorates into adversarial debates over acceptance criteria wording. In contrast, documenting an issue as a structural opportunity pairs an observable contradiction with full technical diagnostics: network payloads, database states, and affected dependencies. This reframes the finding from an accusation into an actionable insight for product hardening.",
    },
    {
      question:
        "Why is proactive test data preparation treated as an essential prerequisite for regression checking?",
      answer:
        "Test workflows fail prematurely when expected account states, relational foreign keys, or inventory balances are missing. Staging clean, representative data records ahead of time eliminates artificial delays, keeps execution deterministic, and ensures verification tests actual application logic rather than broken preconditions.",
    },
    {
      question:
        "When should the POT escalate data availability or access constraints?",
      answer:
        "Escalation is mandatory when lower environments lack necessary service mocks, read permissions to database tables, or sanitized datasets required to stage critical paths. Without direct access to persistent data or dependent services, comprehensive regression is blocked and product truth cannot be verified.",
    },
    {
      question:
        "What is the primary difference between a sprint card demo and a POT Product Demo?",
      answer:
        "A sprint demo is usually a happy-path walkthrough conducted on an isolated branch to mark a ticket as done. A POT Product Demo operates on integrated, deployed builds at the Settled Threshold, demonstrating end-to-end workflows across multiple features while inspecting underlying network traffic and database tables.",
    },
  ];

  return (
    <>
      <Heading
        id="demonstrating-expertise"
        heading="Demonstrating Product Expertise"
        headingLevel="h2"
      />

      <CourseContent
        id="ownership-and-truth"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/qualification/DemoCapability.png"
        imagePosition="right"
        imageAlt="Product Owner in Test demonstrating running software across technical layers"
      >
        <p>
          Leading a product requires full ownership of observable system truth.
          Expertise is not demonstrated through status reports, sprint velocity
          metrics, or spreadsheets. It is established by executing running
          software, authoring durable functional contracts, documenting structural
          opportunities, and mastering the underlying data pipeline.
        </p>
        <p>
          When team members or stakeholders require clarity on product readiness,
          the running build is opened directly. Transactions are executed live,
          network requests are inspected in real time, and database tables are
          queried to confirm persistence.
        </p>
        <Callout type="note">
          <strong>The Operational Standard:</strong> Deep product understanding
          requires fluency with every feature and integration flow. A POT must
          stand ready to walk through any capability, edge boundary, or failure
          mode on demand with full technical clarity.
        </Callout>
      </CourseContent>

      <CourseContent
        id="demonstrating-ins-and-outs"
        heading="Demonstrate How the Product Works"
        headingLevel="h3"
      >
        <p>
          A POT must possess the capability to demonstrate running software
          across every layer of the architecture. This execution is conducted
          live in front of developers, product managers, and executive
          stakeholders.
        </p>
        <ul>
          <li>
            <strong>End-to-End Execution:</strong> Running complete user journeys
            without canned mocks or presentation slide decks.
          </li>
          <li>
            <strong>360° Stack Verification:</strong> Tracing visual interactions
            in the browser down through API gateway calls to persistent database
            commits.
          </li>
          <li>
            <strong>Release Parity:</strong> Demonstrating builds across Staging
            and Production environments to prove readiness and expose unexpected
            discrepancies.
          </li>
          <li>
            <strong>Objective Risk Illumination:</strong> Providing visible,
            empirical evidence of software health so leadership can make
            informed release decisions without relying on guesswork.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        id="documenting-how-it-works"
        heading="Documenting How It Works: Living Check Cases"
        headingLevel="h3"
        colorClass="lite-blue-r"
      >
        <p>
          Thorough understanding of running software is captured directly in
          declarative, living Check Cases. Check Cases are not disposable notes
          tied to closed sprint tickets; they represent the permanent functional
          manual of the system.
        </p>
        <ul>
          <li>
            <strong>Post-Exploration Design:</strong> Authored only after
            exploring and understanding the running build at the Settled
            Threshold.
          </li>
          <li>
            <strong>Type-First Precision:</strong> Formatted using unambiguous,
            atomic commands (such as <code>Click button Save</code> or{" "}
            <code>Type in field Email</code>) paired directly with observable
            results across the UI, API, and database.
          </li>
          <li>
            <strong>Autonomous Execution:</strong> Structured so that any team
            member or Quality Assistant can execute the sequence cleanly without
            relying on verbal explanations or tribal knowledge.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        id="documenting-how-it-could-work"
        heading="3. Documenting How It Could Work: Structural Improvement"
        headingLevel="h3"
      >
        <p>
          Defects and edge-case gaps are not treated as accusations or clerical
          blame against developers. Unexpected behaviors represent structural
          opportunities to harden system architecture and improve user workflows.
        </p>
        <ul>
          <li>
            <strong>Beyond Surface Bugs:</strong> Identifying architectural
            contradictions, unhandled database constraints, and confusing
            workflow bottlenecks.
          </li>
          <li>
            <strong>Actionable Technical Context:</strong> Documenting findings
            with full diagnostic telemetry, including network status codes,
            request payloads, console stack traces, and database records.
          </li>
          <li>
            <strong>System Hardening:</strong> Providing clear evidence to
            business Product Owners and lead architects on how addressing edge
            conditions makes the product more resilient in production.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        id="data-processing-and-staging"
        heading="Data Processing Mastery & Regression Setup"
        headingLevel="h3"
        colorClass="lite-blue-r"
      >
        <p>
          Software behavior depends directly on the integrity of underlying
          state. A POT must understand how data moves through the application,
          how records are transformed across services, and how relational schemas
          enforce integrity.
        </p>
        <ul>
          <li>
            <strong>Proactive Data Preparation:</strong> Setting up clean,
            reusable datasets in advance to cover both current feature
            exploration and recurring regression runs.
          </li>
          <li>
            <strong>Living Data Wikis:</strong> Documenting repeatable SQL seed
            scripts, payload recipes, and account prerequisites so the entire
            engineering team can provision system state independently.
          </li>
          <li>
            <strong>Production Data Sanctity:</strong> Strictly avoiding the use
            of raw customer PII in lower environments through irreversible
            scrubbing and synthetic record creation.
          </li>
          <li>
            <strong>Clear Escalation Paths:</strong> Immediately flagging
            blockers when required test data cannot be generated, database
            access is restricted, or external dependencies prevent realistic
            state simulation.
          </li>
        </ul>
        <Callout type="danger">
          <strong>The Data Rule:</strong> If test data creation remains tribal
          knowledge locked in one person's head, team verification stalls. When
          data recipes and SQL inserts are documented in a centralized wiki,
          regression execution remains dependable and autonomous.
        </Callout>
      </CourseContent>

      <PrsnUttar
        id="prsn-demonstrating-expertise"
        heading="Direct Inquiries: Demonstrating Expertise"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ProductDemoCapability);