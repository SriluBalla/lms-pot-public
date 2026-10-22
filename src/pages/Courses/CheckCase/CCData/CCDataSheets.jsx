// CCDataSheets.jsx
import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function CCDataSheets() {
  const isolationColumns = [
    {
      title: "Functional Check Case Boundary (The 'What')",
      colorClass: "blue-c",
      content: (
        <ul>
          <li>Documents functional logic, user journeys, and observable system truth.</li>
          <li>Uses standardized Type First actions paired directly with expected outcomes.</li>
          <li>Remains 100% untouched when URLs, server names, credentials, or test accounts cycle.</li>
          <li>Never gets cluttered with 15-step environment setup or data generation noise.</li>
        </ul>
      ),
    },
    {
      title: "Product Data Sheet Boundary (The 'How')",
      colorClass: "purple-c",
      content: (
        <ul>
          <li>Acts as the living operational manual (Excel, Confluence, internal wiki, or markdown doc).</li>
          <li>Houses environment URLs, database endpoints, VM configs, and secret vault locators.</li>
          <li>Maintains multi-step data preparation scripts, state mutation queries, and cleanup routines.</li>
          <li>Updated continuously as the single source of operational truth for the entire product line.</li>
        </ul>
      ),
    },
  ];

  return (
    <>
      {/* SECTION 1: THE LIVING OPERATIONAL MANUAL */}
      <Heading
        id="living-data-sheet-heading"
        heading="Product Data Sheets: The Operational Engine"
        headingLevel="h2"
      />

      <CourseContent
        id="living-data-sheet"
        colorClass="course-color"
        imageSrc="images/lms/checkcase/data/Living-Doc.png"
        imageAlt="Living Product Data Sheet Architecture"
        imagePosition="right"
      >
        <p>
          A Product Data Sheet is not just a spreadsheet with rows of dummy test accounts. It is a centralized, <strong>living operational manual</strong>. It can live in an Excel workbook, a Confluence space, a Notion workspace, or a repository document. 
        </p>
        <p>
          Its primary mission is simple: <strong>equip the tester with every tool, credential, query, and environment coordinate needed to execute immediately</strong>. A test execution cycle is not the time or place to evaluate a tester&rsquo;s ability to reverse-engineer tribal knowledge. If an executor has to spend two hours asking on Slack who owns an account, where a database lives, or what the staging URL is, the testing practice has failed.
        </p>
      </CourseContent>

      <Columns
        id="datasheet-separation-columns"
        heading="Separation of Concerns"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={isolationColumns}
      />

      {/* SECTION 2: THE ROBOT PRINCIPLE & THE ENVIRONMENTS ROOT */}
      <CourseContent
        heading="The 'Robot' Standard: Zero Assumptions"
        headingLevel="h3"
        id="robot-standard"
      >
        <p>
          The most reliable way to document operational data is to <strong>assume the executor is a robot</strong>. A robot does not have intuition. A robot does not possess tribal memory. A robot cannot guess which database server belongs to QA or who holds the password to the admin portal. A robot only understands clear, direct, reproducible instructions.
        </p>
        <p>
          When instructions leave room for interpretation, execution stalls. Every data reference must provide either the exact value, the exact SQL query to pull it, or the exact link to the centralized repository that manages it.
        </p>
      </CourseContent>

      <Callout type="tip">
        <strong>The Golden Hierarchy Rule:</strong> Every Product Data Sheet repository must begin with an <strong>Environments Root Page</strong>. All specific datasets, persona matrices, and feature-specific seed guides branch out beneath this master environment blueprint.
      </Callout>

      <CourseContent
        heading="The Environments Master Page: Where Everything Begins"
        headingLevel="h3"
        id="environments-root"
      >
        <p>
          Before a tester can verify a single user flow, they need access to the running ecosystem. The <strong>Environments Page</strong> sits at the top of the data hierarchy and documents the physical parameters of every testing tier:
        </p>
        <ul>
          <li><strong>Base URLs & Gateways:</strong> Clean URLs for web apps, client portals, internal administration consoles, and backend API endpoints across Development, QA, Staging, and UAT.</li>
          <li><strong>Database Servers & Endpoints:</strong> Hostnames, port numbers, database names, default read/write credentials (or exact instructions and links for requesting team access).</li>
          <li><strong>Virtual Machines & Runtimes:</strong> Dedicated VM hosts, supported OS versions, browser binaries, and connection credentials for scenarios where client applications cannot run on standard workstations.</li>
          <li><strong>Points of Contact (POCs):</strong> Direct team queues, Slack channels, or role leads responsible for environment stability, database refreshes, and third-party service gates.</li>
        </ul>
      </CourseContent>

      <Table
        heading="Environments & Infrastructure Master Matrix"
        id="env-matrix-table"
        headingLevel="h3"
        colorClass="course-color"
        headers={["Environment", "Application URL", "Database", "Access POC"]}
        accessors={["tier", "endpoints", "database", "poc"]}
        rows={[
          {
            tier: "Development",
            endpoints: (
              <>
                Web: <code>https://dev01.portal.internal</code><br />
                API: <code>https://api-dev01.portal.internal/v2</code>
              </>
            ),
            database: (
              <>
                Host: <code>pgsql-dev01.internal.net:5432</code><br />
                DB: <code>app_core_dev</code> (User: <code>dev_tester</code>)
              </>
            ),
            poc: "Platform Team (#dev-infra-support)",
          },
          {
            tier: "Test",
            endpoints: (
              <>
                Web: <code>https://test.portal.internal</code><br />
                API: <code>https://api-test.portal.internal/v2</code>
              </>
            ),
            database: (
              <>
                Host: <code>pgsql-test.internal.net:5432</code><br />
                DB: <code>app_core_test</code> (Vault: <code>kv/test/db_creds</code>)
              </>
            ),
            poc: "Product Owner in Test (#pot-qa-leads)",
          },
          {
            tier: "Legacy Client VM",
            endpoints: "Remote Desktop: <code>vm-legacy-04.infra.internal:3389</code>",
            database: "Routes through QA-Main proxy tunnel",
            poc: "Desktop Ops Support (#infra-virtual-desktops)",
          },
        ]}
      />

      {/* SECTION 3: TEST SETUP AND RE-SETUP CYCLES */}
      <CourseContent
        heading="Continuous State Setup and Re-Setup"
        headingLevel="h3"
        id="setup-cycles"
      >
        <p>
          Test setup is rarely a single, one-time task completed before running a test suite. In real enterprise systems, <strong>data and environments are set up, mutated, and reset continuously throughout execution</strong>.
        </p>
        <p>
          A single end-to-end check frequently alternates between database manipulation and UI execution to test deep business logic without burning hours on repetitive forms:
        </p>
        <ol>
          <li><strong>Seed through SQL:</strong> Inject a pristine user record directly into <code>users</code> and <code>account_profiles</code> via a known seed script.</li>
          <li><strong>Execute via GUI:</strong> Log in as that new user through the browser to verify initial dashboard layout and onboarding status.</li>
          <li><strong>Mutate through SQL:</strong> Directly update the database timestamp to simulate time-based expiration: <code>UPDATE accounts SET created_at = NOW() - INTERVAL &apos;91 days&apos; WHERE email = ...;</code></li>
          <li><strong>Verify via GUI:</strong> Trigger the password reset or billing lock workflow in the browser to confirm that the system enforces the 90-day security policy.</li>
        </ol>
      </CourseContent>

      <Callout type="warning">
        <strong>The 5-Step Boundary Rule:</strong> If establishing a required test state takes <strong>under 5 atomic actions</strong>, document it directly in the Check Case flow. If the setup takes <strong>more than 5 steps</strong>, relies on complex bulk SQL injection, or involves third-party systems, extract the setup steps into the Product Data Sheet and link directly to that section.
      </Callout>

      {/* SECTION 4: RESTRICTED ACCESS & THIRD-PARTY SERVICES */}
      <CourseContent
        heading="Documenting Restricted Systems (Salesforce, SAP, CRM)"
        headingLevel="h3"
        id="restricted-systems-section"
      >
        <p>
          Testing teams frequently lack direct database access or admin rights to third-party enterprise platforms like Salesforce, Workday, SAP, or payment gateways. In these cases, the Data Sheet acts as the communication lifeline.
        </p>
        <p>
          Every restricted system documented in the Product Data Sheet must provide:
        </p>
        <ul>
          <li><strong>The System Info Block:</strong> Clear statements detailing what permissions exist and what boundaries are locked down.</li>
          <li><strong>The Operational Point of Contact:</strong> The specific team, role, or individual responsible for provisioning records, refreshing sandboxes, or resetting credentials.</li>
          <li><strong>Payload / Request Templates:</strong> The exact format required when opening an intake ticket for data provisioning, eliminating delays caused by missing fields.</li>
        </ul>
      </CourseContent>

      <Table
        heading="Third-Party Protocol & Escalation Matrix"
        id="restricted-protocols-table"
        headingLevel="h3"
        colorClass="course-color"
        headers={["Third-Party Service", "Access Reality", "Data Sheet Protocol", "Responsible Owner / Intake"]}
        accessors={["service", "access", "protocol", "owner"]}
        rows={[
          {
            service: "Salesforce CRM Sandbox",
            access: "No direct DB access; read-only UI portal",
            protocol: "Maintain rolling list of active Lead IDs; update batch weekly",
            owner: "SalesOps Administrator (#salesforce-support)",
          },
          {
            service: "Payment Gateway Merchant Console",
            access: "Shared sandbox; test cards only",
            protocol: "Reference approved test card numbers and simulated 3D-Secure tokens",
            owner: "FinTech Platform Team (#payments-sandbox)",
          },
          {
            service: "Third-Party SMS / MFA Gateway",
            access: "Direct access blocked by security compliance",
            protocol: "Route phone verification to internal mailhog / simulated webhook log",
            owner: "Security Ops (#secops-auth-gate)",
          },
        ]}
      />

      {/* SECTION 5: THE MAINTENANCE CYCLE */}
      <CourseContent
        heading="The Living Maintenance Cycle"
        headingLevel="h3"
        id="maintenance-cycle"
      >
        <p>
          A Data Sheet is only valuable as long as it reflects active system truth. When environments migrate, passwords cycle, or database schemas evolve, the POT updates the central Data Sheet immediately.
        </p>
        <p>
          Because all Check Cases link to the Data Sheet rather than hardcoding static values, updating a single spreadsheet or wiki page instantly brings dozens of functional Check Cases back into working order—completely eliminating suite-wide maintenance debt.
        </p>
      </CourseContent>

      <PrsnUttar
        heading="Data Sheets & Operational Infrastructure"
        id="cc-datasheets-qa"
        qaPairs={[
          {
            question: "Why should an organization invest in a centralized Data Sheet instead of keeping notes inside each test case?",
            answer:
              "Centralization eliminates maintenance debt. When an environment URL updates, an API base path changes, or a database refreshes, editing one central Data Sheet instantly updates the entire test suite. If those details are scattered across fifty separate test cases, updating them consumes hours of clerical overhead."
          },
          {
            question: "What does it mean to document operational data 'like talking to a robot'?",
            answer:
              "It means removing every assumption and ambiguous instruction. A robot has no tribal memory. Providing an exact hostname, the exact port, the copy-pasteable SQL locator, and the exact vault key ensures that anyone—from a junior assistant to an automation script—can execute the test without asking for clarification."
          },
          {
            question: "Why must every Data Sheet repository start with the Environments Page?",
            answer:
              "The Environments Page is the root coordinate system. Before a tester can verify user accounts, seed ledgers, or test API payloads, they must know where the software is deployed, where the database lives, and which Virtual Machine or network tunnel is required to reach it."
          },
          {
            question: "How does mutating database state mid-test speed up verification cycles?",
            answer:
              "It eliminates repetitive manual form-filling. Instead of spending twenty minutes creating accounts, clicking through onboarding wizards, and waiting 30 days for an account to expire, the tester uses a SQL update script to shift the record state in milliseconds, reserving human exploratory time for the actual feature behavior."
          },
          {
            question: "What is the procedure when test data fails in a restricted third-party system like Salesforce?",
            answer:
              "The tester consults the Data Sheet's Restricted Access Protocol. It provides the troubleshooting steps, the predefined intake request template, and the designated Point of Contact responsible for refreshing sandbox entities, preventing execution from halting indefinitely."
          },
          {
            question: "What should a POT do if an executor discovers expired credentials or stale URLs in the Data Sheet?",
            answer:
              "Stale documentation is an operational bug owned by the POT. The POT investigates the updated truth immediately, verifies the active credentials or endpoints against the running system, and updates the Data Sheet so execution remains unblocked."
          }
        ]}
      />
    </>
  );
}

export default memo(CCDataSheets);