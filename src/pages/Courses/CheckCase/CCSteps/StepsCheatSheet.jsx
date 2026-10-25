import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function StepsCheatSheet() {
  const navHeaders = ["Logic Layer", "POT Standard Syntax", "Operational Value"];
  const navAccessors = ["logic", "syntax", "purpose"];
  const navRows = [
    {
      logic: "Path Routing",
      syntax: (
        <>
          Breadcrumb Landmarks:{" "}
          <code>&bull; Area &gt; Module &gt; View</code>
        </>
      ),
      purpose:
        "Defines functional address; strips narrative fluff and eliminates step bloat.",
    },
    {
      logic: "Landing Checkpoint",
      syntax: (
        <>
          Terminal Result Token: <code>=&gt;</code>
        </>
      ),
      purpose:
        "Asserts destination DOM view mounts cleanly before atomic interactions commence.",
    },
    {
      logic: "Failure Classification",
      syntax: "Triage as 'Blocked'",
      purpose:
        "Isolates environment and routing failures from underlying feature logic defects.",
    },
  ];

  const actionHeaders = ["Logic Layer", "POT Standard Syntax", "Operational Value"];
  const actionAccessors = ["logic", "syntax", "purpose"];
  const actionRows = [
    {
      logic: "Control Typography",
      syntax: (
        <>
          <strong>Type-First:</strong> <em>element_type</em>{" "}
          <strong>Element Label</strong>
        </>
      ),
      purpose:
        "Maps directly to Playwright locator primitives (button, field, ddl).",
    },
    {
      logic: "Atomic Interaction",
      syntax: (
        <>
          Numbered Movement: <code>1. [Action] =&gt; [State Delta]</code>
        </>
      ),
      purpose:
        "Enforces cause-and-effect determinism; isolates exact failure points.",
    },
    {
      logic: "360° Assertion",
      syntax: "UI Presentation + Network HTTP + Database Row",
      purpose:
        "Prevents Blind Passes where green UI toasts mask failed API writes or rollbacks.",
    },
  ];

  const mappingHeaders = [
    "Functional Scenario",
    "Navigation Phase (Routing & Landing)",
    "Action Phase (Atomic Truth)",
  ];
  const mappingAccessors = ["scenario", "nav", "action"];
  const mappingRows = [
    {
      scenario: "Member Registration",
      nav: (
        <>
          Navigate to URL path <strong>/register</strong> <code>=&gt;</code>{" "}
          <em>form</em> <strong>Sign Up</strong> mounts.
        </>
      ),
      action: (
        <>
          1. Type in <em>field</em> <strong>Email</strong> = [Seed_Email]
          <br />
          2. Click <em>button</em> <strong>Submit</strong> <code>=&gt;</code>{" "}
          API returns <strong>HTTP 201 Created</strong>; database table{" "}
          <code>users</code> records row.
        </>
      ),
    },
    {
      scenario: "Inventory Adjustment",
      nav: (
        <>
          Inventory &gt; Products &gt; <strong>SKU Detail</strong>{" "}
          <code>=&gt;</code> <em>panel</em> <strong>Item Details</strong> renders.
        </>
      ),
      action: (
        <>
          1. Type in <em>field</em> <strong>Quantity</strong> = &apos;10&apos;
          <br />
          2. Click <em>button</em> <strong>Update Stock</strong>{" "}
          <code>=&gt;</code> <em>label</em> <strong>Available Stock</strong>{" "}
          reflects 10; database column <code>stock_count</code> updates to 10.
        </>
      ),
    },
  ];

  const qaPairs = [
    {
      question:
        "Why does the POT framework enforce a strict separation between Navigation and Action steps?",
      answer:
        "Navigation represents setup movement used to position the executor at the target view, whereas Action steps represent the atomic execution core where business logic is exercised. Separating them prevents step bloat, maps directly to Page Object setups versus assertions in Playwright, and enables precise failure triage.",
    },
    {
      question:
        "How is data entry handled when navigating to a test point versus executing an action?",
      answer:
        "If data entry serves solely as path routing to reach a target record (such as filtering by an existing ID in a search bar), it remains inside the Navigation breadcrumb. When data entry exercises the functional logic under evaluation, it belongs exclusively to the numbered Action steps.",
    },
    {
      question:
        "Why is Type-First nomenclature mandatory across all action steps?",
      answer:
        "Specifying the element type before its label (e.g., button Save, field Email) informs both human practitioners and automated runners of the interactive control pattern immediately. This syntax mirrors Playwright locator strategies, eliminating ambiguity and translation friction.",
    },
    {
      question:
        "What constitutes a 'Blocked' check versus a 'Failed' check?",
      answer:
        "If an executor cannot reach the designated view due to broken routing or environment instability, the check is triaged as Blocked. If the target view mounts successfully but an action triggers an invalid state across the UI, API, or database, the check is triaged as Failed.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-nav-action"
        label="Print Navigation &amp; Action Steps Cheatsheet"
      />

      <article
        className="pcs-content"
        id="cheat-nav-action"
        aria-labelledby="nav-action-cheatsheet"
      >
        <Heading
          heading="Navigation vs. Action: The POT Cheatsheet"
          headingLevel="h2"
          id="nav-action-cheatsheet"
        />

        <CourseContent
          colorClass="lite-blue-r"
          id="nav-action-overview"
        >
          <p>
            Check Cases decouple <strong>Navigation</strong> (routing setup)
            from <strong>Action</strong> (atomic contract) to maintain high
            execution velocity and diagnostic clarity. This structural
            separation produces a deterministic blueprint that isolates
            environmental instability from product regressions.
          </p>
        </CourseContent>

        <section aria-labelledby="nav-section">
          <Table
            heading="Navigation Steps: The Validated Path"
            id="nav-section-table"
            colorClass="lite-blue"
            headers={navHeaders}
            accessors={navAccessors}
            rows={navRows}
          />
          <Callout type="note" compact>
            <strong>Standard Syntax:</strong> &bull; Navigate to Settings &gt; User Profile <code>=&gt;</code> <em>header</em> <strong>Profile Settings</strong> is visible.
          </Callout>
        </section>

        <section aria-labelledby="action-section" className="mt-8">
          <Table
            heading="Action Steps: The Atomic Truth"
            id="action-section-table"
            colorClass="green-r"
            headers={actionHeaders}
            accessors={actionAccessors}
            rows={actionRows}
          />
          <Callout type="tip" compact>
            <strong>Standard Syntax:</strong> 1. Click <em>button</em> <strong>Save</strong> <code>=&gt;</code> <em>banner</em> <strong>Settings Saved</strong> appears; database column <code>user_status</code> = 1.
          </Callout>
        </section>

        <section aria-labelledby="comparison-examples" className="mt-8">
          <Table
            heading="Full-Stack Path vs. Truth Mapping"
            id="comparison-examples-table"
            colorClass="course-color"
            headers={mappingHeaders}
            accessors={mappingAccessors}
            rows={mappingRows}
          />
        </section>

        <CourseContent
          colorClass="yellow-r"
          heading="Construction Audit Checklist"
          id="nav-action-checklist"
        >
          <ul>
            <li>
              <strong>Structural Separation:</strong> Are setup movements isolated in bulleted breadcrumbs and distinct from numbered action steps?
            </li>
            <li>
              <strong>Landing Verification:</strong> Does every navigation sequence terminate with an observable state checkpoint (<code>=&gt;</code>)?
            </li>
            <li>
              <strong>Atomic Movements:</strong> Does each numbered step define an indivisible interaction using Type-First nomenclature?
            </li>
            <li>
              <strong>360° Product Truth:</strong> Do expected results audit beyond the UI layer to assert HTTP status codes and database mutations?
            </li>
            <li>
              <strong>Decoupled State:</strong> Are test accounts, relative URL paths, and seed queries decoupled into centralized Product Data Sheets?
            </li>
          </ul>
        </CourseContent>

        <PrsnUttar
          heading="Navigation &amp; Action Inquiries"
          id="qa-nav-action-cheat"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(StepsCheatSheet);