import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function Localization() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="l10n-i18n-heading"
        heading="Localization and Internationalization Visual Evidence"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/L-Scenarios.png"
        imageAlt="Common localization and internationalization visual issues"
        heading="Visual Verification Across Global Locales"
        headingLevel="h3"
        id="l10n-i18n"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <p>
          Multilingual systems must execute reliably across disparate{" "}
          <strong>languages</strong>, <strong>locales</strong>, and{" "}
          <strong>regional conventions</strong>. While{" "}
          <strong>Internationalization (I18n)</strong> ensures the underlying
          architecture accommodates multiple scripts, character encodings, and
          bidirectional layout engines, <strong>Localization (L10n)</strong>{" "}
          adapts content, typography, and functional assets to specific target
          locales.
        </p>

        <p>
          Textual descriptions alone fail to capture the spatial and typographic
          reality of globalized software. Unaltered screenshots provide the
          definitive empirical record of runtime rendering, exposing container
          overflows, broken text wrapping, and directional flipping breakdowns
          directly at the layout boundary.
        </p>

        <Callout type="warning">
          <strong>The Expansion and Mirroring Trap:</strong> Translating English
          source strings into languages such as German or French frequently
          induces a <strong>30% to 50% character expansion</strong>, truncating
          labels and breaking container bounds. Right-to-Left (RTL) scripts such
          as Arabic or Hebrew mandate bidirectional mirroring across the entire
          DOM hierarchy—including navigation flows, icon vectors, and data
          grids—rather than mere text alignment.
        </Callout>
      </CourseContent>

      {/* 3. Core Operational Value */}
      <CourseContent
        id="l10n-why"
        colorClass="lite-blue"
        heading="Operational Value of Locale-Specific Visual Evidence"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Deterministic Reproducibility:</strong> Side-by-side visual
            comparisons against the base language establish undeniable proof of
            layout overflow, text collision, and missing translation keys.
          </li>
          <li>
            <strong>Data and Format Integrity:</strong> Capturing locale-aware
            structures—such as currency placement, decimal separators, and date
            tokens—prevents critical financial calculation and reporting errors.
          </li>
          <li>
            <strong>Layout and Spatial Directionality:</strong> Visual assets
            confirm proper root-level bidirectional mirroring (<code>dir="rtl"</code>),
            preventing inverted iconography and misaligned navigational trees.
          </li>
          <li>
            <strong>Targeted Defect Routing:</strong> Pairing visual evidence
            with explicit locale tags, resource keys, and backend payloads
            routes defects directly to translation registries or CSS layout
            owners without intermediate triage friction.
          </li>
        </ul>
      </CourseContent>

      {/* 4. Strategic Verification Domains */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/L-KeyScenarios.png"
        imageAlt="Key localization and internationalization failure points"
        heading="Primary Failure Modes in Globalized Interfaces"
        headingLevel="h3"
        id="l10n-watch-for"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Container Truncation and Text Collision:</strong> Expanded
            strings exceeding fixed CSS container dimensions, resulting in
            clipped glyphs or forced mid-word wrapping.
          </li>
          <li>
            <strong>Fallback Leakage and Orphan Keys:</strong> Unrendered
            translation identifiers (e.g., <code>checkout.button.submit</code>)
            or base-locale fallbacks persisting within localized interfaces.
          </li>
          <li>
            <strong>Bidirectional Flow Failures:</strong> Inverted chevrons,
            unmirrored progress bars, or mixed LTR and RTL text runs inside
            dynamic input controls.
          </li>
          <li>
            <strong>Typographic Glyph Distortion:</strong> Missing font fallback
            definitions causing unrendered Unicode glyphs or empty rectangle
            substitution markers ("tofu").
          </li>
          <li>
            <strong>Locale-Specific Input Validation:</strong> Forms rejecting
            valid multi-byte character sets, non-Western naming patterns, or
            regional address structures.
          </li>
        </ul>
      </CourseContent>

      {/* 5. Best Practices & Traceability Standards */}
      <CourseContent
        heading="Best Practices for Capturing Localization Evidence"
        headingLevel="h3"
        id="l10n-best-practices"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Embed Canonical Locale Identifiers:</strong> Include the
            exact BCP-47 locale tag (e.g., <code>de-DE</code>, <code>ar-SA</code>,{" "}
            <code>ja-JP</code>) in the asset title, filename, and inline report
            body.
          </li>
          <li>
            <strong>Capture Base-to-Target Composites:</strong> Present the base
            locale side by side with the target locale using identical viewport
            dimensions and display scaling.
          </li>
          <li>
            <strong>Preserve Full Structural Context:</strong> Avoid cropping
            directly to the target string; retain surrounding section headers,
            DOM parent containers, and active route markers.
          </li>
          <li>
            <strong>Map Underlying Resource Keys:</strong> Cite the specific
            translation token (e.g., <code>account.settings.header</code>) alongside
            the visual capture to isolate UI layout defects from resource
            dictionary omissions.
          </li>
          <li>
            <strong>Standardize Bounding Annotations:</strong> Apply focused
            rectangular bounding boxes (<span style={{ color: "red" }}>Red</span>{" "}
            for defective rendering or truncation; <span style={{ color: "blue" }}>Blue</span>{" "}
            for environmental baseline references).
          </li>
        </ul>

        <Callout type="tip">
          Always paste the verbatim target text string into the report body
          alongside the screenshot. Image assets preserve layout reality, while
          selectable text ensures instant searchability and automated duplicate
          detection across tracking backlogs.
        </Callout>
      </CourseContent>

      {/* 6. Concrete Empirical Case Studies */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/L-Examples.png"
        imageAlt="Empirical examples of localization defects"
        heading="Empirical Examples and Remediation Paths"
        headingLevel="h3"
        id="l10n-examples"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Action Button Truncation (French Locale):</strong>
            <br />
            <em>Defect:</em> The checkout action button in <code>fr-FR</code>{" "}
            renders as <code>Payer le...</code> due to a fixed button width of{" "}
            <code>120px</code>.
            <br />
            <em>Evidence:</em> Side-by-side composite contrasting the English
            CTA against the truncated French button with the boundary container
            highlighted in red.
            <br />
            <em>Remediation:</em> Replaced fixed widths with intrinsic sizing (
            <code>min-width: max-content</code>) and flexible CSS grid layouts.
          </li>
          <li>
            <strong>Currency Token Misplacement (Japanese Locale):</strong>
            <br />
            <em>Defect:</em> Pricing components in <code>ja-JP</code> display as{" "}
            <code>$10,000 JPY</code> instead of <code>¥10,000</code>.
            <br />
            <em>Evidence:</em> Frame capturing the checkout summary card with
            the malformed currency string bounded in red.
            <br />
            <em>Remediation:</em> Migrated hard-coded template interpolation to
            the native <code>Intl.NumberFormat</code> API.
          </li>
          <li>
            <strong>Unmirrored RTL Navigation (Arabic Locale):</strong>
            <br />
            <em>Defect:</em> Under <code>ar-SA</code>, the primary navigation
            drawer remains anchored to the left viewport boundary, and back-arrow
            icons fail to flip horizontally.
            <br />
            <em>Evidence:</em> Full-window capture demonstrating the unmirrored
            DOM layout and navigation drawer alignment.
            <br />
            <em>Remediation:</em> Bound the root HTML element dynamically to{" "}
            <code>dir="rtl"</code> and refactored stylesheets to CSS Logical
            Properties (<code>margin-inline-start</code>,{" "}
            <code>inset-inline</code>).
          </li>
          <li>
            <strong>Resource String Omission (Spanish Locale):</strong>
            <br />
            <em>Defect:</em> The security settings card in <code>es-MX</code>{" "}
            renders the English fallback string for two-factor authentication.
            <br />
            <em>Evidence:</em> UI capture highlighting the untranslated string
            paired with the corresponding dictionary key <code>auth.mfa.label</code>.
            <br />
            <em>Remediation:</em> Populated the missing dictionary entry in the
            regional translation catalog.
          </li>
        </ul>
      </CourseContent>

      {/* 7. Anti-Patterns & Risk Controls */}
      <CourseContent
        heading="Visual Anti-Patterns in Localization Evidence"
        headingLevel="h3"
        id="l10n-drawbacks"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Isolated Text Crops:</strong> Cropping away parent containers
            conceals whether truncation stems from font sizing, parent padding,
            or container flex boundaries.
          </li>
          <li>
            <strong>Single-Locale Isolation:</strong> Logging a localized failure
            without providing the base-language baseline forces triage teams to
            guess the intended component layout.
          </li>
          <li>
            <strong>Missing BCP-47 Identifiers:</strong> Capturing a localized
            screen without documenting the exact language and region variant (e.g.,{" "}
            <code>zh-CN</code> vs. <code>zh-TW</code>) prevents accurate
            reproduction.
          </li>
          <li>
            <strong>Specular Diagnosis:</strong> Asserting translation key
            omissions without verifying network payloads or translation resource
            catalogs.
          </li>
          <li>
            <strong>Over-Annotation:</strong> Covering surrounding typographic
            elements with excessive freehand markup, obscuring visual hierarchy
            and baseline font alignment.
          </li>
        </ul>

        <Callout type="warning">
          <strong>Bidirectional Verification Rule:</strong> When verifying RTL
          locales, confirm that directional SVG icons (such as breadcrumb chevrons,
          back buttons, and tree indicators) mirror correctly, while non-directional
          icons (such as document brands, clocks, and search magnifying glasses)
          remain unmirrored.
        </Callout>
      </CourseContent>

      {/* 8. Structural Comparison Matrix */}
      <HeroTable
        heading="Localization Visual Standards vs. Common Anti-Patterns"
        headingLevel="h3"
        id="table-l10n-matrix"
        colorClass="lite-blue"
        headers={["Anti-Pattern ❌", "Professional Standard ✅", "Operational Impact"]}
        accessors={["antiPattern", "standard", "impact"]}
        rows={[
          {
            antiPattern: "Cropping tightly to a clipped word or button",
            standard: "Full-window capture preserving parent flexbox/grid containers and section headers",
            impact: "Distinguishes CSS layout constraints from font-rendering defects",
          },
          {
            antiPattern: "Omitting the base-language reference view",
            standard: "Side-by-side composite pairing the source locale (e.g., en-US) with the target locale",
            impact: "Establishes baseline visual layout without requiring fluency in the target script",
          },
          {
            antiPattern: "Logging generic descriptions without locale metadata",
            standard: "Structured canonical naming: App_Module_Scenario_StepIndex_Locale.ext",
            impact: "Ensures evidence remains traceable and searchable across CI assets and repositories",
          },
          {
            antiPattern: "Visual screenshot attached with no selectable text",
            standard: "Screenshot paired with verbatim text strings and resource keys in the report body",
            impact: "Accelerates translation dictionary lookups and duplicate triage detection",
          },
          {
            antiPattern: "Ignoring bidirectional icon flipping in RTL viewports",
            standard: "Capturing mirrored layout trees with explicit callouts on directional vs. non-directional icons",
            impact: "Prevents confusing navigation inversions for global user bases",
          },
        ]}
      />

      {/* 9. Execution Verification Checklist */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/SS-Local.png"
        imageAlt="Checklist verification for localized interface captures"
        heading="Localization Evidence Verification Checklist"
        headingLevel="h3"
        id="l10n-checklist"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            Include explicit <strong>BCP-47 locale tags</strong> (e.g.,{" "}
            <code>fr-CA</code>, <code>de-DE</code>) and runtime environmental
            telemetry (browser engine, OS version, active build flags).
          </li>
          <li>
            Capture the <strong>full application viewport</strong>, retaining
            the browser address bar and breadcrumb navigation landmarks.
          </li>
          <li>
            Construct a <strong>side-by-side composite</strong> against the base
            reference language to substantiate spatial layout shifts.
          </li>
          <li>
            Apply standardized <strong>color grammar</strong> (<span style={{ color: "red" }}>Red</span>{" "}
            bounding boxes for rendering defects; <span style={{ color: "blue" }}>Blue</span>{" "}
            for reference baselines).
          </li>
          <li>
            Map the observed defect to its underlying{" "}
            <strong>translation resource key</strong> and paste the rendered
            string verbatim into the execution record.
          </li>
        </ul>

        <Callout type="info">
          For transient localized artifacts—such as auto-dismissing notifications,
          tooltips, or dynamic layout reflows—pair high-resolution static
          captures with an uncompressed, short screen recording to preserve DOM
          interaction timing.
        </Callout>
      </CourseContent>

      {/* 10. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="l10n-qacontent"
        heading="Localization and Internationalization Visual Evidence"
        headingLevel="h3"
        qaPairs={[
          {
            question:
              "Why must visual evidence accompany text strings when documenting localization defects?",
            answer:
              "Text strings fail to convey spatial layout breakdowns, font-rendering artifacts, mid-word hyphenations, and parent container clipping. Screenshots capture the exact DOM rendering state produced by the browser engine.",
          },
          {
            question:
              "How does a tester verify an interface in a language they cannot read?",
            answer:
              "Through structural pattern verification. By placing the target locale alongside the approved source baseline, testers identify container misalignments, unmirrored navigation trees, missing UI components, and unrendered glyphs without requiring linguistic fluency.",
          },
          {
            question:
              "What distinguishes an Internationalization (I18n) failure from a Localization (L10n) failure?",
            answer:
              "I18n failures stem from architectural and layout limitations—such as fixed-width CSS containers, lack of Unicode UTF-8 support, or broken bidirectional layout engines. L10n failures represent translation errors, missing resource dictionary keys, or incorrect regional date/currency formatting.",
          },
          {
            question:
              "Why is capturing the browser address bar essential in localization captures?",
            answer:
              "The URL establishes the active route, tenant identifiers, locale query parameters (e.g., ?lang=fr-FR), and environment tier, proving the exact conditions under which the layout broke.",
          },
          {
            question:
              "How should Right-to-Left (RTL) visual evidence be framed?",
            answer:
              "Capture the full window canvas to verify root-level mirroring (dir='rtl'). Directional indicators—such as back arrows, progress tracks, and drawer handles—must flip, whereas non-directional brand marks and universal symbols must retain standard orientation.",
          },
          {
            question:
              "What naming convention ensures localization evidence remains traceable?",
            answer:
              "Follow canonical naming: App_Module_Scenario_StepIndex_Locale.ext (for instance: Retail_Checkout_PaymentButton_Truncated_Step3_de-DE.png).",
          },
          {
            question:
              "How should translation key omissions be corroborated visually?",
            answer:
              "Pair the UI capture showing the missing or fallback string with an adjacent DevTools Network payload or DOM attribute inspection revealing the missing dictionary key (e.g., data-i18n-key='common.save').",
          },
        ]}
      />
    </>
  );
}

export default memo(Localization);