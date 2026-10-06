import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function FastStateManipulation() {
  const speedColumns = [
    {
      title: "UI-Only Setup (The Slow Grind)",
      colorClass: "red-c",
      content: (
        <>
          <p><strong>The Workflow:</strong> Click register, fill 12 fields, solve captcha, check email, verify link, fill profile, click onboarding tour, create company, add team members.</p>
          <p><strong>Time Cost:</strong> 15 minutes per scenario; repeated 20 times per sprint.</p>
        </>
      ),
    },
    {
      title: "Database Seed Manipulation (The POT Standard)",
      colorClass: "green-c",
      content: (
        <>
          <p><strong>The Workflow:</strong> Execute a prepared SQL seed script or update query that injects an account directly into the desired testing state.</p>
          <p><strong>Time Cost:</strong> 2 seconds; predictable, repeatable, and completely independent of UI flakiness.</p>
        </>
      ),
    },
  ];

  return (
    <>
      <CourseContent
        heading="Fast State Manipulation: DB State vs. Clicking 100 UI Forms"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="fast-state-manipulation"
        imageSrc="images/why/automation.png"
        imagePosition="right"
        imageAlt="Fast database state manipulation compared to manual UI form entry"
      >
        <p>
          One of the largest drains on QA time is manual data setup through the frontend. If testing an expired subscription requires signing up, adding a credit card, waiting 30 days, or clicking through 15 modal steps, teams naturally skip edge cases.
        </p>
        <p>
          A Product Owner in Test uses the database to manipulate system state rapidly. Need an account with 5,000 active projects? Do not click the &quot;New Project&quot; button 5,000 times—execute a parameterized SQL bulk insert. Need to test an expired session or subscription? Run an `UPDATE accounts SET subscription_expires_at = NOW() - INTERVAL '1 day' WHERE id = '...'`.
        </p>
        <p>
          By manipulating backend state directly, you arrive at the edge case instantly. You reserve human exploratory time for testing the critical interaction, not repetitive form filling.
        </p>
      </CourseContent>

      <Columns columns={speedColumns} />

      <Callout variant="tip">
        <strong>The Setup Rule:</strong> Never spend 20 minutes clicking through repetitive setup forms if a single SQL update or seed script achieves the exact same state in two seconds. Decouple test setup from UI exploration.
      </Callout>

      <PrsnUttar
        heading="Real Talk: State Manipulation"
        id="prsn-state-manipulation"
        qaPairs={[
          {
            question: "Doesn't manipulating the database directly skip real end-user journeys?",
            answer:
              "You verify the end-to-end creation journey once with a dedicated Check Case. Once that creation flow is proven, do not repeat that 15-minute journey 50 times just to test downstream reports, exports, or edge states.",
          },
          {
            question: "How do I ensure my database updates don't break application state?",
            answer:
              "Maintain reusable, version-controlled SQL seed scripts. Document exact foreign key relationships in a central wiki so that when you seed data, all required relational constraints and tenant IDs stay aligned.",
          },
        ]}
      />
    </>
  );
}

export default memo(FastStateManipulation);