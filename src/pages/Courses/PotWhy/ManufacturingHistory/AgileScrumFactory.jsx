import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";
import Columns from "@components/Course/Columns";
import { memo } from "react";

function AgileScrumFactory() {
  return (
    <>
      <Heading
        heading="Agile Scrum Factory"
        headingLevel="h2"
        dataTestId="heading-agile-scrum-factory"
      />

      <CourseContent
        heading="The Toyota System: Small Batches, Kanban, and Takt Time"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="toyota-lean-origins"
        imageSrc="images/lms/pot-why/manufacturing/SDLC-Agile.png"
        imagePosition="right"
        imageAlt="The Agile Chimera: disparate tickets passing in isolation while breaking system consistency"
      >
        <p>
          Agile marketing claims it liberated software delivery from industrial Waterfall thinking. Yet examination of Scrum ceremonies, work boards, and delivery metrics reveals that Agile never abandoned the factory floor. The industry simply switched which plant it was copying.
        </p>
        <p>
          While Waterfall borrowed from civil construction and heavy steel mills, Agile took inspiration from post-World War II Japanese automotive manufacturingspecifically the <b>Toyota Production System (TPS)</b> pioneered by Taiichi Ohno and Eiji Toyoda.
        </p>
        <p>
          Facing severe capital shortages, Toyota could not fund the massive warehouses and giant production runs utilized by American competitors like Ford and General Motors. Ohno formulated "Lean" manufacturing around three shop-floor mechanisms:
        </p>
        <ul>
          <li><b>Small Batches:</b> Stamping out 50 car doors at a time instead of 5,000. If a stamping press develops a misalignment, the flaw spoils a tiny run rather than an entire warehouse.</li>
          <li><b>Kanban Cards:</b> Physical visual signboards positioned above assembly bins. A workstation was strictly forbidden from fabricating additional parts until the downstream station passed back a card requesting inventory.</li>
          <li><b>Takt Time:</b> A metronome-like operating pace calibrated directly to customer purchase rates, keeping the line humming at an unyielding, predictable tempo.</li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="The 1986 HBR Study: Car Plants and Copiers: 'Scrum'"
        headingLevel="h3"
        id="takeuchi-nonaka-scrum"
      >
        <p>
          In January 1986, Japanese organizational theorists Hirotaka Takeuchi and Ikujiro Nonaka published a landmark article in the <i>Harvard Business Review</i> titled <b>"The New New Product Development Game."</b>
        </p>
        <p>
          The authors did not study software teams. The research analyzed physical engineering pipelines at Honda, Canon, Epson, 3M, and Fuji-Xeroxenterprises producing car engines, copiers, cameras, and physical hardware.
        </p>
        <p>
          The study noted that traditional manufacturing operated like a relay race: one department finished a phase (Concept), handed the baton over a wall to the next group (Feasibility), and walked away. The fastest, most innovative teams operated like a rugby pack: a multidisciplinary unit moving together, passing the ball back and forth across the field as a single formation. Takeuchi and Nonaka called this the <b>"Scrum"</b> approach.
        </p>
        <p>
          The study focused on physical product design and manufacturing supply chains. Yet computing was desperate for relief from monolithic Waterfall delays, and software consultants adopted the metaphor wholesale.
        </p>
      </CourseContent>

      <CourseContent
        heading="The 1995 Software Translation: Factory Batches into Sprints"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="scrum-formalization-1995"
      >
        <p>
          At the OOPSLA conference in Austin, Texas, in 1995, Ken Schwaber and Jeff Sutherland presented the formal Scrum framework for software development. The model imported the shop-floor controls of Takeuchi, Nonaka, and the Toyota production line, swapped the manufacturing terms for software labels, and codified the modern delivery rhythm:
        </p>
        <ul>
          <li>Factory small-batch runs became <b>two-week Sprints</b>.</li>
          <li>Parts bins and replenishment signals became <b>Jira Kanban boards and Backlogs</b>.</li>
          <li>Piece-rate manufacturing quotas became <b>Story Points and Velocity tracking</b>.</li>
          <li>The factory assembly foreman became the <b>Scrum Master</b>.</li>
          <li>The production supervisor balancing parts orders became the <b>Product Owner</b>.</li>
        </ul>
        <p>
          The shift solved an executive dilemma: management no longer waited eighteen months to discover if an engineering initiative had failed. Working code was packaged and demonstrated every ten business days. Yet by importing the factory rhythm, software inherited an unspoken, devastating flaw.
        </p>
      </CourseContent>

      <CourseContent
        heading="Sprints: Mini-Waterfalls: Micro-Conveyor Belts"
        headingLevel="h3"
        id="mini-waterfalls-trap"
      >
        <p>
          Scrum promised to dismantle Waterfall's rigid phase gates. In practice, organizations merely compressed the calendar. Instead of enduring one massive 12-month Waterfall phase gate every year, engineering departments now endure <b>twenty-six miniature Waterfall conveyor belts</b> every single year.
        </p>
        <p>
          The standard two-week sprint demonstrates the compression:
        </p>
        <ul>
          <li><b>Days 1–3:</b> Developers debate tickets, clarify user stories, and establish branch structures. QA receives no deployed code to inspect.</li>
          <li><b>Days 4–7:</b> Developers write local code. QA drafts hypothetical test cases on spreadsheets or waits in limbo.</li>
          <li><b>Days 8–9:</b> Developers rush to fulfill sprint commitments, opening pull requests and merging half-integrated features into staging simultaneously.</li>
          <li><b>Day 10:</b> The QA squeeze. Testers receive thirty-six hours to verify two weeks of code before the sprint review and retrospective.</li>
        </ul>
        <p>
          The phase gates never vanished. They were compressed into an exhausting bi-weekly pressure cooker where quality is compromised just to drag cards across the board to "Done."
        </p>
      </CourseContent>

      <CourseContent
        heading="The Ticket Trap: 100% Sprint Velocity: Broken Product"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="ticket-trap-chimera"
      >
        <p>
          The most destructive side effect of the Agile factory import is <b>The Ticket Trap</b>. In Scrum, the atomic unit of delivery is the isolated user story ticket.
        </p>
        <p>
          Developers code strictly to the bulleted Acceptance Criteria (AC) on the assigned card. Testers are pressured to verify only those exact bullet points so the card moves to the completed column and sprint velocity satisfies management burndown charts.
        </p>
        <p>
          The result is the <b>Agile Chimera</b>: an application where every individual ticket passes verification in isolation, but the assembled product behaves like a monster stitched together from mismatched parts.
        </p>
        <p>
          Squad A completes a ticket adding a new date picker; the card passes criteria. Squad B completes a ticket modifying the checkout payload schema; the card passes criteria. But when a customer selects a date and clicks checkout, the application throws an unhandled promise rejection because delivery was measured on isolated cards rather than integrated product behavior.
        </p>
      </CourseContent>

      <Columns
        colorClass="lite-blue"
        heading="Story-Ticket Verification vs. Integrated Product Stewardship"
        headingLevel="h3"
        notes="Optimizing for ticket sign-offs creates isolated features. Real quality requires stewarding the integrated system."
        columns={[
          {
            title: "Story-Ticket Verification (The Factory Trap)",
            colorClass: "red-c",
            items: [
              "Limits inspection strictly to bulleted acceptance criteria on an isolated Jira card.",
              "Treats a 100% green sprint burndown chart as proof that the software is stable and ready to ship.",
              "Burns valuable days during mid-sprint code churn writing brittle manual test cases against changing UI branches.",
              "Assumes that because an adjacent squad's ticket passed in isolation, shared database tables remain uncorrupted.",
            ],
          },
          {
            title: "Integrated Product Stewardship (The POT Model)",
            colorClass: "green-c",
            items: [
              "Evaluates how code changes affect adjacent modules, data persistence, and shared network payloads.",
              "Treats user stories as temporary development scaffolding that disappears once the feature merges.",
              "Steps in after software is tangible and integrated to explore real runtime workflows across the full stack.",
              "Logs issues against broken system behavior, cross-service inconsistencies, and unhandled runtime states.",
            ],
          },
        ]}
      />

      <PrsnUttar
        heading="Agile & Scrum Hand-Me-Down"
        id="prsn-agile-scrum-factory"
        qaPairs={[
          {
            question: "Why did software developers embrace Scrum so enthusiastically if it was based on physical factories?",
            answer:
              "Multi-year Waterfall projects were disastrous. Entire companies faced bankruptcy spending three years writing documentation for systems obsolete before release. The Toyota Production System offered a proven way to stop over-planning, build in small increments, and surface delivery obstacles quickly. Software adopted Scrum because the framework solved the business problem of delivery speed, even though it never resolved the problem of software quality.",
          },
          {
            question: "Why does small-batch manufacturing logic fail to translate cleanly to writing software?",
            answer:
              "In a Toyota plant, small batches succeed because once the stamping die is calibrated, every car part in that batch is physically identical. Software development is not manufacturing identical parts; the work represents pure design and invention every single day. A two-week batch of code contains brand-new logic, unexpected side effects, and state mutations that interact with thousands of existing lines of code in unpredictable ways.",
          },
          {
            question: "How did Scrum change the day-to-day role of testing for the worse?",
            answer:
              "The framework caged testing inside the Jira ticket. Traditional QA was converted into an Acceptance Criteria verification assistant for developers. Testers were stripped of the time and authority to step back, examine the running software as an integrated ecosystem, and discover how features interact. If a ticket specifies 'button turns blue on hover' and the button turns blue, the tester faces pressure to sign off so sprint velocity remains high.",
          },
          {
            question: "What is the difference between a team hitting 100% velocity and shipping a high-quality product?",
            answer:
              "Velocity is purely an internal speed metric measuring how many estimated story points moved to the 'Done' column during a two-week window. A team can achieve 100% velocity by delivering ten isolated tickets that satisfy their individual acceptance criteria, while simultaneously corrupting database records, introducing latency bottlenecks, and breaking downstream customer journeys.",
          },
        ]}
      />
    </>
  );
}

export default memo(AgileScrumFactory);