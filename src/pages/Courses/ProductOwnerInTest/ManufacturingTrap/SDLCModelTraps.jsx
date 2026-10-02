import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function SDLCModelTraps() {
  return (
    <>
      
      <Heading
        heading="QA Across Every SDLC Model"
        headingLevel="h2"
        dataTestId="heading-sdlc-traps"
        />
      <CourseContent
        heading="The Assumptions, Traps & ROI Reality"
        headingLevel="h3"
        id="sdlc-breakdown-intro"
      >
        <p>
          Every major software delivery methodology over the past six decades inherited the assembly-line mindset. By treating quality as a downstream gate or a ticket-checking chore, each model restricted the testing discipline and triggered a predictable collapse in return on investment.
        </p>
      </CourseContent>

      {/* 1. WATERFALL */}
      <CourseContent
        heading="1. Waterfall: The Late Phase-Gate Assembly Line"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="waterfall-trap"
        imageSrc="images/why/finalStep.png"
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
        imageSrc="images/why/chimera.png"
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
        imageSrc="images/why/bomb.png"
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
        imageSrc="images/why/automation.png"
        imagePosition="left"
        imageAlt="Overreliance on test scripts creating a false sense of security"
      >
        <p><strong>The Core Assumption:</strong> Since automated scripts execute steps faster than humans, replacing human exploratory testing with end-to-end automated pipelines guarantees continuous quality.</p>
        <p><strong>The QA Restriction (The Script Maintenance Tax):</strong> Testing teams are converted into script-maintenance laborers. Engineers spend 40% to 60% of their time updating fragile CSS selectors, resolving timing issues, and debugging flaky CI runs.</p>
        <p><strong>The Expectation:</strong> Zero-touch deployments where code flows automatically from pull request to production as long as tests are green.</p>
        <p><strong>The ROI Collapse:</strong> A brittle automated suite delivering a <b>false sense of security</b>. Automated scripts verify only known, expected paths. They cannot observe layout overlapping, cognitive friction, unhandled payload mutations, or subtle system decay.</p>
      </CourseContent>

      <PrsnUttar
        heading="Probing SDLC Traps"
        id="prsn-sdlc-traps"
        qaPairs={[
          {
            question: "Why does an organization hit 100% sprint velocity and green pipelines, yet customers complain of a broken app?",
            answer:
              "Because velocity measures tickets burned, not product value or system stability. Pipelines verify that pre-written assertions did not trigger an error. Neither metric measures whether user workflows make sense, whether data integrity is preserved across integrations, or whether edge-case race conditions exist.",
          },
          {
            question: "How can enterprise teams break free from 'Agile Theater' in scaled frameworks?",
            answer:
              "By decoupling quality stewardship from corporate ceremonies. Rather than spending entire workweeks managing dependency sticky notes, a Scaled POT focuses on their specific module—mastering its database persistence, API contracts, and user interactions to secure real product stability.",
          },
        ]}
      />
    </>
  );
}

export default memo(SDLCModelTraps);