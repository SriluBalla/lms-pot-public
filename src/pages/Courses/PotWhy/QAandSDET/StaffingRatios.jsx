import CourseContent from "@components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function StaffingRatios() {
  const ratioColumns = [
    {
      title: "The Lone Failsafe (1 QA : 6–8 Devs)",
      colorClass: "red-c",
      content: (
        <>
          <p>
            <strong>The Corporate Theory:</strong> One dedicated quality gatekeeper per squad ensures tickets get checked before shipping.
          </p>
          <p>
            <strong>The Daily Reality:</strong> Six developers push multiple PRs daily. The lone QA spends their entire sprint context-switching across 15 Jira cards, drowning under a growing test queue, and turning into the team's release bottleneck.
          </p>
        </>
      ),
    },
    {
      title: "The Generous Ratio (1 QA : 2 Devs)",
      colorClass: "lite-blue-c",
      content: (
        <>
          <p>
            <strong>The Corporate Theory:</strong> Pouring headcount into quality eliminates the testing bottleneck and accelerates delivery velocity.
          </p>
          <p>
            <strong>The Daily Reality:</strong> Three testers sit downstream verifying small ticket fragments. Queue management overhead triples, but the core mechanics remain unchanged: checking card bullet points without seeing the live product as a cohesive system.
          </p>
        </>
      ),
    },
    {
      title: "The Unicorn Trap (Full-Stack QA/SDET)",
      colorClass: "red-c",
      content: (
        <>
          <p>
            <strong>The Corporate Theory:</strong> Hire an engineer who manually verifies story cards by day and scripts Playwright regression harnesses by night.
          </p>
          <p>
            <strong>The Daily Reality:</strong> Sprint burndown pressure forces immediate ticket verification. Writing automation gets deferred every sprint. The automation framework rots before the first end-to-end regression run passes in CI.
          </p>
        </>
      ),
    },
  ];

  const expectationVsRealityRows = [
    [
      "The Lone Failsafe (1:6–8)",
      "Management assumes having a named QA on the squad means every edge case and workflow is certified before release.",
      "The lone tester is buried under ten merged PRs in the last 48 hours of the sprint. They rush happy-path checks just to unblock the board, missing silent API errors and database cascades.",
    ],
    [
      "The Generous Ratio (1:2)",
      "Leadership believes doubling or tripling testing headcount creates a bulletproof quality net and speeds up releases.",
      "More people are checking isolated story fragments. Coordination meetings increase, but nobody examines how the features interact across boundaries, leaving cross-service data bugs completely untouched.",
    ],
    [
      "The Hybrid Unicorn (QA + SDET)",
      "Management expects a single engineer to manually clear sprint tickets while simultaneously engineering an enterprise automation framework.",
      "Sprint burndown quotas always take priority. Automation work is postponed every sprint, leaving behind an abandoned, flaky script repository while the engineer burns out on manual clicks.",
    ],
  ];

  return (
    <>
      <Heading
        id="staffing-traps-intro"
        heading="Staffing Ratios & Team Dynamics"
        headingLevel="h2"
      />

      <CourseContent
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/qa-sdet/QA-Staffing.png"
        imagePosition="right"
        imageAlt="Engineering staffing ratios collapsing under downstream testing queues"
      >
        <p>
          Organizations treat software quality as an arithmetic staffing problem. When critical defects slip into production, management rarely questions the delivery structure. Instead, they examine spreadsheets, adjust developer-to-tester headcount ratios, and assume the breakdown was caused by insufficient manpower.
        </p>
        <p>
          Whether a company assigns one tester to eight developers or pours money into a one-to-two ratio, the underlying breakdown remains identical. When verification sits downstream from construction, increasing headcount only expands the waiting room.
        </p>
      </CourseContent>

      <Columns columns={ratioColumns} />

      <Table
        id="staffing-expectation-vs-reality-table"
        heading="Staffing Models: What Management Expects vs. What Actually Happens"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={[
          "Staffing Model",
          "What Management Expects",
          "What Actually Happens in the Sprint",
        ]}
        rows={expectationVsRealityRows}
      />

      <Table
        id="staffing-breakdown-table"
        heading="Staffing Archetypes & Failure Modes"
        headingLevel="h3"
        headers={[
          "Staffing Model",
          "Presumed Goal",
          "Structural Breakdown",
          "Eventual Team Outcome",
        ]}
        rows={[
          [
            "The Lone Failsafe (1:6–8)",
            "Cover sprint cards on a lean budget.",
            "Downstream queue size exceeds human inspection bandwidth.",
            "Tester becomes the release bottleneck and eventual scapegoat.",
          ],
          [
            "The Generous Ratio (1:2)",
            "Prevent ticket backlog and accelerate shipping.",
            "More hands checking isolated story fragments without system context.",
            "Inflated payroll; production defects persist across module boundaries.",
          ],
          [
            "The Full-Stack Unicorn (1 Hybrid)",
            "Combine manual ticket sign-off with automation.",
            "Burndown deadlines cannibalize framework development hours.",
            "Abandoned test repos, brittle scripts, and burned-out engineers.",
          ],
        ]}
      />

      <Callout type="warning" title="The Headcount Fallacy">
        Adding downstream inspectors to an overloaded assembly line does not produce better cars; it merely creates a larger parking lot of uninspected inventory. You cannot solve an architectural process bottleneck with headcount.
      </Callout>

      <CourseContent
        id="learned-helplessness-intro"
        heading="The Ticket Trap & Learned Helplessness"
        headingLevel="h3"
      >
        <p>
          Downstream staffing traps don't just create delivery bottlenecks; they fundamentally reshape how testers think. When an entire squad's sprint velocity depends on moving cards from &quot;Ready for QA&quot; to &quot;Done,&quot; the tester's natural curiosity is actively discouraged.
        </p>
        <p>
          If a tester steps outside the ticket's Acceptance Criteria to inspect database schemas, verify network payloads, or test adjacent user journeys, they are met with friction. Scrum masters question why a story is blocked. Developers argue that the issue wasn't part of the original ticket. Product owners push the concern into a future backlog that is never addressed.
        </p>
        <p>
          Over time, testers learn passive compliance. They stop evaluating the product as a whole and limit their work to verifying the literal bullet points on the Jira card. The role shifts from critical evaluation to administrative sign-off, leaving systemic flaws and architectural gaps completely uninspected.
        </p>
      </CourseContent>

      <PrsnUttar
        id="prsn-staffing"
        heading="Staffing Ratios & Team Dynamics"
        qaPairs={[
          {
            question: "Q: Why can't a 1:2 QA-to-developer ratio guarantee software quality?",
            answer:
              "A: Because headcount does not change orientation. Two testers checking isolated ticket acceptance criteria still only check what developers anticipated. Neither tester has the architectural mandate, tooling access, or time to explore cross-service data persistence or runtime state mutations.",
          },
          {
            question: "Q: Why do hybrid QA/SDET roles always abandon automation?",
            answer:
              "A: Urgency always displaces importance. When a sprint is ending and developers are waiting on ticket verification to hit burndown quotas, writing a maintainable test harness is the first task postponed. Within four sprints, the hybrid engineer is doing 100% manual card verification.",
          },
          {
            question: "Q: Why doesn't assigning 'one dedicated QA per squad' work as an organizational failsafe?",
            answer:
              "A: It is an arithmetic impossibility. One person cannot evaluate the output of six to eight developers pushing code across multiple branches every single day. The tester never gets to explore runtime system behavior; they spend the entire sprint gasping for air just trying to click through basic happy paths to clear Jira cards.",
          },
          {
            question: "Q: If management doubles testing headcount on a squad, why do defects still slip into production?",
            answer:
              "A: Because adding inspectors to the end of a conveyor belt only increases how many parts get stamped, not how well the machine is engineered. Two testers working in ticket silos will catch more surface typos and broken buttons, but neither has the scope to catch systemic race conditions, orphaned database records, or conflicting business logic between squads.",
          },
          {
            question: "Q: Why does the downstream queue turn the tester into the team's release bottleneck?",
            answer:
              "A: Work accumulates unevenly. Developers build throughout the two-week sprint, and on day eight or nine, eight pull requests land in 'Ready for QA' at once. The tester is handed an impossible deadline: thoroughly verify ten complex user stories in twenty-four hours or be blamed for holding up the team's sprint burndown.",
          },
          {
            question: "Q: What actually happens when a lone tester tries to push back and thoroughly explore edge cases?",
            answer:
              "A: They run directly into sprint velocity politics. In most agile teams, the primary success metric is clearing story points off the board before the demo. If a tester pauses a ticket to investigate silent API errors or trace a database cascade, they are immediately viewed as a blocker slowing down the delivery team.",
          },
          {
            question: "Q: How does the ticket queue create learned helplessness in QA engineers?",
            answer:
              "A: When testers are repeatedly told to stick to the card and avoid scope creep, they learn that critical thinking slows down the sprint. They stop opening the browser console, stop checking backend logs, and stop testing cross-feature interactions. They simply check the card's explicit bullet points, mark it passed, and let production absorb the uninspected system risks.",
          },
        ]}
      />
    </>
  );
}

export default memo(StaffingRatios);