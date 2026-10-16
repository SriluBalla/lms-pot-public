import CourseContent from "@components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function TDDDelusion() {
  const managementVsEngineeringColumns = [
    {
      title: "Executive & Management Perception",
      colorClass: "blue",
      content: (
        <>
          <p>
            <strong>The Comfort Trap:</strong> Leadership hears the word &quot;Test&quot; and assumes the product is guaranteed before code is even written.
          </p>
          <p>
            <strong>The Stated Belief:</strong> <em>&quot;We have 100% TDD adoption. If our developers write the tests first and all 4,000 checks run green in CI, release risk is zero and post-deployment manual exploration is an obsolete expense.&quot;</em>
          </p>
        </>
      ),
    },
    {
      title: "The Tech Team Reality",
      colorClass: "red-c",
      content: (
        <>
          <p>
            <strong>The Living Unknowns:</strong> Engineers know the suite only tests what the author remembered to anticipate while isolated in their editor.
          </p>
          <p>
            <strong>The Silent Dread:</strong> The suite is completely blind to live database locks, unhandled third-party rate limits (429s), network drops, and mobile keyboard layout clashes. Writing the question and the answer key simultaneously proves developer memory, not system resilience.
          </p>
        </>
      ),
    },
    {
      title: "The Architectural Consequence",
      colorClass: "lite-blue-c",
      content: (
        <>
          <p>
            <strong>The Refactoring Tax:</strong> TDD assertions tightly couple directly to internal function signatures and private mock objects.
          </p>
          <p>
            <strong>The Drag on Velocity:</strong> When requirements pivot or code is restructured for modularity, dozens of brittle unit tests break. Developers spend sprints fixing test harnesses rather than improving the software.
          </p>
        </>
      ),
    },
  ];

  const tddPerceptionTableRows = [
    [
      "Unit Calculation / Pricing Engine",
      "Management assumes pricing logic is mathematically bulletproof and production-ready.",
      "Assert <code>calculateTotal([10, 20]) === 30</code> passes green in isolation.",
      "Live checkout API drops the currency code, billing users 30 cents instead of 30 dollars at the payment gateway.",
    ],
    [
      "Account Registration & Input Rules",
      "Management believes user validation handles every real-world human input variation.",
      "Assert <code>validateEmail('user@test.com') === true</code> passes green.",
      "On mobile, the virtual keyboard blocks the submit button, and pasting formatted text with whitespace fails silently.",
    ],
    [
      "Database Repository Integration",
      "Management believes data access is thoroughly tested and resilient under load.",
      "Mock returns synthetic object; assert <code>getUser(1)</code> resolves without errors.",
      "Under concurrent live production traffic, an unindexed table scan deadlocks the PostgreSQL pool, taking down auth.",
    ],
    [
      "Third-Party Service Webhooks",
      "Management assumes external vendor interactions are completely certified.",
      "Assert webhook handler returns <code>200 OK</code> against a local mock JSON fixture.",
      "Production partner throttles requests with unexpected 429 rate limits; unhandled async queues drop critical events.",
    ],
  ];

  return (
    <>
      <Heading
        id="tdd-illusion-heading"
        heading="Test-Driven Development: Management Perception vs. Engineering Reality"
        headingLevel="h2"
      />

      <CourseContent
        id="tdd-illusion-intro"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/testFramework/TDD-NotTested.png"
        imageAlt="The TDD Comfort Trap showing management confidence versus engineering reality"
      >
        <p>
          For over two decades, software delivery has treated <strong>Test-Driven Development (TDD)</strong> as an ironclad certification of quality. Management looks at the workflow, sees the word <em>&quot;Test&quot;</em> right at the front, and falls into an organizational comfort trap: <em>&quot;If our engineers write tests before writing code, defects are mathematically eliminated from day one.&quot;</em>
        </p>
        <p>
          This belief represents a fundamental confusion between code design and empirical testing. <strong>TDD is not a testing methodology—it is a code design technique.</strong> When an engineer follows the &quot;Red-Green-Refactor&quot; loop, they use micro-assertions as an architectural guide to shape modular functions, clean interfaces, and isolated classes.
        </p>
        <p>
          The word &quot;test&quot; in TDD is a semantic misnomer. Writing an assertion before writing a function only ensures that the code fulfills the programmer&apos;s own immediate, bounded assumptions. The developer authors both the exam question and the answer key in the exact same sitting. It confirms that the code did what the engineer remembered to instruct it to do. It says nothing about what happens when modules collide across networks, operating systems, and live databases.
        </p>
      </CourseContent>

      <Columns columns={managementVsEngineeringColumns} />

      <CourseContent
        id="the-management-perception-gap"
        heading="The Dashboard Comfort Trap: The Metric Disconnect"
        headingLevel="h3"
      >
        <p>
          The core organizational tension of TDD lives in the perception gap between leadership and the engineering team:
        </p>
        <p>
          <strong>Management sees green metrics and assumes release safety.</strong> A CI dashboard displaying 4,500 passing unit checks and 95% line coverage provides executive leadership with a clean, measurable sense of governance. It appears predictable, cost-effective, and fully automated.
        </p>
        <p>
          <strong>The tech team knows what the checks cannot see.</strong> Experienced engineers understand that a passing unit test only verifies developer intent inside a sterile local sandbox. The assertions run against static mock objects and predictable parameters. They remain silent on the hardest problems in software: race conditions, cascading network latency, stale cache invalidation, and unexpected human behavior.
        </p>
      </CourseContent>

      <Table
        id="tdd-perception-matrix"
        heading="Management Perception vs. Scripted Assertion vs. Live System Breakdown"
        headingLevel="h3"
        headers={[
          "Architectural Layer",
          "Management Perception",
          "What TDD Verified (100% Green)",
          "Production Reality (The Hidden Breakdown)",
        ]}
        rows={tddPerceptionTableRows}
      />

      <Callout type="warning" title="The Self-Fulfilling Assertion">
        When an engineer writes a unit check in TDD, they write both the hypothesis and the verification against their own working memory. A green test only proves that the implementation agrees with the developer&apos;s isolated assumptions. You cannot uncover systemic unknowns by evaluating yourself against your own answer key.
      </Callout>

      <CourseContent
        id="tdd-system-limits"
        heading="Why 100% TDD Coverage Cannot Replace Whole-Product Exploration"
        headingLevel="h3"
      >
        <p>
          When organizations rely on high TDD metrics to eliminate exploratory testing, they fall into the trap of assuming clean components equal a working system.
        </p>
        <p>
          Software rarely fails because an isolated mathematical helper forgot how addition works. Catastrophic bugs occur at the <strong>unscripted seams</strong>:
        </p>
        <ul>
          <li>
            <strong>Persistence & Concurrency Collisions:</strong> Two background workers update the same table row simultaneously, triggering unhandled foreign key locks that local unit tests never simulated.
          </li>
          <li>
            <strong>Environment & Transport Drift:</strong> Functions tested against pristine synthetic JSON fixtures choke when a live third-party API introduces network jitter or returns undocumented HTTP response headers.
          </li>
          <li>
            <strong>Cognitive & Usability Mismatches:</strong> Every individual UI component passes its headless mount assertion, yet when assembled into a user journey, the sequence creates cognitive friction that real humans cannot navigate.
          </li>
        </ul>
        <p>
          TDD produces well-shaped bricks. It does not prove the finished structure can withstand real weather. Using developer unit checks as an excuse to skip live product investigation is an expensive organizational gamble.
        </p>
      </CourseContent>

      <PrsnUttar
        id="prsn-tdd-delusion"
        heading="TDD Realities & The False Sense of Security"
        qaPairs={[
          {
            question: "Q: Is TDD a bad practice that developers should stop using?",
            answer:
              "A: Not at all. TDD is a disciplined engineering design practice. It encourages decoupled code, clean interfaces, and small, testable functions. The failure is not in using TDD—it is management treating TDD as an all-inclusive safety net that replaces hands-on product testing.",
          },
          {
            question: "Q: Why does the name 'Test-Driven Development' mislead engineering leadership?",
            answer:
              "A: Because the word 'Test' creates a false sense of governance. Non-technical managers hear 'test-driven' and assume it means the application has been evaluated for live operational readiness. In reality, it is 'Assertion-Driven Design.' It guides code construction; it does not test integrated product health.",
          },
          {
            question: "Q: Why do suites with 100% TDD coverage still pass while critical bugs slip into production?",
            answer:
              "A: Because developers can only write assertions for what they already anticipate. If a developer mocks an external payment provider to return success, their unit check will stay green forever. When the live provider returns an undocumented 429 rate-limit header in production, the application crashes because that unscripted condition was never part of the original design checks.",
          },
          {
            question: "Q: What is the difference between a TDD assertion and testing the software?",
            answer:
              "A: A TDD assertion checks developer intent: 'Does this function return 30 when given [10, 20]?' Testing explores systemic reality: 'What happens to session tokens, database locks, and billing ledgers when a customer clicks submit three times on a spotty cellular connection with an expired coupon?'",
          },
          {
            question: "Q: How does relying entirely on TDD lead to brittle codebases and high refactoring costs?",
            answer:
              "A: Because unit tests frequently couple to internal function signatures and synthetic mocks. When you refactor an internal implementation to make it cleaner or more modular without changing external behavior, dozens of unit tests break. Developers spend days fixing test harnesses rather than improving source code.",
          },
          {
            question: "Q: How can engineering teams communicate the limitations of TDD to non-technical managers?",
            answer:
              "A: Clarify the difference between code correctness and product truth. Explain that TDD verifies that our internal code logic matches our developer notes, while integrated exploration verifies that the running software actually works for our customers across real networks, browsers, and databases.",
          },
        ]}
      />
    </>
  );
}

export default memo(TDDDelusion);