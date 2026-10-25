import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function OrderOfExecution() {
  const sortingStrategyRows = [
    {
      dos: "Mirror the chronological user journey (e.g., Register > Login > Profile).",
      avoids: "Default alphabetical sorting, which fragments linked functional domains.",
    },
    {
      dos: "Use hierarchical numbered prefixes (001, 002) for deterministic sequencing.",
      avoids: "Placing teardown, archive, or delete actions before usage and mutation flows.",
    },
    {
      dos: "Sequence by state dependency: construct data once, then exercise dependent features.",
      avoids: "Hardcoding ephemeral environment hostnames or credentials into the functional sequence.",
    },
    {
      dos: "Group sequentially by functional module to preserve contextual execution momentum.",
      avoids: "Scattering check cases across random sprint buckets, forcing constant context switching.",
    },
  ];

  const sortingWorkaroundRows = [
    {
      alt: "The Centralized Wiki / Map",
      how: "Maintain an authoritative execution matrix in Confluence or Notion; use test tracking tools solely for status recording.",
    },
    {
      alt: "Hierarchical Numbered Addresses",
      how: "Structure titles using decimal indices (e.g., Module: 01.10) to permit inline insertions without massive renumbering.",
    },
    {
      alt: "Product Data Sheet Chaining",
      how: "The Product Data Sheet explicitly catalogs check cases in sequence alongside their state transitions and data artifacts.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is the Order of Execution classified as a mandatory Core Element rather than a clerical detail?",
      answer:
        "Order establishes the application's runtime state machine. Executing checks in a disconnected sequence forces teams to run costly, repetitive setup steps before every check. Sequencing cases along natural customer journeys turns yesterday's verified pass into today's setup, maintaining transactional data continuity across the entire suite.",
    },
    {
      question: "How does chronological ordering accelerate Playwright test automation suites?",
      answer:
        "Automated scripts that mirror realistic user journeys eliminate redundant browser restarts, logins, and synthetic database resets. Upstream checks verify and generate persistent data records that downstream tests immediately consume, dramatically reducing test execution runtime in CI/CD pipelines.",
    },
    {
      question: "What is the recommended fallback when a test tracking tool only supports alphabetical sorting?",
      answer:
        "Pad titles with numerical prefixes (e.g., 010_Auth, 020_Dashboard, 030_Billing). Using increments of ten permits inserting new edge cases between established checks without requiring a complete overhaul of the suite's naming structure.",
    },
    {
      question: "How does execution sequencing protect the Product Data Sheet from data rot?",
      answer:
        "Sequencing documents exactly when records, tokens, and entities are generated, modified, and purged. The Data Sheet mirrors this progression, ensuring that dependent checks consume verified, fresh entity IDs rather than stale, hardcoded mock records.",
    },
    {
      question: "If checks are sequenced chronologically, doesn't a failure in step one cause a cascade of false alarms?",
      answer:
        "A failure in step one halts downstream execution because the prerequisite state does not exist in reality. This is an accurate reflection of system behavior: if user registration breaks in production, subsequent profile settings cannot function. It pinpoints the exact failure gate immediately, preventing wasted compute time on invalid states.",
    },
    {
      question: "How can a Check Case be sequenced for full regression runs while still supporting standalone hotfix verification?",
      answer:
        "By enforcing Path Optimization. In full suite runs, cases execute sequentially along the user journey. For isolated hotfix runs, the check's supporting criteria specify a direct SQL query or API locator that finds or creates a qualifying record instantly, bypassing the preceding UI journey.",
    },
    {
      question: "Why should destructive or teardown actions always be placed at the very end of an execution chain?",
      answer:
        "Deleting, archiving, or deactivating accounts early terminates the state machine. Placing destructive actions at the end ensures all read, update, and configuration workflows exhaust the active record before verifying soft-delete or purge mechanics.",
    },
    {
      question: "What distinguishes Path Optimization from traditional end-to-end test chaining?",
      answer:
        "Traditional chaining creates brittle scripts with vague dependencies and untraced failures. Path Optimization pairs autonomous, atomic Check Cases with deliberate state progression. Each check retains its own 360° assertions across UI, API, and DB layers, making every state transition verifiable and transparent.",
    },
  ];

  return (
    <>
      <Heading
        id="order-of-execution-head"
        heading="The Order of Execution"
        headingLevel="h2"
      />

      <CourseContent
        id="sorting-strategy-head"
        colorClass="lite-blue-r"
        imageSrc="images/lms/checkcase/elements/OrderOfExecution.png"
        imageAlt="Order of Execution functional journey diagram"
        imagePosition="right"
      >
        <p>
          In the Product Owner in Test framework, the Order of Execution is not an administrative suggestion—it is a <strong>Core Element</strong>. It transforms an ad-hoc collection of isolated checks into a <strong>Functional Journey</strong>. Defining the execution sequence ensures software progresses through its lifecycle logically, where the verified outcome of one check establishes the <strong>Product Truth</strong> for the next.
        </p>
        <p>
          This operational discipline is known as <strong>Path Optimization</strong>. The objective is to mirror production user behavior, maximizing functional coverage while eradicating test bloat by leveraging existing runtime states rather than executing redundant setups.
        </p>
      </CourseContent>

      <CourseContent
        id="functional-narrative"
        heading="The Purpose: Creating a Functional Narrative"
        headingLevel="h3"
        colorClass="lite-blue"
      >
        <p>
          Organizing Check Cases chronologically creates a coherent functional narrative that delivers two decisive operational advantages:
        </p>
        <ul>
          <li>
            <strong>Reduced Cognitive Load:</strong> The executor—whether human practitioner or automated runner—moves through a logical flow without the constant friction of switching context between disconnected modules.
          </li>
          <li>
            <strong>Built-In Data Continuity:</strong> When sorted chronologically, the verified expected result of an upstream check (such as a committed tenant registration) serves as the starting state for downstream checks (such as tenant onboarding), drastically cutting data provisioning overhead.
          </li>
        </ul>
      </CourseContent>

      <Table
        id="sorting-dos-avoids"
        heading="Sorting Strategy: Standards vs. Anti-Patterns"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={["The Goal (Standards)", "The Anti-Pattern (Avoid)"]}
        accessors={["dos", "avoids"]}
        rows={sortingStrategyRows}
      />

      <CourseContent
        id="sorting-mechanisms"
        heading="Sorting Mechanisms & Workarounds"
        headingLevel="h3"
        colorClass="lite-blue"
      >
        <p>
          When a management tool or repository lacks native sequence sorting, practitioners establish deliberate conventions to preserve the <strong>Source of Truth</strong>. This is handled through structured naming conventions, explicit Product Data Sheet sequencing, or centralized product mapping tables.
        </p>
      </CourseContent>

      <Table
        id="sorting-workarounds-table"
        heading="Execution Sorting Workarounds"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={["Alternative", "Implementation Strategy"]}
        accessors={["alt", "how"]}
        rows={sortingWorkaroundRows}
      />

      <CourseContent
        id="sorting-exceptions"
        heading="The Exceptions: When the Sequence Breaks"
        headingLevel="h3"
        colorClass="lite-blue"
      >
        <p>
          While chronological sequencing is the standard for <strong>Comprehensive Coverage</strong>, every Check Case must remain capable of <strong>Standalone Execution</strong> when isolated verification is demanded:
        </p>
        <ul>
          <li>
            <strong>Hotfix Verification:</strong> Targeting isolated business logic directly on a release branch to verify a patch without running the full suite.
          </li>
          <li>
            <strong>Smoke Test Suites:</strong> Executing high-priority sanity checks across core product boundaries to confirm basic deployment health.
          </li>
          <li>
            <strong>Parallel Automation:</strong> In distributed CI/CD pipelines, isolated checks execute concurrently using independent SQL seed locators or dedicated mock personas.
          </li>
        </ul>

        <Callout type="warning">
          <strong>Pro-Tip for Path Optimization:</strong> Structure execution sequencing so that "Yesterday's Pass" becomes "Today's Setup." This is the foundational mechanic for sustaining high-speed execution cycles and maintaining pristine data continuity.
        </Callout>

        <p>
          Sorting is never a clerical task; it is an architectural <strong>Path Optimization</strong> strategy. Elevating the Order of Execution to a Core Element validates the product across its authentic lifecycle, maximizing coverage while eliminating the tax of repetitive environment setup.
        </p>
      </CourseContent>

      <PrsnUttar
        id="qa-order-execution"
        heading="The Order of Execution"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(OrderOfExecution);