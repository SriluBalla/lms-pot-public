import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function FullStackScope() {
  const fourLayersColumns = [
    {
      title: "1. The User Interface (UI)",
      colorClass: "blue-c",
      content: (
        <p>
          Form behaviors, responsive layouts, client-side validation, error banners, and operational messaging across viewport dimensions.
        </p>
      ),
    },
    {
      title: "2. Network Contracts & APIs",
      colorClass: "teal-c",
      content: (
        <p>
          Payload inspections via browser DevTools or Postman: verifying HTTP response status codes, JSON response schemas, auth tokens, and network latencies.
        </p>
      ),
    },
    {
      title: "3. Database Persistence",
      colorClass: "green-c",
      content: (
        <p>
          Querying relational tables directly to confirm that records persist, foreign keys cascade cleanly, audit timestamps update, and data does not drop.
        </p>
      ),
    },
    {
      title: "4. Codebase & Change Literacy",
      colorClass: "purple-c",
      content: (
        <p>
          Reviewing pull request diffs, database migrations, configuration flags, and service boundaries to understand the true blast radius of updates.
        </p>
      ),
    },
  ];

  const qaPairs = [
    {
      question: "What is a 'Blind Pass' in everyday software testing?",
      answer: "A Blind Pass occurs when the front end displays a cheerful success state while the backend silently fails. For example, clicking 'Save Profile' shows a green confirmation message, but DevTools reveals an unhandled 500 error or a SQL constraint dropped the record. Testers who only look at the screen mark the ticket passed and ship broken software.",
    },
    {
      question: "Does conducting Testing 360° require writing production application code?",
      answer: "No. A POT does not write production microservices. However, code literacy is essential: the ability to read schema migrations, inspect pull requests, trace API routes, and execute diagnostic SQL queries to verify system states directly.",
    },
    {
      question: "Why does the POT need write access to lower-environment databases?",
      answer: "To set up specific system states and test complex business scenarios, a POT must be able to insert seed records, update mock data, and test database constraints directly. Relying solely on UI forms to generate test data is slow and cannot trigger edge cases like orphaned records or constraint violations.",
    },
  ];

  return (
    <>
      <Heading
        id="full-stack-investigation-heading"
        heading="Testing 360°: Looking Past the Screen"
        headingLevel="h2"
      />

      <CourseContent
        id="full-stack-investigation-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/checking/4-RealityGaps.png"
        imagePosition="right"
        imageAlt="Inspecting the UI, network payloads, and database records"
      >
        <p>
          A Product Owner in Test does not evaluate software simply by clicking through a browser. Staring at the UI only scratches the surface. Real testing requires verifying data flow across the entire stack: from frontend components to network requests and persisted database records.
        </p>
        <p>
          This comprehensive evaluation is <strong>Testing 360°</strong>. It answers a fundamental question: <em>How does this product actually run?</em> To answer that, the POT investigates four distinct layers of the software architecture.
        </p>
      </CourseContent>

      <Columns
        id="four-layers-columns"
        heading="The 4 Architectural Layers of Testing 360°"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={fourLayersColumns}
      />

      <CourseContent
        id="exposing-blind-pass-narrative"
        colorClass="blue"
        heading="Exposing The Blind Pass"
        headingLevel="h3"
      >
        <p>
          A major flaw of surface-level manual checking is <strong>The Blind Pass</strong>. This occurs when a user interface displays a green confirmation message—such as &quot;Settings updated successfully&quot;—giving the illusion that the workflow executed cleanly.
        </p>
        <p>
          When DevTools is inspected, however, the API threw a masked error, or querying the database reveals the record was dropped due to an unhandled schema mismatch. Checking the UI alone marks the ticket as passed; Testing 360° exposes that the system silently failed.
        </p>
      </CourseContent>

      <Callout type="tip">
        <strong>The Access Prerequisite:</strong> To conduct thorough evaluations, a POT requires direct read/write database permissions in lower environments, API client collections (such as Postman or Bruno), environment provisioning access, and read access to code repositories. Persisted data cannot be verified if the database remains locked.
      </Callout>

      <PrsnUttar
        id="prsn-full-stack-scope"
        heading="Testing 360°: Looking Past the Screen"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(FullStackScope);