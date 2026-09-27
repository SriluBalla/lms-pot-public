import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

/**
 * CCVisualTypes.jsx
 * Defines the specific categories of visual evidence used in Check Cases.
 * Bridges the gap between UI layout, technical signals, and backend data integrity.
 */
function CCVisualTypes() {
  return (
    <>
      <Heading
        heading="The Verification Layers: Choosing the Right Lens"
        headingLevel="h1"
        id="cc-visual-types-header"
      />

      <CourseContent
        imageSrc={`images/lms/checkcase/visual/visualTypes.png`}
        imageAlt="Categories of test case visual evidence"
        heading="Verifying More Than Just Pixels"
        id="visual-categories-intro"
      >
        <section aria-labelledby="visual-categories-intro">
          <p>
            In the <strong>Product Owner in Test (POT)</strong> framework, we do not treat screenshots as generic attachments. Instead, we categorize them based on the <strong>verification layer</strong> they represent. 
          </p>
          <p>
            A newbie might take a screenshot to show a button exists; a POT takes a screenshot to prove that the button's action was technically sound, the data was persisted, and the layout remains compliant across devices. By selecting the correct category, you ensure that developers, architects, and product owners can navigate directly to the evidence relevant to their specific domain.
          </p>

          

          <Callout type="info" title="Why Categorization Matters" compact>
            Categorization prevents "Signal Noise." It separates visual styling concerns (UI) from technical backend health (DevTools/Persistence), allowing for faster triage and cleaner audits.
          </Callout>
        </section>
      </CourseContent>

      <HeroTable
        colorClass="course-color"
        heading="The Four Pillars of Visual Evidence — Expanded"
        id="visual-types-table-expanded"
        headers={["Evidence Type", "The Strategic 'Why'", "What 'Good' Looks Like (Newbie to Expert)"]}
        accessors={["type", "purpose", "elements"]}
        rows={[
          {
            type: <strong>Page/UI Only</strong>,
            purpose: "Defines the 'Golden State' for visual layout and accessibility standards.",
            elements: (
              <ul>
                <li><strong>Layout & Spacing:</strong> Verifying component alignment and ensuring no text-bleed or overlapping elements.</li>
                <li><strong>Design Parity:</strong> Ensuring the rendered UI matches approved Figma mock-ups for font, color tokens, and icons.</li>
                <li><strong>Responsive Logic:</strong> Capturing at specific breakpoints (Mobile, Tablet, Desktop) to prove the UI adapts correctly.</li>
                <li><strong>Non-Color Cues:</strong> Using simulated views to verify accessibility (e.g., error icons instead of just red text).</li>
              </ul>
            ),
          },
          {
            type: <strong>DevTools</strong>,
            purpose: "Turns invisible front-end mechanics into actionable technical evidence.",
            elements: (
              <ul>
                <li><strong>Network Status:</strong> Proving a UI action was backed by a 200 OK API response with correct headers.</li>
                <li><strong>Console Health:</strong> Capturing a clean state (no red text) or expanded exceptions that isolate front-end logic.</li>
                <li><strong>CSS Specificity:</strong> Showing the 'Elements' panel to prove why a style is being applied or overridden.</li>
                <li><strong>Resource Loading:</strong> Identifying 404s for images or broken CDN links that ruin the user experience.</li>
              </ul>
            ),
          },
          {
            type: <strong>Multi-App / System</strong>,
            purpose: "Validates the 'System-of-Systems' narrative across different entry points.",
            elements: (
              <ul>
                <li><strong>Role Parity:</strong> Side-by-side shots of an Admin configuration vs. the resulting End-User experience.</li>
                <li><strong>Browser Parity:</strong> Comparing Safari (macOS) vs. Chrome (Windows) to identify engine-specific rendering bugs.</li>
                <li><strong>Sync Logic:</strong> Documenting an offline edit on Mobile correctly updating the Web Portal after reconnecting.</li>
              </ul>
            ),
          },
          {
            type: <strong>Data Persistence</strong>,
            purpose: "The definitive proof that a UI action successfully reached the System-of-Record.",
            elements: (
              <ul>
                <li><strong>SQL Verification:</strong> Exact database query result rows showing correctly persisted primary keys and data values.</li>
                <li><strong>API Payloads:</strong> JSON request/response bodies that correlate directly to the entity IDs visible in the UI.</li>
                <li><strong>Audit Trails:</strong> Snapshots of logs confirming that sensitive changes (permissions/taxes) were recorded system-wide.</li>
              </ul>
            ),
          },
        ]}
      />

      <HeroColumn
        heading="Workflow Evidence vs. Static Verification"
        colorClass="lite-blue"
        notes="A POT must decide when a 'Snapshot' is enough or when a 'Story' is required."
        columns={[
          {
            title: "Static Snapshots focus on:",
            colorClass: "red-c",
            content: (
              <ul>
                <li><strong>The Destination:</strong> The final expected state of an element.</li>
                <li><strong>Layout:</strong> Specific UI/UX alignment at one point in time.</li>
                <li><strong>Visual Specs:</strong> Verifying font, color, and spacing tokens.</li>
                <li><strong>Static Errors:</strong> Capturing a persistent error toast or banner.</li>
              </ul>
            ),
          },
          {
            title: "Workflow Collages focus on:",
            colorClass: "green-c",
            content: (
              <ul>
                <li><strong>The Journey:</strong> A sequence showing Step A → B → C in one frame.</li>
                <li><strong>State Transitions:</strong> Proving how data changes across multi-app systems.</li>
                <li><strong>Entity Identity:</strong> Ensuring IDs (Order_ID) remain consistent across screens.</li>
                <li><strong>Causality:</strong> Visually connecting the 'Cause' (Admin Setting) to the 'Effect' (UI Change).</li>
              </ul>
            ),
          },
        ]}
      />

      

      <PrsnUttar
        heading="Evidence Selection FAQ"
        id="visual-types-qa"
        qaPairs={[
          {
            question: "Why is 'Multi-App' considered a verification layer?",
            answer:
              "Because modern products are rarely single-platform. A bug might only appear when an Admin changes a setting in one app that fails to propagate to the User's app. Multi-app evidence captures that 'handshake' between systems."
          },
          {
            question: "Is it overkill to include SQL screenshots for every test?",
            answer:
              "Not for every test, but it is mandatory for 'Truth-critical' tests (e.g., checkout, tax calculation, user permissions). The UI can show a success message while the database remains empty; only Data Persistence evidence proves the system is truly healthy."
          },
          {
            question: "What is a 'Zombie Pass' and how do these categories prevent it?",
            answer:
              "A 'Zombie Pass' occurs when the UI looks perfect but the backend has failed. By including DevTools or Network evidence, you 'kill the zombie' by surfacing technical failures that are hidden behind a pretty interface."
          },
          {
            question: "How do these categories help an Automation Engineer?",
            answer:
              "They separate 'What to check' from 'How to check it.' An engineer uses Page/UI shots to identify selectors and Persistence/DevTools shots to identify which API or DB assertions to write in the script."
          }
        ]}
      />
    </>
  );
}

export default memo(CCVisualTypes);