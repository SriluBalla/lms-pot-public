import Callout from "@/components/Course/Callout";
import HeroHeading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function CheckCaseName() {
  const qaPairs = [
    {
      question: "Why must a Check Case name lead with the product or application domain?",
      answer: "Leading with the product name establishes an immediate, immutable coordinate in the software ecosystem. In shared repositories spanning multiple microservices or applications, flat test runner logs and reporting dashboards immediately identify where the functional requirement lives without requiring the file to be opened."
    },
    {
      question: "Why avoid using action verbs like 'Verify', 'Check', or 'Test' in the title?",
      answer: "Every Check Case is an authoritative verification artifact by definition. Prefixes like 'Check if...' or 'Verify that...' add visual noise, consume string width in log consoles, and read like conversational to-do lists rather than structured functional addresses."
    },
    {
      question: "Why should target devices or browsers like 'Android Tablet' or 'Chrome' be excluded from the name?",
      answer: "Device, browser, and OS matrices are ephemeral run execution parameters, not core functional definitions. The functional behavior of 'Cart Quantity Update' remains constant regardless of the viewport. Coupling execution environments to names causes documentation sprawl and breaks suite searchability."
    },
    {
      question: "Why is referencing Jira ticket keys or bug IDs considered an anti-pattern in Check Case naming?",
      answer: "Tickets, PRs, and bug numbers are temporary sprint records that expire the moment software deploys. Check Cases model the permanent, living capability of the product. Naming a check after a bug ticket forces the entire team to look up obsolete tracking systems to understand what the test actually validates."
    },
    {
      question: "How does canonical colon-and-slash hierarchy support modern Playwright automation harnesses?",
      answer: "Standardized hierarchical separators allow test runners, CLI reporters, and CI/CD pipelines to parse the title string automatically. This allows automated test engines to filter, group, and run targeted suites by product domain, module, or scenario using simple string or regex matchers."
    },
    {
      question: "What is the standard procedure when a product feature is officially renamed?",
      answer: "Because Check Case names mirror the architectural product map, the module or feature token is updated across the repository. This keeps the functional inventory synchronized with the live product rather than leaving outdated legacy terminology in the test suite."
    }
  ];
  return (
    <>

      <HeroHeading
        heading="Name, Title, Summary"
        headingLevel="h2"
        id="name-title-head"
        data-testid="name-title-head"
      />

      <Callout
        id="name-title-summary"
        type="info"
        title="The Address of the Check"
      >
        A name establishes identity. For a Check Case, it serves as the primary functional address that anchors verification within the application hierarchy. A standardized name signals the exact feature boundary being evaluated, turning the repository into an accessible, searchable source of truth for engineering, product, and automation teams.
      </Callout>

      <CourseContent
        imageSrc={`images/lms/checkcase/elements/BadCheckName.png`}
        imageAlt="Impact of poorly written check case titles"
        heading="🚫 Examples of Poor Check Case Names"
        colorClass="red-r"
        id="bad-check-names"
        data-testid="bad-check-names"
      >
        <section aria-labelledby="bad-check-names">
          <p>
            Poor names often read like "to-do" lists or vague internal notes. They fail
            because they lack context, hierarchy, and a clear "Pass" criteria.
          </p>

          <ol aria-label="Poor check case name examples">
            <li>Check if the login works.</li>
            <li>Verify the password update area for the new change.</li>
            <li>Test file imports.</li>
            <li>Data Wizard selection check.</li>
            <li>See if the blocker works on the mapping page.</li>
            <li>Make sure Dispatcher handles URLs with spaces.</li>
            <li>Check if updated times in projects are all correct.</li>
            <li>Testing drag to refresh on Android tablets.</li>
            <li>Verify that primary actions aren't cut off in the UX modal.</li>
            <li>Fix the bug where the user can't save.</li>
            <li>Requirement #405 verification.</li>
            <li>UI Check - Homepage.</li>
          </ol>

          <Callout
            type="danger"
            title="Why These Fail"
            compact
            data-testid="callout-poor-names"
          >
            These names are <strong>sentential instructions</strong> rather than
            <strong>structured identifiers</strong>. They are impossible to sort,
            difficult to search, and provide no immediate "address" for the feature.
          </Callout>
        </section>
      </CourseContent>

      <CourseContent
        colorClass="red"
        heading="⁉️ Why Are These Poor Check Case Names?"
        id="why-bad-check-names"
        data-testid="why-bad-check-names"
      >
        <section aria-labelledby="why-bad-check-names">
          <ul aria-label="Reasons names are poor">
            <li>
              <strong>Instructional Tone:</strong> "Check if..." or "Verify that..." is redundant. Every Check Case is a verification.
            </li>
            <li>
              <strong>Missing Application:</strong> If you have 5 products, "Login Check" tells the team nothing about which system is being tested.
            </li>
            <li>
              <strong>Non-Functional Bloat:</strong> Including "Android Tablet" in the name makes the check brittle. The logic of "Drag to Refresh" should be documented once, regardless of the device.
            </li>
            <li>
              <strong>Referencing 'Bugs' or 'Tickets':</strong> Tickets (e.g., #405) are temporary; the Product Truth is permanent. Documentation should outlive the bug fix.
            </li>
            <li>
              <strong>Sentences vs. Hierarchy:</strong> Sentences are hard to scan. Hierarchies (separated by colons) are machine-readable and visually organized.
            </li>
            <li>
              <strong>Verify functionality:</strong> too vague; which function, in which module?
            </li>
            <li>
              <strong>Page test:</strong> which page, and what specific behavior are we checking?
            </li>
            <li>
              <strong>Button check:</strong> what is the button's purpose and the specific success criteria?
            </li>
            <li>
              <strong>Crash test:</strong> does not specify the user path or the data state being tested.
            </li>
            <li>
              <strong>Data verification:</strong> genericwhat data, where is it sourced from, and what is the expected state?
            </li>
            <li>
              <strong>Login check:</strong> is it a valid login, invalid password, or a specific MFA flow?
            </li>
            <li>
              <strong>UI check:</strong> which component, and what specific design standard is being measured?
            </li>
            <li>
              <strong>Test as expected:</strong> provides no criteria for what "expected" actually means.
            </li>
            <li>
              <strong>Check module:</strong> "module" is too broadit doesn't specify the sub-feature or scenario.
            </li>
            <li>
              <strong>Performance test:</strong> what is the threshold and the specific user action being measured?
            </li>
          </ul>
        </section>
      </CourseContent>

      <CourseContent
        colorClass="lite-blue-r"
        imageSrc="images/lms/checkcase/elements/CheckCaseParts.png"
        imageAlt="Parts that form a precise Check Case title"
        heading="Check Case Name has Parts"
        id="parts-of-a-check-name"
        data-testid="parts-of-a-check-name"
      >
        <section aria-labelledby="parts-of-a-check-name">
          <ul aria-label="Parts of a check case name">
            <li>
              <strong>Application:</strong> The specific product or environment (e.g., Portal, Marketplace).
            </li>
            <li>
              <strong>Component:</strong> The specific structural area (Header, Sidebar, DB, API).
            </li>
            <li>
              <strong>Feature:</strong> The specific functional capability (Auth, Checkout, Search).
            </li>
            <li>
              <strong>Scenario:</strong> The specific condition being checked (Successful Login, Boundary Value).
            </li>
            <li>
              <strong>Verification:</strong> The specific observable outcome that defines "Pass."
            </li>
          </ul>
        </section>

        <Callout
          type="tip"
          title="Formatting Tip"
          compact
          data-testid="separate-parts"
          listItems={[
            "Use “/” or “:” as lightweight separators (e.g., App: Area / Feature / Scenario).",
            "🔡 Use Title Case for areas/features; keep the verification concise.",
          ]}
        />
      </CourseContent>

      <CourseContent
        heading="First Part of the Check Case Name"
        id="first-part-of-check-name"
        data-testid="first-part-of-check-name"
      >
        <section aria-labelledby="first-part-of-check-name">
          <p>
            <strong>
              Starting the Check Case name with the product name establishes
              immediate functional context.
            </strong>{" "}
            This ensures that everyonefrom the Product Owner to a new Automation
            Engineercan instantly catalog where this requirement lives in the ecosystem.
          </p>

          <h3>Why This Matters</h3>
          <ul aria-label="Why product-first naming matters">
            <li>
              <strong>Maps the Product:</strong> A consistent naming convention
              creates a structured library of product itself.
            </li>
            <li>
              <strong>Enables Rapid Filtering:</strong> Makes it effortless to
              filter and run specific suites, especially in repositories containing
              thousands of cases across multiple products.
            </li>
            <li>
              <strong>Ensures Documentation Stability:</strong> Even when exported
              to reporting tools or spreadsheets, the product name keeps the data
              grounded in context.
            </li>
            <li>
              <strong>Supports Institutional Knowledge:</strong> As teams rotate,
              leading with the product name ensures the functional "Source of Truth"
              remains searchable and clear for years.
            </li>
          </ul>

          <p>
            Some may feel the product name is redundant within a specific project.
            In that case, <strong> an abbreviated name</strong> is a good compromisebut
            never omit the product identifier from the title.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        id="recommended-check-names"
        heading="Recommended Check Case Names"
        headingLevel="h3"
        colorClass="green-r"
      >
        <p>
          Applying canonical hierarchy transforms ambiguous to-do notes into clear, searchable operational blueprints:
        </p>

        <ol>
          <li><code>App: Module / Feature: State: Verification</code></li>
          <li><code>Product: Component: Sub-Feature: (User Role) (Data Type): Expected Result</code></li>
          <li><code>Retail: Registration / Name Fields: Special Characters: Persist to DB</code></li>
          <li><code>Portal: Assessment / Edit Flow: Save Action: Persist Changes to DB</code></li>
          <li><code>EU: Profile / Email Display: Non-Admin Role: Mask Email Address</code></li>
          <li><code>Search: Global Header / Nav Links: Hover State: Visual Highlight Triggered</code></li>
          <li><code>Retail: Cart / Quantity Mutation: Multi-Item Array: Total Price Recalculation</code></li>
          <li><code>Retail: Product View / Add to Cart: Guest Session: Redirect to Sign-In</code></li>
          <li><code>Calc: Engine / Core Addition: Negative Integers: Accurate Sum Verification</code></li>
          <li><code>MobileSync: Offline Engine / Sync Job: Reconnected State: Upload Queue Commits to Server</code></li>
          <li><code>Media: Profile / Avatar Upload: 4K Image Payload: Resize to 800px Container</code></li>
          <li><code>Retail: Auth / Session Invalidation: Explicit Log Out: Clear LocalStorage and Revoke Tokens</code></li>
        </ol>

        <p>
          A well-structured Check Case name represents an absolute coordinate within the software portfolio. It opens with the <strong>Product</strong>, narrows through the <strong>Module</strong> and <strong>Feature</strong>, and concludes with the <strong>Scenario</strong> and <strong>Verification</strong>. This structure ensures every check serves as an unambiguous, measurable specification.
        </p>
      </CourseContent>


      <CourseContent
        heading="Why the Check Case Name Matters"
        id="why-check-names-matter"
        data-testid="why-check-names-matter"
      >
        <section aria-labelledby="why-check-names-matter">
          <ul aria-label="Benefits of strong check case names">
            <li>
              <strong>Define the Standard:</strong> Quickly grasp what the
              product is supposed to do under specific conditions.
            </li>
            <li>
              <strong>Manage Coverage:</strong> Easily see which features have
              robust checks and where functional gaps exist.
            </li>
            <li>
              <strong>Scalability:</strong> Organize thousands of checks into
              logical hierarchies without creating confusion.
            </li>
            <li>
              <strong>Efficiency:</strong> Find, run, and report on specific
              scenarios without needing to read the internal steps.
            </li>
            <li>
              <strong>Stakeholder Alignment:</strong> Use titles that business
              owners and developers both understand to bridge the communication gap.
            </li>
            <li>
              <strong>Auditability:</strong> Create a durable record of the
              application's "intended state" that survives team changes.
            </li>
          </ul>
        </section>

        <section aria-labelledby="check-names-conclusion">
          <p>
            The Check Case name is the <strong>Anchor</strong> of the functional requirement.
            It is not a sentence; it is a <strong>Path to the Truth</strong>. In the
            POT framework, we name for scale, for searchability, and for
            professional clarity.
          </p>
        </section>
      </CourseContent>

      <PrsnUttar
        id="check-case-name-qa"
        heading="Check Case Name Standard"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(CheckCaseName);