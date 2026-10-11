import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function FullStackScope() {
  return (
    <>
      <CourseContent
        heading="Full-Stack Investigation: Looking Past the Screen"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="full-stack-investigation"
        imageSrc="images/chapter2/pot-ecosystem-boundary.png"
        imagePosition="right"
        imageAlt="The Product Owner in Test inspecting the UI, network payloads, and database records"
      >
        <p>
          A Product Owner in Test does not evaluate software simply by clicking through a browser. Checking UI elements only scratches the surface. Real testing requires verifying data flow across the entire stack: from frontend components to network requests and persisted database records.
        </p>
        <p>
          Testing is human exploration and empirical discovery. It answers a fundamental question: <b>How does this product actually run?</b> To answer that, the POT investigates four distinct layers:
        </p>
        <ul>
          <li>
            <b>The User Interface:</b> Form behaviors, responsive layouts, accessibility states, and operational messaging.
          </li>
          <li>
            <b>Network Contracts & APIs:</b> Inspecting DevTools and payload logs to confirm HTTP status codes, payload structures, auth tokens, and response latencies.
          </li>
          <li>
            <b>Database Persistence:</b> Querying database tables directly to confirm that records, foreign keys, cascades, and timestamp updates commit cleanly.
          </li>
          <li>
            <b>Codebase & Change Literacy:</b> Reading pull requests, schema migrations, and configuration flags to understand the exact scope of upcoming changes.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="Exposing the Zombie Pass"
        headingLevel="h3"
        colorClass="blue"
        id="exposing-zombie-pass"
      >
        <p>
          A major flaw of surface-level manual checking is the <b>Zombie Pass</b>. This occurs when a user interface shows a green confirmation message—such as &quot;Settings updated successfully&quot;—giving the appearance that everything worked.
        </p>
        <p>
          When you inspect the network panel, however, you find the API threw a masked error, or querying the database reveals the record was dropped due to an unhandled schema mismatch. Checking the UI alone marks the ticket as passed; full-stack investigation exposes that the system silently failed.
        </p>
      </CourseContent>

      <Callout variant="tip">
        <strong>Lower-Environment Access:</strong> To conduct thorough evaluations, a POT requires direct read/write database permissions, API client collections (such as Postman or Bruno), environment provisioning access, and read access to code repositories. You cannot verify data persistence if you are locked out of the database.
      </Callout>

      <PrsnUttar
        heading="Inquiry & Reality: Full-Stack Investigation"
        id="prsn-full-stack-scope"
        qaPairs={[
          {
            question: "Q: Does a POT need to write backend feature code to test the full stack?",
            answer:
              "A: No. A POT does not write production microservices. However, a POT must have code literacy: the ability to read schema migrations, inspect pull requests, trace API routes, and execute SQL queries to verify system states directly.",
          },
          {
            question: "Q: What is a 'Zombie Pass' in everyday testing?",
            answer:
              "A: A Zombie Pass happens when the front end displays a success state while the backend silently fails. For example, clicking 'Save Profile' shows a green banner, but DevTools reveals a 500 error or the database never persists the update. Testers who only look at the UI miss these failures entirely.",
          },
          {
            question: "Q: Why does the POT need write access to lower-environment databases?",
            answer:
              "A: To set up specific system states and test complex scenarios, the POT must be able to insert seed records, update mock data, and test database constraints directly. Relying solely on UI forms to generate test data is slow and cannot trigger edge cases like orphaned records or constraint violations.",
          },
        ]}
      />
    </>
  );
}

export default memo(FullStackScope);