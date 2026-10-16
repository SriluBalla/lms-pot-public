import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import Table from "@components/Course/Table";
import { memo } from "react";

function TheGreatMismatch() {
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
        imageSrc="images/lms/pot-why/manufacturing/CreationVsReproduction.png"
        imagePosition="right"
        imageAlt="Physical mass production of stamped parts versus continuous software invention"
      >
        <p>
          Every borrowed SDLCWaterfall, Scrum, SAFe, and CI/CDfails testing for the exact same reason: the frameworks confuse <b>manufacturing reproduction</b> with <b>continuous software creation</b>.
        </p>
        <p>
          In a physical plant, the central challenge is reproduction. Automakers invest millions designing a stamping die and calibrating assembly machinery upfront. Once that tooling is locked, stamping out 50,000 identical steel doors is mechanical, repetitive, and cheap per unit. The expenditure lies in physical steel, machine wear, and labor hours.
        </p>
        <p>
          In software, reproduction cost is zero. Compiling a build, containerizing an image, or deploying across a cluster costs fractions of a cent and executes in seconds. Software development represents continuous design and invention from start to finish. Every sprint, every branch, and every merged pull request introduces bespoke logic that never existed before.
        </p>
        <p>
          Attempting to govern continuous creative invention using assembly-line checkpoints is like running an architectural firm like a brick factory. The process produces an illusion of manufacturing throughput while blinding the organization to whether the building can actually stand.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Reusability Myth: Physical Bolts vs. Dynamic Components"
        headingLevel="h3"
        colorClass="head-color"
        id="reusability-myth"
      >
        <p>
          Industrial management relies on standardized, interchangeable parts. In 1801, Eli Whitney popularized interchangeable musket parts; in the 1900s, Ford perfected the standardized 10mm bolt. A steel bolt behaves identically whether tightened into an engine block, a truck bed, or a suspension arm. The metal obeys static laws of metallurgy and physics.
        </p>
        <p>
          Software theorists attempted to mirror this by promoting "reusable components," "shared microservices," and "modular libraries" like modular blocks. Yet code does not obey physical invariance:
        </p>
        <ul>
          <li><b>Dynamic Runtime Environments:</b> A React date-picker component does not live in a vacuum. The component interacts with local browser caches, mobile viewports, varying network latencies, and operating system localization settings.</li>
          <li><b>Mutable State & Payloads:</b> Introducing an authentication library or payment gateway into a new checkout flow triggers race conditions, database transaction locks, and schema mismatches that never existed in an isolated sandbox.</li>
        </ul>
        <p>
          Software parts are not inert pieces of metal. Components operate as live, state-mutating contracts that behave differently in every single runtime context.
        </p>
      </CourseContent>

      <CourseContent
        heading="Scrap Bins vs. Schema Refactoring: The Brutal Cost of Late Discovery"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="scrap-vs-refactoring"
      >
        <p>
          In physical manufacturing, Walter Shewhart’s downstream inspection model works because scrap remains localized. If an inspector at Western Electric spots a bent brass relay pin, the part gets discarded into a scrap bin and the line keeps moving. The stamping press does not require dismantling, the factory blueprints remain valid, and the scrap cost represents a tiny fraction of daily operating expense.
        </p>
        <p>
          In software, there is no scrap bin:
        </p>
        <ul>
          <li><b>The Defect Lives in the Blueprint:</b> When an end-of-line tester discovers that an API endpoint drops order records under heavy load, the flaw is not a defective copy. The defect resides in the original architectural design.</li>
          <li><b>Architectural Demolition:</b> A broken build cannot simply be discarded into a dumpster to pick up another copy. Resolving the defect requires restructuring relational database schemas, rewriting API payload contracts, re-migrating live records, and altering shared state stores while launch marketing deadlines expire.</li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="Master Matrix: The 4 Borrowed SDLCs and the Testing Collapse"
        headingLevel="h3"
        colorClass="head-color"
        id="sdlc-master-matrix"
      >
        <p>
          Below is the historical lineage of how major industrial frameworks were transplanted into software, the factory assumption each model carried, and how each systematically broke the testing discipline:
        </p>

        <Table
          headers={["SDLC Model", "Industrial Origin", "Core Factory Assumption", "Testing Restriction", "Why the Model Collapses"]}
          rows={[
            [
              "Waterfall",
              "Civil Engineering & Concrete Blueprints (1960s)",
              "Requirements can be completely frozen upfront before construction starts.",
              "Quarantined behind a late-stage phase gate; zero input into early architecture.",
              "Late-discovery catastrophe: fixing systemic flaws at the end costs 100x more than during design.",
            ],
            [
              "Agile & Scrum",
              "Toyota Production System & Lean Batches (1986–1995)",
              "Small batches and takt-time quotas expose defects quickly without warehousing.",
              "The Ticket Trap: testers verified narrow acceptance checkboxes on isolated 2-week cards.",
              "The Agile Chimera: teams hit 100% sprint velocity while shipping an uncoordinated, fractured product.",
            ],
            [
              "Scaled Agile (SAFe)",
              "Multi-Tier Industrial Supply Chains (2010s)",
              "Coordinating hundreds of suppliers requires multi-tier master planning calendars.",
              "Testers siloed inside narrow feature teams; blocked from seeing end-to-end data flows.",
              "Agile Theater: managing paper dependency yarn boards while the integrated system rots unverified.",
            ],
            [
              "DevOps & CI/CD",
              "Robotic Assembly Arms & Optical Sorting (2010s–Present)",
              "Automated optical cameras can verify production quality with zero human touch.",
              "Testers converted into automation maintenance crews fixing brittle UI locators.",
              "The Automation Delusion: green test suites give false confidence while blind to visual and database failures.",
            ],
          ]}
        />
      </CourseContent>

      <Callout type="warning">
        <strong>The Scapegoat Dilemma:</strong> In every borrowed model, testing is positioned as an end-of-line inspection station. When software launches smoothly, testing is treated as an invisible cost center. But when production inevitably breaks due to uncoordinated architectural decisions made weeks earlier, the tester who signed off on the ticket receives the blame. Escaping this cycle requires stepping off the assembly line entirely.
      </Callout>

      <PrsnUttar
        heading="Industrial Mismatch"
        id="prsn-the-great-mismatch"
        qaPairs={[
          {
            question: "Why did software engineering spend sixty years copying factories instead of creating its own model?",
            answer:
              "Software development was young, abstract, and intimidating to business executives needing to justify multi-million-dollar budgets. Factories and civil engineering provided two centuries of mathematical modeling, tangible physical assets, and predictable accounting sheets. Leadership copied factory terminology because the terms sounded rigorous, safe, and familiar to corporate boardseven though digital logic shares almost zero physical properties with stamped steel.",
          },
          {
            question: "If all four SDLC models break testing, how does software ever successfully ship?",
            answer:
              "Software succeeds in spite of these frameworks, not because of them. Successful products reach production through the uncredited effort of engineers and testers who quietly bypass process rules: jumping across squad boundaries, inspecting live databases without permission, exploring running environments directly, and auditing API payloads long after sprint tickets were declared 'Done.'",
          },
          {
            question: "Can automation ever replace human exploratory testing in software?",
            answer:
              "Never. Automation operates as deterministic checking: executing pre-programmed instructions to verify whether condition X equals Y. Scripts cannot observe visual layout corruption, evaluate cognitive friction, detect performance drag, or investigate exploratory edge-case data flows. Automation protects established baselines; only human intelligence can test and explore an evolving digital product.",
          },
          {
            question: "What is the primary operational shift from Traditional QA to the Product Owner in Test (POT)?",
            answer:
              "Traditional QA acts like an assembly-line inspector checking acceptance criteria checkboxes on isolated Jira cards. A Product Owner in Test (POT) rejects the conveyor belt entirely. The POT steps in once working software is tangible and integrated, auditing the product across UI, API, and database layers, and codifying functional truth into living Check Cases that serve as permanent operational blueprints.",
          },
        ]}
      />
    </>
  );
}

export default memo(TheGreatMismatch);