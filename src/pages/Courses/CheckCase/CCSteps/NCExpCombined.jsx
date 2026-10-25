import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function NCExpCombined() {
  const contextHeaders = [
    "Dimension",
    "Product Truth (Functional Check Case)",
    "Execution Context (Transitory Run)",
  ];
  const contextAccessors = ["dimension", "functional", "execution"];
  const contextRows = [
    {
      dimension: <strong>Scope & Identity</strong>,
      functional:
        "Canonical business logic, UI interaction patterns, API status contracts, and database row commits.",
      execution:
        "Ephemeral runtime lenses: operating systems, browser engines, physical viewport dimensions, and device hardware.",
    },
    {
      dimension: <strong>Naming Address</strong>,
      functional:
        "Environment-agnostic address: Product: Module / Feature: Scenario: Verification.",
      execution:
        "Run tags and matrix attributes (e.g., Chromium / Ubuntu, WebKit / iOS 17, Pixel 8).",
    },
    {
      dimension: <strong>Failure Classification</strong>,
      functional:
        "Defective functional contract: invalid state deltas, silent API errors, or uncommitted database records.",
      execution:
        "Compatibility or environmental defect: CSS layout collisions, engine quirks, network timeouts, or OS memory purging.",
    },
    {
      dimension: <strong>Asset Lifespan</strong>,
      functional:
        "Immortal: persists as the permanent functional blueprint as long as the feature exists in the running binary.",
      execution:
        "Transitory: discarded or archived when test cycles, staging builds, or sprint runs conclude.",
    },
  ];

  const templateBlueprintHeaders = [
    "Template Layer",
    "Structural Pattern",
    "Operational Rule",
  ];
  const templateBlueprintAccessors = ["layer", "pattern", "rule"];
  const templateBlueprintRows = [
    {
      layer: <strong>Decoupled Setup</strong>,
      pattern: "[Master_Data: URL], [Master_Data: User_Role], [SQL: State_Criteria]",
      rule: "Eliminate passive prerequisites. Reference decoupled seed queries and credentials from centralized data sheets.",
    },
    {
      layer: <strong>Breadcrumb Navigation</strong>,
      pattern: "• Menu > Submenu > View => [Observable Landing State]",
      rule: "Isolate pathing noise. Verify landing bounds with '=>' so routing breaks are triaged as Blocked rather than Failed.",
    },
    {
      layer: <strong>Type-First Actions</strong>,
      pattern: "1. [Action] [element_type] [Element Label] = [Value] => [Observable Outcome]",
      rule: "Standardize interaction order (button, field, ddl). Provide Playwright locators directly without ambiguous prose.",
    },
    {
      layer: <strong>360° Expected Result</strong>,
      pattern: "=> UI Banner / Modal + HTTP Status Code + DB Row Commit",
      rule: "Integrate expectations into every atomic movement. Verify across presentation, network, and database layers.",
    },
  ];

  const qaPairs = [
    {
      question:
        "Why are browsers, operating systems, and devices strictly excluded from Check Case names?",
      answer:
        "Hardware devices and browser engines represent non-functional execution contexts that evolve and rotate. The functional contract—how data is processed, validated, and persisted—remains stable regardless of whether the execution occurs on Chromium, WebKit, or an Android tablet. Keeping names environment-agnostic preserves the Check Case as an enduring asset.",
    },
    {
      question:
        "How does embedding 'Run on Chrome, Firefox, and Safari' inside a single check distort release metrics?",
      answer:
        "Bundling multiple execution contexts into one check creates bloated steps and unresolvable reporting ambiguity. If a check passes on Chrome and Firefox but fails due to a Safari rendering bug, marking the Check Case as Failed incorrectly reports the core business logic as broken. Context belongs to the execution run, ensuring failures are attributed to compatibility rather than core functionality.",
    },
    {
      question:
        "What is the operational purpose of an Integrated Expected Result on every atomic step?",
      answer:
        "Traditional testing relegates expectations to a passive summary at the end of a narrative, forcing executors and automation engineers to guess which action triggered which state delta. POT mandates cause-and-effect determinism: every interaction states its immediate observable outcome across the UI, API, or database.",
    },
    {
      question:
        "How does Type-First syntax directly accelerate automated checking in Playwright?",
      answer:
        "Type-First nomenclature (e.g., 'button Save', 'field Email') defines the interactive control pattern prior to the visual label. This syntax aligns 1:1 with locator strategies and page-object mechanics, enabling automation engineers to author deterministic Playwright scripts without requiring exploratory clarification sessions.",
    },
  ];

  return (
    <>
      <Heading
        heading="Separation of Product Truth and Execution Context"
        headingLevel="h2"
        id="product-vs-platform-logic-heading"
      />

      <CourseContent
        imageSrc="images/lms/checkcase/steps/ExecutionContext.png"
        imageAlt="Separation of core product truth from execution context"
        colorClass="lite-blue-r"
        id="product-vs-platform-logic"
      >
        <p>
          In the POT architecture, Check Case identifiers and steps focus
          strictly on <strong>functional contracts</strong>. Unlike defect
          reports that document a failure on a specific machine configuration,
          Check Cases document how features are designed to behave in running
          software. Platforms, operating systems, and screen viewports represent
          transitory, swappable execution variables.
        </p>

        <ul>
          <li>
            <strong>Focus on Functional Truth:</strong> Requirements tickets
            express intent; running binaries dictate truth. The functional
            engine—data validation rules, transactional state transitions, and
            backend persistence—forms the permanent core of the check.
          </li>
          <li>
            <strong>Cycles Govern Context:</strong> Device matrix coverage is
            managed through execution test runs. Whether an execution cycle
            evaluates <em>Chrome on Windows 11</em> or <em>Mobile Safari on iOS</em>,
            the underlying functional contract remains identical.
          </li>
        </ul>

        <Callout type="warning">
          <strong>The Bloat Trap:</strong> Embedding instructions such as
          &quot;Execute these steps across all supported mobile devices&quot;
          inside a Check Case inflates step counts, obscures root-cause triage,
          and distorts pass/fail reporting metrics.
        </Callout>

        <p>
          When an execution fails on a single browser engine due to a CSS layout
          collision while the core API and database transactions succeed, the
          defect belongs to that specific execution run. Isolating functional
          truth from execution context prevents infrastructure and rendering
          quirks from invalidating functional product documentation.
        </p>
      </CourseContent>

      <Table
        heading="Architectural Separation: Product Truth vs. Execution Context"
        headingLevel="h3"
        id="truth-vs-context-table"
        colorClass="lite-blue"
        headers={contextHeaders}
        accessors={contextAccessors}
        rows={contextRows}
      />

      <CourseContent
        imageSrc="images/lms/checkcase/steps/CheckTemplate.png"
        imageAlt="Standard Check Case functional template structure"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="The Standard Functional Blueprint Template"
        headingLevel="h3"
        id="check-case-template"
      >
        <p>
          Standardized scaffolding converts narrative test cases into
          deterministic <strong>Functional Contracts</strong>. By integrating
          observable expectations into every atomic interaction, the Check Case
          establishes an unambiguous specification for manual verification and
          automated test authoring alike.
        </p>
      </CourseContent>

      <Table
        heading="Standard Check Case Structural Blueprint"
        headingLevel="h3"
        id="check-case-blueprint-table"
        colorClass="lite-blue"
        headers={templateBlueprintHeaders}
        accessors={templateBlueprintAccessors}
        rows={templateBlueprintRows}
      />

      <CourseContent
        colorClass="lite-blue-r"
        heading="Standard Blueprint Implementations"
        headingLevel="h3"
        id="check-case-blueprint-examples"
      >
        <div className="grid-2 gap-4">
          <section className="bg-lite-blue-r p-4 rounded">
            <h4>Example 1: Authentication &amp; Profile Mutation</h4>
            <p className="text-sm font-mono text-slate-600 mb-2">
              Portal: Profile / Identity: Update Name: persists modified attributes
            </p>
            <ul className="list-none pl-0 space-y-1">
              <li>
                <strong>Setup:</strong> [Base_URL], [Role: Admin], [SQL:{" "}
                <code>SELECT user_id FROM users WHERE status = &apos;ACTIVE&apos; LIMIT 1;</code>]
              </li>
              <li>
                <strong>Nav:</strong> Dashboard &gt; Profile &gt; Settings{" "}
                <code>=&gt;</code> <em>modal</em> <strong>Edit Profile</strong> mounts and is visible.
              </li>
              <li>
                <strong>1.</strong> Type in <em>field</em> <strong>First Name</strong> ={" "}
                <code>&quot;Srilu&quot;</code> <code>=&gt;</code> Value{" "}
                <strong>&quot;Srilu&quot;</strong> populates input cleanly.
              </li>
              <li>
                <strong>2.</strong> Click <em>button</em> <strong>Save Changes</strong>{" "}
                <code>=&gt;</code> <em>banner</em> <strong>&quot;Settings Saved&quot;</strong> displays;{" "}
                <em>table</em> <code>users</code> updates row record for <code>user_id</code>.
              </li>
            </ul>
          </section>

          <section className="bg-lite-blue-r p-4 rounded">
            <h4>Example 2: Commerce Checkout &amp; Promo Application</h4>
            <p className="text-sm font-mono text-slate-600 mb-2">
              Retail: Checkout / Promotion: Promo Code: recalculates order totals
            </p>
            <ul className="list-none pl-0 space-y-1">
              <li>
                <strong>Setup:</strong> [Cart_URL], [Role: Guest], [Data: Active Promo Code{" "}
                <code>SAVE20</code>]
              </li>
              <li>
                <strong>Nav:</strong> Home &gt; Shopping Cart <code>=&gt;</code>{" "}
                Order summary panel renders with line-item totals.
              </li>
              <li>
                <strong>1.</strong> Type in <em>field</em> <strong>Promo Code</strong> ={" "}
                <code>&quot;SAVE20&quot;</code> <code>=&gt;</code> Input accepts string value.
              </li>
              <li>
                <strong>2.</strong> Click <em>button</em> <strong>Apply</strong>{" "}
                <code>=&gt;</code> <em>snackbar</em> <strong>&quot;20% Discount Applied&quot;</strong> mounts;{" "}
                API <code>POST /api/cart/apply-promo</code> returns HTTP 200 OK; <em>label</em>{" "}
                <strong>Total</strong> recalculates down by 20%.
              </li>
            </ul>
          </section>
        </div>

        <Callout
          type="tip"
          title="The Check Case Verification Criteria"
          compact
          listItems={[
            "Does every atomic navigation and action step terminate with an integrated result (=>)?",
            "Are interactive UI controls authored in Type-First nomenclature (e.g., button Save, field Email)?",
            "Are environment URLs, user credentials, and PII abstracted to centralized Product Data Sheets?",
            "Do verification assertions audit 360° Product Truth across presentation, network, and database layers?",
          ]}
        />
      </CourseContent>

      <PrsnUttar
        heading="Separation of Truth & Execution Context"
        id="qa-product-vs-platform-logic"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NCExpCombined);