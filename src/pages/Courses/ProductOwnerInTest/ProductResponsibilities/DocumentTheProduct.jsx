import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function DocumentTheProduct() {
  const contrastColumns = [
    {
      title: "Disposable Test Case Clutter",
      colorClass: "rose",
      content: (
        <ul>
          <li>Test steps authored from requirements documents weeks before code is written.</li>
          <li>Hardcoding passwords, temporary customer emails, and dynamic IDs directly inside test steps.</li>
          <li>Vague, unhelpful verification steps: 'Verify dashboard loads as expected.'</li>
          <li>Documentation rots within three months; abandoned when team members change.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Living Check Cases",
      colorClass: "teal",
      content: (
        <ul>
          <li>Authored exclusively after hands-on exploration of working, deployed software.</li>
          <li>Master seed data and SQL queries decoupled into shared, maintainable data wikis.</li>
          <li>Type-First atomic syntax pairing every single action with an immediate observable result (`=`).</li>
          <li>Acts as the authoritative, permanent functional blueprint of the entire product.</li>
        </ul>
      ),
    },
  ];

  const checkCasePillarsHeaders = [
    "Check Case Pillar",
    "Structural Syntax Standard",
    "Operational Purpose",
    "Anti-Pattern Eliminated",
  ];

  const checkCasePillarsAccessors = ["pillar", "syntax", "purpose", "antipattern"];

  const checkCasePillarsRows = [
    {
      pillar: "1. Name (The Address)",
      syntax: "Product: Module / Feature: Scenario: Verification",
      purpose: "Environment-agnostic, searchable functional location",
      antipattern: "Including Jira ticket IDs, browser names, or operating systems in titles",
    },
    {
      pillar: "2. Order (The Sequence)",
      syntax: "Chronological journey index (01, 02, 03)",
      purpose: "Transforms yesterday's verified pass into today's prerequisite setup",
      antipattern: "Writing monolithic 80-step test scripts that collapse upon first error",
    },
    {
      pillar: "3. Navigation (Breadcrumbs)",
      syntax: "• Path > SubPath => Landing State",
      purpose: "Isolates environment routing issues from actual feature regressions",
      antipattern: "Burying clicks to navigate to a page inside core validation steps",
    },
    {
      pillar: "4. Action (The Heartbeat)",
      syntax: "1. Action Target => 360° Stack Observable Truth",
      purpose: "Strict Type-First syntax declaring UI, API, and DB confirmation simultaneously",
      antipattern: "Passive phrases ('User clicks Save') without verified backend persistence",
    },
  ];

  const qaPairs = [
    {
      question: "Why should Check Cases be written only after understanding the running software rather than during sprint planning?",
      answer: "Requirements documents capture aspirations; only running binaries dictate functional truth. Writing test scripts prior to deployment produces documentation based on assumptions that change during development. Check Cases capture empirical software reality so they remain permanently valid.",
    },
    {
      question: "Why must test data be decoupled into separate master data documents and wikis?",
      answer: "Hardcoding dynamic test credentials, tenant IDs, or SQL records directly into test steps creates immediate maintenance debt. When a password policy updates or a database schema alters, hundreds of test cases break. Decoupling data allows the functional Check Case to remain immutable while seed configurations update centrally.",
    },
    {
      question: "What is the standard of readability for a professional Check Case?",
      answer: "A Check Case must be structured so that any person who reads English whether a manual executor, a newly hired developer, or an SDET building an automated Playwright harness can execute the steps and verify the results across UI and database layers with zero ambiguity.",
    },
    {
      question: "Why is product knowledge retention prioritized over personal job security?",
      answer: "In weak organizations, individuals hoard knowledge about system edge cases and database quirks to make themselves indispensable. The POT operational model rejects tribal knowledge hoarding. Every edge condition, data relationship, and integration behavior is documented openly in living Check Cases and public engineering wikis.",
    },
  ];

  return (
    <>
      <Heading
        id="documenting-the-product"
        heading="Documenting the Product: Check Cases and Living Artifacts"
        headingLevel="h2"
      />

      <CourseContent
        id="documenting-product-context"
        colorClass="lite-blue-r"
        imageSrc={`images/lms/checkcase/intro/CCLifeCycle.png`}
        imagePosition="right"
        imageAlt="Structured functional Check Case blueprint displaying Type-First syntax and decoupled data wikis"
      >
        <p>
          Documentation in conventional software teams is notoriously disposable. Spreadsheets of test cases are created for specific Jira tickets, checked once during a release crunch, and never opened again. Within six months, nobody on the team knows which test cases are valid, which are obsolete, or what the software was originally designed to do.
        </p>
        <p>
          The Product Owner in Test replaces disposable test cases with permanent, living Check Cases. A Check Case is an authoritative functional blueprint that captures the actual operational truth of a feature across UI, API, and database tiers. By decoupling data into central wikis and writing precise, standardized steps, the POT builds an immortal operational manual for the product.
        </p>
      </CourseContent>

      <Columns
        id="documenting-product-comparison"
        heading="Documentation Standards: Disposable Scripts vs. Living Blueprints"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="warning">
        <strong>The Functional Contract Rule:</strong> A Check Case does not document what was hoped for in a design meeting; it documents what the deployed binary actually does. It is an empirical contract detailing the 360-degree truth of the system.
      </Callout>

      <Table
        id="check-case-pillars-table"
        heading="The Four Pillars of a Professional Check Case"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={checkCasePillarsHeaders}
        accessors={checkCasePillarsAccessors}
        rows={checkCasePillarsRows}
      />

      <PrsnUttar
        id="prsn-documenting-product"
        heading="Inquiries: Documenting the Product"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(DocumentTheProduct);