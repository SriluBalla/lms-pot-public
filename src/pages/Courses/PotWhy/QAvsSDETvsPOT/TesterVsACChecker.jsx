import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function TesterVsACChecker() {
  return (
    <>
      <Heading
        heading="Tester vs. Acceptance Criteria Checker"
        headingLevel="h2"
        id="tester-vs-ac-checker"
      />

      <CourseContent
        heading="Beyond the Requirement Document"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="beyond-requirement-doc"
      >
        <p>
          A software requirement is an educated guess written before software is built. An Acceptance Criteria (AC) list is an abbreviated summary intended to guide development, not a complete map of technical reality.
        </p>
        <p>
          An Acceptance Criteria Checker refuses to move without a Jira card. They take the card, verify the literal text, tick the box, and move on. Even if the product satisfies every single bullet point to the letter, the actual application can completely fail in production because the ticket never mentioned the background queues, data collisions, or session expiry.
        </p>
        <p>
          A true Tester knows that meeting requirements is the bare minimum. They explore the product to understand how it actually works, where it breaks under pressure, and how data moves across the architecture.
        </p>
      </CourseContent>

      <Table
        id="tester-vs-checker-matrix"
        heading="Operational Mindset: Tester vs. Acceptance Criteria Checker"
        headingLevel="h3"
        headers={[
          "Dimension",
          "Acceptance Criteria Checker",
          "Product Tester (POT)",
        ]}
        rows={[
          [
            "Requirements",
            "Heavily reliant on the story card. Refuses to test without written documentation.",
            "Knows that a product can match the requirement to the letter and still fail. Uses requirements as a hint, not the boundary.",
          ],
          [
            "Test Cases",
            "Writes disposable steps targeting only the active ticket. Focuses on the bare minimum for sprint closure.",
            "Authors durable Check Cases with explicit setup criteria, Type-First actions, and data teardown for long-term repeatability.",
          ],
          [
            "Issues Found",
            "Catches surface bugs strictly within the boundaries of the Acceptance Criteria.",
            "Exposes deep system issues: race conditions, orphan database records, and broken state synchronization.",
          ],
          [
            "Product Focus",
            "Looks for where the story card breaks.",
            "Explores how the product works as a unified ecosystem to make the entire system better.",
          ],
          [
            "Product vs. Project",
            "Their job ends when the Jira ticket or sprint closes.",
            "Feels responsible for the health of the living product throughout its entire operational lifecycle.",
          ],
          [
            "Test Data",
            "Passively waits for developers or business analysts to create accounts and mock data.",
            "Takes ownership of data. Authors SQL seed scripts, manages test personas, and maintains clean lower environments.",
          ],
          [
            "Release Sign-Off",
            "Relies solely on a pass/fail count from a test runner.",
            "Relies on system understanding, database state, and architectural stability to demonstrate real readiness.",
          ],
        ]}
      />

      <CourseContent
        heading="The Anatomy of Surface vs. Depth"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="surface-vs-depth"
      >
        <p>
          The difference between checking a card and testing a system is easiest to see in routine engineering tasks:
        </p>
        <ul>
          <li>
            <b>Dropdown Menus:</b> An Acceptance Criteria Checker looks at a dropdown, compares the five items to the ticket description, and clicks pass. A Tester investigates where that data originates: is it hardcoded directly in the frontend component bundle, or is it queried dynamically from a relational database lookup table? What happens if the database table is empty?
          </li>
          <li>
            <b>User Authentication:</b> An Acceptance Criteria Checker enters a valid email and password, sees the user landing page, and marks the card passed. A Tester checks where the registered record is stored, confirms the password is salted and hashed using bcrypt or Argon2, monitors whether the session token is stored securely with HTTP-only flags, and confirms the token is invalidated on the server when logging out.
          </li>
        </ul>
      </CourseContent>

      <Callout
        type="warning"
        heading="The Ticket Trap"
        id="ticket-trap-callout"
      >
        <p>
          A green checkmark on a Jira card tells you only what was written; testing tells you what actually happens. When teams optimize for closing tickets, they ship features that pass isolated checks while silently corrupting system data.
        </p>
      </Callout>

      <PrsnUttar
        id="prsn-tester-vs-checker"
        heading="Tester vs. Checker"
        headingLevel="h3"
        qaPairs={[
          {
            question: "If the product meets all acceptance criteria, isn't that good enough for a release?",
            answer:
              "No. Acceptance criteria define intent, not system reality. A feature can satisfy every single card requirement while silently dropping foreign key relationships, failing concurrent transactions, or corrupting reporting tables. Software quality is measured by whole-system stability, not ticket compliance.",
          },
          {
            question: "Why should a tester worry about SQL and password hashing instead of leaving that to backend engineers?",
            answer:
              "Because systems fail at the seams. If a tester only checks the browser window, they become blind to the zombie pass where the UI shows a green success toast while the database transaction fails. To evaluate software truth, a tester must look at the whole system.",
          },
          {
            question: "How does this mindset change how test cases are written?",
            answer:
              "An AC checker writes disposable notes like 'Verify save button works.' A POT authors living Check Cases using Type-First actions, clean navigation breadcrumbs, and explicit multi-layer assertions that verify the UI confirmation, the API HTTP status code, and the database record simultaneously.",
          },
        ]}
      />
    </>
  );
}

export default memo(TesterVsACChecker);