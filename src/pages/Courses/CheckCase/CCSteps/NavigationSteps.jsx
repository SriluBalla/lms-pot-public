import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function NavigationSteps() {
  const comparisonHeaders = [
    "Feature",
    "POT Standard (Empirical Contract)",
    "Intent Trap (Speculative Noise)",
  ];
  const comparisonAccessors = ["feature", "do", "dont"];
  const comparisonRows = [
    {
      feature: "Hierarchy",
      do: "Isolate navigation as lightweight routing movement.",
      dont: "Mix environmental navigation clicks with core functional actions.",
    },
    {
      feature: "Syntax",
      do: "Use breadcrumb landmarks (Menu > Submenu) for scannability.",
      dont: "Write narrative directions (e.g., 'Go to the profile area').",
    },
    {
      feature: "Verification",
      do: "End the path with an Integrated Result (=>) asserting the landing state.",
      dont: "Assume the destination view mounted correctly without an explicit assertion.",
    },
    {
      feature: "Data Decoupling",
      do: "Reference Master Data sheets for environment URLs and personas.",
      dont: "Hardcode staging URLs, hostnames, or credentials directly into steps.",
    },
    {
      feature: "Failure Triage",
      do: "Flag navigation breakdowns as Blocked (environmental/routing failure).",
      dont: "Fail the functional feature when access paths are broken.",
    },
  ];

  const exampleHeaders = [
    "Navigation Path (Atomic Movement)",
    "Landing Verification (Observable Truth)",
  ];
  const exampleAccessors = ["path", "landing"];
  const exampleRows = [
    {
      path: (
        <>
          Login as <strong>Admin</strong> &gt; <strong>Sidebar</strong> &gt;{" "}
          <strong>Users</strong> &gt; <strong>User List</strong>
        </>
      ),
      landing: (
        <>
          View mounts; <em>field</em> <strong>Search</strong> and <em>table</em>{" "}
          <strong>User List</strong> are visible.
        </>
      ),
    },
    {
      path: (
        <>
          From <strong>Dashboard</strong> &gt; <strong>Account Settings</strong>{" "}
          &gt; <strong>Billing &amp; Invoices</strong>
        </>
      ),
      landing: (
        <>
          View mounts; <em>panel</em> <strong>Current Plan</strong> renders;{" "}
          <em>button</em> <strong>Edit Billing</strong> is active.
        </>
      ),
    },
    {
      path: (
        <>
          Navigate to <strong>Control Panel</strong> &gt;{" "}
          <strong>Security</strong> &gt; <strong>Role Permissions</strong>
        </>
      ),
      landing: (
        <>
          View mounts; <em>grid</em> <strong>Permission Matrix</strong> renders
          for persona <strong>Super Admin</strong>.
        </>
      ),
    },
    {
      path: (
        <>
          From <strong>Home</strong> &gt; <strong>Categories</strong> &gt;{" "}
          <strong>Electronics</strong> &gt; <strong>Laptops</strong>
        </>
      ),
      landing: (
        <>
          Catalog mounts; <em>sidebar</em> <strong>Filter</strong> renders;{" "}
          <em>badge</em> <strong>Results Count</strong> displays a value &gt; 0.
        </>
      ),
    },
    {
      path: (
        <>
          Login as <strong>Employee</strong> &gt; <strong>Time Off</strong> &gt;{" "}
          <strong>Request History</strong>
        </>
      ),
      landing: (
        <>
          View mounts; <em>widget</em> <strong>Leave Balance</strong> renders
          accrual totals.
        </>
      ),
    },
    {
      path: (
        <>
          Navigate to <strong>Developer Tools</strong> &gt;{" "}
          <strong>Webhooks</strong> &gt; <strong>Outgoing Logs</strong>
        </>
      ),
      landing: (
        <>
          View mounts; <em>table</em> <strong>Log History</strong> displays
          HTTP status records.
        </>
      ),
    },
    {
      path: (
        <>
          From <strong>Workspaces</strong> &gt; Select{" "}
          <strong>Project: Phoenix</strong> &gt; <strong>Sprint Board</strong>
        </>
      ),
      landing: (
        <>
          Board mounts; <em>columns</em> <strong>To Do</strong>,{" "}
          <strong>In Progress</strong>, and <strong>Done</strong> render.
        </>
      ),
    },
    {
      path: (
        <>
          Navigate to <strong>Support Desk</strong> &gt;{" "}
          <strong>Open Tickets</strong> &gt; <strong>Priority: High</strong>
        </>
      ),
      landing: (
        <>
          Queue mounts; ticket table filters to records with <em>tag</em>{" "}
          <strong>Urgent</strong>.
        </>
      ),
    },
    {
      path: (
        <>
          From <strong>Warehouse</strong> &gt; <strong>Stock Levels</strong>{" "}
          &gt; <strong>Low Stock Alert</strong>
        </>
      ),
      landing: (
        <>
          View mounts; <em>table</em> <strong>SKU Inventory</strong> renders
          with warning highlight styles.
        </>
      ),
    },
    {
      path: (
        <>
          Login as <strong>Developer</strong> &gt; <strong>Profile</strong> &gt;{" "}
          <strong>API Access</strong> &gt; <strong>Tokens</strong>
        </>
      ),
      landing: (
        <>
          View mounts; <em>modal trigger</em>{" "}
          <strong>Generate New Token</strong> is visible and enabled.
        </>
      ),
    },
  ];

  const qaPairs = [
    {
      question:
        "What is the operational purpose of separating Navigation from Action steps?",
      answer:
        "Navigation represents setup movement used to position the executor at the target test point. Action steps form the atomic core where feature logic is exercised and multi-tier system assertions occur. Separating them prevents step bloat and maps directly to Page Object setups versus assertions in Playwright.",
    },
    {
      question:
        "How does the 'Blocked' versus 'Failed' distinction improve triage efficiency?",
      answer:
        "If navigation cannot complete due to a routing break, broken menu item, or unreachable lower environment, the check status is Blocked. If the executor arrives at the target view and the business logic misbehaves, the check status is Failed. This prevents infrastructure instability from being misreported as product defects.",
    },
    {
      question:
        "How granular should navigation breadcrumbs be?",
      answer:
        "Breadcrumbs identify structural landmarks (e.g., Settings > Users > Permissions). Narrative mechanics such as hover delays, drawer expansions, and scroll coordinates are omitted unless the navigation component itself is the functional target under check.",
    },
    {
      question:
        "Must every Check Case begin with explicit authentication and login steps?",
      answer:
        "No. Check Cases leverage Path Optimization where yesterday's pass forms today's setup. When checks execute in sequence, authenticated session states are assumed. If a check executes in isolation, the navigation line declares the required persona reference from the decoupled Master Data sheet.",
    },
    {
      question:
        "Why must navigation sequences enforce the Landing Rule?",
      answer:
        "A path without a landing assertion leaves the initial execution state unverified. Ending the breadcrumb path with an Integrated Result (=>) confirms that the application mounted the expected DOM view before any atomic action steps begin.",
    },
  ];

  return (
    <>
      <Heading
        heading="Navigation: The Validated Path"
        headingLevel="h2"
        id="nav-steps-head"
      />

      <CourseContent
        imageSrc="images/lms/checkcase/steps/NavSteps.png"
        imageAlt="Separation of navigation routing and functional action steps"
        imagePosition="right"
        heading="Separating Path Routing from Functional Logic"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="nav-philosophy"
      >
        <p>
          Navigation provides the stable bridge to the{" "}
          <strong>Product Truth</strong>. In the POT architecture, movement
          through the application is decoupled from the functional contract.
          Treating routine clicks as test points inflates documentation and
          obscures failure causes.
        </p>
        <p>
          Navigation steps are structured as lightweight breadcrumbs. They
          establish the prerequisite interface state without cluttering the
          atomic verification steps that follow.
        </p>

        <section className="grid-2">
          <div>
            <h4>Failure Classification: Blocked vs. Failed</h4>
            <ul>
              <li>
                <strong>Blocked:</strong> If navigation cannot reach the
                destination, the environment, routing layer, or gateway is
                unstable. The feature under evaluation is unreachable, not
                necessarily defective.
              </li>
              <li>
                <strong>Failed:</strong> If the destination is reached and an
                Action step produces an incorrect state delta across the UI,
                API, or database, the functional contract is broken.
              </li>
            </ul>
          </div>
        </section>
      </CourseContent>

      <Table
        heading="Navigation Standards: Empirical vs. Speculative"
        headingLevel="h3"
        id="nav-dos-donts"
        colorClass="lite-blue"
        headers={comparisonHeaders}
        accessors={comparisonAccessors}
        rows={comparisonRows}
      />

      <CourseContent
        colorClass="lite-blue-r"
        imagePosition="right"
        heading="The Landing Verification Standard"
        headingLevel="h3"
        id="nav-examples"
      >
        <p>
          Navigation paths must terminate with an explicit verification of the
          destination boundary using the <code>=&gt;</code> symbol.
        </p>

        <Callout type="tip" title="The Landing Rule" compact>
          A navigation sequence is incomplete until the landing view is
          asserted. Terminating the breadcrumb with an observable result (
          <strong>=&gt;</strong>) guarantees that the interface is stable before
          initiating atomic Action Steps.
        </Callout>
      </CourseContent>

      <Table
        heading="Navigation Paths with Verified Landings"
        headingLevel="h3"
        id="nav-examples-table"
        colorClass="course-color"
        headers={exampleHeaders}
        accessors={exampleAccessors}
        rows={exampleRows}
      />

      <PrsnUttar
        heading="Navigation Steps Master Inquiries"
        id="qa-navigation-steps"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NavigationSteps);