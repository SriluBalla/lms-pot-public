import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

/**
 * CCVisualWiki.jsx
 * Comprehensive guide on maintaining Visual Wikis for I18n and L10n.
 * Explains the "Aha!" moments of layout shifts, character expansion, and RTL mirroring.
 */
function CCVisualWiki() {
  return (
    <>
      <Heading
        heading="Localization & I18n Wikis: The Global Source of Truth"
        headingLevel="h1"
        id="cc-visual-wiki-header"
      />

      <CourseContent
        imageSrc={`images/lms/checkcase/visual/CCWiki-L10n.png`}
        imageAlt="Localization Wiki showing language-specific UI variations"
        heading="Why Text Alone Fails the Global User"
        id="visual-wiki-intro"
      >
        <section aria-labelledby="visual-wiki-intro">
          <p>
            For global applications, a "Pass" in one region does not guarantee a "Pass" in another. 
            Internationalization <strong>(I18n)</strong> and Localization <strong>(L10n)</strong> introduce 
            invisible variables—character expansion, font-rendering quirks, and cultural context—that 
            text-based descriptions cannot capture.
          </p>

          <p>
            As a <strong>Product Owner in Test (POT)</strong>, you maintain a <strong>Visual Wiki</strong> 
            to define the "Golden State" for every supported locale. This ensures that even if 
            a tester does not speak a specific language, they can visually verify if the UI has "broken" 
            under the weight of new content.
          </p>

          

          <Callout type="warning" title="The Expansion & Mirroring Trap" compact>
            A common "Aha!" moment: English text often expands by <strong>30–50%</strong> when translated into 
            German or French, causing buttons to break or labels to overlap. Meanwhile, Right-to-Left (RTL) 
            languages like Arabic require the <em>entire UI</em> to mirror—not just the text.
          </Callout>
        </section>
      </CourseContent>

      <HeroColumn
        heading="The Strategic Value of the Visual Wiki"
        colorClass="lite-blue"
        notes="A Wiki is not a archive; it is a live blueprint used to prevent 'false failures' and layout regressions."
        columns={[
          {
            title: "Verifying Character Limits & Expansion",
            colorClass: "blue-c",
            content: (
              <ul>
                <li><strong>Text Truncation:</strong> Identifying where long strings (e.g., German) get cut off with ellipses (...).</li>
                <li><strong>Layout Shifting:</strong> Spotting when expanded text pushes buttons off-screen or breaks container alignment.</li>
                <li><strong>Font Rendering:</strong> Checking that specific scripts (e.g., Chinese, Hindi) render correctly without 'tofu' (empty boxes).</li>
              </ul>
            ),
          },
          {
            title: "Verifying RTL & Cultural Logic",
            colorClass: "green-c",
            content: (
              <ul>
                <li><strong>Mirroring Logic:</strong> Ensuring the logo, back buttons, and navigation menus flip correctly for Arabic or Hebrew.</li>
                <li><strong>Cultural Imagery:</strong> Verifying that icons or images used in the Wiki are culturally appropriate for the target region.</li>
                <li><strong>Action Anchors:</strong> Using screenshots to map which button is 'Save' in a foreign script.</li>
              </ul>
            ),
          },
        ]}
      />

      

      <CourseContent id="wiki-best-practices" heading="POT Wiki Maintenance Standards" headingLevel="h2">
        <section aria-labelledby="wiki-best-practices">
          <p>
            A Visual Wiki is only as good as its last update. To maintain high-fidelity evidence, follow these 
            POT-level standards:
          </p>
          
          <ul>
            <li><strong>Representative Locales:</strong> You don't need a shot for all 50 languages. Maintain 'Golden State' shots for <strong>LTR (English)</strong>, <strong>RTL (Arabic)</strong>, and <strong>High-Expansion (German)</strong> to cover the most common layout risks.</li>
            <li><strong>Hard-Rule Updates:</strong> Update the Wiki immediately whenever a UI change is approved. Testers must treat the Wiki as the <em>only</em> source of truth for 'Correct Layout'.</li>
            <li><strong>Element Mapping:</strong> Use screenshots to map elements across versions. If a button is on the top-right in English, it should be top-left in Arabic; the Wiki makes this parity undeniable.</li>
          </ul>

          <Callout type="tip" title="The POT 'Aha!' Moment" compact>
            If a tester logs a bug saying "The text is too long for the button in German," and the Wiki shows that same truncation, it is a <strong>known limitation</strong>, not a bug. This saves hours of triage time.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Deep Dive: Localization Wiki FAQ"
        id="visual-wiki-qa"
        qaPairs={[
          {
            question: "Why should a tester check the Wiki if they don't understand the language?",
            answer:
              "The Wiki allows for 'Pattern Verification.' By comparing the live UI to the Golden Image, a tester can spot layout breaks, missing icons, or unmirrored components without needing to read a single word of the local script."
          },
          {
            question: "What is the biggest risk of not having a Visual Wiki for I18n?",
            answer:
              "The biggest risk is 'False Confidence.' You might assume the app works globally because it works in English, only to find that your French users cannot complete a checkout because a critical button is hidden behind a text block."
          },
          {
            question: "How do I handle dynamic content (like user names) in a Wiki?",
            answer:
              "Capture the 'Template State' using placeholders. Use Green Boxes to highlight where dynamic data is injected, and add notes about locale-specific formatting like currency symbols or date formats."
          },
          {
            question: "How does a Visual Wiki help with 'Zero-Bug' releases?",
            answer:
              "It separates intentional design compromises from true defects. If the product owner approved a slightly smaller font for German to avoid truncation, the Wiki records that decision so the engineering team doesn't waste time 'fixing' a design choice."
          }
        ]}
      />
    </>
  );
}

export default memo(CCVisualWiki);