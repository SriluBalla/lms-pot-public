import Callout from "@/components/Course/Callout";
import HeroHeading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function CheckCaseName() {
  return (
    <>
      

      <HeroHeading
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
        imageSrc={`images/lms/checkcase/elements/BadCheckName.png`}
        imageAlt="Impact of poorly written check case titles"
        heading="🚫 Examples of Poor Check Case Names"
        colorClass="red"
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
      colorClass="best-practices"
        imageSrc={`images/lms/checkcase/elements/CheckCaseParts.png`}
        imageAlt="Parts that form a precise Check Case title"
        heading="Recommended Check Case Names with Parts"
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

      <CourseContent
        colorClass="green"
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
        heading="🔑 Conclusion"
        id="check-names-conclusion"
        data-testid="check-names-conclusion"
      >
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
              "How does this naming support the Product Owner in Test role?",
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
    </>
  );
}

export default memo(CheckCaseName);