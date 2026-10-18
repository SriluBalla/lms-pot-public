import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function FoundationalAccess() {
  const contrastColumns = [
    {
      title: "Restricted Surface QA",
      colorClass: "rose",
      items: [
        "Confined strictly to public browser views and client-side form controls.",
        "Must submit tickets or wait for developers to inspect table rows and verify record persistence.",
        "Zero codebase visibility; learns about architectural changes after code is deployed.",
        "Forced to manually click through multi-step onboarding forms to set up downstream test states.",
      ],
    },
    {
      title: "Autonomous POT Enablement",
      colorClass: "green",
      items: [
        "Operates with direct, unrestricted visibility into the database, API layer, and repository.",
        "Executes SQL queries directly to audit schema mutations, constraints, and foreign keys.",
        "Possesses full write access to seed, manipulate, and reset complex state in milliseconds.",
        "Audits pull request diffs and database migrations before software hits the test environment.",
      ],
    },
  ];

  const accessTableHeaders = [
    "Architectural Layer",
    "Minimum Access Grant",
    "Operational Purpose & Manipulation Power",
  ];
  const accessTableAccessors = ["layer", "grant", "purpose"];
  const accessTableRows = [
    {
      layer: "Persistence Engine (Database)",
      grant: "Full Read & Write Access (SQL Console)",
      purpose:
        "Allows direct state manipulation, instant prerequisite data seeding, updating expiration timestamps, and verifying that frontend actions persist real, uncorrupted records.",
    },
    {
      layer: "Service & API Layer",
      grant: "Endpoint Schemas, Postman/cURL & Gateways",
      purpose:
        "Bypasses front-end form validation to test contract payloads directly, isolate network errors from presentation bugs, and verify third-party webhook handling.",
    },
    {
      layer: "Source Code Repository",
      grant: "Git Read Access (All Repos & PRs)",
      purpose:
        "Reveals schema migrations, backend validation rules, and error-trapping logic directly from the code rather than guessing based on visual UI behavior.",
    },
    {
      layer: "Runtime Environment",
      grant: "Dedicated Lower-Tier Instance (QA/Test)",
      purpose:
        "Enables uninterrupted exploration and continuous test state manipulation without disruptions from active developer pushes or broken CI/CD deployments.",
    },
  ];

  const qaPairs = [
    {
      question:
        "Why can't a tester simply rely on what the end user sees and interacts with on screen?",
      answer:
        "A user interface is only the outermost visual wrapper of an application. Modern software fails at the boundaries between APIs, databases, message queues, and external integrations. Relying solely on the UI creates a dangerous false sense of security: a form can display a bright green 'Profile Saved' confirmation even while the underlying API returns a 500 server error or the database silently drops critical fields. Software integrity requires inspecting what happened inside the machine, not just what was painted on the glass.",
    },
    {
      question:
        "Why is direct write access to the database necessary when read-only access seems safer?",
      answer:
        "Without write access, a practitioner is forced to spend twenty minutes clicking through dozens of prerequisite UI forms, email verification links, and profile wizards just to reach a single test condition. Direct write access allows the surgical insertion or mutation of database records in two seconds. For example, testing an expired subscription does not require waiting thirty days; running a single SQL UPDATE statement shifts the timestamp instantly, allowing exploratory energy to focus entirely on the core business logic.",
    },
    {
      question:
        "Won't giving testers direct database write access risk corrupting lower environment data?",
      answer:
        "Test environments exist specifically to be pushed, manipulated, and verified. When a Product Owner in Test understands schema relationships and foreign key cascades, direct data manipulation is disciplined, not haphazard. Reusable, version-controlled SQL seed scripts replace random manual UI typing, ensuring the database can be populated with pristine, predictable state or scrubbed clean on demand.",
    },
    {
      question:
        "Why does an autonomous software custodian need to inspect source code and pull request diffs?",
      answer:
        "Software requirements documents describe human hopes; the codebase dictates operational reality. Reading pull requests and migration scripts reveals exactly which database columns were altered, which boundary conditions were handled, and where developers added defensive try-catch blocks that might mask severe errors. Inspecting code before testing eliminates guesswork and immediately exposes untested architectural seams.",
    },
    {
      question:
        "How does direct data manipulation accelerate delivery timelines across the entire engineering team?",
      answer:
        "It eliminates repetitive support interruptions. In traditional setups, QA constantly interrupts developers or database administrators to request test data creation, reset user passwords, or inspect database tables. An enabled POT manages data independently, seeds complex scenarios on demand, and identifies root causes down to specific database columns before logging an issue, freeing developers to build features without disruption.",
    },
  ];

  return (
    <>
      <Heading
        id="foundational-access"
        heading="Access: Product, Database & Codebase"
        headingLevel="h2"
      />

      <CourseContent
        id="foundational-access-content"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/access/Access.png"
        imagePosition="right"
        imageAlt="POT needs to secure access to SourceCode, DB, API, etc."
      >
        <p>
          A software product is never just a collection of web pages or mobile screens. In modern engineering, an application is an interconnected machine composed of relational databases, API gateways, asynchronous background workers, message brokers, and third-party integrations. When testing is restricted to what the user sees and clicks, the inspection only scratches the cosmetic surface while critical architectural failures execute silently underneath.
        </p>
        <p>
          Across mainstream delivery, testing is widely misunderstood as being limited to the areas an end-user can see and touch on screen. Clicking through buttons and checking off acceptance criteria is not testing at all—it is merely passive verification. A Product Owner in Test approaches software with a fundamentally different purpose: to actively learn how the product runs across every layer and identify continuous opportunities to improve it.
        </p>
        <p>
          A Product Owner in Test should secure access to all related product modules before any testing begins. Evaluating system truth requires unrestricted access across all layers of the stack: stable runtime environments, repository source code, API documentation, and direct read and write access to the database engine.
        </p>
        <p>
          Direct write access to the database is an indispensable operational superpower. Relying entirely on frontend forms to construct state is slow, fragile, and inefficient. When a practitioner possesses direct write authority, testing accelerates dramatically: test data can be seeded in bulk, relational prerequisites can be injected instantly, and edge conditions—such as expired tokens, suspended billing accounts, or boundary timestamps—can be simulated with a single SQL query rather than hours of manual clicking.
        </p>
      </CourseContent>

      <Columns
        id="foundational-access-columns"
        heading="Operational Contrast: Restricted QA vs. Enabled POT"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="warning">
        <strong>The Autonomy Axiom:</strong> An investigator who cannot query tables, mutate database state, or inspect repository pull requests is not testing software—they are merely interacting with an untrusted user interface.
      </Callout>

      <Table
        id="foundational-access-table"
        heading="The Full-Stack Enablement Matrix"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={accessTableHeaders}
        accessors={accessTableAccessors}
        rows={accessTableRows}
      />

      <PrsnUttar
        id="foundational-access-qa"
        heading="Foundational Access Friction & Realities"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(FoundationalAccess);