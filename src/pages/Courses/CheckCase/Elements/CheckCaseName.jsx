import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function CheckCaseName() {
  return (
    <>
      <hr />

      <CourseContent
        heading="Name, Title, Summary"
        headingLevel="h1"
        id="name-title-head"
        data-testid="name-title-head"
      />

      <CourseContent id="name-title-summary" data-testid="name-title-summary">
        <section aria-labelledby="name-title-head">
          <p>
            A name gives identity—whether to a person, place, or thing. For a
            Check Case, it’s the primary identifier that sets the stage for
            functional verification. A well-chosen name acts as the headline,
            clearly signaling the feature being validated and making the check
            an accessible, reliable source of truth for the whole team.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/check-case/elements/BadCheckName.png`}
        imageAlt="Examples of poorly written check case titles shown on a screen"
        heading="Examples of Poor Check Case Names"
        colorClass="red"
        id="bad-check-names"
        data-testid="bad-check-names"
      >
        <section aria-labelledby="bad-check-names">
          <p>
            First, let’s examine some real-world check case names to understand
            why these naming styles fail to provide clear functional direction.
          </p>

          <ol aria-label="Poor check case name examples">
            <li>
              Test the new PadMonitor change in the password update area
            </li>
            <li>Verify if the file imports correctly when analyzing</li>
            <li>
              Check that Data Wizard allows the user to select the correct match type
            </li>
            <li>See if blocking the mapping works</li>
            <li>
              Make sure Dispatcher handles URLs with spaces
            </li>
            <li>Check if updated times in projects are all correct</li>
            <li>Testing drag to refresh on Android tablets</li>
            <li>
              Verify that primary actions aren't cut off in the UX modal
            </li>
          </ol>

          <Callout
            type="danger"
            title="Name/Summary explains nothing"
            compact
            data-testid="callout-poor-names"
          >
            These names are vague instructions or sentences rather than concise
            identifiers. They lack a structured hierarchy, making them difficult
            to filter or organize in a repository.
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
              <strong>Data verification:</strong> generic—what data, where is it sourced from, and what is the expected state?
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
              <strong>Check module:</strong> "module" is too broad—it doesn't specify the sub-feature or scenario.
            </li>
            <li>
              <strong>Performance test:</strong> what is the threshold and the specific user action being measured?
            </li>
          </ul>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/check-case/elements/CheckCaseParts.png`}
        imageAlt="Diagram labeling the parts that form a precise Check Case title"
        colorClass="course-color"
        heading="Recommended Check Case Names and Their Parts"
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
              <strong>Data / User:</strong> The specific persona or dataset (Admin, Guest User, Valid Coupon).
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
          title="Separate each part"
          compact
          data-testid="separate-parts"
          listItems={[
            "Use “/” or “:” as lightweight separators (e.g., App: Area / Feature / Scenario).",
            "🔡 Use Title Case for areas/features; keep the verification concise.",
          ]}
        />
      </CourseContent>

      <CourseContent
        heading="The Separation of Product Truth and Execution Context"
        id="product-vs-platform-logic"
      >
        <section>
          <p>
            In the POT™ framework, Check Case names are strictly focused on <strong>functionality</strong>.
            Unlike Issue reports, Check Cases do not carry the device or platform in their names.
            This is because platforms and devices are non-functional variables—they are swappable,
            updatable, and will shift as technology evolves.
          </p>

          <ul className="bullet-no">
            <li>
              <strong>Focus on Functionality:</strong> Validating a requirement is not our final goal.
              Our goal is to document the <strong> product truth</strong> at the moment of documentation.
              The core logic—how the application processes data or handles a user state—is the
              stable heart of the check.
            </li>
            <li>
              <strong>Cycles Handle Context: </strong> Do not fear missing out on non-functional details.
              These are covered during execution cycles. Whether a check is run on
              <em>Chrome/Windows</em> or <em>iOS/Safari</em> is a detail of the <strong>execution</strong>,
              not a detail of the functionality itself.
            </li>
          </ul>

          <Callout type="warning" title="Avoid Bloated Steps" compact>
            Including instructions like "Run these steps on all browsers" inside a single
            Check Case makes the documentation bloated and fundamentally inaccurate.
          </Callout>

          <p>
            If a check passes on two browsers but fails on one specific device, a single
            "Pass/Fail" status on a bloated Check Case cannot accurately represent the state
            of the product. By keeping the Check Case focused strictly on
            <strong> Functionality</strong>, you ensure that failures are recorded exactly
            where they occurred—in the execution record. This preserves the Check Case as a
            clean, durable "Source of Truth" for how the product is designed to behave.
          </p>
        </section>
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
            This ensures that everyone—from the Product Owner to a new Automation
            Engineer—can instantly catalog where this requirement lives in the ecosystem.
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
            In that case, <strong> an abbreviated name</strong> is a good compromise—but
            never omit the product identifier from the title.
          </p>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Check Case Name"
        id="check-case-name-qa"
        data-testid="check-case-name-qa"
        qaPairs={[
          {
            question: "Why should the Check Case name start with the product name?",
            answer:
              "It establishes an immediate 'address.' It ensures that stakeholders, developers, and testers know exactly which application the functional requirement belongs to without opening the file.",
          },
          {
            question:
              "Isn’t the product name obvious if the folder is named after the product?",
            answer:
              "Folders can be moved or renamed, and files are often viewed in flat lists (like in search results or test runners). Including the product name in the title ensures the context is never lost, regardless of where the file is viewed.",
          },
          {
            question:
              "How does this naming support the Product Owner in Test™ role?",
            answer:
              "It turns the test repository into a searchable functional specification. The POT uses these names to communicate coverage and progress to business stakeholders using their language.",
          },
          {
            question: "Does it help with automation?",
            answer:
              "Yes. Most test runners allow you to filter tests by name. A structured name allows you to run all cases for a specific product or feature with a simple keyword filter.",
          },
          {
            question: "How does this practice future-proof the project?",
            answer:
              "It prevents the 'test debt' that occurs when legacy cases become unidentifiable. New teams can immediately understand the purpose of a check based solely on its name.",
          },
        ]}
      />

      <CourseContent
        colorClass="course-color"
        heading="Recommended Check Case Names"
        id="recommended-check-names"
        data-testid="recommended-check-names"
      >
        <section aria-labelledby="recommended-check-names">
          <ol aria-label="Recommended check case name patterns">
            <li>
              App: Module / Feature: State: Verification
            </li>
            <li>
              Product: Component: Sub-Feature: (User Role) (Data Type): Expected Result
            </li>
            <li>
              Retail: Registration: Field Validation: First/Last Name: accept special characters
            </li>
            <li>Com: Assessment: Edit Flow: Save Action: persist changes to DB</li>
            <li>
              EU: Profile: Email Display: mask address for non-admin users
            </li>
            <li>Search: DE: Header: Nav Links: highlights on hover</li>
            <li>Retail: Cart: Quantity Update: Multi-item: calculates total accurately</li>
            <li>
              Retail: Product Page: Add to Cart: Guest User: redirects to sign-in
            </li>
            <li>Calc: Addition: Negative Numbers: returns correct sum</li>
            <li>PPT: Assessment: Sync: uploads offline data to server</li>
            <li>XLS: Account: Profile Image: resizes high-res uploads to 800px</li>
            <li>
              Retail: Auth: Session: Log Out: clears local storage and tokens
            </li>
          </ol>

          <p>
            A well-structured Check Case name is address to the product and its features. It begins
            with the <strong> Product</strong>, moves through the <strong> Area</strong> and
            <strong> Feature</strong>, and concludes with the <strong> Scenario</strong>
            and <strong>  Verification</strong>. This structure ensures that every
            check is a precise, measurable standard.
          </p>
        </section>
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
      </CourseContent>

      <CourseContent
        colorClass="course-color"
        heading="🔑 Conclusion"
        id="check-names-conclusion"
        data-testid="check-names-conclusion"
      >
        <section aria-labelledby="check-names-conclusion">
          <p>
            A Check Case name is the anchor of the functional requirement. It
            sets the expectation, defines the scope, and ensures the product's
            behavior can be tracked and validated across its entire lifecycle.
            In the POT™ framework, clear names are the foundation of product
            mastery and quality assurance.
          </p>
        </section>
      </CourseContent>
    </>
  );
}

export default memo(CheckCaseName);