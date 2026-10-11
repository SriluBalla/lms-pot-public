import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function DefectEvolution() {
  const bugMindsetColumns = [
    {
      title: "Traditional QA: The Bug Catcher Trap",
      colorClass: "red-c",
      content: (
        <ul>
          <li>
            <strong>Perverse Incentive:</strong> The more bugs logged, the more valuable the QA looks to management.
          </li>
          <li>
            <strong>Zero Incentive to Improve:</strong> If the product actually gets cleaner and easier to build, the bug count drops, making QA fear they are no longer needed.
          </li>
          <li>
            <strong>Adversarial Dynamic:</strong> Piles up tickets to prove developers made mistakes, arguing over whether an issue is a bug or an enhancement.
          </li>
          <li>
            <strong>Surface Patches:</strong> Developers rush quick UI hacks to close tickets, leaving the underlying system weak and messy.
          </li>
        </ul>
      ),
    },
    {
      title: "Product Owner in Test: Opportunities to Improve",
      colorClass: "green-c",
      content: (
        <ul>
          <li>
            <strong>Aligned Incentive:</strong> Valued for making the product rock-solid, understandable, and resilient.
          </li>
          <li>
            <strong>Active Improvement:</strong> Every issue is treated as a plain opportunity to improve architecture, validation, and user flows.
          </li>
          <li>
            <strong>Direct Partnership:</strong> Shares objective stack evidence (UI behavior, API payloads, database rows) so the team fixes root causes together.
          </li>
          <li>
            <strong>Permanent Asset:</strong> Turns every resolved issue into a living Check Case so settled ground is protected forever.
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <Heading
        id="defect-evolution-intro"
        heading="Defect Evolution: Bugs Are Opportunities to Improve"
        headingLevel="h2"
      />

      <CourseContent
        id="the-bug-hunter-trap"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot1/checking/POT-Improve.png"
        imageAlt="Traditional QA bug counting versus opportunities to improve the product"
        imagePosition="right"
      >
        <p>
          In most companies, a QA is valued almost entirely as a <strong>bug catcher</strong>.
        </p>
        <p>
          Management looks at Jira dashboards and judges QA by how many defects they log. The logic seems straightforward: <em>more bugs found equals more value delivered</em>.
        </p>
        <p>
          Think about what that incentive actually does to a person.
        </p>
        <p>
          If your job security depends on finding bugs, you have a direct incentive to keep finding bugs—and <strong>zero incentive to help make the product better</strong>. If developers build clean features, if requirements are clear, and if bugs stop happening, a traditional QA starts worrying about their own job: <em>"If there are no bugs to catch, why do they need me?"</em>
        </p>
        <p>
          This is completely backwards. Measuring testers by bug counts turns quality into a bounty hunt. It creates silly arguments between developers and QA over what is a &quot;bug&quot; versus an &quot;enhancement,&quot; while nobody steps back to make the software simpler or stronger.
        </p>
      </CourseContent>

      <CourseContent
        id="requirements-vs-defects"
        heading="Opportunities to Improve"
        headingLevel="h3"
      >
        <p>
          In the Product Owner in Test framework, we call this out plainly: <strong>bugs are not the goal of testing</strong>.
        </p>
        <p>
          Bugs are simply <strong>opportunities to improve</strong>.
        </p>
        <p>
          Look at the difference:
        </p>
        <ul>
          <li>
            <strong>A Requirement</strong> tells you what someone <em>wanted</em> to happen while sitting in a meeting weeks ago.
          </li>
          <li>
            <strong>A Defect</strong> tells you what is <em>actually happening</em> right now when real code runs.
          </li>
        </ul>
        <p>
          When something breaks, you haven&apos;t just caught a developer in a mistake. You have uncovered an opportunity to improve the application: an unhandled database lock, a confusing error message, a missing unique constraint, or an awkward checkout flow.
        </p>
      </CourseContent>

      <CourseContent
        id="concrete-evolution-story"
        heading="A Real Example: Patching vs. Improving"
        colorClass="lite-blue-r"
        headingLevel="h3"
      >
        <p>
          Here is what this looks like on a normal day:
        </p>
        <p>
          You are testing a checkout page. You click &quot;Apply Promo Code&quot; three times quickly. The screen pauses, spins, and says: <em>&quot;Credit of $25 Applied.&quot;</em> But when you look at the balance, the user got credited $75.
        </p>
        <p>
          Under the traditional bug-catcher mindset, the QA logs a ticket: <em>&quot;Clicking promo code multiple times gives triple discount. Dev please fix.&quot;</em> The developer rushes a patch by disabling the button after the first click in JavaScript. The ticket gets stamped, the QA counts another bug on their record, and everyone moves on.
        </p>
        <p>
          That didn&apos;t improve the product—it just slapped a band-aid on the button. A script, a bot, or a bad network retry can still hit the backend API directly and steal discounts all day long.
        </p>
        <p>
          Under the POT framework, we treat that bug as an <strong>opportunity to improve</strong> the system:
        </p>
        <ol>
          <li>
            <strong>Show the Real Facts:</strong> The POT shows the whole picture—the duplicate API calls and the extra rows sitting in the <code>applied_discounts</code> database table.
          </li>
          <li>
            <strong>Improve the System:</strong> The team adds an idempotency key to the API and puts a database constraint on the table so duplicate discounts are physically impossible.
          </li>
          <li>
            <strong>Lock It Down:</strong> Once fixed, the POT adds that check to the living Check Case library so automated runners guard that path forever.
          </li>
        </ol>
      </CourseContent>

      <Columns
        id="defect-mindset-columns"
        heading="The Shift in Incentives"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={bugMindsetColumns}
      />

      <Callout variant="tip">
        <strong>The Real Deliverable:</strong> Bug tickets get closed and forgotten in Jira. The lasting asset you leave behind is the living Check Case—the permanent record of how the product actually works across the screen, the API, and the database.
      </Callout>

      <PrsnUttar
        id="prsn-defect-evolution"
        heading="Bugs as Opportunities to Improve"
        qaPairs={[
          {
            question: "Why does measuring QA by bug count hurt the product?",
            answer:
              "Because it rewards bad software. When testers are judged by the number of bugs they find, they need the product to stay buggy to prove their worth. They focus on logging dozens of petty text typos and layout nits instead of helping the team build solid, resilient software.",
          },
          {
            question: "What does it mean to treat a bug as an 'opportunity to improve'?",
            answer:
              "It means looking past the surface symptom. Instead of just asking for a button to be disabled or an error banner to be hidden, you look at why the system failed. It gives the team a clear reason to add database constraints, clean up API responses, or remove unnecessary steps that confuse users.",
          },
          {
            question: "How should I report an issue without making developers defensive?",
            answer:
              "Just show the plain facts across the stack. Don't say 'Your code is broken.' Say: 'When we submit this form twice, the API sends two requests and the database creates two records.' When you lay out the UI behavior, the API payload, and the database row, it isn't an attack on anyone. It is just an opportunity to improve the product together.",
          },
          {
            question: "If I am not counted by bugs, how do I prove my value as a POT?",
            answer:
              "By demonstrating product stability and authoring the living Check Case library. Your value is seen when releases stop blowing up, when features work cleanly across UI, API, and DB, and when the team has a permanent, reliable blueprint of how the system actually runs.",
          },
        ]}
      />
    </>
  );
}

export default memo(DefectEvolution);