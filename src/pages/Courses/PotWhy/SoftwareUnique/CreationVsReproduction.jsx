import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Columns from "@components/Course/Columns";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function CreationVsReproduction() {
  return (
    <>
      <Heading
        heading="Creation vs. Reproduction"
        headingLevel="h2"
      />
      <CourseContent
        heading="The Economic and Mechanical Divide"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="creation-vs-reproduction"
        imageSrc="images/lms/pot-why/softwareUnique/SoftwareCostsZero.png"
        imagePosition="right"
        imageAlt="Industrial mass reproduction versus continuous software invention"
      >
        <p>
          Every borrowed delivery framework fails testing for the exact same reason: it confuses <b>physical reproduction</b> with <b>continuous software creation</b>.
        </p>
        <p>
          In a physical manufacturing plant, the capital cost lies in reproduction. An automaker spends years and millions of dollars designing a chassis, calibrating stamping dies, and setting up tooling machinery. Once that die is locked, stamping out 50,000 identical steel doors is routine, mechanical, and cheap per unit. The cost lives in sheet metal, machine maintenance, electricity, and assembly labor.
        </p>
        <p>
          In software, reproduction cost is zero dollars ($0). Compiling an artifact, cloning a repository, spinning up a container, or deploying a release across ten cloud clusters takes seconds and costs fractions of a cent. Software delivery is not mass reproduction; it is 100% design and invention every single day.
        </p>
        <p>
          Every sprint, every pull request, and every merged branch introduces combinations of application logic, database migrations, and dynamic state mutations that have never existed in that exact configuration before.
        </p>
      </CourseContent>

      <CourseContent
        heading="Scrap Bins vs. Structural Demolition"
        headingLevel="h3"
        id="scrap-vs-demolition"
      >
        <p>
          Because physical manufacturing focuses on reproducing identical units, Walter Shewhart’s downstream inspection model works. If an inspector at an electrical relay plant catches a bent brass contact pin on unit #4,200, the inspector drops it into a scrap bin. The machine keeps running, the assembly line does not pause, and the stamping blueprints remain completely valid.
        </p>
        <p>
          In software, there is no scrap bin:
        </p>
        <ul>
          <li>
            <strong>The Defect Lives in the Blueprint:</strong> When testing discovers that a checkout service drops customer order payloads under load, the issue is not a bad physical copy. The defect is baked directly into the blueprint itself—the code, the service contract, or the relational schema.
          </li>
          <li>
            <strong>Architectural Demolition:</strong> A broken build cannot simply be discarded into a dumpster to grab an identical copy from the belt. Fixing the problem requires structural demolition: refactoring relational schemas, rewriting payload contracts, rewriting state machines, and re-migrating live records while release deadlines tick down.
          </li>
        </ul>
      </CourseContent>

      <Columns
        heading="Mismatched Mechanics: Physical QC vs. Living Software"
        columns={[
          {
            colorClass: "purple-c",
            title: "Physical Manufacturing (Reproduction)",
            itemsAs: "ul",
            marker: "dash",
            items: [
              <>
                <strong>Cost Model</strong> – massive upfront capital for tooling; high physical costs to stamp out each duplicate unit.
              </>,
              <>
                <strong>Design Phase</strong> – R&amp;D is frozen solid before the assembly line turns on. The machine never invents new parts on the fly.
              </>,
              <>
                <strong>Inspection Strategy</strong> – downstream calipers and checklists measuring physical tolerances on identical units.
              </>,
              <>
                <strong>Failure Handling</strong> – localized scrap. Defective parts drop into a bin without retooling the plant.
              </>,
            ],
          },
          {
            colorClass: "blue-c",
            title: "Software Engineering (Pure Invention)",
            itemsAs: "ul",
            marker: "check",
            items: [
              <>
                <strong>Cost Model</strong> – design-heavy R&amp;D every single day; physical reproduction and deployment cost exactly zero ($0).
              </>,
              <>
                <strong>Design Phase</strong> – continuous invention. Every commit, schema migration, and API call introduces brand-new logic.
              </>,
              <>
                <strong>Inspection Strategy</strong> – empirical exploration auditing dynamic contracts, state changes, and live data persistence.
              </>,
              <>
                <strong>Failure Handling</strong> – architectural demolition. Flaws live in the blueprint, requiring code and schema rewrites.
              </>,
            ],
          },
        ]}
      />

      <Callout type="warning">
        <strong>The Blueprint Fallacy:</strong> In a factory, the blueprint is proven and unchanging; only the physical execution might drift. In software, every release is an unproven blueprint deployed to production. Attempting to inspect software at the end of a sprint conveyor belt using a paper checklist assumes the machine is just stamping copies—blinding the team to structural failures across the stack.
      </Callout>

      <PrsnUttar
        heading="Creation vs. Reproduction"
        id="prsn-creation-reproduction"
        qaPairs={[
          {
            question: "Why do engineering leaders still track software teams like factory workers stamping parts?",
            answer:
              "Physical manufacturing has two centuries of accounting precedent. Executive boards understand assembly lines, piece-rate quotas, and factory takt time. When corporate leaders needed ways to measure software output, they mapped user stories to factory widgets and velocity to assembly quotas. It creates a comfortable illusion of industrial predictability, even though abstract logic shares none of the physical properties of stamped metal.",
          },
          {
            question: "If copying software costs zero dollars, why does fixing defects late in the release cycle cost so much?",
            answer:
              "Because a software defect is never an isolated bad copy—it is an error in the design itself. Finding a concurrency failure, an API mismatch, or a data-corruption bug right before release requires opening up the core blueprint, refactoring services, modifying database tables, and re-testing downstream dependencies under intense time pressure.",
          },
          {
            question: "Why can't automated unit tests prevent the need for exploratory testing across the running product?",
            answer:
              "Unit tests confirm that isolated pieces of code return expected values under pre-arranged conditions. They test the parts in isolation, not the living vehicle on the road. Unit tests cannot observe visual clipping, detect race conditions under uneven networks, surface session timeouts across browser tabs, or uncover business logic contradictions across integrated systems.",
          },
          {
            question: "How does the Product Owner in Test (POT) operate within this reality?",
            answer:
              "The POT recognizes that every deployed build is an unproven experiment. Instead of checking off static acceptance boxes like a line inspector, the POT explores the running application across the full 360° stack—verifying UI presentation, intercepting network payloads, and auditing database persistence to uncover operational truth.",
          },
        ]}
      />
    </>
  );
}

export default memo(CreationVsReproduction);