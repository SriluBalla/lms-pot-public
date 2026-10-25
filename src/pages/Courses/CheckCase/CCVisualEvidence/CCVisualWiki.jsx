import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

/**
 * CCVisualWiki.jsx
 * Comprehensive guide on maintaining Visual Wikis for Internationalization (I18n) and Localization (L10n).
 * Covers text expansion dynamics, bidirectional layout mirroring (RTL), and typographic rendering baselines.
 */
function CCVisualWiki() {
  const wikiColumns = [
    {
      title: "Character Limits & String Expansion",
      colorClass: "lite-blue",
      content: (
        <ul>
          <li>
            <strong>Text Truncation &amp; Ellipsis Drops:</strong> Detecting where German or French expansion pushes text past fixed container boundaries into ellipsis clipping (<code>...</code>).
          </li>
          <li>
            <strong>Layout Reflow &amp; Container Collision:</strong> Identifying multi-line wrapping that displaces sticky footers, drops action buttons below the fold, or overlaps adjacent fields.
          </li>
          <li>
            <strong>Font Glyphs &amp; Fallbacks:</strong> Validating that complex scripts (such as Hindi or Japanese) render cleanly without empty rectangular replacement glyphs (&quot;tofu&quot; characters).
          </li>
        </ul>
      ),
    },
    {
      title: "Bidirectional Mirroring & Cultural Semantics",
      colorClass: "green-c",
      content: (
        <ul>
          <li>
            <strong>Layout Inversion (RTL):</strong> Ensuring logos, sidebar menus, navigation chevrons, and input icons mirror cleanly for Arabic and Hebrew locales.
          </li>
          <li>
            <strong>Iconographic Reversal:</strong> Confirming directional icons flip (e.g., back arrows) while non-directional icons (e.g., search magnifying glass, document icons) preserve orientation.
          </li>
          <li>
            <strong>Action Target Anchors:</strong> Providing annotated screenshots mapping functional buttons (e.g., <strong>Save</strong> vs. <strong>Cancel</strong>) in unfamiliar scripts for non-fluent executors.
          </li>
        </ul>
      ),
    },
  ];

  const localeMatrixHeaders = [
    "Locale & Script Group",
    "Failure Mode Risk",
    "Concrete Failure Example",
    "POT Visual Blueprint Anchor",
  ];
  const localeMatrixAccessors = ["group", "risk", "example", "anchor"];
  const localeMatrixRows = [
    {
      group: <strong>High Expansion (e.g., German, French)</strong>,
      risk: "Horizontal string growth exceeding button and header bounds.",
      example:
        "English string 'Save' expands to 'Speichern'; 'Submit Payment' expands to 'Zahlungspflichtig bestellen' (40%+ character expansion), collapsing flexbox containers.",
      anchor:
        "Capture button containers at minimum component width; annotate permissible wrap vs. forbidden ellipsis clipping.",
    },
    {
      group: <strong>Bidirectional / RTL (e.g., Arabic, Hebrew)</strong>,
      risk: "Partial DOM mirroring where CSS flex-direction or margins fail to invert.",
      example:
        "Breadcrumbs flow Left-to-Right while text reads Right-to-Left; form input icons remain on the right edge, overlapping typed localized inputs.",
      anchor:
        "Full-page layout snapshot capturing mirrored sidebar on right, input field text alignment, and flipped progress indicators.",
    },
    {
      group: <strong>Complex Scripts (e.g., Japanese, Chinese, Hindi)</strong>,
      risk: "Font rendering failures, line-height clipping, and missing glyphs.",
      example:
        "Devanagari conjuncts or CJK kanji clip top/bottom accents due to tight CSS line-height values; missing web fonts trigger unreadable 'tofu' boxes.",
      anchor:
        "Annotated high-DPI snippet confirming baseline text clearance, diacritic marks, and active computed system font stack.",
    },
    {
      group: <strong>Locale Formatting (e.g., Numeric, Currency, Date)</strong>,
      risk: "Client-side formatting engines using incorrect delimiters or symbols.",
      example:
        "EUR pricing rendered as $1.250,50 instead of 1.250,50 €; timestamps misinterpreting DD/MM/YYYY as MM/DD/YYYY.",
      anchor:
        "Split view highlighting numerical summary cards with green bounding boxes around decimal separators and currency token placement.",
    },
  ];

  const qaPairs = [
    {
      question:
        "How can a practitioner verify layout integrity in a language they cannot read?",
      answer:
        "Verification relies on pattern recognition rather than linguistic translation. The Visual Wiki serves as the approved blueprint. Practitioners compare the rendered layout against the Golden Image to identify structural abnormalities: broken flexbox lines, unexpected text clipping, improper alignment, or unmirrored directional icons.",
    },
    {
      question:
        "Why is maintaining a full 50-language visual archive considered an anti-pattern?",
      answer:
        "Archiving every supported locale creates unmanageable maintenance overhead. The POT architecture maintains representative canary locales: one standard LTR benchmark (English), one high-expansion benchmark (German), one complex script benchmark (Japanese/Hindi), and one bidirectional RTL benchmark (Arabic). These archetypes expose 95% of layout and font-rendering defects.",
    },
    {
      question:
        "How does a Visual Wiki distinguish intentional design compromises from genuine software bugs?",
      answer:
        "When product leadership and design approve a calculated compromise—such as allowing a smaller font size or allowing specific hyphenation in German—the decision is codified directly in the Visual Wiki. When an execution occurs, the practitioner verifies the running binary against that documented exception, preventing redundant bug logging.",
    },
    {
      question:
        "How should dynamic data (such as user names and live balances) be recorded in a Localization Wiki?",
      answer:
        "Dynamic content is captured using normalized seed data from the central Master Data Sheet. Visual annotations use green focus boxes around placeholder boundaries, noting the maximum permissible character threshold and formatting rules for currency symbols and date formats.",
    },
  ];

  return (
    <>
      <Heading
        heading="Localization & I18n Wikis: The Global Source of Truth"
        headingLevel="h2"
        id="cc-visual-wiki-header"
      />

      <CourseContent
        imageSrc="images/lms/checkcase/visual/CCWiki-L10n.png"
        imageAlt="Localization Wiki displaying language-specific layout and bidirectional UI variations"
        colorClass="lite-blue-r"
        id="visual-wiki-intro"
      >
        <p>
          In global applications, verification that passes in one locale provides
          zero guarantee of stability in another. Internationalization (
          <strong>I18n</strong>) and Localization (<strong>L10n</strong>)
          introduce complex presentation variables—character length expansion,
          bidirectional layout inversions, and font glyph rendering—that
          text-based specifications cannot convey.
        </p>

        <p>
          The Product Owner in Test maintains a centralized{" "}
          <strong>Visual Wiki</strong> to define the empirical Golden State for
          supported cultural and linguistic benchmarks. This repository enables
          any engineering team member to evaluate layout integrity across
          internationalized builds, regardless of whether they speak the local
          language.
        </p>

        <Callout type="warning">
          <strong>The Expansion and Mirroring Trap:</strong> English text expands
          by <strong>30% to 50%</strong> when translated into German or French,
          frequently breaking layout grids or overflowing action buttons.
          Conversely, Right-to-Left (RTL) languages such as Arabic require the
          entire spatial hierarchy—navigation drawers, breadcrumbs, icons, and
          action triggers—to invert symmetrically.
        </Callout>
      </CourseContent>

      <Columns
        heading="The Strategic Scope of the Visual Wiki"

        id="wiki-scope-columns"
        colorClass="lite-blue"
        columns={wikiColumns}
      />

      <Table
        heading="Global Verification Seams: Failure Modes & Visual Anchors"

        id="locale-failure-matrix"
        headers={localeMatrixHeaders}
        accessors={localeMatrixAccessors}
        rows={localeMatrixRows}
      />

      <CourseContent
        colorClass="lite-blue"
        heading="POT Wiki Governance Standards"
        id="wiki-best-practices"
      >
        <p>
          A Visual Wiki functions as a living architectural asset. To ensure
          traceability and eliminate documentation drift, the following
          governance standards apply:
        </p>

        <ul>
          <li>
            <strong>Canary Locales:</strong> Avoid capturing screenshots for
            dozens of dialects. Maintain high-resolution Golden State baselines
            for structural archetypes: <strong>LTR Standard</strong> (English),{" "}
            <strong>RTL Bidirectional</strong> (Arabic/Hebrew), and{" "}
            <strong>High Expansion</strong> (German/French).
          </li>
          <li>
            <strong>Synchronized Updates:</strong> Update the Visual Wiki
            immediately when design tokens, viewport breakpoints, or component
            layouts are modified in the running binary. The Wiki remains the
            sole source of truth for layout compliance.
          </li>
          <li>
            <strong>Functional Control Mapping:</strong> Pair unfamiliar
            language views with explicit action step coordinates. If a primary
            action sits top-right in an English LTR layout, it must render
            top-left in an RTL Arabic layout; the Visual Wiki documents this
            spatial parity explicitly.
          </li>
        </ul>

        <Callout type="tip">
          <strong>Preempting False Positives:</strong> If an executor flags a
          German checkout button for aggressive text wrapping, but the Visual
          Wiki documents that specific wrap as an approved layout constraint,
          the behavior is a <strong>known design limitation</strong>, not a
          regression. This practice eliminates triage churn across global
          engineering teams.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Localization & I18n Wiki"
        id="visual-wiki-qa"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(CCVisualWiki);