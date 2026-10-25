import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function CheckCaseIntro() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="check-case-intro-title"
        heading="Introducing Check Cases"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="testing-vs-checking"
        imageSrc="images/lms/checkcase/intro/CheckvsTest.png"
        imageAlt="Checking contrasted with human exploratory testing"
        imagePosition="right"
        colorClass="lite-blue-r"
      >
        <p>
          In the POT methodology, a strict boundary separates two distinct activities:
          <strong> Anything scripted is a check; only humans can TEST.</strong>
        </p>

        <p>
          <strong>Testing</strong> is a human-centric investigation into <em>how</em> a system works.
          It requires intuition, technical empathy, and the ability to evaluate a feature under real-world runtime conditions.
          Challenging unstated assumptions and navigating the Settled Threshold to discover actual system behavior is an exclusively human capability.
        </p>

        <p>
          Once human testing has uncovered and mapped system reality, the most
          <strong> efficient way to CHECK</strong> that state is established. At that boundary,
          investigation concludes and <strong>preservation</strong> begins.
        </p>
      </CourseContent>

      <Callout type="info" id="why-check-case-callout">
        <strong>The Origin of the Term:</strong> The term &quot;Test Case&quot; is discarded because the discovery phase has already concluded.
        A <strong>Check Case</strong> is the high-precision artifact engineered to verify that matured, discovered product reality remains intact.
      </Callout>

      <Callout type="tip" id="real-world-application-callout">
        <strong>Operational Divide:</strong> Stepping through a pre-calculated script constitutes checking. Exploring system boundaries, questioning architectural seams, and establishing that script constitutes <strong>Testing</strong>.
      </Callout>

      {/* 3. Defining the Artifact */}
      <CourseContent
        id="check-case-definition"
        heading="The High-Standard Artifact"
        colorClass="lite-blue-r"
      >
        <p>
          While delivery teams frequently use &quot;Test Case&quot; as a generic label, that term lacks the technical precision
          required for modern systems engineering. The POT methodology implements the <strong>Check Case (CC)</strong>.
        </p>

        <p>
          A Check Case represents the <strong>preservation of matured system knowledge</strong>. It
          documents the &quot;As-Built&quot; state of the product—the definitive technical manual
          detailing how software actually behaves in execution across the interface, network payloads, and database records.
        </p>
      </CourseContent>

      <Callout type="info" id="precision-over-volume-callout">
        <strong>Precision Over Volume:</strong> Check Cases and Test Cases are fundamentally distinct. One serves open exploration;
        the other serves permanent, repeatable verification.
      </Callout>

      {/* 4. The Three Pillars */}
      <CourseContent
        id="three-pillars-check-case"
        heading="The Three Pillars of Check Case Architecture"
        colorClass="lite-blue-r"
      >
        <p>
          Superficial documentation creates technical liability.
          A Check Case adheres to strict structural standards governed by the
          <strong> Three Pillars of Truth</strong>—the non-negotiable architectural requirements
          that distinguish a Check Case from disposable sprint scripts:
        </p>

        <ul>
          <li>
            <strong>Product Belonging Over Ticket Association:</strong> Check Cases reside in a permanent functional hierarchy mapped to application architecture, not ephemeral Jira sprint cards.
          </li>
          <li>
            <strong>Empirical As-Built Truth:</strong> Content records verified runtime behavior across UI, API, and DB layers, completely divorced from speculative paper requirements.
          </li>
          <li>
            <strong>Robot-Proof Determinism:</strong> Steps use standardized Type-First syntax and decoupled state criteria so any third party or automated engine executes without ambiguity.
          </li>
        </ul>

        <p>
          This represents a decisive shift in operational focus: transitioning from
          <strong> project workers</strong> clearing sprint tickets to
          <strong> product governors</strong> maintaining the definitive functional blueprint of the software.
        </p>
      </CourseContent>

      {/* 5. The Comparison Table */}
      <Table
        id="lifecycle-comparison-table"
        heading="Evolution of Efficiency: Traditional TC vs. POT Life Cycle"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={["Phase", "Traditional TC Approach", "POT Life Cycle Approach"]}
        accessors={["phase", "traditional", "pot"]}
        rows={[
          {
            phase: <strong>Start</strong>,
            traditional:
              "Authored from a Jira ticket—documenting a speculative wishlist before working code exists.",
            pot: "Authored after exploring settled software—documenting the 'As-Built' reality after crossing the Settled Threshold.",
          },
          {
            phase: <strong>Structure</strong>,
            traditional:
              "A flat, disorganised collection of procedural steps that becomes unmanageable as the repository grows.",
            pot: "A structured, functional hierarchy where every Check Case holds an address within the product architecture.",
          },
          {
            phase: <strong>Data</strong>,
            traditional:
              "Relies on passive assumptions ('User is logged in') and hardcoded staging IDs that rot quickly.",
            pot: "Integrates deterministic setup logic; prerequisites link to decoupled Master Data queries and verified database states.",
          },
          {
            phase: <strong>Maintenance</strong>,
            traditional:
              "Neglected post-release, resulting in massive documentation debt and suites filled with obsolete checks.",
            pot: "Continuous gardening; pruning, refactoring, and updating cases alongside running software changes.",
          },
          {
            phase: <strong>Result</strong>,
            traditional:
              "A superficial Pass/Fail status that confirms ticket wording while remaining blind to architectural health.",
            pot: "A high-resolution living manual of the entire product with immediate diagnostic clarity during regressions.",
          },
        ]}
      />

      {/* 6. The Critique */}
      <CourseContent
        id="critique-section"
        heading="The Critique: Why Traditional TCs Fail"
        imageSrc="images/lms/checkcase/intro/CheckvsTest2.png"
        imageAlt="Deconstructing traditional test case failure modes"
        imagePosition="right"
        colorClass="lite-blue-r"
      >
        <p>
          In typical delivery environments, <strong>Test Cases (TCs)</strong> are treated as disposable sprint artifacts—drafted against a ticket, executed once or twice, and abandoned in unmaintained suites.
          This process creates chronic <strong>Documentation Debt</strong>.
        </p>

        <h3>The Requirement Trap</h3>
        <p>
          Documentation authored against a PRD or design mock <em>prior</em> to working code records
          <strong> intent</strong>, not reality. When code pivots mid-sprint, pre-authored documentation
          becomes instant technical debt, forcing practitioners to evaluate software against phantom expectations.
        </p>

        <h3>The Release Expiry &amp; &quot;Zombie TCs&quot;</h3>
        <p>
          Traditional test cases operate on a transactional model tied strictly to sprint releases. Once deployed, the test artifacts are considered complete. As features evolve, static scripts transform into <strong>&quot;Zombie TCs&quot;</strong>—cases that continue to log green passes while no longer reflecting how the feature actually operates in production.
        </p>

        <h3>The Gatekeeper Burden</h3>
        <p>
          Traditional verification functions as a ceremonial release gate, imposing a binary Pass/Fail mindset that provides zero insight into underlying system health. Quality engineering demands <strong>visibility</strong>: transitioning from an operational bottleneck into the provider of an authoritative, full-stack product map.
        </p>
      </CourseContent>

      <Callout type="tip" id="pot-standard-intent-callout">
        <strong>The POT Standard:</strong> Specifications describe intent; running binaries dictate empirical truth. A Check Case is codified only after behavior has reached the Settled Threshold.
      </Callout>

      <Callout type="tip" id="pot-standard-asset-callout">
        <strong>Asset Integrity:</strong> Product documentation is an enduring asset. If a workflow exists in running software, a corresponding Check Case must persist within the suite.
      </Callout>

      <Callout type="warning" id="documentation-debt-callout">
        <strong>Documentation Debt:</strong> When test artifacts originate from speculative wishlists and expire at release, they become operational liabilities. Quality governance requires a continuous lifecycle of knowledge preservation to keep verification suites lean, precise, and authoritative.
      </Callout>

      {/* 7. Comparison Table: Requirement Trap vs Solution */}
      <Table
        id="requirement-trap-vs-solution"
        heading="The Requirement Trap vs. The Product Belonging Solution"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={["Feature", 'The "Requirement" Trap (TC)', "The Product Belonging Solution (CC)"]}
        accessors={["feature", "trap", "solution"]}
        rows={[
          {
            feature: <strong>Focus</strong>,
            trap: "Documenting Intent: Authored against PRDs or mocks; mid-sprint pivots produce instant inaccuracies.",
            solution: "Documenting Reality: Authored through empirical observation of running software; records verified runtime state.",
          },
          {
            feature: <strong>Lifespan</strong>,
            trap: "Release Expiry: Bound to a sprint ticket; documentation drifts the moment delivery concludes.",
            solution: "Living Lifecycle: Bound to the product architecture; continuously maintained to mirror running software.",
          },
          {
            feature: <strong>Ownership</strong>,
            trap: "Transactional: Focused on clearing immediate sprint hurdles and ticket checkboxes.",
            solution: "Architectural: Focused on maintaining the 'As-Built' blueprint as a permanent knowledge base.",
          },
        ]}
      />

      {/* 8. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="critique-qa"
        heading="Introduction to Check Cases"
        qaPairs={[
          {
            question: "If automated scripts cannot test, why is test automation prioritized so heavily across the industry?",
            answer:
              "Automation executes checks to liberate human practitioners for genuine testing. Scripted runners verify deterministic logic—such as confirming that a computation evaluates correctly. Human investigation is required to discover whether that computation satisfies real-world user intent and handles system failures cleanly.",
          },
          {
            question: "If test cases are not authored against requirements upfront, how are bugs identified during development?",
            answer:
              "Requirements serve as hypotheses to challenge during exploratory testing, not as pre-written test scripts. Check Cases are codified only after behavior crosses the Settled Threshold. Verification records the actual landing, not the speculative flight plan.",
          },
          {
            question: "Why are passing scripts categorized as 'Zombie TCs' if they execute successfully?",
            answer:
              "A pass verifies only that a specific assertion was satisfied, but software continuously evolves. Legacy test cases frequently pass against obsolete assertions while adjacent database constraints, API schemas, or UI states have drifted entirely away from the original implementation.",
          },
          {
            question: "What transforms a Check Case into a durable asset compared to a ticket test case?",
            answer:
              "A Check Case is decoupled from sprint lifecycles and mapped directly into the product hierarchy. Rather than being archived when a card closes, the Check Case is continuously gardened to reflect updates across the user interface, API endpoints, and persistent records, remaining valid across long product lifecycles.",
          },
          {
            question: "How does the Settled Threshold protect quality engineering bandwidth?",
            answer:
              "Authoring structured verification artifacts while code churn is active mid-sprint wastes time on temporary implementations. Waiting for integration builds to settle eliminates documentation churn, focusing engineering effort strictly on durable, verifiable behaviors.",
          },
          {
            question: "Why does verifying only happy-path acceptance criteria create a false sense of security?",
            answer:
              "Acceptance criteria define what was remembered during backlog refinement. Real-world failures stem from what was omitted: race conditions, unhandled network dropped packets, caching inconsistencies, and database deadlocks. Exploring beyond the happy path reveals the operational resilience of the system.",
          },
          {
            question: "What role does the 360° stack play during Check Case verification?",
            answer:
              "A UI confirmation message does not guarantee data integrity. Full verification inspects the front-end feedback, confirms the HTTP payload status code, and validates that database tables wrote correct values to persistent storage.",
          },
          {
            question: "How does Product Belonging resolve test repository bloat?",
            answer:
              "By assigning every Check Case a permanent address within the application hierarchy rather than generating disposable scripts per sprint ticket. When a feature is updated, the existing Check Case is edited or pruned in place, preventing redundant duplicates from accumulating.",
          },
        ]}
      />
    </>
  );
}

export default memo(CheckCaseIntro);