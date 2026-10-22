// CCDataCheatSheet.jsx
import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function CCDataCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-data-prereq"
        label="🖨 Print 'Data & State Construction' Cheat Sheet"
      />

      <article
        className="pcs-content"
        id="cheat-data-prereq"
        aria-labelledby="data-prereq-cheat-sheet"
      >
        <Heading
          heading="Data & State Construction: Executive Reference"
          headingLevel="h2"
          id="data-prereq-cheat-sheet"
        />

        <CourseContent
         id="data-prereq-summary">
          <p>
            In a Check Case, passive assumptions are replaced with <strong>Active State Construction</strong> and <strong>Criteria-Driven Locators</strong>. A Check Case carries the responsibility of its own operational truth: every required state is either built through preceding steps, verified via direct database queries, or resolved through the centralized Product Data Sheet.
          </p>
        </CourseContent>

        {/* SECTION 1: THE THREE PILLARS */}
        <section aria-labelledby="data-pillars">
          <Table
            heading="1️⃣ The Three Pillars of Data Integrity"
            id="data-pillars"
            headingLevel="h2"
            colorClass="lite-blue-r"
            headers={["Pillar", "Operational Strategy", "Systemic Value"]}
            accessors={["pillar", "strategy", "value"]}
            rows={[
              {
                pillar: "Criteria Over Values",
                strategy: "Define 'What' and 'Why' via relational SQL locators (e.g., role_id = 1, is_active = TRUE) instead of static usernames.",
                value: "Eliminates data debt; ensures checks remain permanent and executable even after staging flushes or account rotations.",
              },
              {
                pillar: "Active State Setup",
                strategy: "Construct and mutate target system states inline using direct SQL update scripts or API seed calls within the journey.",
                value: "Eliminates the assumption gap; transforms passive preconditions into verified, observable functional requirements.",
              },
              {
                pillar: "Living Product Data Sheet",
                strategy: "Offload complex setups (>5 steps), credential vault secrets, and third-party access coordinates to a central operational manual.",
                value: "Decouples functional logic from infrastructure churn; updating one central sheet protects dozens of Check Cases from maintenance rot.",
              },
            ]}
          />
        </section>

        {/* SECTION 2: TRANSFORMATION MATRIX */}
        <section aria-labelledby="transformation-guide">
          <Table
            heading="2️⃣ Transformation: From Passive Assumption to Observable Truth"
            id="transformation-guide"
            headingLevel="h2"
            colorClass="lite-blue-r"
            headers={["Passive Assumption (Fragile)", "Check Case Action & Integrated Observable Truth"]}
            accessors={["assumption", "truth"]}
            rows={[
              {
                assumption: <hl-orange>Prerequisite: User is an Admin.</hl-orange>,
                truth: (
                  <>
                    Step: <code>SELECT email FROM users WHERE role_id = 1 AND is_active = TRUE LIMIT 1;</code>
                    <br />
                    Expected: Returns qualifying record. Retrieve password from <strong>Product Data Sheet &gt; Admin Vault</strong>.
                  </>
                ),
              },
              {
                assumption: <hl-orange>Prerequisite: Password is expired (&gt;90 days).</hl-orange>,
                truth: (
                  <>
                    Step: <code>UPDATE users SET password_expiry = DATE_SUB(NOW(), INTERVAL 1 DAY) WHERE username = [user];</code>
                    <br />
                    Expected: Next login attempt immediately renders the mandatory reset credential prompt.
                  </>
                ),
              },
              {
                assumption: <hl-orange>Prerequisite: Account is Past Due.</hl-orange>,
                truth: (
                  <>
                    Step: Mutate billing state via mock webhook API or query <code>users WHERE billing_status = &apos;PAST_DUE&apos; LIMIT 1;</code>.
                    <br />
                    Expected: UI renders past-due alert banner; checkout buttons transition to disabled state.
                  </>
                ),
              },
              {
                assumption: <hl-orange>Prerequisite: Customer Lead exists in Salesforce.</hl-orange>,
                truth: (
                  <>
                    Step: Check <strong>Product Data Sheet &gt; Salesforce Sandbox</strong> for current batch Lead ID.
                    <br />
                    Expected: If expired, contact SalesOps POC (#salesforce-support) using the documented request template.
                  </>
                ),
              },
            ]}
          />
        </section>

        {/* SECTION 3: CORE OPERATIONAL RULES */}
        <CourseContent
          colorClass="course-color"
          heading="📋 POT Data & Infrastructure Standards"
          headingLevel="h2"
          id="data-final-checklist"
        >
          <ul>
            <li>
              <strong>Zero Hardcoded Credentials:</strong> Never bake personal emails, fixed IDs, or plaintext passwords directly into action steps.
            </li>
            <li>
              <strong>The 'Robot' Execution Standard:</strong> Write instructions with zero ambiguity. The executor must be able to run every step without relying on tribal knowledge, guessing database hostnames, or asking on Slack.
            </li>
            <li>
              <strong>Environments Page as Root:</strong> Every data sheet repository starts with the Environments Page detailing base URLs, database connection endpoints, VM credentials, and team POCs.
            </li>
            <li>
              <strong>The 5-Step Boundary Threshold:</strong> Setups under 5 atomic steps stay inline. Setups taking more than 5 steps, involving bulk SQL scripts, or crossing third-party consoles belong in the Product Data Sheet.
            </li>
            <li>
              <strong>The Database Connection Principle:</strong> Upfront SQL checks prove the application is wired to the correct tables, stopping testers from chasing UI bugs when the underlying environment is simply unseeded.
            </li>
          </ul>
        </CourseContent>

        <Callout type="tip" title="⚡ The POT Golden Rule on Data" compact>
          If an executor has to stop and ask &ldquo;Where is the data?&rdquo; or &ldquo;How do I configure this?&rdquo;, the Check Case has failed. Document the <strong>operational truth</strong>, provide the SQL locator, or link directly to the living Product Data Sheet.
        </Callout>

        {/* SECTION 4: INQUIRY DIALOGUE */}
        <PrsnUttar
          heading="PrsnUttar: Data Sheets, State & Infrastructure"
          id="qa-data-cheat-sheet"
          headingLevel="h2"
          qaPairs={[
            {
              question: "Why should environment hostnames and passwords never appear inside Check Cases?",
              answer:
                "Because hardcoding infrastructure ties a functional test to a single temporary environment. When staging flushes or servers migrate, every hardcoded check breaks. Storing hostnames and credentials in the Product Data Sheet lets the same Check Case run seamlessly across QA, Staging, and Production.",
            },
            {
              question: "Why verify the database state upfront if the login form will fail anyway?",
              answer:
                "An upfront SQL query isolates the root cause in seconds. If the query returns zero rows, the issue is an unseeded database. Without that query, the tester wastes half an hour debugging network calls, authentication microservices, or frontend code for a simple data omission.",
            },
            {
              question: "How should an executor handle systems lacking direct database access, like Salesforce or Stripe?",
              answer:
                "Provide an Info Block in the step explicitly stating restricted access, link to the Product Data Sheet for active batch IDs, and provide the designated Point of Contact (role and channel) with a pre-formatted intake template.",
            },
            {
              question: "Is it an operational failure to mark a data setup as 'Unknown'?",
              answer:
                "Marking 'Data Setup Unknown' is an honest engineering marker during discovery. It becomes a failure only if left uninvestigated. The POT investigates database schemas, PR diffs, and backend services until the exact data pipeline is mapped and proven.",
            },
            {
              question: "Why is mutating state via SQL preferred over setting it up manually through the UI?",
              answer:
                "Speed and deterministic reliability. Navigating through multi-page onboarding wizards or waiting 90 days for account expiration wastes hours of human exploratory time. Executing a pre-vetted SQL update script constructs the exact edge condition in milliseconds.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(CCDataCheatSheet);