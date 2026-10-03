import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function The360IntegrityMap() {
  return (
    <>
      <CourseContent
        heading="Full-Stack Product Exploration: The 360° Software View"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="integrity-map-intro"
        imageSrc="images/chapter2/pot-360-integrity-map.png"
        imagePosition="left"
        imageAlt="Exploration across UI, API, and Database layers"
      >
        <p>
          A user interface is only the outer skin of an application. A screen can display green checkmarks and success alerts while the underlying software fails completely behind the scenes.
        </p>
        <p>
          A Product Owner in Test never evaluates an application solely through the browser window. The POT conducts <b>360° product exploration</b> across four distinct architectural layers:
        </p>
        <ol>
          <li>
            <b>The User Interface (UI):</b> Verifying visual consistency, interactive states, error messages, and cognitive usability.
          </li>
          <li>
            <b>The Network & API Layer:</b> Inspecting HTTP request headers, payload structures, HTTP status codes, and response times.
          </li>
          <li>
            <b>The Database & Persistence Layer:</b> Verifying directly with SQL queries that customer records, foreign keys, and audit fields are correctly written and not dropped.
          </li>
          <li>
            <b>The Codebase & Logic Layer:</b> Examining code branches, pull requests, and service contracts to understand where features introduce technical risk.
          </li>
        </ol>
      </CourseContent>

      <Callout variant="danger">
        <strong>The Zombie 200 Trap:</strong> Many web applications display a green &apos;Saved Successfully&apos; banner on screen while the API call behind it fails or writes empty fields to the database table. Verifying only the UI creates a false sense of security. A POT confirms that every frontend action writes real, uncorrupted data to the backend.
      </Callout>

      <CourseContent
        heading="The First-Week Exploration Protocol"
        headingLevel="h3"
        colorClass="blue"
        id="first-week-protocol"
      >
        <p>
          When a POT begins working with a product, the priority is discovery rather than waiting for written requirements or ticket assignments. During the first week, the POT secures four mandatory access points:
        </p>
        <ul>
          <li><b>Dedicated Lower Environment:</b> Direct login access to a clean staging or testing environment.</li>
          <li><b>Read-Only Database Access:</b> Connection credentials or replicas to run independent SQL queries and verify data persistence.</li>
          <li><b>API Documentation & Endpoints:</b> Swagger or OpenAPI schemas and Postman or cURL collections to test service endpoints directly.</li>
          <li><b>Source Code Repository:</b> Read-only access to view pull request changes, database migrations, and business logic.</li>
        </ul>
      </CourseContent>

      <PrsnUttar
        heading="The 360° Integrity Map"
        id="prsn-360-integrity"
        qaPairs={[
          {
            question: "Why does a POT need read-only access to the source code if they are not writing production features?",
            answer:
              "Access to the repository allows the POT to see exactly what changed in a release, review data migration scripts, and understand edge-case conditions directly from the code rather than guessing based on visual behavior.",
          },
          {
            question: "What is the difference between testing a feature and checking an acceptance criterion?",
            answer:
              "Checking an acceptance criterion validates a single pre-defined statement (for example, whether a button is disabled when an email is invalid). Testing a feature is an active process of discovery across the entire living workflow: investigating what happens during network timeouts, verifying that the database records user identifiers accurately, and confirming that the session persists cleanly across multiple browser tabs.",
          },
        ]}
      />
    </>
  );
}

export default memo(The360IntegrityMap);