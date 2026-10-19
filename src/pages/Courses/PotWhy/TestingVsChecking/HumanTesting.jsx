import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function HumanTesting() {
  const explorationVsCheckingColumns = [
    {
      title: "Deterministic Checking (Mechanical)",
      colorClass: "red-c",
      content: (
        <ul>
          <li>
            <strong>Pre-scripted validation:</strong> Evaluates pre-formulated rules against binary Pass or Fail criteria.
          </li>
          <li>
            <strong>Paper compliance:</strong> Bounded strictly by the bullet points written on a ticket or specification.
          </li>
          <li>
            <strong>Linear predictability:</strong> Steps through known paths; easily estimated and delegated to automation runners.
          </li>
          <li>
            <strong>Context blind:</strong> Verifies that an element fired or returned 200 without observing layout collapse, user friction, or unhandled data states.
          </li>
        </ul>
      ),
    },
    {
      title: "Human Empirical Testing (The POT Standard)",
      colorClass: "green-c",
      content: (
        <ul>
          <li>
            <strong>Open-ended exploration:</strong> Investigates running software by asking: <em>"How does this actually work?"</em> and <em>"Can this be improved?"</em>
          </li>
          <li>
            <strong>Context &amp; intuition:</strong> Driven by experience, historical failure patterns, and tactile curiosity across the full system.
          </li>
          <li>
            <strong>Timeboxed discovery:</strong> Governed by risk prioritization and focused observation rather than linear factory estimates.
          </li>
          <li>
            <strong>The primary deliverable:</strong> Distills verified system behavior into permanent, living Check Cases across UI, API, and Database layers.
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <Heading
        id="human-empirical-testing-head"
        heading="Human-Centric Testing: Empirical Exploration"
        headingLevel="h2"
      />

      <CourseContent
        id="walking-the-city"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/checking/POT-Inquiries.png"
        imageAlt="The two foundational Inquires of Testing"
        imagePosition="right"
      >
        <p>
          Checking off test cases on a ticket feels like administrative data entry: enter string, click button, confirm toast, repeat until five o'clock.
        </p>
        <p>
          Real testing is hands-on systems investigation and it is infinitely more engaging.
        </p>
        <p>
          Instead of mechanically typing an email address into a field and looking for a green banner, testing investigates the running machine:
        </p>
        <ul>
          <li>
            <strong>Poking State &amp; Time:</strong> What happens when a checkout cart sits open overnight while a promotional discount expires at midnight? Does the system recalculate the ledger gracefully, or throw a blank white screen when clicking place order?
          </li>
          <li>
            <strong>Network Chaos:</strong> Throttling DevTools to slow 3G on a payment submission. Does a double-click submit duplicate authorization requests to Stripe, or does an idempotency key hold the boundary?
          </li>
          <li>
            <strong>Stack Interrogation:</strong> Inspecting the database tables directly after updating a profile. Did changing a user handle update the foreign keys in the audit log, or did an unhandled database trigger silently discard the update while the frontend reported success?
          </li>
        </ul>
        <p>
          Testing is empirical exploration driven by curiosity, technical intuition, and sensory observation. Following a predetermined script step-by-step is checking. Testing is taking the steering wheel to discover how the entire application behaves under pressure.
        </p>
      </CourseContent>

      <CourseContent
        id="the-two-inquiries"
        heading="The Two Foundational Inquiries"
        headingLevel="h3"
      >
        <p>
          When approaching working software deployed in an environment, the Product Owner in Test brings two fundamental inquiries:
        </p>
        <ol>
          <li>
            <strong>"How does this actually work?"</strong>   Stepping past the ticket assumptions to observe how the code really behaves across the full stack. What does the UI do when data is messy? What payload is the browser really sending across the network? What gets committed into the database tables?
          </li>
          <li>
            <strong>"Can this be improved?"</strong>   Identifying confusing interactions, workflow deadlocks, missing input sanitization, and layout friction. There is always room for improvement; uncovering these gaps provides the delivery team with hard facts to make informed product decisions.
          </li>
        </ol>
      </CourseContent>

      <CourseContent
        id="timeboxing-discovery"
        heading="Timeboxing Over Factory Assembly Estimates"
        colorClass="lite-blue-r"
        headingLevel="h3"
      >
        <p>
          In traditional project management, managers frequently ask: <em>"How many hours will it take to test this feature?"</em>
        </p>
        <p>
          That question treats software testing like stamping sheet metal on an assembly line. You can reliably estimate how long it takes to execute a mechanical checklist of ten pre-scripted checks. But <strong>genuine discovery cannot be scheduled like factory assembly</strong>. You cannot estimate how many minutes it will take to uncover an unhandled database deadlock or a session collision that nobody knew existed.
        </p>
        <p>
          Instead of pretend linear estimates, testing is governed through <strong>timeboxing</strong> and <strong>risk prioritization</strong>:
        </p>
        <ul>
          <li>
            <strong>Risk Prioritization:</strong> Allocate exploration where failure hurts most evaluating authentication boundaries, payment workflows, and database transaction commits before worrying about button border-radii.
          </li>
          <li>
            <strong>Focused Timeboxes:</strong> Run dedicated, uninterrupted windows (for example, a focused 90-minute sweep on session timeouts, multi-tab states, and browser history drops).
          </li>
        </ul>
      </CourseContent>

      <Columns
        id="testing-vs-checking-columns"
        heading="The Operational Contrast"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={explorationVsCheckingColumns}
      />

      <Callout type="tip">
        <strong>The Check Case Deliverable:</strong> Testing is how product truth is discovered. Once human exploration understands how a feature actually behaves, handles edge boundaries, and persists data, that functional truth is codified into a permanent <strong>Check Case</strong>. The Check Case becomes the living contract that can be handed off to automated tools for routine regression checking.
      </Callout>

      <PrsnUttar
        id="prsn-human-empirical-testing"
        heading="Human Empirical Testing"
        qaPairs={[
          {
            question: "If uncovering system behaviors cannot be reliably estimated, how do we plan testing work?",
            answer:
              "Testing is managed through timeboxes and risk prioritization, not factory assembly-line ticket estimates. Dedicated exploration windows focus on critical system boundaries like authentication state handoffs, database persistence, and integration seams. You plan the window and the architectural target, but allow empirical discovery to guide what is uncovered.",
          },
          {
            question: "Why can't automated scripts perform exploratory testing?",
            answer:
              "Automation tools execute explicit, deterministic instructions written in code. A Playwright script can confirm that an element exists, click a selector, and verify a 200 HTTP response. It has no eyes, no human intuition, and no critical judgment. It cannot tell you that an interaction feels broken, that typography causes severe eye strain, or that an unhandled error message makes zero sense to a user.",
          },
          {
            question: "What is the primary deliverable of human testing if not a bug count?",
            answer:
              "The authoritative Check Case library. Bugs and issues are an inevitable byproduct of thorough exploration. The enduring asset is the living Check Case the verified, environment-agnostic blueprint of how the system functions across UI, API, and Database layers.",
          },
          {
            question: "What happens to a discovery after human testing uncovers it?",
            answer:
              "Once an unstated behavior, layout threshold, or edge condition is explored, understood, and resolved, that verified truth is codified into a permanent Check Case. It enters the checking pipeline, where automated runners can execute it repeatedly at machine speed to protect settled ground from regressions.",
          },
        ]}
      />
    </>
  );
}

export default memo(HumanTesting);