import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import "@styles/Perm/Print.css";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IntroPreReq() {
  return (
    <>
      <Heading
        heading="Prerequisites in Issues"
        headingLevel="h1"
        id="prereq-in-issues-head"
      />

      <CourseContent
        imageSrc={`images/lms/issue/prereq/Prerequisites.png`}
        colorClass="course-color"
        imageAlt="Test Case Prerequisites"
        heading="⚙️ Managing Preconditions (Prerequisites)"
        id="prerequisites-management"
      >
        <p>
          Preconditions (or <strong>prerequisites</strong>) describe the state
          or setup required before a test can be executed. They are just as
          important as test data because they determine whether the test is even
          valid to run.
        </p>

        <p>
          Well-managed prerequisites save time, reduce ambiguity, and make
          issues easier to reproduce and re-test across environments. Poorly
          managed prerequisites create confusion, delays, and wasted effort.
        </p>

        <ul>
          <li>
            <strong>If already documented:</strong> Reference them directly in
            the ticket (e.g., link to a wiki page). This avoids duplication and
            ensures the team always has the latest version.
          </li>
          <li>
            <strong>If not trivial:</strong> Prepare the state yourself. For
            example:
            <ul>
              <li>
                A shopping cart preloaded with a certain number of products
              </li>
              <li>
                A user account staged with specific conditions (e.g., password
                reset 3 months ago, account created 6 months ago) to simulate
                overlapping login rules
              </li>
            </ul>
          </li>
          <li>
            <strong>If reusable:</strong> Document the setup steps in a central
            wiki. This ensures others can reproduce the same environment in QA
            and Stage without reinventing the wheel.
          </li>
        </ul>

        <p>
          By treating prerequisites as first-class citizens — clear, referenced,
          and reusable — you eliminate guesswork, preserve knowledge, and speed
          up both initial testing and re-testing.
        </p>

        {/* BEFORE / AFTER examples kept as paired IssueExamples */}
        <IssueExample
          heading="Before: Incomplete Preconditions in Issue"
          HeadingTag="h3"
          className="issue-list"
          symptom="Login loop after password reset reminder."
          evidence="Screenshot attached (loop.png)."
          impact="User cannot log in; potential lockout."
          why="Unknown."
          attach="loop.png"
          issueTitle="User stuck in login loop"
          expected={`User logs in successfully after entering correct credentials.`}
          actual={`User is redirected back to login screen repeatedly.`}
        />

        <IssueExample
          heading="After: Clear Preconditions & Copy-Pasteable Data"
          HeadingTag="h3"
          imagePosition="left"
          className="issue-list"
          symptom="User enters valid credentials and is bounced back to login page (loop)."
          evidence={`Screenshot: login-loop.png
Text Data:
- URL: https://qa.example.com/auth/login
- Username: qa_user.looptest@example.com
- Password: P@ssw0rd!123
- Account ID: 8472-ACCT-0093

Prerequisites:
- Account created: 2025-03-01 (≈6 months ago)
- Last password reset: 2025-06-01 (≈3 months ago)
- Cart preloaded with 3 products (IDs: 100234, 100235, 100236)`}
          impact={`High: Admin and Support cannot access the account to verify user data; user is effectively locked out.
Business: Affects users who hit overlapping password-age policies; potential spike in support tickets.`}
          why={`Likely conflict between two concurrent policies:
- Force password rotation at 90 days (password_age > 90)
- Force new-device verification when account_age > 180
Combined redirect rules appear to create a loop.`}
          attach={`Artifacts:
- Screenshot: login-loop.png
- HAR file: login-loop.har
- API payload (POST /auth/login): {"email":"qa_user.looptest@example.com","otp":null}
- Server log excerpt: auth-qa-2025-09-04T12-15Z.log
- Wiki (Prereq steps): https://wiki.example.com/prereq/login-policy-overlap`}
          issueTitle="Login loop when password_age > 90 AND account_age > 180"
          expected={`After successful credential check, user lands on /dashboard.
If password rotation required, user is sent to /force-reset ONCE, then proceeds to /dashboard.`}
          actual={`Observed redirect chain:
- /auth/login → /force-reset → /device-check → /auth/login (repeats)
- HTTP 302 chain confirmed in HAR; no error shown to user.`}
        />
      </CourseContent>

      <HeroTable
        heading="🚫 Don'ts for Preconditions"
        id="prerequisites-donts"
        colorClass="drawback"
        headers={["Don't", "Why It’s a Problem"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "Assume testers know the setup steps.",
            col2: "Unspoken knowledge creates inconsistent execution, wasted cycles, and blocks reproducibility. New team members or external auditors cannot follow what isn’t written down.",
          },
          {
            col1: "Depend only on memory.",
            col2: "Human memory fades quickly. After weeks or months, critical details are forgotten or misremembered, making re-tests unreliable and causing repeated investigation of the same issue.",
          },
          {
            col1: "Use vague descriptions like 'Have a valid account'.",
            col2: "‘Valid’ is ambiguous — does it mean admin, standard user, premium customer, or expired trial? Ambiguity forces developers to guess, leading to inconsistent reproduction and delays.",
          },
          {
            col1: "Skip documenting environment differences.",
            col2: "What works in QA may fail in Stage or Production due to configuration differences. Without explicit notes, issues can be misclassified as fixed or unreproducible, slowing triage.",
          },
          {
            col1: "Scatter prerequisite notes across emails or chats.",
            col2: "Critical information buried in Slack threads or email chains gets lost over time. Future testers waste time searching or repeat setup from scratch, eroding knowledge preservation.",
          },
        ]}
      />

      <HeroTable
        heading="✅ Do’s for Preconditions"
        id="prerequisites-dos"
        colorClass="best-practices"
        headers={["Do", "Why It Helps"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "Reference documented prerequisites in a wiki.",
            col2: "Keeps tickets concise while ensuring accuracy. A central wiki guarantees that everyone follows the same setup instructions, reducing duplication and preventing errors caused by outdated notes.",
          },
          {
            col1: "Set up complex prerequisites yourself (e.g., staged user accounts).",
            col2: "Removes blockers for other testers or developers who might lack context. Providing pre-staged accounts, carts, or data sets accelerates re-testing, ensures reproducibility, and reduces time wasted in setup.",
          },
          {
            col1: "Use clear, specific states (e.g., 'Password reset 3 months ago').",
            col2: "Specific conditions eliminate guesswork. Precise details (dates, counts, roles) allow anyone to reproduce the exact scenario, reducing ambiguity and avoiding false negatives in validation.",
          },
          {
            col1: "Maintain reusable setups in a central wiki.",
            col2: "Supports long-term knowledge preservation. Shared, reusable setups prevent teams from recreating environments repeatedly, save effort across sprints, and strengthen institutional memory.",
          },
          {
            col1: "Validate prerequisites in QA and Stage before test execution.",
            col2: "Confirms that setups are environment-accurate before fixes move forward. Catching discrepancies early avoids failures during promotion to higher environments and builds trust in the release process.",
          },
        ]}
      />

      <PrsnUttar
        heading="Prerequisites in Issues"
        headingLevel="h2"
        id="prereq-in-issues-qacontent"
        qaPairs={[
          {
            question: "What are prerequisites in issue reporting?",
            answer:
              "Prerequisites (or preconditions) describe the required state or setup before a test can be executed. They ensure the test scenario is valid and reproducible.",
          },
          {
            question: "Why do prerequisites matter?",
            answer:
              "Well-managed prerequisites save time, reduce ambiguity, and make issues easier to reproduce and re-test across environments. Poorly managed prerequisites create confusion, delays, and wasted effort.",
          },
          {
            question:
              "How should prerequisites be handled if already documented?",
            answer:
              "Reference them directly in the ticket, such as linking to a wiki page. This avoids duplication and ensures that the most current version is always used.",
          },
          {
            question: "What if the prerequisites are complex or non-trivial?",
            answer:
              "Prepare the required state yourself, for example: a shopping cart preloaded with products, or a user account staged with specific age/password-reset conditions. This provides ready-to-use setups for others.",
          },
          {
            question: "How should reusable prerequisites be managed?",
            answer:
              "Document the setup steps in a central wiki. This ensures anyone can reproduce the same environment in QA or Stage without starting from scratch, supporting long-term knowledge preservation.",
          },
          {
            question:
              "What is the impact of treating prerequisites as first-class citizens?",
            answer:
              "Clear, referenced, and reusable prerequisites eliminate guesswork, preserve organizational knowledge, accelerate test execution, and make re-testing far more efficient.",
          },
        ]}
      />
    </>
  );
}

export default memo(IntroPreReq);
