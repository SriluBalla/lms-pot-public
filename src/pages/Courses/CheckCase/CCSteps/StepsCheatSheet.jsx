import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function StepsCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-nav-action"
        label="🖨 Print 'Navigation & Action Steps Cheatsheet'"
      />

      <article
        className="pcs-content"
        id="cheat-nav-action"
        aria-labelledby="nav-action-cheatsheet"
      >
        <CourseContent
          colorClass="head-color"
          heading="🧭 Navigation vs. Action — The POT Cheatsheet"
          headingLevel="h1"
          id="nav-action-cheatsheet"
        >
          <p>
            In a professional <strong>Check Case</strong>, we separate "Getting There" (Navigation) 
            from "Testing There" (Action). This hierarchy creates a <strong>Functional Blueprint</strong> 
            that isolates environmental pathing from actual product logic.
          </p>
        </CourseContent>

        {/* NAVIGATION SECTION */}
        <section aria-labelledby="nav-section">
          <HeroTable
            heading="1️⃣ Navigation Steps (The Validated Path)"
            id="nav-section"
            colorClass="lite-blue-r"
            headers={["Logic", "POT Standard Syntax", "Strategic Purpose"]}
            accessors={["logic", "syntax", "purpose"]}
            rows={[
              {
                logic: "Movement",
                syntax: <>Breadcrumbs: <strong>Area &gt; Module &gt; Feature</strong></>,
                purpose: "Provides the 'Functional Address' while eliminating step-bloat.",
              },
              {
                logic: "Landing",
                syntax: <>The <code>=&gt;</code> Symbol</>,
                purpose: "Verifies the application is in the correct state at the Test Point.",
              },
              {
                logic: "Failure Result",
                syntax: "Marked as 'Blocked'",
                purpose: "Distinguishes Environment/Path stability from Feature defects.",
              }
            ]}
          />
          <Callout type="note" compact>
            <strong>Example:</strong> Navigate to Settings &gt; User Profile <code>=&gt;</code> Profile Header is visible.
          </Callout>
        </section>

        {/* ACTION SECTION */}
        <section aria-labelledby="action-section" className="mt-8">
          <HeroTable
            heading="2️⃣ Action Steps (The Atomic Truth)"
            id="action-section"
            colorClass="green"
            headers={["Logic", "POT Standard Syntax", "Strategic Purpose"]}
            accessors={["logic", "syntax", "purpose"]}
            rows={[
              {
                logic: "Nomenclature",
                syntax: <><strong>Type First:</strong> (e.g., button, field, ddl)</>,
                purpose: "Acts as a direct guide for Automation Page Objects and locators.",
              },
              {
                logic: "Integration",
                syntax: <>Action <code>=&gt;</code> Integrated Result</>,
                purpose: "Establishes a cause-and-effect contract for the Product Truth.",
              },
              {
                logic: "360° Truth",
                syntax: "Verify: UI + API + Database",
                purpose: "Documents technical stability beyond the surface UI layer.",
              }
            ]}
          />
          <Callout type="tip" compact>
            <strong>Example:</strong> 1. Click button <strong>Save</strong> <code>=&gt;</code> Success banner appears; DB record <code>user_status</code> = 1.
          </Callout>
        </section>

        {/* COMPARISON MAPPING */}
        <section aria-labelledby="comparison-examples" className="mt-8">
          <HeroTable
            heading="3️⃣ Real-World Mapping"
            id="comparison-examples"
            colorClass="course-color"
            headers={["Scenario", "Navigation Phase (The Path)", "Action Phase (The Truth)"]}
            accessors={["scenario", "nav", "action"]}
            rows={[
              {
                scenario: "Registration",
                nav: <>Go to URL path = <strong>/register</strong> <code>=&gt;</code> Sign Up form visible.</>,
                action: <>1. Type field <strong>Email</strong> = [Data] <br/> 2. Click button <strong>Submit</strong> <code>=&gt;</code> API returns 201; SQL Verify record.</>,
              },
              {
                scenario: "Item Update",
                nav: <>Inventory &gt; Product [ID] <code>=&gt;</code> Details page renders.</>,
                action: <>1. Type field <strong>Quantity</strong> = '10' <br/> 2. Click button <strong>Update</strong> <code>=&gt;</code> UI reflects 10; DB persists value.</>,
              }
            ]}
          />
        </section>

        <CourseContent
          colorClass="yellow"
          heading="📋 Final Construction Checklist"
          headingLevel="h3"
          id="nav-action-checklist"
        >
          <ul>
            <li>✅ <strong>Hierarchy:</strong> Are the steps separated into setup (Nav) and logic (Action)?</li>
            <li>✅ <strong>Landing:</strong> Does every navigation sequence end with verification (<code>=&gt;</code>)?</li>
            <li>✅ <strong>Atomic Actions:</strong> Is every numbered step a single, definitive interaction?</li>
            <li>✅ <strong>Technical Truth:</strong> Does the expected result include API or Database states?</li>
            <li>✅ <strong>Cleanup:</strong> Does the final step include an SQL <code>DELETE</code> to ensure data reusability?</li>
          </ul>
        </CourseContent>

        <PrsnUttar
          heading="Navigation & Action Steps FAQ"
          id="qa-nav-action-cheat"
          qaPairs={[
            {
              question: "Why separate Navigation from Action steps?",
              answer: "It creates a functional hierarchy. Navigation is 'how to get there,' while Actions are 'what we are checking.' This helps separate Page Objects from Assertions in automation."
            },
            {
              question: "What if my Navigation requires complex data entry?",
              answer: "If the data entry is just to reach the test point (e.g., entering an ID to open a record), keep it in Navigation. If the data entry is the logic you are auditing, it belongs in Action Steps."
            },
            {
              question: "How does the 'Type-First' nomenclature help?",
              answer: "By leading with 'button', 'field', or 'ddl', you identify the element's nature before its label. This allows automation engineers to identify locators significantly faster."
            }
          ]}
        />
      </article>
    </>
  );
}

export default memo(StepsCheatSheet);