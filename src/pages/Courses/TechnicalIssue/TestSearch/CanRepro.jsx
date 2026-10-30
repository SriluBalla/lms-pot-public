import { memo } from "react";
import Callout from "@components/Course/Callout";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function CanRepro() {
  const dodontRows = [
    {
      area: "Database State",
      do: (
        <ul data-testid="list--do--database-state">
          <li>
            Inspect and validate critical DB entries before running tests.
          </li>
        </ul>
      ),
      dont: (
        <ul data-testid="list--dont--database-state">
          <li>Assume the database already contains expected values.</li>
        </ul>
      ),
    },
    {
      area: "Test Data",
      do: (
        <ul data-testid="list--do--test-data">
          <li>
            Store data in controlled locations and re-verify before use.
          </li>
          <li>Use version control for test data where possible.</li>
        </ul>
      ),
      dont: (
        <ul data-testid="list--dont--test-data">
          <li>
            Rely blindly on shared fixtures or sample data that may change.
          </li>
        </ul>
      ),
    },
    {
      area: "Configuration Settings",
      do: (
        <ul data-testid="list--do--config">
          <li>
            Document feature flags and environment variables per environment.
          </li>
          <li>Verify configurations at the start of each test cycle.</li>
        </ul>
      ),
      dont: (
        <ul data-testid="list--dont--config">
          <li>
            Ignore small config changes that can shift system behavior.
          </li>
        </ul>
      ),
    },
    {
      area: "Build Stability",
      do: (
        <ul data-testid="list--do--build-stability">
          <li>
            Confirm build stability with developers before executing tests.
          </li>
        </ul>
      ),
      dont: (
        <ul data-testid="list--dont--build-stability">
          <li>
            Test against unstable builds with partial or experimental code.
          </li>
        </ul>
      ),
    },
    {
      area: "Business Requirements",
      do: (
        <ul data-testid="list--do--requirements">
          <li>
            Track requirement changes and align tests to the latest specs.
          </li>
        </ul>
      ),
      dont: (
        <ul data-testid="list--dont--requirements">
          <li>
            Use outdated requirements that may mislabel correct behavior as an
            issue.
          </li>
        </ul>
      ),
    },
    {
      area: "Design Files",
      do: (
        <ul data-testid="list--do--design">
          <li>
            Verify that design files are the latest approved versions.
          </li>
        </ul>
      ),
      dont: (
        <ul data-testid="list--dont--design">
          <li>
            Reference outdated mock-ups or prototypes during UI/UX testing.
          </li>
        </ul>
      ),
    },
  ];

  const qaPairs = [
    {
      question:
        "Why is confirming reproducibility so important before adding variations?",
      answer:
        "It establishes a reliable baseline. Without proving the issue occurs under original conditions, any variations you test may lead to false assumptions. Developers need a clear, repeatable path before exploring edge cases.",
    },
    {
      question: "How should I approach testing with variations?",
      answer:
        "Change one variable at a time while keeping the rest constant. This isolates the trigger and prevents noise. Vary browsers, OS, roles, environments, or data sets individually and document outcomes clearly.",
    },
    {
      question: "What patterns can variations reveal?",
      answer:
        "They highlight whether an issue is broad or localized. For example, a bug might only occur on Safari, or only with Admin roles, or only in UAT. Such patterns save engineers days of guesswork by narrowing root causes.",
    },
    {
      question: "How does human error complicate reproduction?",
      answer:
        "Errors in test data, configuration, or environment setup can mimic or mask actual issues. If unverified, they may waste developer time chasing phantom problems. Verifying assumptions prevents false positives.",
    },
    {
      question:
        "What safeguards help reduce human error in reproduction?",
      answer:
        "Verify database states, confirm configuration flags, validate test data, and check build stability before starting. Cross-check requirements and design files to ensure the observed behavior truly deviates from expectations.",
    },
    {
      question: "How should I document variation results?",
      answer:
        "List the baseline conditions, specify the single variable changed, and describe the observed outcome. Attach supporting screenshots or logs. This creates a clear experiment log that engineering can trust.",
    },
    {
      question: "When should I stop testing variations?",
      answer:
        "Once a clear pattern emerges or the scope of the issue is confirmed. Over-testing without direction creates noise. Focus on capturing enough evidence to guide prioritization and debugging effectively.",
    },
    {
      question:
        "How can you prove a reproduction failure is due to dirty shared test data rather than a software defect?",
      answer:
        "Execute a direct database query against the test entity before running the steps. If another tester or background job modified the record's status, flags, or foreign keys during the run, the baseline was compromised. Provisioning a dedicated seed record isolates application code from data collisions.",
    },
    {
      question:
        "Why does an issue reproduce on a feature branch but disappear entirely on the develop branch?",
      answer:
        "Feature branches frequently lack recent commits merged into main or develop. A dependency update, database schema migration, or bugfix already landed upstream may resolve the issue, proving the failure is a branch sync lag rather than a new defect.",
    },
    {
      question:
        "How do database collations or character sets trigger unexpected variations during reproduction?",
      answer:
        "If staging uses a case-insensitive collation (like utf8mb4_unicode_ci) while local environments use binary collations (utf8mb4_bin), queries filtering by emails, promo codes, or tokens return different results. Checking schema collation rules uncovers variations that never appear in UI code.",
    },
    {
      question:
        "What is the risk of reproducing issues across accounts in a multi-tenant environment?",
      answer:
        "Shared tenant workspaces can cause data leakage between sessions. Verifying permissions across distinct tenant IDs confirms whether the defect is isolated to role-based access control (RBAC) rules or if tenant data is crossing organizational boundaries.",
    },
  ];

  return (
    <>
      {/* Module Title */}
      <Heading
        heading="Can Reproduce the Issue"
        headingLevel="h2"
        id="can-repro"
        data-testid="heading--can-repro"
      />

      {/* Test with Variations */}
      <CourseContent
        imageSrc="images/lms/issue/search/IssueReproduction.png"
        imageAlt="Reproducing the issue across variations"
        heading="Test with Variations"
        headingLevel="h3"
        id="reproduce-with-different-data"
        data-testid="course-content--reproduce-with-different-data"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <section
          aria-labelledby="reproduce-with-different-data"
          data-testid="section--reproduce-with-different-data"
        >
          <p>
            Successfully reproducing the issue with identical steps and data
            provides clear confirmation of its existence.
          </p>
          <p>
            Once confirmed under original conditions, the next step is to assess{" "}
            <strong>how far the issue extends</strong>. Reproducing the issue
            with{" "}
            <strong>different data, configurations, and environments</strong>{" "}
            reveals whether it is isolated or widespread. This phase strengthens
            the issue report and provides development teams with vital context
            for debugging and prioritizing fixes.
          </p>

          <Heading
            heading="Why This Matters"
            headingLevel="h4"
            id="why-variations-matter"
          />
          <p>
            Many issues appear only under specific circumstances. By
            methodically varying conditions, patterns can be identified, hidden
            triggers exposed, and false positives ruled out. This thorough
            approach saves time, prevents unnecessary fixes, and ensures
            developers address the root cause rather than just the symptoms.
          </p>

          <Callout
            type="info"
            title="Change one variable at a time 🔬"
            compact
            data-testid="callout--one-variable"
          >
            Keep a stable baseline (role, env, dataset), then vary a single
            factor per run to isolate the trigger.
          </Callout>

          <Heading
            heading="Key Areas to Vary During Retesting"
            headingLevel="h4"
            id="variation-areas"
          />
          <ul
            aria-labelledby="variation-areas"
            data-testid="list--variation-areas"
          >
            <li>
              <strong>Browsers & Operating Systems</strong>
              <br />
              Test across multiple browsers (Chrome, Firefox, Edge, Safari) and
              operating systems (Windows, macOS, Linux). Some issues are
              browser- or OS-specific due to rendering or platform differences.
            </li>
            <li>
              <strong>Accounts & Roles</strong>
              <br />
              Use different accounts and role types to check if permissions or
              access levels affect issue occurrence.
            </li>
            <li>
              <strong>Builds & Branches</strong>
              <br />
              Determine the build or branch where the issue first appeared. This
              helps trace its origin and confirm if it is linked to a specific
              update.
            </li>
            <li>
              <strong>Markets & Portals</strong>
              <br />
              Test across multiple locales (e.g., US, EU, APAC) and portals to
              confirm the issue is not region- or portal-specific.
            </li>
            <li>
              <strong>Environments</strong>
              <br />
              Reproduce in Development (Dev), QA, UAT, and Production. Issues
              may appear only in certain environments due to configuration
              differences.
            </li>
            <li>
              <strong>Security Considerations</strong>
              <br />
              Watch for data leakage between users, sessions, or environments.
              Some issues emerge only under specific access or data-handling
              conditions.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Eliminate Human Error in Testing */}
      <CourseContent
        imageSrc="images/lms/issue/search/EliminateError.png"
        imageAlt="Eliminate human error during testing"
        heading="Eliminate Human Error in Testing"
        headingLevel="h3"
        id="eliminate-human-error"
        data-testid="course-content--eliminate-human-error"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <section
          aria-labelledby="eliminate-human-error"
          data-testid="section--eliminate-human-error"
        >
          <p>
            Not all issues are caused by faulty code — many arise from{" "}
            <strong>human error</strong> during development, testing, or
            maintenance. Oversights, miscommunication, or incorrect assumptions
            can introduce issues that would not otherwise exist. Proactive
            verification of key elements before and during testing helps
            minimize these risks.
          </p>

          <ul
            aria-labelledby="eliminate-human-error"
            data-testid="list--human-error"
          >
            <li>
              <strong>Database State</strong>
              <br />
              <strong className="anno-red">Risk:</strong> Assuming the database
              contains expected values can lead to misleading results if data
              has changed.
              <br />
              <strong className="anno-blue">Prevention:</strong> Regularly
              inspect and validate critical entries before running tests.
            </li>
            <li>
              <strong>Test Data</strong>
              <br />
              <strong className="anno-red">Risk:</strong> Shared fixtures or
              sample data may be modified without notice, altering outcomes.
              <br />
              <strong className="anno-blue">Prevention:</strong> Store data in
              controlled locations, re-verify before execution, and use version
              control where possible.
            </li>
            <li>
              <strong>Configuration Settings</strong>
              <br />
              <strong className="anno-red">Risk:</strong> Minor changes to
              feature flags or environment variables can dramatically shift
              behavior.
              <br />
              <strong className="anno-blue">Prevention:</strong> Document
              configurations per environment and verify at the start of each
              test cycle.
            </li>
            <li>
              <strong>Build Stability</strong>
              <br />
              <strong className="anno-red">Risk:</strong> Testing against
              unstable builds may surface irrelevant issues from partial or
              experimental code.
              <br />
              <strong className="anno-blue">Prevention:</strong> Confirm build
              stability with developers before executing tests.
            </li>
            <li>
              <strong>Business Requirements</strong>
              <br />
              <strong className="anno-red">Risk:</strong> Outdated requirements
              can cause testers to mislabel correct behavior as an issue.
              <br />
              <strong className="anno-blue">Prevention:</strong> Track
              requirement changes and ensure tests reflect the latest
              specifications.
            </li>
            <li>
              <strong>Design Files</strong>
              <br />
              <strong className="anno-red">Risk:</strong> Referencing outdated
              mock-ups or prototypes may lead to invalid issues being reported.
              <br />
              <strong className="anno-blue">Prevention:</strong> Verify design
              files are the latest approved versions before testing UI or UX
              elements.
            </li>
          </ul>

          <Callout
            type="tip"
            title="✅ Key Takeaway:"
            compact
            data-testid="callout--human-error-takeaway"
          >
            <strong>Human error</strong> often arises from{" "}
            <strong>assumptions</strong>. The safest approach is to{" "}
            <strong>verify, not assume</strong>. This reduces false positives
            and ensures that genuine issues are accurately identified and
            prioritized.
          </Callout>
        </section>
      </CourseContent>

      {/* Do's and Don'ts Table */}
      <Table
        colorClass="lite-blue-r"
        heading="Do's and Don'ts — Minimizing Human Error in Testing"
        headingLevel="h3"
        id="human-error-dodont"
        headers={["Area", "✅ Do", "⛔ Don’t"]}
        accessors={["area", "do", "dont"]}
        data-testid="table--human-error-dodont"
        rows={dodontRows}
      />

      {/* Learning Dialogue */}
      <PrsnUttar
        heading="Can Reproduce the Issue"
        id="can-repro-qa"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(CanRepro);