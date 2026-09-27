import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

/**
 * CCVisualSummary.jsx
 * The final "Readiness Gate" for Check Case Visual Evidence.
 * Transitions from learning to implementation with the POT quality standards.
 */
function CCVisualSummary() {
  return (
    <>
      <Heading
        heading="Summary & Readiness Checklist"
        headingLevel="h1"
        id="cc-visual-summary-header"
      />

      <CourseContent
        imageSrc={`images/lms/checkcase/visual/CC-Summary.png`}
        imageAlt="Final checklist for Check Case visual evidence"
        heading="From Artifact to Asset: The POT Final Review"
        id="summary-intro"
      >
        <section aria-labelledby="summary-intro">
          <p>
            You have moved from treating screenshots as simple "attachments" to viewing them as 
            <strong> comprehensive knowledge assets</strong>. In the POT framework, your 
            evidence is a blueprint that defines how the product truly behaves, survives environment 
            resets, and scales through automation.
          </p>

          <p>
            Before finalizing your Check Case, you must perform a final audit. Ask yourself: 
            <em> "If I left the project tomorrow, could a new tester or an automation script 
            reproduce this 'Golden State' based solely on these visuals?"</em>.
          </p>

          <Callout type="tip" title="The POT Standard of Excellence" compact>
            A Product Owner in Test ensures that visuals are not just "proof" of a pass—they are 
            the definitive source of truth that preserves the product's integrity across its entire 
            lifecycle.
          </Callout>
        </section>
      </CourseContent>

      

      <HeroTable
        colorClass="course-color"
        heading="Check Case Readiness Checklist — The Final Audit"
        id="readiness-checklist-table"
        headers={["POT Audit Area", "The Critical Verification Point", "POT Status"]}
        accessors={["area", "point", "status"]}
        rows={[
          {
            area: <strong>High-Fidelity Highlighting</strong>,
            point: "Are Blue boxes/arrows used strictly for instructions and Green for the 'Product Truth'?",
            status: "✅"
          },
          {
            area: <strong>Traceable Naming</strong>,
            point: "Does every filename follow the App_Module_TestID_Step# canonical pattern?",
            status: "✅"
          },
          {
            area: <strong>Environmental Anchors</strong>,
            point: "Are the URL bar, environment labels (QA/Prod), and timestamps visible in every shot?",
            status: "✅"
          },
          {
            area: <strong>Surgical Redaction</strong>,
            point: "Have PII and secrets been redacted while preserving UI structural markers?",
            status: "✅"
          },
          {
            area: <strong>Global Readiness</strong>,
            point: "For L10n tests, does the visual match the 'Golden State' in the Visual Wiki?",
            status: "✅"
          },
          {
            area: <strong>Technical Depth</strong>,
            point: "Are DevTools or SQL persistence snapshots included for all 'Truth-critical' steps?",
            status: "✅"
          }
        ]}
      />

      <section aria-labelledby="summary-closing">
        <h3>Building for the Future</h3>
        <p>
          Standardization today leads to velocity tomorrow. By adhering to these categories and 
          standards, you eliminate the "Interpretation Gap" that plagues traditional QA teams. 
          You are no longer just checking boxes; you are authoring the <strong>System-of-Record</strong> 
          for your product's quality.
        </p>

        

        <Callout type="warning" title="Avoid the 'Stale Truth' Trap" compact>
          A Visual Wiki or Check Case is only as good as its last update. If the UI 
          changes, your 'Golden State' must change with it immediately to prevent false failures 
          and preserve trust.
        </Callout>
      </section>

      <PrsnUttar
        heading="Final Mastery FAQ"
        id="final-summary-qa"
        qaPairs={[
          {
            question: "How do I decide between a single screenshot and a Workflow Collage for the summary?",
            answer:
              "If the 'Pass' is a static state (e.g., a Profile page looks correct), use a high-fidelity Page/UI shot. If the 'Pass' is a state transition (e.g., Admin toggle → User permission change), use a Workflow Collage to prove the causality."
          },
          {
            question: "What is the consequence of leaving generic filenames like 'IMG_001.png'?",
            answer:
              "It breaks the 'Visual API'. Automation engineers cannot easily map your evidence to their code, and auditors cannot search for specific evidence without opening every file, wasting hours of expensive engineering time."
          },
          {
            question: "When is my Check Case officially 'POT Ready'?",
            answer:
              "When a person with zero knowledge of the feature can execute the test and verify the truth using ONLY your navigation steps and visual anchors without asking you a single clarifying question."
          }
        ]}
      />

      <Callout type="info" title="Course Complete" compact>
        You have now mastered <strong>Visual Evidence for Check Cases</strong>. You are ready to 
        transition from a tester to a <strong>Product Owner in Test</strong>.
      </Callout>
    </>
  );
}

export default memo(CCVisualSummary);