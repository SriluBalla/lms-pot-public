import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

/**
 * CCVisualEvidenceIntro.jsx
 * Comprehensive introduction to Check Case Visual Evidence.
 * Explains the paradigm shift from reactive "bug-proofing" to proactive "standard-setting."
 */
function CCVisualEvidenceIntro() {
  return (
    <>

      <CourseContent
        imageSrc={`images/lms/issue/screenshot/Screenshot.png`}
        imageAlt="Visual evidence"
        heading="Visual evidence as a blueprint fo`r test execution"
        id="visuals-strategy"
      >
        <section aria-labelledby="visuals-strategy">
          <p>
            In traditional testing, a screenshot is often a <strong>reactive artifact</strong>—a piece of evidence captured only after something fails to prove to a developer that a bug exists. In the <strong>Product Owner in Test (POT)</strong> framework, we flip this narrative entirely.
          </p>

          <p>
            Visual evidence in Check Cases shifts from merely "proving a state" to <strong>defining the standard</strong>. We don't just take pictures of errors; we document the <strong>Product Truth</strong> so that the "correct" version of the application is immortalized as a blueprint for all future testing.
          </p>



          <h3>The Concept of the "Golden State"</h3>
          <p>
            Think of a Check Case visual as the <strong>"Golden State"</strong>—the approved, high-fidelity version of the product that represents the absolute standard of success. While an issue report focuses on what went wrong, the Check Case visual focuses on what <em>must go right</em>.
          </p>
          <p>
            This visual serves as an immutable <strong>source of truth</strong> for dynamic pages that words often struggle to describe. If a layout shifts by even a few pixels, or a color token is slightly off, the visual blueprint makes the discrepancy obvious, even if the system doesn't throw a formal error code.
          </p>

          <Callout type="info" title="The Functional Contract" compact>
            Unlike issue evidence which documents a defect, Check Case visuals define the <strong>Functional Contract</strong> of the application. It is a visual promise of how the product should behave.
          </Callout>

          <h3>Reducing Technical and Cognitive Friction</h3>
          <p>
            When you integrate high-quality screenshots and clips directly into your test architecture, you aren't just "adding pictures"—you are <strong>optimizing the workflow</strong>:
          </p>
          <ul>
            <li>
              <strong>Eliminating Ambiguity:</strong> Visuals remove the "interpretation gap" between a written step and the actual UI. A step like "Click the primary action button" becomes undeniable when paired with a highlighted image.
            </li>
            <li>
              <strong>Accelerating Execution:</strong> New testers or stakeholders spend less time wondering "Am I on the right screen?" and more time verifying the actual feature logic.
            </li>
            <li>
              <strong>Universal Language:</strong> Visuals provide a shared understanding that transcends language barriers and technical levels, ensuring everyone from architects to product owners sees the same "Pass" criteria.
            </li>
            <li>
              <strong>The Automation Bridge:</strong> These visuals act as the primary reference for automation engineers. They use these blueprints to identify page objects, assertion points, and UI anchors without constant back-and-forth communication with the manual team.
            </li>
          </ul>



          <Callout type="tip" title="The POT Principle of Truth" compact>
            If the UI does not match the "Golden State" visual, the contract is breached and the state is invalid—regardless of whether an error message is displayed.
          </Callout>
        </section>
      </CourseContent>

      <HeroTable
        heading="Strategic Placement: Where Visuals Add the Most Value"
        id="visual-instances-table"
        colorClass="lite-blue-r"
        headers={["Placement Instance", "Strategic Purpose", "The POT Capture Standard"]}
        accessors={["instance", "purpose", "capture"]}
        rows={[
          {
            instance: <strong>Action Step Anchors</strong>,
            purpose: "Removes navigation guesswork and interpretation gaps.",
            capture: "The specific button, icon, or field in focus, always including nearby breadcrumbs for orientation."
          },
          {
            instance: <strong>Expected Results</strong>,
            purpose: "Defines the baseline 'Golden State' for success.",
            capture: "The fully rendered UI, including success toasts, updated totals, and correct data binding."
          },
          {
            instance: <strong>State Transitions</strong>,
            purpose: "Verifies dynamic UI behaviors like hover, focus, or loading states.",
            capture: "Side-by-side or sequential shots showing the change (e.g., Button color shift on hover)."
          },
          {
            instance: <strong>Technical Signals</strong>,
            purpose: "Exposes the 'Invisible Truth' of front-end health and API stability.",
            capture: "The UI element side-by-side with DevTools showing 200 OK statuses or clean console logs."
          },
          {
            instance: <strong>Persistence Proof</strong>,
            purpose: "Ensures UI actions correctly reached the system-of-record.",
            capture: "The UI success screen next to a Database query result or API response payload."
          }
        ]}
      />

      <CourseContent
        imageSrc={`images/lms/checkcase/visual/Anchoring.png`}
        imageAlt="Anchoring visual evidence with environment and identity context"
        id="environment-anchors" heading="Anchoring Your Evidence in Reality">
        <section aria-labelledby="environment-anchors">
          <p>
            A screenshot without context is just a picture. To make it <strong>Evidence</strong>, you must anchor it to the environment.
          </p>
          <ul>
            <li>
              <strong>The Address Bar:</strong> Always include the full URL bar and environment labels (e.g., DEV, QA, STG) in your first shot to prove <em>where</em> the truth was captured.
            </li>
            <li>
              <strong>Identity Correlation (Entity IDs):</strong> Capture specific identifiers like Order IDs, User IDs, or Correlation IDs. This allows engineers to trace the visual journey through server logs using the screenshot as a map.
            </li>
            <li>
              <strong>Localization & I18n:</strong> Use screenshots to describe specific localized elements. This is critical for testers who may not be fluent in the target language but need to verify layout parity.
            </li>
          </ul>

          <Callout type="warning" title="Avoid 'Over-Cropping'" compact>
            Over-cropping is the leading cause of untrustworthy evidence. Always keep nearby labels and orientation cues visible so the reviewer doesn't have to guess the screen or module.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Deep Dive: Visual Evidence FAQ"
        id="cc-visual-intro-qa"
        qaPairs={[
          {
            question: "Why can't I just describe the step in detail instead of taking a screenshot?",
            answer: "Text is subjective; visuals are objective. Even a detailed description can be misunderstood, but a highlighted 'Golden State' image provides a universal standard that everyone on the team can agree upon instantly."
          },
          {
            question: "Does taking all these screenshots slow down the testing process?",
            answer: "While it takes a few extra seconds during test design, it saves hours during test execution, triage, and automation. It reduces back-and-forth questions and prevents 'false failures' caused by testers misinterpreting written steps."
          },
          {
            question: "What is the most important part of a Check Case visual?",
            answer: "The relationship between the instruction and the result. Every visual should either show the tester where to go or prove exactly what the outcome of that action must be."
          },
          {
            question: "How does 'Identity Correlation' change the way developers view my evidence?",
            answer: (
              <>
                It shifts the conversation from <em>"I see a bug"</em> to <em>"Here is the exact trace."</em> By capturing Entity IDs (like Order IDs or Correlation IDs) within the frame, you provide a <strong>handshake between the UI and the server logs</strong>. This allows a developer to jump straight into the backend telemetry without having to reproduce the UI steps first, significantly shortening the fix cycle.
              </>
            )
          },
          {
            question: "What is the risk of documenting a 'Pass' without technical signals like DevTools?",
            answer: (
              <>
                A UI can look "Correct" while the system is failing silently underneath. Without DevTools or Data Persistence proof, you might miss a <strong>Zombie State</strong>—where the UI shows a success toast, but the Network panel shows a 500 error or the Database remains empty. Including these technical signals ensures your "Pass" is a validation of the entire system, not just the pixels.
              </>
            )
          }
        ]}
      />
    </>
  );
}

export default memo(CCVisualEvidenceIntro);