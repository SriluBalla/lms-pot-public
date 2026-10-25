import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function QATestCase() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="traditional-test-case-story"
        heading="Tragedy of the Traditional Test Case"
        headingLevel="h2"
      />

      {/* 2. Narrative Section 1: The Manufacturing Hand-Me-Down */}
      <CourseContent
        id="manufacturing-hand-me-down"
        imageSrc="images/lms/checkcase/intro/CCIntro.png"
        imageAlt="Manufacturing Quality Control checklist contrasted with software reality"
        imagePosition="right"
        colorClass="lite-blue-r"
      >
        <p>
          Software engineering did not formulate an indigenous quality methodology. It inherited a hand-me-down from physical manufacturing assembly lines, much like Scrum sprints, Kanban boards, and velocity metrics were borrowed from industrial shop floors.
        </p>
        <p>
          In a physical plant—whether producing automobiles, ceramic mugs, or electric kettles—research and development is completely finished long before mass production begins. Tooling is locked, dies are cast, beta prototypes are settled, and the physical properties of stamped steel or molded plastic adhere to invariant physical laws. In that environment, the role of Quality Control (QC) is strictly mechanical: an inspector stands at the tail end of the conveyor line with a static, pre-printed checklist to confirm that unit #4,200 matches the frozen blueprint.
        </p>
        <p>
          Software development adopted this exact checklist mechanism under the name <strong>Test Case (TC)</strong>. However, software is not mass-produced. Copying binaries costs zero dollars. Software is pure design and invention every single day; every commit, schema migration, and API integration introduces logic that has never existed in that exact configuration before. Applying a static checklist to an unbuilt, evolving digital system is a process mismatch that has compromised software quality for decades.
        </p>
      </CourseContent>

      <Callout type="warning" id="misnomer-callout" title="Test Case cannot test">
        Calling an upfront compliance checklist a <hl-orange>Test Case</hl-orange> is fundamentally inaccurate. In physical manufacturing, an inspector running down a checklist is not testing or inventing; the testing concluded in the laboratory years earlier. In software, drafting a pass/fail checklist against a Jira ticket before code even exists simply forces practitioners to verify paper wishes rather than examine system behavior.
      </Callout>

      {/* 4. Narrative Section 3: The 9 Core Pathologies of Traditional Test Cases */}
      <CourseContent
        id="test-case-breakdown-challenges"
        heading="Systemic Failures of the Traditional Test Case"
        colorClass="red"
      >
        <p>
          Across the technology sector, relying on ticket-bound test cases creates systemic friction that drains engineering velocity and masks critical defects. Nine chronic pathologies plague the traditional test case lifecycle:
        </p>
        <ul>
          <li>
            <strong>The Vacuum of Quality:</strong> Most organizations operate at two dysfunctional extremes—either test cases are absent entirely, or they exist as cryptic, one-line notes that convey zero actionable instructions.
          </li>
          <li>
            <strong>The Assumption Dead-End:</strong> Test data criteria and target environment parameters are omitted. Executors are forced to guess credentials, staging URLs, and database states.
          </li>
          <li>
            <strong>Compound, Vague Action Steps:</strong> Steps bundle four or five disparate operations into a single sentence (e.g., <em>&quot;Navigate to settings, update billing address, and submit&quot;</em>) without specifying UI element types, explicit locators, or distinct transactional actions.
          </li>
          <li>
            <strong>Null or Non-Verifiable Expected Results:</strong> Expected outcomes are described as <em>&quot;Works properly&quot;</em> or omitted completely. They document zero observable GUI feedback, HTTP status payloads, or database state mutations.
          </li>
          <li>
            <strong>Zero Architectural Traceability:</strong> Test suites sit in unorganized, flat Jira lists. Teams have no mechanism to audit which components, routes, database tables, or business flows have functional coverage and which are operating completely unmonitored.
          </li>
          <li>
            <strong>Inability to Measure True Completeness:</strong> Test metrics track vanity numbers—lines of test cases written or percentage executed—giving zero insight into whether boundary conditions, edge limits, or data permutations were actually verified.
          </li>
          <li>
            <strong>Requirement-Induced Tunnel Vision:</strong> Verifying only what is explicitly printed in the Acceptance Criteria blinds teams to surrounding integration seams, unhandled network timeouts, accessibility gaps, and security vulnerabilities.
          </li>
          <li>
            <strong>Economic Waste via Redundancy:</strong> Identical verification paths are authored repeatedly across multiple tickets. Teams burn budget executing repetitive UI clicks that provide zero new diagnostic insight.
          </li>
          <li>
            <strong>Vanity Metric Gaming:</strong> Organizations measure QA performance by test case counts, incentivizing practitioners to author dozens of shallow, duplicate scripts for every tiny sub-bullet in a ticket just to inflate delivery metrics.
          </li>
        </ul>
      </CourseContent>

      {/* 5. Narrative Section 4: The Author vs. The Third-Party Executor */}
      <CourseContent
        id="executor-comprehension-gap"
        heading="Another Person Cannot Run Others' Test Case"
        colorClass="lite-blue-r"
      >
        <p>
          One of the most persistent failure points in quality engineering is that a test case authored by one person can rarely be executed successfully by another.
        </p>
        <p>
          The original author writes from their personal mental sandbox, surrounded by local browser cookies, unstated database assumptions, and cached active sessions. They write vague, passive instructions such as <em>&quot;Login as Admin,&quot;</em> <em>&quot;Ensure user is configured,&quot;</em> or <em>&quot;Verify cell phone charges successfully.&quot;</em>
        </p>
        <p>
          When a secondary tester, a developer validating a hotfix, or a release engineer attempts to execute that script, the procedure collapses into friction:
        </p>
        <ul>
          <li>
            <strong>Missing Environmental State:</strong> The author relied on a specific staging configuration or feature flag that was never recorded in the steps.
          </li>
          <li>
            <strong>Ambiguous Verification:</strong> Steps state <em>&quot;Verify profile saves,&quot;</em> leaving the executor completely blind to whether success means a green UI banner, a specific HTTP 200 payload in the network panel, or an updated row in the database table.
          </li>
          <li>
            <strong>The Tribal Knowledge Tax:</strong> The test presumes everyone understands which backend permission tier is required, where to locate test data, or what error indicators look like in reality.
          </li>
        </ul>
        <p>
          The author was never incentivized to author an executable system blueprint; they authored a personal aide-mémoire to get a ticket signed off.
        </p>
      </CourseContent>

      {/* 3. Narrative Section 2: The Requirement Trap and Bureaucratic Compliance */}
      <CourseContent
        id="written-to-the-requirement"
        heading="The Requirement Focus"
        colorClass="lite-blue"
      >
        <p>
          In typical delivery environments, test cases are authored not to investigate the software, but to satisfy an administrative requirement. A Product Requirements Document (PRD) or Jira card is issued, and a tester is instructed to author verification steps before working code is tangible or deployed.
        </p>
        <p>
          This leads directly to <strong>The Requirement Focus</strong>. Requirements and Figma prototypes document human intent—what stakeholders hope the software will do. They do not document empirical truth. When code churn occurs mid-sprint, database schemas mutate, or third-party APIs introduce latency, requirement-derived test scripts become instant inaccuracies. Practitioners end up executing steps against phantom behavior, evaluating software against paper wishes that the running binary has already superseded.
        </p>
        <p>
          Because these scripts are authored purely to check off a delivery gate and declare the ticket <strong>Ready for QA</strong>, they degenerate into compliance exercises. The author writes whatever satisfies the card&apos;s explicit Acceptance Criteria, marks the administrative task complete, and moves on.
        </p>
      </CourseContent>


      {/* 6. Narrative Section 5: Testing vs. Checking */}
      <CourseContent
        id="software-discovery-vs-script"
        heading="Testing for Discovery, Checklist for Checking"
        colorClass="lite-blue-r"
      >
        <p>
          Software testing does not follow a pre-ordained script. Testing is a human-centric, empirical exploration that investigates how the software actually behaves across the full architecture: the interface, the network payloads, and the underlying database schemas.
        </p>
        <p>
          Approximately ninety percent of what passes for testing across the industry is planned checking: mechanically verifying that pre-calculated input A triggers explicit output B. But running down a pre-scripted list cannot uncover unhandled race conditions, accessibility failures, cognitive UI friction, or silent API dropouts.
        </p>
        <p>
          Discovery must precede standardization. Only after the system has reached a settled, tangible build and has been deeply explored by a human practitioner can the true behavior of the product be known. It is at that precise stage—and never before—that repeatable verification steps should be documented as a permanent checklist: the <strong>Check Case</strong>.
        </p>
      </CourseContent>

      <Callout type="tip" id="discovery-precedes-codification">
        <strong>The POT Axiom:</strong> We document the landing, not the flight plan. True testing learns from hands-on observation of how the running product behaves. The resulting Check Case preserves that discovered truth so that any third-party practitioner—or automated tool like Playwright—can execute it deterministically without asking clarifying questions.
      </Callout>

      {/* 7. Comparison Table: Traditional TC vs POT Check Case */}
      <Table
        id="requirement-trap-vs-solution"
        heading="Test Case vs. Check Case"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={[
          "Dimension",
          "The Traditional Test Case (TC)",
          "The POT Check Case (CC)",
        ]}
        accessors={["dimension", "trap", "solution"]}
        rows={[
          {
            dimension: <strong>Origin & Purpose</strong>,
            trap: "Manufacturing hand-me-down; authored to satisfy an administrative requirement or ticket sign-off.",
            solution: "Autonomous product map; authored to preserve verified system behavior across UI, API, and DB.",
          },
          {
            dimension: <strong>Authoring Timing</strong>,
            trap: "Authored upfront from Jira/PRDs before code exists; documents assumptions and intent.",
            solution: "Authored after the Settled Threshold; documents empirical runtime truth discovered during exploration.",
          },
          {
            dimension: <strong>Executor Accessibility</strong>,
            trap: "Loaded with tribal knowledge, passive wishes ('User is Admin'), and author bias; unusable by peers.",
            solution: "Standardized, robot-proof instructions with explicit paths, decoupled seed data, and observable proofs.",
          },
          {
            dimension: <strong>System Architecture Visibility</strong>,
            trap: "Flat Jira lists; impossible to determine which components, endpoints, or DB tables have coverage.",
            solution: "Hierarchical product structure mapped to functional components, features, and persistent schemas.",
          },
          {
            dimension: <strong>Nature of Process</strong>,
            trap: "Planned checking; treats living software like mass-produced stamped metal rolling off an assembly line.",
            solution: "Human exploration first; extracts structured, repeatable verification checkpoints once the system is learned.",
          },
          {
            dimension: <strong>Metric & Economics</strong>,
            trap: "Vanity counts incentivize bloated, duplicate cases that increase execution costs without adding coverage.",
            solution: "Lean, atomic, reusable verifications linked to single functional components to prevent suite rot.",
          },
          {
            dimension: <strong>Lifecycle & Lifespan</strong>,
            trap: "Expires at release; turns into obsolete scripts that pass while the underlying feature drifts.",
            solution: "Permanent asset belonging to the product; continuously gardened to serve as the 7-year system blueprint.",
          },
        ]}
      />

      {/* 8. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="traditional-tc-dialogue"
        heading="Tragedy of Test Case"
        qaPairs={[
          {
            question: "Why does the term 'Test Case' make little sense when applied to software requirements?",
            answer:
              "Because running through a pre-calculated checklist against an existing spec is not testing—it is checking. In physical factories, by the time an inspector uses a checklist on the assembly line, all testing, invention, and R&D were finished years ago. In software, treating an upfront checklist as a 'test' conflates paper intent with empirical discovery, creating the illusion of quality while ignoring how the code actually behaves at runtime.",
          },
          {
            question: "Why do test cases written by one engineer consistently confuse third-party executors?",
            answer:
              "Traditional test cases are written to close Jira tickets, not to communicate system architecture. Authors write with implicit local knowledge: cached browser cookies, specific database states, and assumed permissions. Because steps use vague directives like 'Ensure user exists' or 'Verify success' without defining observable data or HTTP payloads, a third-party executor cannot distinguish between a software bug and a missing setup step.",
          },
          {
            question: "Why do vague test steps like 'Navigate to profile and update user' cause execution failures?",
            answer:
              "Compounding multiple interactions into a single vague instruction forces the executor to guess the navigation route, the input format, and the trigger mechanism. If the form fails, the executor cannot tell whether the route was restricted, a field validation failed, or the submission API crashed. Execution requires atomic, type-first actions that eliminate ambiguity.",
          },
          {
            question: "What is the danger of writing test expected results as 'Application functions as expected' or leaving them empty?",
            answer:
              "An empty or generic expected result creates a false pass. An application can render a green confirmation banner while the underlying API throws a 500 error and drops the database write entirely. Without explicit observable criteria—UI feedback, network status, and database mutation—a tester is certifying surface paint while the underlying engine is disconnected.",
          },
          {
            question: "Why is it virtually impossible to assess test coverage from a traditional QA test repository?",
            answer:
              "Traditional test cases live in flat lists or ticket folders tied to temporary Jira epics. Once the sprint ends, the cases sit detached from the application structure. Leadership has no way to map those scripts back to actual pages, UI components, background workers, or database tables, leaving huge swaths of the product completely unverified.",
          },
          {
            question: "Why does focusing strictly on written requirements produce tunnel vision during testing?",
            answer:
              "Requirements articulate only what someone remembered to write down weeks prior to development. They almost never articulate cross-service latency, UI cognitive load, state persistence conflicts, database index integrity, edge-case race conditions, or accessibility nuances. Verifying only the requirement ensures compliance with paper, but leaves the actual software vulnerable to integrated system failure.",
          },
          {
            question: "Why do organizations end up with thousands of redundant test cases that add zero value?",
            answer:
              "Because test cases are written per ticket rather than per product component. If five features touch the user profile, five different testers author five full end-to-end login and navigation scripts. This creates massive documentation sprawl where teams burn weeks executing duplicate steps that yield zero new diagnostic information.",
          },
          {
            question: "Why is tracking 'number of test cases authored or executed' a destructive metric?",
            answer:
              "Metric obsession incentivizes vanity gaming. When management measures productivity by test count, practitioners artificially slice simple actions into twenty tiny, shallow scripts to hit quotas. This inflates test case counts while complex integration risks, database corruption, and architectural flaws go completely unexamined.",
          },
          {
            question: "What makes traditional test prerequisites such a persistent bottleneck for teams?",
            answer:
              "Prerequisites are where test execution goes to die because they document passive wishes instead of operational setup. A step stating 'User is an Admin with an active account' leaves out the exact database role flags, credentials, and seed state required. When an executor encounters an account that was locked by another run or wiped during an environment reset, the entire execution stalls while hours evaporate pinging colleagues on Slack for access and context.",
          },
          {
            question: "How do traditional test cases contribute to massive maintenance debt over time?",
            answer:
              "Traditional test cases couple test steps directly to ephemeral details like volatile UI labels, hardcoded staging URLs, and temporary database primary keys. When an application route changes or data rotates, hundreds of scattered test cases break simultaneously. Teams end up spending entire sprint cycles repairing brittle documentation instead of evaluating the health of the system.",
          },
          {
            question: "Why does a 100% pass rate on an Acceptance Criteria test suite often fail to prevent catastrophic production bugs?",
            answer:
              "Because Acceptance Criteria represent only what someone remembered to write on a card weeks before development began. A test case can pass every explicit ticket checkpoint while completely missing unhandled microservice timeouts, race conditions between concurrent sessions, or corrupted foreign key constraints in the database. Verifying explicit criteria confirms that the happy path was built, not that the system remains integrated and resilient.",
          },
          {
            question: "What is the consequence of treating test cases as disposable sprint-level artifacts?",
            answer:
              "When test cases are tied strictly to release tickets, they are abandoned the moment the ticket is closed. As the application evolves over quarters and years, nobody maintains the historical scripts. They turn into obsolete Zombie tests that pass against legacy expectations or rot in forgotten folders, leaving the organization with zero accurate documentation on how the matured product actually behaves in production.",
          },
          {
            question: "If software does not follow a strict script, how does a team ever establish standard verification?",
            answer:
              "By separating exploration from preservation. A practitioner first tests without the blinders of a rigid script—probing the running build, tracking API payloads, and inspecting database persistence to uncover how the software actually behaves. Once that behavior is fully mapped and understood, the resulting facts are codified into a Check Case: an unambiguous, standardized checklist designed for repeatable automated or manual verification.",
          },
          {
            question: "Why did software delivery adopt factory checklists if they fail to represent application behavior?",
            answer:
              "In the 1960s, early software efforts were managed by leaders with backgrounds in civil, mechanical, and industrial engineering. Lacking an established management language for abstract logic, leadership borrowed familiar manufacturing paradigms: treating requirements like frozen blueprints, programming like assembly labor, and testing like an inspector at the end of the belt. It offered executive boards an illusion of predictable control, even though living logic behaves nothing like stamped steel.",
          },
        ]}
      />
    </>
  );
}

export default memo(QATestCase);