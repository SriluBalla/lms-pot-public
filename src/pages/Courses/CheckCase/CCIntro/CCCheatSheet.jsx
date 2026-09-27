import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";

function CCCheatSheet() {
  return (
    <>
      <hr />

      <PrintButton
        target="#checkcase-cheatsheet"
        label="🖨 Print Check Case Cheat Sheet"
      />

      <article
        className="pcs-content"
        id="checkcase-cheatsheet"
        data-testid="checkcase-cheatsheet-root"
      >
        <CourseContent
          heading="Check Case Intro - Cheat Sheet"
          headingLevel="h1"
          id="cc-cheatsheet-intro"
        >
          <section>
            <p>
              The Check Case (CC) is an <strong>"As-Built" blueprint</strong> of the product. 
              It is a high-resolution engineering asset that preserves system knowledge. 
              Use this guide to move from "Project Worker" to <strong>Product Governor</strong>.
            </p>
          </section>
        </CourseContent>

        {/* 1. The Philosophical Shift */}
        <Callout type="info" title="Testing vs. Checking" data-testid="cc-philosophy">
          <p>
            <strong>Testing (Human):</strong> Exploration, intuition, and discovery. Navigating the <em>Settled Threshold</em>. <br />
            <strong>Checking (Script):</strong> High-precision preservation of matured reality. <br />
            <em>"We document the landing, not the flight plan."</em>
          </p>
        </Callout>

        {/* 2. The 3 Pillars Recap */}
        <Callout type="tip" title="The 3 Pillars of Truth" data-testid="cc-pillars-recap">
          <p>
            <strong>1. Product Belonging:</strong> Documentation is an artifact of the Product, not the Jira ticket. <br />
            <strong>2. Autonomy:</strong> Every case carries the burden of its own truth. No chains, no dependencies. <br />
            <strong>3. The Map:</strong> The Architecture of Visibility. Converting failures into actionable coordinates.
          </p>
        </Callout>

        {/* 3. The Writing Standard (Technical Manual Voice) */}
        <HeroTable
          heading="Writing Standards: The Technical Manual"
          id="cc-writing-standards"
          colorClass="check-list"
          headers={["Standard", "The POT Action", "Example"]}
          accessors={["element", "standard", "example"]}
          rows={[
            {
              element: <strong>Binary Command</strong>,
              standard: "Direct interaction with zero interpretation.",
              example: <hl-blue>"Type Email: [Value]"</hl-blue>,
            },
            {
              element: <strong>Present Tense</strong>,
              standard: "Instructional voice. Describe the 'Now'.",
              example: <hl-yellow>"Observe [Element]"</hl-yellow>,
            },
            {
              element: <strong>Inhabitation</strong>,
              standard: "Describe physical reality (Headers, sections, paths).",
              example: <hl-green>"Page loads with 3 sections"</hl-green>,
            },
            {
              element: <strong>Justified Data</strong>,
              standard: "Setup Queries (SQL/API) ground the case in the environment.",
              example: <hl-blue>"SELECT id FROM users..."</hl-blue>,
            },
          ]}
        />

        {/* 4. The Architecture of the Map */}
        <HeroTable
          heading="The Map & Triage Hierarchy"
          id="cc-map-hierarchy"
          colorClass="course-color"
          headers={["Level", "Definition", "POT Value"]}
          accessors={["level", "def", "val"]}
          rows={[
            {
                level: "Hierarchy",
                def: "Pages > Elements > Flows > Functions > Features",
                val: "Identifies 'Dark Spots' (uncovered risks)."
            },
            {
                level: "Pathing",
                def: "Strategically ordered (End State A = Start State B).",
                val: "Efficiency Engine: Minimal redundant overlap."
            },
            {
                level: "Triage",
                def: "Coordinates distinguish Build vs. Data vs. Platform.",
                val: "Reduces investigation time by 80%."
            }
          ]}
        />

        {/* 5. Diagnostic Routing */}
        <Callout type="danger" title="Rapid Triage: The 4 Failure Types" data-testid="cc-triage">
          <ul>
            <li><strong>Build Issue:</strong> Systemic failure or missing UI element. (Route to: <strong>Dev</strong>)</li>
            <li><strong>Data Issue:</strong> Justified Setup query failed to find/create data. (Route to: <strong>Data/Env</strong>)</li>
            <li><strong>Platform Issue:</strong> Infrastructure/CDN/Server instability. (Route to: <strong>DevOps</strong>)</li>
            <li><strong>Regression:</strong> Matured reality broken by new code. (Route to: <strong>PO</strong>)</li>
          </ul>
        </Callout>

        {/* 6. Lifecycle & Gardening */}
        <HeroTable
          heading="Lifecycle Management"
          id="cc-lifecycle-management"
          colorClass="best-practices"
          headers={["Action", "Description", "Prevention"]}
          accessors={["action", "desc", "prev"]}
          rows={[
            {
              action: "Exploration",
              desc: "Investigating the live build before codifying.",
              prev: "The Requirement Trap (Documenting Intent).",
            },
            {
              action: "Gardening",
              desc: "Continuous pruning, merging, and updating.",
              prev: "Zombie TCs (Passing tests that describe nothing).",
            },
            {
              action: "Visibility",
              desc: "Reporting coordinates instead of Pass/Fail.",
              prev: "The Gatekeeper Burden (Invisible value).",
            },
          ]}
        />

        {/* 7. The Final Axiom Checklist */}
        <Callout
          type="warning"
          title="The 'Is it a Check Case?' Checklist"
          data-testid="cc-checklist"
        >
          <ul>
            <li>Is it documented after the <strong>Settled Threshold</strong>?</li>
            <li>Is it <strong>Autonomous</strong> (Setup Queries included, no chains)?</li>
            <li>Is it <strong>Binary</strong> (Direct commands, zero narration)?</li>
            <li>Is it <strong>Present Tense</strong> (Instructional voice)?</li>
            <li>Does it eliminate <strong>Redundant Overlap</strong>?</li>
            <li>Does it occupy a unique coordinate on <strong>The Map</strong>?</li>
          </ul>
        </Callout>

        <footer style={{ marginTop: "2rem", fontStyle: "italic", opacity: 0.8 }}>
          <p>
            "A Check Case is an autonomous manual; it carries the burden of its own truth. If it lacks even one pillar, it is a Test Case."
          </p>
        </footer>
      </article>
    </>
  );
}

export default memo(CCCheatSheet);