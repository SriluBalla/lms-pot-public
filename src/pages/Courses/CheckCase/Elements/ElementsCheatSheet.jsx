import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function ElementsCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-elements-check"
        label="🖨 Print 'Core Elements of a Check Case'"
      />

      <article
        className="pcs-content"
        id="cheat-elements-check"
        aria-labelledby="check-core-cheat-sheet"
      >
        <CourseContent
          colorClass="head-color"
          heading="🧭 Elements of a Check Case — Cheat Sheet"
          headingLevel="h1"
          id="check-core-cheat-sheet"
        >
            <p>
                A Check Case is a <strong>Functional Contract</strong>. These elements ensure the Product Truth is documented with zero ambiguity, serving as a blueprint for both stakeholders and automation engineers.
            </p>
        </CourseContent>

        <section aria-labelledby="check-overview">
          <HeroTable
            heading="1️⃣ The Core Four Pillars"
            id="check-overview"
            colorClass="lite-blue-r"
            headers={["Pillar", "Definition", "POT Strategic Value"]}
            accessors={["col1", "col2", "col3"]}
            rows={[
              {
                col1: "1. Name (Identity)",
                col2: "Product: Area / Feature: Scenario: Verification",
                col3: "The 'Address'—instantly identifies functional scope and environment-agnostic context.",
              },
              {
                col1: "2. Order (Sequence)",
                col2: "Logical chronological sorting (e.g., 001, 002...)",
                col3: "Establishes System State; enables Data Continuity (Yesterday's Pass = Today's Setup).",
              },
              {
                col1: "3. Navigation (Path)",
                col2: "Bulleted breadcrumbs + integrated results",
                col3: "Separates pathing 'Blocks' from actual feature 'Failures'.",
              },
              {
                col1: "4. Action (Truth)",
                col2: "Numbered atomic movements + integrated results",
                col3: "The definitive blueprint for automation; documents the 360-degree Truth (UI, API, DB).",
              },
            ]}
          />
        </section>

        <section aria-labelledby="check-name">
          <HeroTable
            heading="2️⃣ Naming Patterns — The 'Functional Address'"
            id="check-name"
            colorClass="lite-blue-r"
            headers={["Pattern Type", "POT Gold Standard Example", "Vague (Avoid)"]}
            accessors={["col1", "col2", "col3"]}
            rows={[
              {
                col1: (
                  <code>
                    App: Module / Feature: Scenario: Verification
                  </code>
                ),
                col2: (
                  <>
                    <strong>LMS: Auth / Login:</strong> Valid Admin: redirects to Dashboard
                  </>
                ),
                col3: "Check if login works",
              },
              {
                col1: (
                  <code>
                    App: Component: Function: Action: Persisted Truth
                  </code>
                ),
                col2: (
                  <>
                    <strong>Retail: Cart: Quantity:</strong> Increase Item: persists total to DB
                  </>
                ),
                col3: "Verify the quantity button",
              },
              {
                col1: (
                  <><strong>POT Naming Tip</strong></>
                ),
                col2: (
                  <>
                    Always lead with the <strong>Product Name</strong>. Use colons or slashes to create a machine-readable hierarchy.
                  </>
                ),
                col3: (
                  <>
                    Never include "Android", "Chrome", or Ticket Numbers (e.g., #405) in the name.
                  </>
                )
              }
            ]}
          />
        </section>

        <section aria-labelledby="check-order">
          <HeroTable
            heading="3️⃣ Order of Execution — Path Optimization"
            id="check-order"
            colorClass="lite-blue-r"
            headers={["Dos (Path Optimization)", "Avoids (Alphabetical Chaos)"]}
            accessors={["col1", "col2"]}
            rows={[
              {
                col1: "Sort by User Journey: Register > Login > Profile.",
                col2: "Default Alphabetical Sorting (separates linked features).",
              },
              {
                col1: "Use Numbered Prefixes (01, 02) to force sequence logic.",
                col2: "Placing 'Cleanup' or 'Delete' actions before 'Usage' actions.",
              },
              {
                col1: "Establish State Dependency: Case 01 outcome creates Case 02 setup.",
                col2: "Fragmented logic that requires frequent context-switching or redundant logins.",
              },
            ]}
          />
        </section>

        <CourseContent
          colorClass="course-color"
          heading="📋 The Core Four Pillars Checklist"
          headingLevel="h3"
          id="check-final-checklist"
        >
          <section aria-labelledby="check-final-checklist">
            <ul>
              <li>
                ✅ <strong>Name:</strong> Is it an environment-agnostic, functional address starting with the Product?
              </li>
              <li>
                ✅ <strong>Order:</strong> Does the sequence mirror the logical Product Journey?
              </li>
              <li>
                ✅ <strong>Navigation:</strong> Are breadcrumbs used to reach the Test Point safely?
              </li>
              <li>
                ✅ <strong>Action:</strong> Is a measurable Expected Result integrated into <em>every</em> numbered movement?
              </li>
              <li>
                ✅ <strong>Master Data:</strong> Are specific inputs (URLs, PII, IDs) decoupled from the steps?
              </li>
            </ul>
          </section>
        </CourseContent>

        <Callout type="tip" title="⚡ POT Golden Rule" compact>
          A Check Case is a <strong>Functional Blueprint</strong>. Write it so an
          Automation Engineer can author a script from it without asking a
          single clarifying question.
        </Callout>

        <PrsnUttar
          heading="Core Elements FAQ"
          id="qa-elements-of-check"
          qaPairs={[
            {
              question: "Why is 'Order' considered a Core Element?",
              answer:
                "Because it defines the System State. Proper sequencing allows 'Yesterday's Pass' to become 'Today's Setup,' eliminating redundant configuration time."
            },
            {
              question: "What is 'Integrated Expected Result'?",
              answer:
                "It is the cause-and-effect contract. We do not wait until the end of a script to check success; we verify the Truth at every atomic interaction."
            },
            {
              question: "Why use bullet points for Navigation instead of numbers?",
              answer:
                "Navigation is 'setup noise.' Bullet points allow for quick scanning to reach the Test Point. We reserve numbering for the critical 'Atomic Actions' that define the feature."
            },
            {
              question: "Does this structure support Automation?",
              answer:
                "Perfectly. It separates the 'Pathing/Page Objects' (Navigation) from the 'Assertions and Truth' (Actions + Results), mirroring modern framework architecture."
            }
          ]}
        />
      </article >
    </>
  );
}

export default memo(ElementsCheatSheet);