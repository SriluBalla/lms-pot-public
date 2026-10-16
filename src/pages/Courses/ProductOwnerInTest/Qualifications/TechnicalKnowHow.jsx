import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function TechnicalKnowHow() {
  const qaPairs = [
    {
      question:
        "Does understanding programming mean production code must be written for the application?",
      answer:
        "Production feature code is not authored by the role. Programming literacy serves as a diagnostic lens to inspect pull request diffs, trace function execution paths, and evaluate the stability of branch logic before builds land in lower environments.",
    },
    {
      question:
        "Why is stepping through code directly more effective than reviewing user stories?",
      answer:
        "User stories reflect intention on paper, while source code dictates runtime reality. Stepping through commits reveals omitted null checks, unhandled exception blocks, and hidden schema changes that ticket descriptions never document.",
    },
    {
      question:
        "How does visibility into CI/CD deployment pipelines prevent premature testing?",
      answer:
        "Observing the deployment pipeline confirms whether the active environment contains the targeted commit hash, whether database migrations finished cleanly, and whether environment variables seeded properly. Testing before an artifact settles wastes hours on ghost failures.",
    },
    {
      question:
        "Why must API connections and network payloads be inspected when the user interface functions cleanly?",
      answer:
        "Applications frequently mask failures behind optimistic UI alerts. An interface can render a green confirmation badge while the network layer silently receives an HTTP 500 error or drops required fields during payload serialization.",
    },
    {
      question:
        "Why is direct database read access essential during exploratory evaluation?",
      answer:
        "State persistence is the ultimate ground truth. Without querying the database directly, confirmation of data sanitization, foreign key integrity, column truncation, or asynchronous background writes is impossible.",
    },
    {
      question:
        "What breaks most often at integration boundaries with external products?",
      answer:
        "Integration seams break over data contracts: webhook delivery timeouts, authentication token expiration, rate-limiting thresholds, and mismatched payload schemas. A POT tracks data as it exits one system boundary and enters another.",
    },
  ];

  return (
    <>
      <Heading
        id="technical-know-how"
        heading="Technical Know-How: Codebase, Pipelines, Integration ...."
        headingLevel="h2"
      />

      <CourseContent
        id="codebase-literacy"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/qualification/TechnicalLiteracy.png"
        imagePosition="right"
        imageAlt="Inspecting pull request diffs, database connections, and CI/CD pipelines"
      >
        <p>
          Systemic evaluation requires looking beneath the graphical user interface.
          A Product Owner in Test does not treat the backend as an unexamined black box.
          While feature development belongs to the engineering team, reading source code,
          evaluating git pull requests, and tracing execution paths is required to anticipate
          where software breaks.
        </p>
        <p>
          When code merges, the changes are not accepted passively. Pull request diffs are
          evaluated directly to trace modified logic paths, verify error handling blocks, and
          identify impacted downstream entities across the system.
        </p>
        <Callout type="note">
          <strong>The Diagnostic Lens:</strong> Code literacy is not used to build
          production features. It is used to evaluate architectural risk, understand
          technical trade-offs, and converse as an engineering equal with developers.
        </Callout>
      </CourseContent>

      <CourseContent
        id="pipelines-and-deployments"
        heading="CI/CD Pipelines & Deployment Mechanics"
        headingLevel="h3"
      >
        <p>
          Testing begins only when the build artifact has settled. Understanding the
          continuous integration and continuous deployment (CI/CD) pipeline ensures that
          evaluation is conducted on stable, verified code hashes rather than broken builds.
        </p>
        <ul>
          <li>
            <strong>Pipeline Visibility:</strong> Monitoring build pipelines, automated linting,
            compilation steps, and container image generation to confirm build health.
          </li>
          <li>
            <strong>Deployment Environment Verification:</strong> Confirming that database
            migration scripts executed successfully, environment variables were applied, and
            target service versions match the release branch.
          </li>
          <li>
            <strong>Settled Threshold Enforcement:</strong> Refusing to burn exploratory hours
            while a pipeline is actively re-deploying or mid-sprint code churn is thrashing.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        id="api-network-layer"
        heading="API Contracts & Networking calls"
        headingLevel="h3"
        colorClass="lite-blue-r"
      >
        <p>
          The network layer reveals the explicit handshake between the client application and
          backend microservices. Evaluating this seam ensures that data is serialized cleanly
          and failure boundaries remain intact.
        </p>
        <ul>
          <li>
            <strong>Payload & Schema Auditing:</strong> Inspecting HTTP request headers, query
            parameters, and JSON bodies in browser DevTools or terminal cURL commands.
          </li>
          <li>
            <strong>Status Code Integrity:</strong> Exposing discrepancies where APIs return HTTP
            200 OK statuses containing embedded error payloads or partial null records.
          </li>
          <li>
            <strong>Contract Enforcement:</strong> Verifying that API changes adhere to defined
            contracts (REST or GraphQL) and do not break schema agreements with dependent modules.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        id="database-persistence"
        heading="Database Connections & State Persistence"
        headingLevel="h3"
      >
        <p>
          User interfaces are ephemeral; data persistence is permanent. Direct access to
          relational databases allows immediate verification of how the software mutates state.
        </p>
        <ul>
          <li>
            <strong>Direct Query Inspection:</strong> Writing SQL queries with JOINs to verify
            that entities, relational foreign keys, timestamps, and status flags persist accurately.
          </li>
          <li>
            <strong>Constraint Verification:</strong> Probing edge cases against database-level
            guards, such as unique constraints, nullable column rules, and cascade deletes.
          </li>
          <li>
            <strong>Transaction Isolation:</strong> Auditing asynchronous worker processing to
            ensure message queues commit to persistent storage without dropping ledger records.
          </li>
        </ul>
        <Callout type="tip">
          <strong>The Persistence Rule:</strong> Never assume a transaction completed because
          a frontend confirmation appeared. Query the database table directly to confirm that
          the record was created, attributes were written without truncation, and audit fields were populated.
        </Callout>
      </CourseContent>

      <CourseContent
        id="cross-product-integrations"
        heading="Multi-Product & Third-Party Integrations"
        headingLevel="h3"
        colorClass="lite-blue-r"
      >
        <p>
          Modern applications do not operate in isolation. A POT monitors how data traverses
          external service boundaries, message brokers, and third-party vendor platforms.
        </p>
        <ul>
          <li>
            <strong>Cross-Service Data Flow:</strong> Tracing events as they move from an initial
            user action through event streams (Kafka, RabbitMQ, Webhooks) into adjacent products.
          </li>
          <li>
            <strong>Integration Failure Modes:</strong> Auditing graceful degradation when external
            gateways, payment processors, or authentication providers time out or return malformed responses.
          </li>
          <li>
            <strong>Enterprise Seam Integrity:</strong> Verifying that upstream schema modifications
            do not trigger downstream pipeline failures across integrated enterprise platforms.
          </li>
        </ul>
      </CourseContent>

      <PrsnUttar
        id="prsn-technical-know-how"
        heading="Code Literacy & Integration Mechanics"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(TechnicalKnowHow);