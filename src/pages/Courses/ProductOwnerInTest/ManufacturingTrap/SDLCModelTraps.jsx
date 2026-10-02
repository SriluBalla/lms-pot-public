import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function SDLCModelTraps() {
  return (
    <>
      <Heading
        heading="QA Across Every SDLC Model"
        headingLevel="h2"
        id="sdlc-model-traps"
        />
      <CourseContent
        heading="QA Across Every SDLC Model: The Assumptions, Traps & ROI Reality"
        headingLevel="h3"
        id="sdlc-breakdown-intro"
      >
        <p>
          Every major software delivery methodology over the past six decades inherited the assembly-line mindset. By treating quality as a downstream gate, a ticket-checking chore, or a script-running pipeline, each model restricted testing to narrow verification boundaries and triggered a predictable collapse in return on investment.
        </p>
      </CourseContent>

      {/* 1. WATERFALL */}
      <CourseContent
        heading="1. Waterfall: The Late Phase-Gate Assembly Line"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="waterfall-trap"
        imageSrc="images/lms/pot/mTrap/SDLC-Waterfall.png"
        imagePosition="right"
        imageAlt="QA as a downstream bottleneck and gatekeeper in Waterfall"
      >
        <p><strong>The Core Assumption:</strong> Requirements can be frozen up front like construction blueprints, ensuring predictable delivery and zero defects.</p>
        <p><strong>The QA Restriction:</strong> Testing is quarantined to a dedicated phase after months of coding. Testers have zero visibility into running software during construction and no authority over system architecture.</p>
        <p><strong>The Expectation:</strong> A quality gatekeeper who inspects the finished software against the original PRD before production release.</p>
        <p><strong>The ROI Collapse:</strong> Architectural defects caught at the end of a 12-month cycle require costly redesigns of core database schemas and API contracts. Projects either run out of budget during stabilization or ship fragile software under launch deadline pressure.</p>
      </CourseContent>

      {/* 2. AGILE & SCRUM */}
      <CourseContent
        heading="2. Agile & Scrum: The Micro-Assembly Line (The Ticket Trap)"
        headingLevel="h3"
        colorClass="blue"
        id="agile-ticket-trap"
        imageSrc="images/lms/pot/mTrap/SDLC-Agile.png"
        imagePosition="left"
        imageAlt="The Chimera Monster: Squads building isolated ticket parts without seeing the product"
      >
        <p><strong>The Core Assumption:</strong> Slicing projects into two-week sprints and lightweight user stories eliminates documentation bloat and ensures agility.</p>
        <p><strong>The QA Restriction (The Ticket Trap):</strong> Scrum does not formally define a QA role. Testers become embedded &quot;story assistants,&quot; restricted to verifying the Acceptance Criteria of isolated Jira tickets within a 3-day testing window.</p>
        <p><strong>The Expectation:</strong> Rapid pass/fail sign-offs so sprint burndown charts stay green and velocity metrics satisfy management.</p>
        <p><strong>The ROI Collapse:</strong> <em>Local optimization yields systemic disintegration</em>. Teams build an uncoordinated &quot;Chimera&quot; product. Each squad hits 100% velocity while the cumulative application fractures—breaking multi-page user journeys, corrupting records, and introducing regressions.</p>
      </CourseContent>

      {/* 3. SCALED AGILE / SAFE */}
      <CourseContent
        heading="3. Scaled Agile (SAFe): Industrialized Agile Theater"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="safe-theater"
        imageSrc="images/lms/pot/mTrap/SDLC-Safe.png"
        imagePosition="right"
        imageAlt="Process bureaucracy drowning out technical truth"
      >
        <p><strong>The Core Assumption:</strong> Multi-layered enterprise governance, Program Increment (PI) planning, and Release Trains can coordinate hundreds of developers predictably.</p>
        <p><strong>The QA Restriction:</strong> Deep domain siloing. A tester on the Search squad is locked out of Payment environments or Identity databases. Quality is tracked through dependency boards and epic hierarchies rather than hands-on exploration of the living software.</p>
        <p><strong>The Expectation:</strong> Predictable enterprise throughput and aligned cross-service integration.</p>
        <p><strong>The ROI Collapse:</strong> <em>Agile Theater at massive expense</em>. Significant capital is spent on certifications and multi-day ceremonies while systemic reliability stagnates. Architectural defects fall between squad seams, leading to release delays and cross-team blame.</p>
      </CourseContent>

      {/* 4. DEVOPS & CI/CD */}
      <CourseContent
        heading="4. DevOps & Continuous Delivery: The Automation Delusion"
        headingLevel="h3"
        colorClass="blue"
        id="devops-delusion"
        imageSrc="images/lms/pot/mTrap/SDLC-DevOps.png"
        imagePosition="left"
        imageAlt="Overreliance on test scripts creating a false sense of security"
      >
        <p><strong>The Core Assumption:</strong> Since automated scripts execute steps faster than humans, replacing human exploratory testing with end-to-end automated pipelines guarantees continuous quality.</p>
        <p><strong>The QA Restriction (The Script Maintenance Tax):</strong> Testing teams are converted into script-maintenance laborers. Engineers spend 40% to 60% of their time updating fragile CSS selectors, resolving timing issues, and debugging flaky CI runs.</p>
        <p><strong>The Expectation:</strong> Zero-touch deployments where code flows automatically from pull request to production as long as tests are green.</p>
        <p><strong>The ROI Collapse:</strong> A brittle automated suite delivering a <b>false sense of security</b>. Automated scripts verify only known, expected paths. They cannot observe layout overlapping, cognitive friction, unhandled payload mutations, or subtle system decay.</p>
      </CourseContent>

      <Table
        heading="The 4 SDLC Models at a Glance"
        headingLevel="h3"
        colorClass="blue"
        headers={[
          "SDLC Model",
          "Core Assumption",
          "QA Trap / Restriction",
          "Expected Value",
          "The ROI Collapse Reality",
        ]}
        accessors={["model", "assumption", "restriction", "expected", "reality"]}
        rows={[
          {
            model: "Waterfall",
            assumption: "Requirements can be frozen upfront like civil blueprints.",
            restriction: "Downstream Phase Gate; testers isolated until code freeze.",
            expected: "Total defect prevention prior to release.",
            reality: "Late discovery of architectural defects; high rework costs and launch delays.",
          },
          {
            model: "Agile / Scrum",
            assumption: "2-week sprints and story points solve architectural complexity.",
            restriction: "The Ticket Trap; QA limited to checking isolated story Acceptance Criteria.",
            expected: "Rapid sprint burndown and verified incremental features.",
            reality: "Locally optimized tickets produce an uncoordinated Chimera product with deep regressions.",
          },
          {
            model: "Scaled Agile (SAFe)",
            assumption: "Corporate PI planning and Release Trains coordinate enterprise quality.",
            restriction: "Domain siloing; quality evaluated via dependency boards rather than running code.",
            expected: "Predictable enterprise alignment and cross-team synchronicity.",
            reality: "High ceremony overhead with minimal stability gains; systemic gaps go undetected between squads.",
          },
          {
            model: "DevOps & CI/CD",
            assumption: "Writing automated scripts to check every path replaces human testing.",
            restriction: "Script Maintenance Tax; engineering bandwidth spent fixing flaky UI checks.",
            expected: "Continuous, zero-touch deployment with high confidence.",
            reality: "Green build illusion; scripts verify known paths while unexpected production edge cases fail.",
          },
        ]}
      />

      <Callout variant="warning">
        <strong>The Structural Lesson:</strong> No process methodology can replace deep, human exploration of the living software. Whether the conveyor belt is 12 months long (Waterfall) or 2 weeks long (Scrum), isolating quality to checking predefined tickets produces unintegrated software.
      </Callout>

      <PrsnUttar
        heading="SDLC Model Traps"
        id="prsn-sdlc-traps"
        qaPairs={[
          {
            question: "Why does an organization hit 100% sprint velocity and green pipelines, yet customers complain of a broken app?",
            answer:
              "Because velocity measures tickets burned, not product value or system stability. Automated pipelines verify only that pre-written assertions did not throw an error on expected paths. Neither metric evaluates whether the end-to-end user workflow holds together, whether data integrity is preserved across database tables, or whether edge cases crash the running product.",
          },
          {
            question: "Why do modern Agile sprints replicate the factory conveyor belt rather than fixing it?",
            answer:
              "Agile merely replaced 12-month Waterfall conveyor belts with miniature two-week conveyor belts. By reducing quality to checking Acceptance Criteria on a single story ticket, testers are bound to micro-assembly steps. The ticket passes in isolation, but the overall product fractures into an uncoordinated Chimera system because no one is examining state persistence, network latencies, or end-to-end user workflows across service boundaries.",
          },
          {
            question: "How can enterprise teams break free from 'Agile Theater' in scaled frameworks like SAFe?",
            answer:
              "By decoupling quality stewardship from corporate ceremonies. Rather than spending workweeks managing dependency boards and sticky notes, a Product Owner in Test focuses on running software—mastering its database persistence, API contracts, and cross-service interactions to secure true product stability.",
          },
          {
            question: "Why is a 100% automated end-to-end test suite described as an 'Automation Delusion'?",
            answer:
              "Because automated checks can only confirm known, pre-programmed questions: 'Did this button return status 200?' They cannot explore, observe unexpected layout corruption, evaluate cognitive friction, or detect subtle silent failures where an API succeeds but the data row is malformed. Teams end up paying an exorbitant 'Script Maintenance Tax' just fixing brittle tests instead of learning how their product actually behaves.",
          },
        ]}
      />
    </>
  );
}

export default memo(SDLCModelTraps);