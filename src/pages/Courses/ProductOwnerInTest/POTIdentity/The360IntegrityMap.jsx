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
        imageSrc="images/why/redGreen.png"
        imagePosition="left"
        imageAlt="Exploration across UI, API, and Database layers"
      >
        <p>
          A user interface is only the outer skin of an application[cite: 10, 15]. A screen can display green checkmarks and success alerts while the underlying software fails completely behind the scenes[cite: 4, 14].
        </p>
        <p>
          A Product Owner in Test never evaluates an application solely through the browser window[cite: 4, 14]. The POT conducts <b>360° product exploration</b> across four distinct architectural layers[cite: 4, 7, 15]:
        </p>
        <ol>
          <li>
            <b>The User Interface (UI):</b> Verifying visual consistency, interactive states, error messages, and cognitive usability[cite: 4, 7, 22].
          </li>
          <li>
            <b>The Network & API Layer:</b> Inspecting HTTP request headers, payload structures, HTTP status codes, and response times[cite: 4, 14].
          </li>
          <li>
            <b>The Database & Persistence Layer:</b> Verifying directly with SQL queries that customer records, foreign keys, and audit fields are correctly written and not dropped[cite: 4, 5, 14].
          </li>
          <li>
            <b>The Codebase & Logic Layer:</b> Examining code branches, pull requests, and service contracts to understand where features introduce technical risk[cite: 3, 4, 14].
          </li>
        </ol>
      </CourseContent>

      <Callout variant="danger">
        <strong>The Zombie 200 Trap:</strong> Many web applications display a green 'Saved Successfully' banner on screen while the API call behind it fails or writes empty fields to the database table[cite: 4, 14]. Verifying only the UI creates a false sense of security[cite: 4]. A POT confirms that every frontend action writes real, uncorrupted data to the backend[cite: 4, 14].
      </Callout>

      <CourseContent
        heading="The First-Week Exploration Protocol"
        headingLevel="h3"
        colorClass="blue"
        id="first-week-protocol"
      >
        <p>
          When a POT begins working with a product, they do not wait for written requirements or ticket assignments[cite: 4, 14]. During the first week, the POT secures four mandatory access points[cite: 3, 4, 14]:
        </p>
        <ul>
          <li><b>Dedicated Lower Environment:</b> Direct login access to a clean staging or testing environment[cite: 3, 4].</li>
          <li><b>Read-Only Database Access:</b> Connection credentials or replicas to run independent SQL queries and verify data persistence[cite: 3, 4, 14].</li>
          <li><b>API Documentation & Endpoints:</b> Swagger or OpenAPI schemas and Postman/cURL collections to test service endpoints directly[cite: 4, 11, 14].</li>
          <li><b>Source Code Repository:</b> Read-only access to view PR changes, database migrations, and business logic[cite: 3, 4, 14].</li>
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
              "Checking an acceptance criterion validates a single pre-defined statement (e.g., 'Submit button is disabled when email is invalid'). Testing a feature explores the entire living workflow: what happens on network timeouts, does the database record user IDs accurately, and does the session persist cleanly across multiple browser tabs?",
          },
        ]}
      />
    </>
  );
}

export default memo(The360IntegrityMap);