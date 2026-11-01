import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function SegragatedTeams() {
  const segregatedColumns = [
    {
      title: "Siloed Clerical Pass (The Fragile Habit)",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Passively accepts terse developer notes ('fixed null check') as absolute system truth.",
        "Executes a superficial check on whatever unverified test data happens to exist in QA.",
        "Fails to inspect PR commit diffs, database migrations, or touched microservice boundaries.",
        "Waits for a developer walkthrough before touching running builds, falling into the waiting trap.",
        "Triggers 'The Blind Pass' where tickets are marked fixed while adjacent integration seams crash.",
      ],
    },
    {
      title: "POT Diagnostic Investigation (The 360° Standard)",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Treats developer notes, commit messages, and PRs as diagnostic clues, not conclusions.",
        "Audits the full stack: UI presentation, network JSON payloads, and relational database state.",
        "Independently reconstructs operational scope and targets peripheral blast radius zones.",
        "Seeds deterministic preconditions using decoupled test data and verified SQL queries.",
        "Authors durable Check Cases that preserve verified system truth for long-term auditability.",
      ],
    },
  ];

  const translationMatrixHeaders = [
    "Engineering Artifact",
    "Developer Shorthand",
    "Operational Product Translation",
    "360° Stack Verification Seam",
  ];

  const translationMatrixAccessors = [
    "artifact",
    "shorthand",
    "translation",
    "seam",
  ];

  const translationMatrixRows = [
    {
      artifact: "Pull Request (PR) Diff",
      shorthand: "Added null check to customer profile controller.",
      translation: "Prevent unhandled application crashes when mandatory form fields submit empty strings.",
      seam: "Inspect browser network tab for clean HTTP 400 validation JSON instead of 500 server dumps.",
    },
    {
      artifact: "Database Migration Script",
      shorthand: "ALTER TABLE billing_orders ADD COLUMN tax_cents INT NOT NULL DEFAULT 0;",
      translation: "Historical and new transactions must calculate and display regional tax without integer overflow.",
      seam: "Execute SQL SELECT across legacy pre-migration records to confirm default backfill integrity.",
    },
    {
      artifact: "Feature Toggle / Flag",
      shorthand: "Toggled checkout_v2 to true in staging manifest.",
      translation: "Routing directs sessions to the new microservice gateway; fallback routes remain protected.",
      seam: "Verify runtime feature flag payload and inspect ingress headers in network response frames.",
    },
    {
      artifact: "Unit / Integration Test",
      shorthand: "Updated test_calculate_discount for edge percentages.",
      translation: "Extreme discount boundaries (0%, 100%, negative decimals) must enforce pricing invariants.",
      seam: "Simulate concurrent checkout submissions and verify ledger balance rows in database tables.",
    },
    {
      artifact: "Commit Log Note",
      shorthand: "Handled async queue timeout exception in worker.",
      translation: "Network drops or service lag during settlement must trigger retries without duplicate charges.",
      seam: "Inspect message broker dead-letter queues and confirm absence of duplicate debit records.",
    },
  ];

  const qaPairs = [
    {
      question: "What is the primary role of a verifier in segregated team topologies?",
      answer:
        "The verifier acts as an autonomous investigator and translator. In segregated setups, handoffs are terse and fragmented. The practitioner deconstructs engineering notes, maps changes back to user and business workflows, and executes full-stack verification across UI, API, and database layers.",
    },
    {
      question: "Why should developer documentation be challenged rather than trusted as absolute truth?",
      answer:
        "Developers document changes from their local code lens, often highlighting what was intentionally altered while remaining blind to side effects. Specifications reflect human intent; only running binaries dictate empirical truth. Challenging documentation exposes unhandled edge cases, missing schema migrations, and adjacent regressions.",
    },
    {
      question: "How does code literacy bridge the communication gap between segregated developers and testers?",
      answer:
        "Reviewing pull request diffs, database migrations, and touched API routes reveals the exact architectural perimeter of a fix. Communicating with line numbers, cURL commands, HTTP payloads, and SQL constraints transforms adversarial friction into a high-signal engineering partnership.",
    },
    {
      question: "What operational risk arises from relying on unverified seeded data in lower environments?",
      answer:
        "A fix often appears operational in dev because local data satisfies unstated preconditions. If those seed rows, configuration flags, or tenant settings are missing in QA or Stage, the application will fail in production. Verifying data prerequisites independently ensures results hold across clean environments.",
    },
    {
      question: "How does the POT avoid falling into 'The Waiting Trap' in segregated organizations?",
      answer:
        "The Waiting Trap occurs when testing stalls because acceptance criteria are sparse or a developer has not provided a feature walkthrough. A POT does not wait for an answer key. The running build, API routes, and database schemas are opened directly, using exploratory testing to establish how the software actually operates.",
    },
    {
      question: "What constitutes 'The Blind Pass' in segregated team handoffs?",
      answer:
        "A Blind Pass occurs when a verifier accepts a green UI notification or toast without inspecting underlying layers. In segregated setups, a frontend button may show 'Saved' while the backend service throws an unhandled 500 error or quietly drops database writes, leading to false certifications of broken code.",
    },
    {
      question: "How should configuration drift between Dev, QA, and Stage be audited?",
      answer:
        "Never assume staging environments mirror developer sandboxes. Audit active commit SHAs, query runtime configuration endpoints, check feature toggle providers, and verify database migration table states to guarantee software parity before execution begins.",
    },
    {
      question: "What is the procedure when developer deploy notes lack navigation or input instructions?",
      answer:
        "Inspect the route declarations and controller endpoints in the pull request diff. Trace the entry point directly through UI breadcrumbs or API gateway paths. If prerequisites remain locked behind third-party access, use the central data sheet protocols to resolve environmental dependencies.",
    },
    {
      question: "Why must retest notes quote specific lines from developer PRs or deploy guides?",
      answer:
        "Quoting specific PR commits and deployment parameters ties empirical findings directly to the code change. When future audits or regressions occur, the unbroken chain from code commit to test telemetry proves exactly which build version and code delta was evaluated.",
    },
    {
      question: "How does independent scope reconstruction protect release stability?",
      answer:
        "Developer notes typically focus on the direct symptom that was patched. Independently reconstructing scope analyzes upstream data providers, downstream consumers, and shared database models, ensuring that secondary ripple effects are discovered before code merges to production.",
    },
  ];

  return (
    <>
      <Heading
        heading="Segregated Teams – Mindset Matters"
        id="why-mindset-head"
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/SegragatedTeams.png"
        imageAlt="Bridging the gap between development and testing"
        colorClass="lite-blue-r"
        id="why-mindset-matters"
      >
        <p>
          When software engineering and quality verification operate in
          separate silos, delivery handoffs are rarely seamless. Developers
          document changes in technical shorthand focused on code logic, while
          verifiers must establish what those modifications mean for user
          journeys, system integrations, and business invariants. This
          operational gap represents the exact seam where software integrity is
          either compromised or fortified.
        </p>

        <p>
          Segregated setups demand more than ticking administrative boxes.
          Practitioners operate as translators and diagnostic investigators.
          Every pull request diff, commit message, and deployment guide serves as
          an investigative clue rather than an established conclusion.
          Verification deconstructs these fragments into an auditable reality:
        </p>

        <ul>
          <li>What architectural condition failed in the baseline build?</li>
          <li>Why was this remediation prioritized in the current sprint?</li>
          <li>
            How does the code change ripple into adjacent microservices,
            asynchronous queues, and persistent schemas?
          </li>
          <li>
            What multi-layer telemetry will prove to future reviewers that the
            running binary satisfies structural specifications?
          </li>
        </ul>

        <p>
          In this operating paradigm, verification does not mean trusting static
          notes—it means <strong>challenging</strong> them against running
          software. The practitioner documents the complete lifecycle: symptom
          &rarr; code remediation &rarr; full-stack evaluation &rarr; durable
          certification, establishing auditable truth across organizational
          boundaries.
        </p>
      </CourseContent>

      <Columns
        heading="Operating Mindsets in Segregated Setups"
        id="segregated-mindsets-breakdown"
        colorClass="lite-blue"
        columns={segregatedColumns}
      />

      <CourseContent
        heading="Core Protocols for Siloed Handoffs"
        colorClass="lite-blue-r"
        id="protocols-siloed-handoffs"
      >
        <h4>1. Deconstruct Engineering Documentation</h4>
        <p>
          Developer notes reflect a code-level perspective. Inspect pull request
          diffs, touched files (UI components, API routes, database models),
          modified automated unit tests, and CI/CD deployment configurations.
          Translate technical entries (e.g., &quot;added null check to
          handler&quot;) into observable operational constraints (e.g.,
          &quot;application returns structured HTTP 400 validation without
          crashing when fields submit blank&quot;).
        </p>

        <h4>2. Reconstruct Scope Independently</h4>
        <p>
          Never accept ticket summaries at face value. Reconstruct an
          independent scope map detailing expected functional mutations,
          secondary ripple zones across peripheral modules, and infrastructure
          hooks (database migration scripts, feature toggles, CDN invalidation
          rules).
        </p>

        <h4>3. Audit the Path to the Remediated Behavior</h4>
        <p>
          Isolate the exact prerequisites needed to reach the altered logic.
          Verify whether target endpoints require distinct user permission roles,
          unreleased feature toggles, or specifically seeded database rows.
          Establish clarity early to eliminate wasted reproduction cycles.
        </p>

        <h4>4. Align with Root Operational Purpose</h4>
        <p>
          Identify the underlying driver behind the remediation: application
          stability, regulatory compliance, relational data integrity, or user
          friction. A compliance fix requires verification across multiple
          regional roles; a data integrity patch demands inspecting database
          tables and financial ledger records.
        </p>

        <h4>5. Treat Documentation as Hypotheses, Not Truth</h4>
        <p>
          Deployment notes and Jira descriptions are inputs to be verified, not
          sacred text. If developer notes state a patch &quot;affects only module
          X,&quot; deliberately probe adjacent module Y to confirm shared
          services and database constraints remain intact. Running binaries are
          the sole source of system truth.
        </p>

        <h4>6. Codify the Resulting Product Asset</h4>
        <p>
          Ensure the retest record stands on its own. Reference specific commit
          SHAs and PR links, attach side-by-side full-stack telemetry (UI
          captures, network HARs, database snapshots), and codify the verified
          behavior into the permanent Check Case catalog.
        </p>

        <Callout type="tip" title="The Translation Discipline">
          The core discipline in segregated teams is translation: converting
          terse developer shorthand into user and business impacts, translating
          deployment guides into environmental reality, and translating fix
          parameters into targeted regression audits.
        </Callout>
      </CourseContent>

      <Table
        heading="Artifact Translation Matrix"
        id="artifact-translation-matrix"
        colorClass="lite-blue"
        headers={translationMatrixHeaders}
        accessors={translationMatrixAccessors}
        rows={translationMatrixRows}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/SRightEnv.png"
        imageAlt="Story about segregated communication breakdowns"
        heading="Story: The Siloed Assumption Breakdown"
        colorClass="story-course"
        id="story-segregated-communication"
      >
        <p>
          In a segregated enterprise environment, a backend engineer patched an
          issue where customer account activations intermittently dropped. The
          developer marked the ticket <strong>Ready for Test</strong> with a
          three-word note: &quot;Fixed state transition.&quot;
        </p>
        <p>
          The assigned verifier worked from an offshore pod with no direct
          communication channel to the engineer. Reading the note, the verifier
          navigated to the QA web portal, registered a standard customer
          account, saw the activation success message on screen, and marked the
          ticket <strong>Fixed</strong>.
        </p>
        <p>
          Following the production release, thousands of enterprise user
          activations stalled. The engineer had added a mandatory foreign key
          requiring a specific organization identifier—a parameter present in
          the engineer&apos;s local sandbox but absent in standard QA seed
          records. Because the verifier never inspected the database migration
          diff or checked SQL persistence, an unhandled database exception was
          masked behind a cheerful frontend notification, forcing a major
          production rollback.
        </p>

        <Callout type="warning" title="The Unverified Handoff">
          Accepting terse developer notes without auditing database schemas and
          code diffs creates &quot;The Blind Pass,&quot; allowing catastrophic
          data corruptions to slip into production environments.
        </Callout>

        <Callout type="info" title="Operational Takeaway">
          In segregated setups, actual system behavior across the full 360°
          stack—UI, API, and Database—is the sole authoritative source of truth.
          Independent investigation protects software integrity.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Segregated Teams – Mindset Matters"
        id="segregated-teams-qacontent"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SegragatedTeams);