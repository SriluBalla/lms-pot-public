import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function DesignReferences() {
  return (
    <>
      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/fileslogs/Design_Reference.png`}
        imagePosition="right"
        colorClass="lite-blue-r"
        imageAlt="Design mockups compared with actual implementation"
        heading="Design References: Aligns Actual vs Intended"
        headingLevel="h2"
        id="design-references"
      >
        <p>
          Sometimes the issue is not data or crashes—it's whether the product
          <strong> looks and behaves as intended</strong>. Attach{" "}
          <em>design references</em>
          (mockups, style guides, Figma links) to highlight gaps between actual
          and intended.
        </p>

        <h4>Attach Design References When…</h4>
        <ul>
          <li>Styling differs (size, color, radius, spacing).</li>
          <li>Workflows diverge from wireframes.</li>
          <li>Responsiveness breaks layouts.</li>
          <li>Accessibility/branding guidelines aren’t followed.</li>
        </ul>

        <IssueExample
          heading="Example Scenario 1 — Button Styling Mismatch"
          headingLevel="h4"
          labels={{ evidence: "Design Reference:", why: "Why It Matters:" }}
          symptom={<>“Submit” button appears grey with sharp corners.</>}
          evidence={<>Figma shows blue, rounded button with hover.</>}
          why={<>Violates brand and UX consistency.</>}
          attach={<>Side-by-side screenshot of production vs Figma.</>}
          issueTitle={
            <>“Submit button styling does not match design reference.”</>
          }
        />

        <IssueExample
          heading="Example Scenario 2 — Navigation Flow Off"
          headingLevel="h4"
          labels={{ evidence: "Design Reference:", why: "Why It Matters:" }}
          symptom={
            <>After login, user lands on “Settings” instead of “Dashboard.”</>
          }
          evidence={<>Wireframe specifies Dashboard as landing page.</>}
          impact={<>Breaks intended onboarding flow.</>}
          why={<>Design contract violation, not a usability preference.</>}
          attach={<>Wireframe link + screen recording of actual login flow.</>}
          issueTitle={
            <>“Post-login landing page misaligned with design spec.”</>
          }
        />

        <Callout
          type="tip"
          title="Best Practices for Design References"
          listItems={[
            "Include design version/date (Figma/Sketch/XD).",
            "Highlight the exact mismatch area (annotation).",
            "Pair with design system rules for clarity.",
            "For responsive issues, include multiple screen sizes.",
          ]}
        />

        <p>
          Design references are the product’s <strong>visual contract</strong>.
        </p>
      </CourseContent>

      <PrsnUttar
        heading="Attaching Files and Logs to Issues"
        id="qa-design-references"
        qaPairs={[
          {
            question: "Why are design references important evidence?",
            answer:
              "They prove whether the product aligns with the intended look, feel, and behavior. Without them, styling or flow issues can be dismissed as subjective opinions.",
          },
          {
            question: "What should I always include with design attachments?",
            answer:
              "The design version or date (Figma/Sketch/XD), a clear annotation of the mismatch, and the relevant design system rules or brand guidelines for context.",
          },
          {
            question: "How do design references help in prioritization?",
            answer:
              "They reveal whether an issue is cosmetic or violates core usability/branding standards. This helps product owners and designers assess severity correctly.",
          },
          {
            question:
              "What’s the risk of reporting design issues without references?",
            answer:
              "It can spark subjective debates or back-and-forth. Concrete references remove ambiguity and focus the discussion on facts.",
          },
          {
            question:
              "How should I handle responsive or accessibility mismatches?",
            answer:
              "Capture multiple screen sizes or use accessibility testing tools, then pair the evidence with the original design spec. This ensures issues aren’t overlooked across devices.",
          },
        ]}
      />
    </>
  );
}

export default memo(DesignReferences);
