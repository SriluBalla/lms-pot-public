import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

/**
 * CCVisualEvidenceCheatSheet.jsx
 * The definitive high-fidelity reference for Check Case Visual Evidence.
 * Designed to elevate the tester to a Product Owner in Test (POT) mindset.
 */
function CCVisualEvidenceCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-visual-evidence"
        label="🖨 Print Visual Evidence Cheat Sheet"
      />

      <article
        className="pcs-content"
        id="cheat-visual-evidence"
        aria-labelledby="visual-evidence-cheat-sheet"
      >
        <CourseContent
          colorClass="head-color"
          heading="🧭 Visual Evidence in Check Cases — Cheat Sheet"
          headingLevel="h1"
          id="visual-evidence-cheat-sheet"
        >
          <p>
            Visual evidence in Check Cases is a <strong>Functional Blueprint</strong>. 
            Unlike reactive issue evidence, these visuals define the <strong>"Golden State"</strong> 
            of the application, ensuring zero ambiguity for stakeholders and acting as the primary 
            technical resource for automation engineers.
          </p>
        </CourseContent>

        <section aria-labelledby="visual-categories">
          
          <HeroTable
            heading="1️⃣ Verification Layers: Choosing the Right Lens"
            id="visual-categories"
            colorClass="lite-blue-r"
            headers={["Layer Type", "Strategic Purpose", "The POT Standard Elements"]}
            accessors={["col1", "col2", "col3"]}
            rows={[
              {
                col1: "Page/UI Only",
                col2: "Defines visual/layout standards and responsive breakpoints.",
                col3: (
                  <ul>
                    <li>Component alignment & color tokens</li>
                    <li>Responsive views (Mobile to Desktop)</li>
                    <li>Accessibility & non-color cues</li>
                  </ul>
                ),
              },
              {
                col1: "DevTools",
                col2: "Turns invisible front-end health into actionable evidence.",
                col3: (
                  <ul>
                    <li>Console (Clean state/No errors)</li>
                    <li>Network (200 OK & Response Payloads)</li>
                    <li>CSS specificity & computed rules</li>
                  </ul>
                ),
              },
              {
                col1: "Multi-App / System",
                col2: "Validates parity and handshakes across different systems.",
                col3: (
                  <ul>
                    <li>Admin Portal vs. End-User UI</li>
                    <li>Browser engine rendering (Safari vs Chrome)</li>
                    <li>Cross-device sync logic</li>
                  </ul>
                ),
              },
              {
                col1: "Data Persistence",
                col2: "The definitive proof that UI actions reached the system-of-record.",
                col3: (
                  <ul>
                    <li>SQL query result rows</li>
                    <li>API JSON request/response bodies</li>
                    <li>Audit logs & permission updates</li>
                  </ul>
                ),
              },
            ]}
          />
        </section>

        <section aria-labelledby="visual-legend">
          
          <HeroColumn
            heading="2️⃣ Mandatory Highlighting Legend"
            colorClass="lite-blue"
            notes="Consistency drives technical velocity. Use these colors to separate the 'How' from the 'Truth'."
            columns={[
              {
                title: "The 'How' (Instructional)",
                colorClass: "blue-c",
                content: (
                  <ul>
                    <li><strong>Blue Boxes/Arrows:</strong> Points to the exact element to click or interact with.</li>
                    <li><strong>Step Numbers:</strong> Maps the visual directly to the numbered Check Case step.</li>
                    <li><strong>Navigation Anchors:</strong> Breadcrumbs or URLs to orient the tester.</li>
                  </ul>
                ),
              },
              {
                title: "The 'Truth' (Verification)",
                colorClass: "green-c",
                content: (
                  <ul>
                    <li><strong>Green Boxes:</strong> Highlights the area that MUST be verified to pass the test.</li>
                    <li><strong>Short Labels:</strong> 2–5 word context placed outside the UI to prevent clutter.</li>
                    <li><strong>Golden State:</strong> Proof of the approved, high-fidelity UI.</li>
                  </ul>
                ),
              },
            ]}
          />
        </section>

        <section aria-labelledby="naming-pattern">
          <HeroTable
            heading="3️⃣ The Functional Address: Naming Standards"
            id="naming-pattern"
            colorClass="lite-blue-r"
            headers={["Standard Pattern", "Strategic Value", "The POT Gold Standard"]}
            accessors={["col1", "col2", "col3"]}
            rows={[
              {
                col1: <code>App_Module_TestID_Step#_Desc_Locale</code>,
                col2: "Enables a 'Visual API' for automation engineers and auditors.",
                col3: <code>Retail_Cart_TC105_Step02_VerifyTax_FR-CA.png</code>,
              },
            ]}
          />
        </section>

        <CourseContent
          colorClass="course-color"
          heading="📋 Final Readiness Audit Checklist"
          headingLevel="h3"
          id="visual-final-checklist"
        >
          <section aria-labelledby="visual-final-checklist">
            <p>Before finalizing, ensure your evidence functions as a standalone knowledge asset:</p>
            <ul>
              <li>
                ✅ <strong>Highlighting:</strong> Blue for movement; Green for Truth. No Red (reserved for bugs).
              </li>
              <li>
                ✅ <strong>Identity:</strong> Are Entity IDs (Order IDs, User IDs) visible for log correlation?
              </li>
              <li>
                ✅ <strong>Environment:</strong> Are URL bars, environment labels, and timestamps visible?
              </li>
              <li>
                ✅ <strong>Redaction:</strong> Have PII and tokens been surgically redacted while keeping UI markers?
              </li>
              <li>
                ✅ <strong>Stability:</strong> Is the zoom level and theme (Light/Dark) consistent across the flow?
              </li>
            </ul>
          </section>
        </CourseContent>

        <Callout type="tip" title="⚡ POT Golden Rule" compact>
          A Check Case is a <strong>Functional Blueprint</strong>. If a person with zero product knowledge 
          can execute the test and verify the truth using ONLY your visuals, it is POT Ready.
        </Callout>

        <PrsnUttar
          heading="Expert Insights: Visual Evidence FAQ"
          id="qa-visual-standards"
          qaPairs={[
            {
              question: "Why is numbering every screenshot mandatory?",
              answer:
                "Numbering maps the visual directly to the 'Atomic Actions' in your script. It prevents narrative drift and ensures auditors can follow the logical progression of the test."
            },
            {
              question: "What is a 'Zombie Pass' and how do we prevent it?",
              answer:
                "A 'Zombie Pass' occurs when the UI looks correct but the backend failed. Including 'DevTools' or 'Data Persistence' evidence ensures the system is healthy under the surface, not just in the pixels."
            },
            {
              question: "How do Visual Wikis reduce 'False Failures'?",
              answer:
                "By defining the 'Golden State' for L10n (e.g., German text expansion), the Wiki helps testers distinguish between a known layout limitation and a new regression."
            },
            {
              question: "How does this structure support Automation Engineering?",
              answer:
                "It separates 'Navigation' (how to get there) from 'Truth' (what to assert), mirroring modern Page Object Model (POM) frameworks."
            }
          ]}
        />
      </article>
    </>
  );
}

export default memo(CCVisualEvidenceCheatSheet);