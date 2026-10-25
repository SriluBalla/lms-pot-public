import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function Extra() {
  const namingComparisonColumns = [
    {
      title: "Sentential Legacy Titles (Avoid)",
      colorClass: "red-c",
      content: (
        <div>
          <p>Fragile conversational phrases and unorganized to-do notes:</p>
          <ul>
            <li><code>Check if the login works for valid users.</code></li>
            <li><code>Verify that the quantity button adds items on Android.</code></li>
            <li><code>Test #405 login bug fix.</code></li>
            <li><code>Check if error appears when password is wrong.</code></li>
            <li><code>Verify invoice PDF download functionality.</code></li>
            <li><code>UI Check - Homepage header search bar.</code></li>
          </ul>
        </div>
      ),
    },
    {
      title: "Hierarchical POT Addresses (Standard)",
      colorClass: "green-c",
      content: (
        <div>
          <p>Structured, sortable coordinates mapping directly to software architecture:</p>
          <ul>
            <li><code>Auth: Access / Session: Valid Credentials: Redirect to Dashboard</code></li>
            <li><code>Retail: Cart / Quantity Mutation: Increase Item Count: Recalculate Subtotal and Persist DB</code></li>
            <li><code>Auth: MFA / Verification Code: 6-Digit SMS Token: Grant Session Access</code></li>
            <li><code>Identity: Profile / Security Settings: Mismatched Password: Trigger Inline Alert</code></li>
            <li><code>Billing: Invoice / PDF Export: Paid Status: Stream Valid Document Payload</code></li>
            <li><code>Commerce: Global Navigation / Header: Search Input Submit: Render Result Grid</code></li>
          </ul>
        </div>
      ),
    },
  ];

  const namingFormulaHeaders = ["Coordinate Segment", "Structural Role", "Syntactical Rule & Example"];
  const namingFormulaAccessors = ["segment", "role", "rule"];
  const namingFormulaRows = [
    {
      segment: "Product / Application",
      role: "Top-level domain scope",
      rule: "Leading token followed by colon (e.g., Billing:). Identifies the bounded service across flat CI test runner outputs.",
    },
    {
      segment: "Component / Module",
      role: "Structural subsystem or view",
      rule: "Defines the functional workspace (e.g., Invoices /) preceding the feature slash.",
    },
    {
      segment: "Feature",
      role: "Functional business capability",
      rule: "Follows the slash and terminates with a colon (e.g., PDF Generator:). Maps directly to the code feature boundary.",
    },
    {
      segment: "Scenario",
      role: "Input state or persona condition",
      rule: "Identifies data branch or user path (e.g., Overdue Balance:). Isolates the runtime variable under evaluation.",
    },
    {
      segment: "Verification",
      role: "Observable empirical pass criterion",
      rule: "Declarative present-tense outcome (e.g., Append Late Fee and Issue Notice). Asserts multi-layer ground truth.",
    },
  ];

  const refactoringMatrixHeaders = [
    "Legacy Input String",
    "Underlying Failure Point",
    "Refactoring Thought Process",
    "Canonical POT Address",
  ];
  const refactoringMatrixAccessors = ["input", "flaw", "thought", "canonical"];
  const refactoringMatrixRows = [
    {
      input: "Check sorting by date on order history",
      flaw: "Missing product domain; ambiguous sorting direction; conversational tone.",
      thought: "Locate product domain (Commerce), component view (Orders / History), target control (Date Column), and verifiable sort order.",
      canonical: "Commerce: Orders / History Table: Descending Date Column Click: Sort Newest First",
    },
    {
      input: "Verify user cannot checkout with expired credit card on iOS",
      flaw: "Tied to client OS; bundles assertion into negative verb; lacks data condition.",
      thought: "Strip client hardware variable. Map to Checkout domain, Payment feature, payload boundary (Expired Date), and API error response.",
      canonical: "Commerce: Checkout / Payment Processing: Expired Card Expiry Date: Block Transaction and Return HTTP 422",
    },
    {
      input: "Sprint 24: Bug #1102 - Fix user profile avatar image upload crash",
      flaw: "Polluted with sprint cadence and bug ticket ID; focuses on fix rather than feature.",
      thought: "Remove sprint label and Jira key. Identify permanent system capability (Profile Avatar), edge payload (Exceeds Max Size), and graceful validation.",
      canonical: "Account: Profile / Avatar Upload: Image Payload Exceeds 5MB: Render Validation Banner",
    },
    {
      input: "Test admin invite email triggers properly",
      flaw: "Generic 'properly' assertion; missing permission scope; lacks observable proof.",
      thought: "Define administrative domain (Workspace: Admin / Member Management), atomic trigger (Role Invite), and verified backend dispatch.",
      canonical: "Workspace: Admin / Member Access: Owner Dispatches Role Invite: Queue Activation Email Worker",
    },
  ];

  const namingSinsHeaders = ["Identified Naming Flaw", "Why It Compromises the Suite", "Operational Correction"];
  const namingSinsAccessors = ["sin", "fail", "correction"];
  const namingSinsRows = [
    {
      sin: "Instructional Verb Openers",
      fail: "Prefixes like 'Check if', 'Verify that', or 'Test whether' consume display width and duplicate the foundational purpose of a check.",
      correction: "Lead directly with the Product coordinate. Every Check Case is a verification contract by definition.",
    },
    {
      sin: "Ephemeral Platform & Device Tags",
      fail: "Tagging titles with 'Chrome', 'iOS', or 'Samsung Galaxy' duplicates test definitions across transient execution matrices.",
      correction: "Document functional system logic once. Handle device and browser variations through test runner configuration flags.",
    },
    {
      sin: "Ticket & Defect Key Coupling",
      fail: "Linking names to temporary tracker IDs (e.g., JIRA-8812) creates obsolete documentation once the ticket is closed and archived.",
      correction: "Document permanent product architecture. The test suite is the living operational manual, not a ticket backlog.",
    },
    {
      sin: "Unstructured Free-Text Sentences",
      fail: "Sentences resist automated sorting, regex parsing, and CLI test runner tag filtering.",
      correction: "Enforce strict delimiters (Product: Module / Feature: Scenario: Verification) for machine-parseable hierarchies.",
    },
    {
      sin: "Vague Functional Placeholders",
      fail: "Labels like 'Functionality check' or 'UI layout' give no diagnostic indication of which flow broke during release triage.",
      correction: "Specify the exact transaction, input boundary, and observable outcome directly in the coordinate.",
    },
  ];

  const qaPairs = [
    {
      question: "Why does the POT framework insist that Check Case names are addresses rather than descriptive sentences?",
      answer: "Sentences invite narrative ambiguity, cannot be cleanly sorted, and vary wildly depending on who writes them. An address functions as a coordinate in the product map. It immediately locates the functional boundary within the software architecture, allowing engineers, test runners, and automated reporting dashboards to parse the exact domain, feature, and scenario without opening the file.",
    },
    {
      question: "How does hierarchical address naming accelerate test runner filtering in Playwright?",
      answer: "Playwright allows targeted suite execution using regular expressions via the `--grep` command-line flag. Standardized delimiters like colons and slashes allow teams to run entire sub-suites instantly—such as `npx playwright test --grep 'Billing: Invoice'` or `npx playwright test --grep 'Auth:'`—without maintaining brittle, manual tag files or separate test configuration arrays.",
    },
    {
      question: "Where should temporary sprint ticket numbers or pull request hashes be tracked if excluded from the title?",
      answer: "Sprint numbers, Jira card IDs, and pull request URLs belong in external tracking software, version control commit messages, or dedicated metadata headers inside the test runner file. The title must remain an immortal reflection of the product capability that outlives the sprint.",
    },
    {
      question: "How granular should the Scenario coordinate segment be during a workshop refactor?",
      answer: "The Scenario segment must identify the specific data permutation, actor role, or decision branch being validated—such as 'Overdue Balance' or 'Mismatched Password'. It should be granular enough to distinguish one functional state from another, but broad enough to avoid generating duplicate cases for trivial cosmetic label variations.",
    },
    {
      question: "What is the recommended refactoring workflow when converting legacy test repositories with thousands of poorly named cases?",
      answer: "Begin with a top-down architectural decomposition. Extract the top 5 to 10 core Product and Module domains first. Then, conduct team refactoring sessions using the refactoring matrix to systematically strip instructional verbs, eliminate Jira tickets, and standardize the remaining Feature, Scenario, and Verification segments into canonical coordinates.",
    },
    {
      question: "Why must the Verification segment state observable system truth rather than generic outcomes like 'Success'?",
      answer: "A verification stating 'Success' or 'Pass' provides zero diagnostic context during CI test runs. Stating 'Render Inline Alert' or 'Recalculate Subtotal and Persist DB' provides an explicit, measurable expectation across the UI, API, and database layers, preventing Blind Passes from masking broken backend transactions.",
    },
  ];

  return (
    <>
      <Heading
        id="naming-workshop-intro"
        heading="Workshop: The Naming Architecture"
        headingLevel="h2"
      />

      <CourseContent
        id="naming-philosophy-content"
        heading="From Sentential Prose to Hierarchical Coordinates"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/pot/elements/naming_workshop.png"
        imageAlt="Refactoring legacy test names into standardized architectural addresses"
      >
        <p>
          In traditional test administration, test cases are given conversational, sentence-based titles. These sentences read like personal reminders, ad-hoc to-do notes, or passive wishes. They obscure functional scope, resist machine parsing, and decay the moment sprint tickets close.
        </p>
        <p>
          In the POT architecture, names are engineered as <strong>Hierarchical Addresses</strong>. A Check Case name is a permanent coordinate on the product map. It establishes the application domain, functional boundary, operational condition, and observable verification outcome before the file is even inspected.
        </p>
      </CourseContent>

      <Callout type="tip" title="The Canonical POT Address Formula">
        <code>Product: Component / Feature: Scenario: Verification</code>
      </Callout>

      <Table
        id="naming-formula-table"
        heading="Deconstruction of the Canonical Coordinate"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={namingFormulaHeaders}
        accessors={namingFormulaAccessors}
        rows={namingFormulaRows}
      />

      <Columns
        id="naming-refactor-columns"
        heading="Comparative Workshop: Legacy Titles vs. POT Coordinates"
        headingLevel="h3"
        colorClass="lite-blue-r"
        columns={namingComparisonColumns}
      />

      <Table
        id="refactoring-matrix-table"
        heading="Interactive Refactoring Matrix"
        headingLevel="h3"
        colorClass="red"
        headers={refactoringMatrixHeaders}
        accessors={refactoringMatrixAccessors}
        rows={refactoringMatrixRows}
      />

      <Table
        id="naming-sins-table"
        heading="The Five Naming Flaws: Diagnosis & Systemic Correction"
        headingLevel="h3"
        colorClass="red-r"
        headers={namingSinsHeaders}
        accessors={namingSinsAccessors}
        rows={namingSinsRows}
      />

      <CourseContent
        id="naming-practice-summary"
        heading="The Architectural Coordinate Standard"
        headingLevel="h3"
        colorClass="lite-blue"
      >
        <p>
          Assigning a Check Case name is an act of systems architecture, not clerical labeling. Every coordinate maps an immutable piece of product terrain.
        </p>
        <p>
          By removing non-functional variables, eliminating ticket dependencies, and enforcing structured hierarchical separators, the test suite evolves into a durable, searchable functional inventory that serves manual triage and automated Playwright suites across multi-year product lifecycles.
        </p>
      </CourseContent>

      <Callout type="warning">
        <strong>The Permanence Rule:</strong> Never anchor a Check Case title to a sprint number, a defect tracker ID, or a browser matrix. Requirements and tickets represent temporary delivery cycles; the Check Case documents the immortal Product Truth.
      </Callout>

      <PrsnUttar
        id="naming-workshop-qa"
        heading="Workshop: The Naming Architecture"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(Extra);