import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function IndustrialRoots() {
  return (
    <>
      <Heading
        heading="Planner vs. Doer Divide"
        headingLevel="h2"
      />
      <CourseContent
        colorClass="lite-blue-r"
        id="taylorism-division-of-labor"
        imageSrc="images/lms/pot-why/manufacturing/Manufacturing.png"
        imagePosition="right"
        imageAlt="Frederick Taylor timing industrial workers on the factory floor"
      >
        <p>
          Software development did not invent its own management rituals. The routines engineering teams live in every single weekbreaking work into estimated tickets, sizing work against a clock, and passing tasks between separate departmentstrace back to the 1880s and 1890s at Midvale Steel in Philadelphia, Pennsylvania.
        </p>
        <p>
          The central idea pioneered there was the deliberate separation of <b>the planners upstairs</b> from <b>the doers downstairs</b>. The planners held the complete architectural schematic, calculated tolerances, and dictated the exact sequence of steps. The doers were stripped of decision-making authority; the job required only the repeated execution of an allotted slice of physical movement without deviation.
        </p>
        <p>
          When computing emerged, companies adopted this exact organizational caste system. Business analysts and architects wrote master specifications, developers laid lines of code according to the sheet, and testers stood at the very end of the hall to verify whether the doers matched what the planners wrote. That artificial division shattered holistic product ownership before the first line of code ever compiled.
        </p>
      </CourseContent>

      <CourseContent
        heading="Frederick Taylor’s Stopwatch"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="taylorism-stopwatch"
      >
        <p>
          An engineer named Frederick Winslow Taylor pioneered <i>Scientific Management</i>. Taylor walked the shop floor with a clipboard and a stopwatch, timing manual movements down to the second. The central argument was simple: <b>separate mental planning from mechanical execution</b>.
        </p>
        <p>
          Upstairs, industrial engineers and architects drafted exact schematics and wrote step-by-step instructions. Downstairs, manual laborers executed those instructions without deviation. Laborers were not paid to think, redesign, or question architecture; performance was measured strictly on speed, throughput, and adherence to the sheet.
        </p>
        <p>
          Taylor’s model assumed that human judgment on the shop floor was a liability rather than an asset. By turning every task into a standardized, timed micro-movement, management believed the organization could achieve total predictability and eliminate waste.
        </p>
      </CourseContent>

      <CourseContent
        heading="Henry Ford’s Moving Line: Locking Labor to the Conveyor Belt"
        headingLevel="h3"
        id="ford-conveyor-belt"
      >
        <p>
          In 1913, at the Highland Park plant in Michigan, Henry Ford took Taylor's division of labor and locked it onto a mechanical conveyor belt. Prior to Ford, skilled craftsmen assembled vehicles by walking around a stationary chassis, filing and hand-fitting each component.
        </p>
        <p>
          Ford eliminated craftsmanship in favor of extreme specialization. The chassis was pulled down a track at an unyielding speed. Each laborer stayed in one fixed station, performing a single, repetitive mechanical tasktightening two bolts or sliding on one wheel hubwithin an allotted time window.
        </p>
        <p>
          The moving assembly line made mass production possible and slashed vehicle assembly time from twelve hours to ninety-three minutes. But the system also locked in a rigid operating principle: work moves strictly in one direction, at a fixed pace, down a sequential pipeline.
        </p>
      </CourseContent>

      <CourseContent
        heading="Walter Shewhart’s Calipers: Statistical Process Control & End-of-Line Inspection"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="shewhart-quality-control"
      >
        <p>
          By the 1920s, churning out thousands of identical parts created a massive challenge: preventing flawed pieces from jamming finished assemblies. At Western Electric’s Hawthorne Works in Cicero, Illinois, physicist and statistician Walter A. Shewhart answered by inventing <b>Statistical Process Control (SPC)</b> and modern downstream Quality Control (QC).
        </p>
        <p>
          Shewhart recognized that physical machines wear down, metal expands with heat, and cutting tools lose an edge. The solution relied on mathematical sampling: measuring finished parts against static dimensional limits using calipers, micrometers, and pass/fail criteria.
        </p>
        <p>
          This established the classic industrial quality pattern:
        </p>
        <ul>
          <li><b>Frozen Blueprint:</b> Schematics and acceptable tolerances are locked before the machines turn on.</li>
          <li><b>Identical Repetition:</b> The factory stamps out thousands of identical widgets from standard raw materials like steel and copper.</li>
          <li><b>The Downstream Inspector:</b> A dedicated inspector stands at the end of the belt. If a piece misses tolerance, the piece gets tossed into a scrap bin. The stamping press upstream keeps running uninterrupted.</li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="The 1960s Mainframe Punch Cards"
        headingLevel="h3"
        id="mainframe-crisis-import"
      >
        <p>
          During the 1960s computing boom, programming transitioned from an academic novelty into mission-critical infrastructure for aerospace, defense, and banking. Writing software suddenly required massive corporate capital.
        </p>
        <p>
          Running code during this era was physically punishing. Software was punched onto cardboard punch cards and hand-fed into room-sized mainframes like the IBM System/360. Machine time was booked days in advance and cost hundreds of dollars an hour. A single typo on card 350 ruined the batch, crashed the compilation run, and wiped out the day's budget.
        </p>
        <p>
          Corporate boards demanded predictability, but computing lacked an established management discipline. The directors hired to lead early data-processing departments were civil, mechanical, and electrical engineersprofessionals whose training came from pouring concrete, erecting bridges, and running manufacturing floors.
        </p>
        <p>
          Leadership mapped programming to the only paradigm already trusted: treat requirements like concrete blueprints, coders like assembly-line laborers, and testing like an end-of-line inspection station.
        </p>
      </CourseContent>

      <Callout type="warning">
        <strong>The Physical Production Assumption:</strong> In a factory, Quality Control checks reproduction fidelity on identical units. If part #500 is bent, the inspector tosses the part into a scrap bin without retooling the factory. Software is never mass-produced; every line of code represents pure design and invention. Attempting to inspect living logic at the end of an assembly conveyor blinds teams to systemic architecture and turns testers into release bottlenecks.
      </Callout>

      <PrsnUttar
        heading="Planner vs. Doer"
        id="prsn-industrial-roots"
        qaPairs={[
          {
            question: "Why does the 'Planner vs. Doer' divide break down so badly when applied to software?",
            answer:
              "In a factory, the planner understands the physics of steel and drafts a blueprint that physical materials obey. In software, requirements are merely guesses about how human beings and distributed systems will interact. Forbidding the developers and testers from challenging the architecture and forcing mechanical execution to paper specifications leaves the organization blind to whether the running software makes sense in reality.",
          },
          {
            question: "How did Taylor's stopwatch timing evolve into modern Story Points and Sprint Velocity?",
            answer:
              "Taylor believed management could measure any manual task down to the second and govern workers through piece-rate quotas. Modern software managers apply this exact mechanism when sizing Jira tickets with story points and tracking sprint velocity on a burndown chart. Sizing creative architectural problem-solving against story points treats engineering like an assembly worker stamping brackets against the clock.",
          },
          {
            question: "Why did 1960s mainframe software leaders borrow factory management models instead of building something tailored for software?",
            answer:
              "Computing was completely new, and leadership lacked an indigenous playbook for digital systems. The executives approving budgets came from civil, mechanical, and industrial backgrounds. Mainframes cost millions and punch cards offered zero second chances. Mapping software development to blueprints, conveyor belts, and final inspection gates gave leadership a familiar management language corporate boards already trusted.",
          },
          {
            question: "How did factory Statistical Process Control (SPC) become the foundation for software QA?",
            answer:
              "Shewhart developed SPC in the 1920s to catch physical deviations in manufactured parts using statistical sampling and end-of-line tolerances. When software engineering emerged, management mistook code for physical manufacturing materials, assuming that software defects were random assembly deviations caught by post-build inspectors running a checklist. Code is not metal; logic does not suffer from physical tool wear.",
          },
          {
            question: "If Quality Control worked so well for cars and planes, why does the model fail on software?",
            answer:
              "Factories focus on reproduction. Once tooling is locked, the plant stamps out thousands of identical items, and defective parts get discarded straight into a scrap bin without rewiring the factory. Software development is continuous design. When a broken flow or flawed assumption surfaces at the end of a cycle, the team cannot discard a bad copythe defect requires restructuring database schemas, API contracts, and core architecture while the release clock expires.",
          },
          {
            question: "How does the Product Owner in Test (POT) overcome the Planner vs. Doer split today?",
            answer:
              "The POT shatters the division by refusing to act as a downstream worker verifying ticket checklists. Instead of waiting for finished code to inspect against static Jira tickets, the POT operates with full product literacyauditing data contracts, inspecting API payloads, verifying database persistence, and acting as an independent guardian of product truth across the running system.",
          },
        ]}
      />
    </>
  );
}

export default memo(IndustrialRoots);