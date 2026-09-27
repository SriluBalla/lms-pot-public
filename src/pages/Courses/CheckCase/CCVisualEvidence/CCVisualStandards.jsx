import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import PrintButton from "@components/Button/PrintButton";
import { memo } from "react";

/**
 * CCVisualStandards.jsx
 * Outlines the mandatory highlighting legends and naming conventions 
 * required for all Check Case visual evidence.
 * Explains the "Aha!" moment of why consistency drives technical velocity.
 */
function CCVisualStandards() {
  return (
    <>
      <Heading
        heading="Visual Standards: Highlighting & Naming"
        headingLevel="h1"
        id="cc-visual-standards-header"
      />

      <CourseContent
        imageSrc={`images/lms/checkcase/visual/CCStandards.png`}
        imageAlt="Standardized highlighting and naming for test evidence"
        heading="Standardization: The Language of Traceability"
        id="standards-intro"
      >
        <section aria-labelledby="standards-intro">
          <p>
            In a high-velocity engineering team, ambiguity is the primary cause of delay. To maintain a 
            professional and searchable test library, all Check Case visuals must adhere to strict 
            <strong> Highlighting</strong> and <strong>Naming</strong> standards. 
          </p>
          <p>
            As a <strong>Product Owner in Test (POT)</strong>, your goal is to ensure that anyone—from a 
            manual tester to an automation script—can interpret the evidence without additional verbal 
            explanation. Consistency signals professionalism and ensures that pattern 
            recognition works in the reviewer's favor.
          </p>

          

          <Callout type="danger" title="The Traceability Breach" compact>
            Evidence that is not properly named or highlighted is not "evidence"—it is noise. Poorly 
            standardized visuals reduce the reliability of the test suite and significantly slow down 
            the audit and triage process.
          </Callout>
        </section>
      </CourseContent>

      <HeroTable
        colorClass="course-color"
        heading="Mandatory Highlighting Legend: Defining the Action & The Truth"
        id="highlighting-legend-table"
        headers={["Visual Element", "The POT Meaning", "Strategic Usage in Check Cases"]}
        accessors={["element", "meaning", "usage"]}
        rows={[
          {
            element: <span style={{ color: "blue", fontWeight: "bold" }}>Blue Boxes / Arrows</span>,
            meaning: "Instructional Context",
            usage: "Points to the exact element a tester must click or interact with. It defines the 'How' of the test."
          },
          {
            element: <span style={{ color: "green", fontWeight: "bold" }}>Green Boxes</span>,
            meaning: "Product Truth",
            usage: "Highlights the specific area that must be verified for the test to pass. It defines the 'What' of the test."
          },
          {
            element: <strong>Step Numbers (1, 2, 3)</strong>,
            meaning: "Narrative Sequence",
            usage: "Maps the visual directly to the corresponding test case step numbers, preserving the order of operations."
          },
          {
            element: <strong>Short Labels (2–5 words)</strong>,
            meaning: "Clarity without Clutter",
            usage: "Placed outside the box edge to provide context (e.g., 'Correct Total') without obscuring critical UI details."
          }
        ]}
      />

      <CourseContent
        heading="Descriptive Naming: The 'Functional Address'"
        headingLevel="h2"
        id="naming-pattern"
        colorClass="color-course"
      >
        <section aria-labelledby="naming-pattern">
          <p>
            A screenshot must remain self-explanatory even if it is downloaded, emailed, or archived 
            outside of the test management tool. Use the following canonical pattern to 
            create a searchable "Functional Address" for every piece of evidence.
          </p>

          <Callout type="info" title="Canonical Naming Pattern" compact>
            <code>App_Module_TestID_Step#_Description_Locale.ext</code>
          </Callout>

          <p><strong>Example:</strong> <code>Retail_Checkout_TC105_Step02_VerifyTax_FR-CA.png</code></p>
          
          <ul>
            <li><strong>App_Module:</strong> Identifies the product and functional area (e.g., Retail_Checkout).</li>
            <li><strong>TestID:</strong> Links the evidence directly to the specific Check Case in your tracker.</li>
            <li><strong>Step#:</strong> Preserves the narrative order, ensuring reviewers don't misinterpret the flow.</li>
            <li><strong>Description:</strong> High-level symptom or state (e.g., VerifyTax, PromoApplied).</li>
            <li><strong>Locale:</strong> Mandatory for I18n/L10n tracking (e.g., EN-US, AR-SA).</li>
          </ul>

          <Callout type="warning" title="Avoid 'System-Generated' Filenames" compact>
            Generic names like <code>Screenshot_001.png</code> are meaningless. They force reviewers 
            to open every file to find context, slowing triage and making evidence unsearchable.
          </Callout>
        </section>
      </CourseContent>

      

      <PrsnUttar
        heading="Deep Dive: Standards & Consistency FAQ"
        id="standards-qa"
        qaPairs={[
          {
            question: "Why is it forbidden to use red boxes in Check Cases?",
            answer:
              "In our visual language, Red is reserved strictly for Issue Evidence (problems). Using Blue and Green in Check Cases reinforces a 'standard-setting' mindset, signaling to the team that this image represents the approved baseline, not a defect."
          },
          {
            question: "How do I handle sensitive data while maintaining these standards?",
            answer:
              "Always redact PII, secrets, and tokens (using a black box or blur) before applying your Blue or Green highlights. Preserve the structural markers (field names, column headers) so the verification remains valid without leaking sensitive data."
          },
          {
            question: "Is it okay to use long sentences as annotation labels?",
            answer:
              "No. Annotations should be 2–5 words. Long sentences clutter the image and hide the signal. Detailed reasoning belongs in the test case description; labels should only direct the eye."
          },
          {
            question: "How does this naming convention help with Automation?",
            answer:
              "It creates a 'Visual API' for the automation team. By matching the Step# and Description in the filename to the code structure, engineers can quickly locate the visual reference for a failing script without searching through hundreds of attachments."
          }
        ]}
      />
    </>
  );
}

export default memo(CCVisualStandards);