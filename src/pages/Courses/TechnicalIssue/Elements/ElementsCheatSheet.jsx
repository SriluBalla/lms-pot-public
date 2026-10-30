import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function ElementsCheatSheet() {
  const coreElementsOverviewRows = [
    {
      col1: "Name (Title)",
      col2: "Product + scope (Device/Browser/Env) + location + feature + problem / expected",
      col3: "Acts like an address — instantly points to where/what/how.",
    },
    {
      col1: "Steps to Reproduce",
      col2: "Numbered, single-action steps with real labels; include brief expected checks inline",
      col3: "Makes reproduction and verification consistent for anyone.",
    },
  ];

  const coreNameRows = [
    {
      col1: (
        <code>
          Product: (Device / Browser / Env): <em>part</em> / <em>feature</em>:
          issue / expected
        </code>
      ),
      col2: (
        <>
          Retail: Web (Chrome): <em>page</em> <strong>Cart</strong> /{" "}
          <em>feature</em> <strong>Quantity</strong>: skips values / should
          increase by 1
        </>
      ),
      col3: (
        <ul aria-label="Weak title examples">
          <li>Error</li>
          <li>Page not working</li>
          <li>Not working as expected</li>
        </ul>
      ),
    },
    {
      col1: (
        <code>
          Product: module / function: <em>sub-module</em>: issue / expected
        </code>
      ),
      col2: (
        <>
          Com: Web: <em>module</em> <strong>Assessment</strong> /{" "}
          <em>function</em> <strong>Edit</strong>: <em>sub-module</em>{" "}
          <strong>Save</strong>: crashes / should persist and show{" "}
          <code>Saved successfully</code>
        </>
      ),
      col3: (
        <ul aria-label="More weak titles">
          <li>Button broken</li>
          <li>Bug in module</li>
          <li>Slow loading</li>
        </ul>
      ),
    },
    {
      col1: (
        <code>
          Product: Component / Feature: (<em>user</em>) (<em>data</em>): issue /
          expected
        </code>
      ),
      col2: (
        <>
          Retail: iOS: <em>component</em> <strong>Checkout</strong>:{" "}
          <em>feature</em> <strong>Promo code</strong> (user{" "}
          <strong>Guest</strong>) (data <code>SUMMER20</code>): valid code
          rejected / should apply 20% discount
        </>
      ),
      col3: (
        <ul aria-label="Generic weak titles">
          <li>Login problem</li>
          <li>Data issue</li>
          <li>UI glitch</li>
        </ul>
      ),
    },
    {
      col1: <strong>Tips</strong>,
      col2: (
        <>
          Lead with <strong>Product</strong> (abbreviations are recommended).
          Prefer nouns over sentences. Include scope only if relevant.
        </>
      ),
      col3: <>Avoid conversational titles and missing location/feature.</>,
    },
  ];

  const coreStepsRows = [
    {
      col1: (
        <>
          <ol aria-label="Good step pattern">
            <li>
              Go to <code>https://app.example.com</code> and sign in as{" "}
              <em>role</em> <strong>Standard User</strong>
            </li>
            <li>
              Open <em>page</em> <strong>Cart</strong> &nbsp;→&nbsp; click{" "}
              <em>button</em> <strong>Add to Cart</strong>
            </li>
            <li>
              Change <em>field</em> <strong>Quantity</strong> to <code>2</code>{" "}
              <span style={{ fontWeight: 600 }}>&nbsp;=&gt;&nbsp;</span>{" "}
              <em>field</em> <strong>Quantity</strong> shows <code>2</code>
            </li>
          </ol>
        </>
      ),
      col2: (
        <>
          <ul aria-label="Common step mistakes">
            <li>Click around until the error appears.</li>
            <li>Do the usual flow</li>
            <li>Combine multiple actions in one step</li>
            <li>Use generic labels like “button” with no name</li>
          </ul>
        </>
      ),
    },
    {
      col1: (
        <>
          Use exact UI labels (<em>button</em> <strong>Save</strong>,{" "}
          <em>link</em> <strong>Continue</strong>, <em>field</em>{" "}
          <strong>Email</strong>) and keep naming consistent.
        </>
      ),
      col2: (
        <>
          Skip data/environment. Omit expected checks. Change labels mid-flow.
        </>
      ),
    },
  ];

  const microTemplateColumns = [
    {
      title: "Micro-Templates & Patterns",
      colorClass: "blue-c",
      content: (
        <section aria-label="Micro-Templates – Examples">
          <b>Title Pattern</b>
          <ul>
            <li>
              <code>Product: (Device / Browser / Env): page/part / feature: issue / expected</code>
            </li>
            <li>
              <em>Retail: Web (Chrome): page Cart / feature Quantity: skips values / should increase by 1</em>
            </li>
          </ul>
          <b>Step with Inline Expected</b>
          <ul>
            <li>
              Change <em>field</em> <strong>Quantity</strong> to 2 ➡️{" "}
              <em>field</em> <strong>Quantity</strong> shows 2
            </li>
            <li>
              Click <em>button</em> <strong>Save</strong> <code>=&gt;</code>{" "}
              banner <code>Saved successfully</code> appears within 2s
            </li>
          </ul>
        </section>
      ),
    },
    {
      title: "Step Execution & Context Rules",
      colorClass: "green-c",
      content: (
        <section aria-label="Step Context & Evidence">
          <ul>
            <li>Name the specific actor (e.g., <em>Admin</em> vs. <em>Customer</em>).</li>
            <li>State exact values, data parameters, and environment toggles.</li>
            <li>Use breadcrumbs for deep navigation (<code>Menu → Orders → Create</code>).</li>
            <li>Apply Minimum Viable Steps (MVS): fewest steps to reproduce reliably.</li>
            <li>Reference existing Check Case IDs for complex setup workflows.</li>
          </ul>
        </section>
      ),
    },
  ];

  const qaPairs = [
    {
      question: "What are the structural elements that define an issue reproduction path?",
      answer:
        "The primary structural elements are the Name (Title) and the Steps to Reproduce. Together, they provide unambiguous system identity and a deterministic execution path.",
    },
    {
      question: "Why is a clear Name important?",
      answer:
        "A well-structured title acts like an address. It immediately tells the reader which product, feature, and problem is involved, making searching and triaging easier.",
    },
    {
      question: "What makes good Steps to Reproduce?",
      answer:
        "Numbered, single-action steps that use exact UI labels. Inline expected results (➡️) help confirm progress. Clear steps reduce ambiguity and ensure consistent verification.",
    },
    {
      question: "How should an issue Name distinguish between frontend UI defects and backend API rejections?",
      answer:
        "Include the architectural component in the location slot of the title pattern. For example, 'Retail: Web: Cart (CheckoutAPI): 500 Server Error on Submit' points triage directly to the backend service rather than the UI template.",
    },
    {
      question: "How do inline expected checkpoints (=>) prevent testers from skipping gating steps during retest?",
      answer:
        "They establish required interim states before the final action is taken. If Step 2 requires a Save button to enable before clicking it, the tester verifies the enabling condition first, ensuring the reproduction follows the exact runtime path.",
    },
    {
      question: "When should action steps link to an existing Check Case rather than documenting full setup?",
      answer:
        "When reproduction depends on an extensive, pre-validated workflow, referencing the canonical Check Case ID avoids documentation bloat while ensuring prerequisites remain fully auditable.",
    },
    {
      question: "What is the golden rule of issue naming and step authoring?",
      answer:
        "The issue Name and Steps to Reproduce must be written so anyone — developer, tester, or product manager — can locate the defect boundary and retrace the exact runtime execution path without guessing.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-elements-core"
        label="🖨 Print 'Issue Elements (Name & Steps)'"
      />

      <article
        className="pcs-content"
        id="cheat-elements-core"
        aria-labelledby="elements-core-cheat-sheet"
      >
        <Heading
          heading="🧭 Elements of an Issue — Name & Steps Cheat Sheet"
          headingLevel="h2"
          id="elements-core-cheat-sheet"
        />

        <section aria-labelledby="core-elements-overview">
          <Table
            heading="1️⃣ Structural Elements at a Glance"
            headingLevel="h3"
            id="core-elements-overview"
            colorClass="lite-blue-r"
            headers={["Element", "What to Include", "Why It Matters"]}
            accessors={["col1", "col2", "col3"]}
            rows={coreElementsOverviewRows}
          />
        </section>

        <section aria-labelledby="core-name">
          <Table
            heading="2️⃣ Name (Title)"
            headingLevel="h3"
            id="core-name"
            colorClass="lite-blue"
            headers={["Pattern", "Good Example", "Weak Example"]}
            accessors={["col1", "col2", "col3"]}
            rows={coreNameRows}
          />
        </section>

        <section aria-labelledby="core-steps">
          <Table
            heading="3️⃣ Steps to Reproduce"
            headingLevel="h3"
            id="core-steps"
            colorClass="lite-blue-r"
            headers={["Do", "Don’t"]}
            accessors={["col1", "col2"]}
            rows={coreStepsRows}
          />
        </section>

        <section aria-label="Micro-Templates">
          <Columns
            heading="4️⃣ Micro-Templates & Step Guidelines"
            headingLevel="h3"
            id="core-micro-templates"
            colorClass="lite-blue-r"
            columns={microTemplateColumns}
          />
        </section>

        <CourseContent
          colorClass="lite-blue"
          heading="📋 Final Structural Checklist"
          headingLevel="h3"
          id="core-final-checklist"
        >
          <section aria-labelledby="core-final-checklist">
            <ul>
              <li>
                ✅ <strong>Name</strong> follows the address pattern (includes scope, location, and feature).
              </li>
              <li>
                ✅ <strong>Steps</strong> are numbered, single-action, and use exact UI labels (<em>button</em>, <em>field</em>, <em>link</em>).
              </li>
              <li>
                ✅ Inline <code>=&gt;</code> checkpoints verify required interim states before subsequent actions.
              </li>
              <li>
                ✅ Actors, roles, and necessary data inputs are stated explicitly without narrative fluff.
              </li>
              <li>
                ✅ Complex setup sequences reference canonical Check Case IDs to keep reproduction paths lean.
              </li>
            </ul>
          </section>
        </CourseContent>

        <Callout type="tip" title="⚡ Golden Rule" compact>
          An issue’s <strong>Name and Steps</strong> form the immutable address and navigation path of a defect. Write them so anyone on the team can identify the boundary and repeat the path without ambiguity.
        </Callout>

        <PrsnUttar
          heading="Elements of an Issue: Name & Steps"
          headingLevel="h3"
          id="qa-elements-of-issue"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(ElementsCheatSheet);