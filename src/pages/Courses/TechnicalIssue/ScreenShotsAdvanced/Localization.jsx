import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

function Localization() {
  return (
    <>
      <hr />

      {/* Intro (h1, course-color default, image mandatory) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/L-Scenarios.png`}
        imageAlt="Common localization and internationalization issues"
        heading="Localization and Internationalization Screenshots"
        headingLevel="h1"
        id="l10n-i18n"
      >
        <section aria-labelledby="l10n-i18n">
          <p>
            Multilingual applications must work across different{" "}
            <strong>languages</strong>, <strong>locales</strong>, and{" "}
            <strong>formats</strong>. <strong>Localization (L10n)</strong>{" "}
            adapts content and UI for a specific locale, while{" "}
            <strong>Internationalization (I18n)</strong> ensures the product can
            support multiple scripts and cultural conventions. Clear, contextual
            screenshots help teams reproduce, diagnose, and fix problems
            quickly.
          </p>

          <h3 id="l10n-why">
            Why it matters for Localization and Internationalization screenshots
          </h3>
          <ul>
            <li>
              <strong>Reproducibility:</strong> Side-by-side with the source
              language reveals overflow/misalignment and clarifies expected
              text.
            </li>
            <li>
              <strong>Correctness:</strong> Locale-aware formats (currency,
              dates, separators) prevent financial and operational errors.
            </li>
            <li>
              <strong>Accessibility & trust:</strong> Accurate translation and
              mirrored RTL layouts reduce cognitive load and confusion.
            </li>
            <li>
              <strong>Speed to fix:</strong> Including locale tags, keys/IDs,
              and environment details routes issues to the right owners fast.
            </li>
          </ul>

          <h3 id="l10n-watch-for">
            What to watch for in Localization and Internationalization
            screenshots
          </h3>
          <ul>
            <li>
              <strong>Text alignment & overflow:</strong> Long words/phrases
              pushing elements out of alignment.
            </li>
            <li>
              <strong>Truncation / wrapping:</strong> Labels or buttons clipped
              by fixed widths.
            </li>
            <li>
              <strong>Translation inaccuracies:</strong> Wrong meaning, tone, or
              domain terminology.
            </li>
            <li>
              <strong>Missing translations:</strong> Fallback language appears
              in localized UI.
            </li>
            <li>
              <strong>Locale formats:</strong> Wrong currency, separators,
              date/time formats.
            </li>
            <li>
              <strong>RTL support:</strong> Unmirrored layout, mixed LTR/RTL,
              unflipped chevrons/icons.
            </li>
            <li>
              <strong>Input/validation:</strong> Locale-specific names,
              addresses, phone numbers rejected.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (h2, best-practices) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/L-KeyScenarios.png`}
        imageAlt="Key localization scenarios"
        heading="Best Practices for Localization and Internationalization screenshots"
        headingLevel="h2"
        id="l10n-best-practices"
        colorClass="best-practices"
      >
        <section aria-labelledby="l10n-best-practices">
          <ul>
            <li>
              <strong>State the exact locale:</strong> <code>fr-FR</code>,{" "}
              <code>es-MX</code>, <code>ar-SA</code> in the ticket title,
              filename, and (if possible) a visible overlay.
            </li>
            <li>
              <strong>Show comparisons:</strong> Side-by-side/grid of source vs
              target locale.
            </li>
            <li>
              <strong>Include full UI context:</strong> Don’t crop just the
              text; keep surrounding elements.
            </li>
            <li>
              <strong>Exercise edge cases:</strong> Long strings, plurals,
              hyphenation, RTL toggles.
            </li>
            <li>
              <strong>Annotate minimally:</strong> Red boxes for the problem,
              blue for the reference; short labels only.
            </li>
            <li>
              <strong>Reference translation keys:</strong> e.g.,{" "}
              <code>checkout.button.label</code>.
            </li>
            <li>
              <strong>Note environment:</strong> App version, browser/device,
              OS, feature flags, language settings.
            </li>
          </ul>

          <Callout type="tip" title="Searchability" compact>
            Paste the <strong>exact string</strong> (verbatim) and include the{" "}
            <strong>locale tag</strong> in the title and filename to make the
            issue discoverable.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples (h3, examples) — mini case studies */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/L-Examples.png`}
        imageAlt="Localization sample examples"
        heading="Examples for Localization and Internationalization screenshots"
        headingLevel="h3"
        id="l10n-examples"
        colorClass="examples"
      >
        <section aria-labelledby="l10n-examples">
          <article>
            <h4>1) Truncated button — French checkout</h4>
            <p>
              <strong>What happened:</strong> <code>fr-FR</code> button shows{" "}
              <code>Checko…</code> instead of <code>Payer</code>.{" "}
              <strong>What was captured:</strong> Side-by-side English
              “Checkout” vs French “Payer” with a red box on truncation.{" "}
              <strong>Outcome:</strong> Fixed-width button and insufficient
              padding; switched to content-fit with min-width.
            </p>
          </article>

          <article>
            <h4>2) Incorrect date format — German orders</h4>
            <p>
              <strong>What happened:</strong> <code>de-DE</code> displayed{" "}
              <code>MM/DD/YYYY</code> instead of <code>DD.MM.YYYY</code>.{" "}
              <strong>What was captured:</strong> UI with incorrect date and a
              blue box showing the correct reference. <strong>Outcome:</strong>{" "}
              Replaced hard-coded format with locale-aware formatter
              (Intl.DateTimeFormat).
            </p>
          </article>

          <article>
            <h4>3) RTL layout break — Arabic nav</h4>
            <p>
              <strong>What happened:</strong> <code>ar-SA</code> navbar stayed
              left-aligned; chevrons pointed the wrong way.{" "}
              <strong>What was captured:</strong> Full Arabic page with red
              boxes on misaligned elements and expected direction arrows.{" "}
              <strong>Outcome:</strong> Set root <code>dir="rtl"</code> and
              applied RTL-aware CSS/token mirroring.
            </p>
          </article>

          <article>
            <h4>4) Currency symbol & placement — Japanese pricing</h4>
            <p>
              <strong>What happened:</strong> Shown as <code>$100 JPY</code>{" "}
              instead of <code>¥100</code>. <strong>What was captured:</strong>{" "}
              Component with blue box on correct rendering and red box on
              incorrect. <strong>Outcome:</strong> Implemented locale-aware
              currency APIs and formatting.
            </p>
          </article>

          <article>
            <h4>5) Missing translation — Spanish settings</h4>
            <p>
              <strong>What happened:</strong> One menu item remained in English
              for <code>es-MX</code>. <strong>What was captured:</strong> Menu
              with red box on untranslated string and the key{" "}
              <code>nav.settings</code>. <strong>Outcome:</strong> Added missing
              resource entry; resolved fallback to source language.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Drawbacks (h4, drawback) — topic-unique pitfalls */}
      <CourseContent
        heading="Drawbacks for Localization and Internationalization screenshots"
        headingLevel="h4"
        id="l10n-drawbacks"
        colorClass="drawback"
      >
        <section aria-labelledby="l10n-drawbacks">
          <ul>
            <li>
              <strong>Tight crops:</strong> Missing context hides the container,
              causing misdiagnosed spacing/alignment.
            </li>
            <li>
              <strong>No baseline:</strong> Only showing the broken locale
              forces guesswork—include a reference (usually English).
            </li>
            <li>
              <strong>Missing markers:</strong> No locale tag or environment
              details slows triage.
            </li>
            <li>
              <strong>Speculation without evidence:</strong> Claims about fixed
              widths or missing keys without pointing to UI/keys/formats.
            </li>
            <li>
              <strong>Over-annotation:</strong> Heavy markups overwhelm the UI
              and hide the defect.
            </li>
          </ul>

          <Callout type="warning" title="RTL gotcha" compact>
            Ensure the root/container sets <code>dir="rtl"</code>, and confirm
            that chevrons/icons are mirrored correctly.
          </Callout>
        </section>
      </CourseContent>

      {/* Checklist (h4, check-list) */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-Local.png`}
        imageAlt="Localization issue with overflowing text"
        heading="Checklist for Localization and Internationalization screenshots"
        headingLevel="h4"
        id="l10n-checklist"
        colorClass="check-list"
      >
        <section aria-labelledby="l10n-checklist">
          <ul>
            <li>
              Include the <strong>locale tag</strong> (e.g., <code>fr-FR</code>)
              and <strong>environment</strong> (app/browser/OS, feature flags).
            </li>
            <li>
              Show <strong>full UI context</strong> and, when useful, a{" "}
              <strong>side-by-side</strong> with the source language.
            </li>
            <li>
              Use <strong>red</strong> for the problem and <strong>blue</strong>{" "}
              for the reference.
            </li>
            <li>
              Add <strong>translation keys/IDs</strong> and paste the{" "}
              <strong>exact string</strong> verbatim into the ticket.
            </li>
          </ul>

          <Callout type="info" title="Evidence pairing" compact>
            If timing matters (e.g., a toast), attach a short screen recording{" "}
            <strong>plus</strong> a still image for quick scanning.
          </Callout>
        </section>
      </CourseContent>

      {/* QAContent — heading is topic only; component auto-prefixes */}
      <PrsnUttar
        heading="Localization and Internationalization Screenshots"
        id="l10n-qacontent"
        qaPairs={[
          {
            question: "What locale and environment details should I include?",
            answer:
              "Locale tag (e.g., fr-FR), app version, browser/device, OS, feature flags, and language settings.",
          },
          {
            question: "How should I write steps to reproduce?",
            answer:
              "Start from language selection and move to the exact interaction that reveals the issue. Keep steps concise and deterministic.",
          },
          {
            question: "How do I capture expected vs actual?",
            answer:
              "Show the source language next to the localized UI. Annotate the exact region and cite the correct format or translation.",
          },
          {
            question: "What evidence helps engineering the most?",
            answer:
              "A side-by-side with keys/IDs, exact strings pasted verbatim, full-context screenshot(s), and a short video for timing/animation.",
          },
          {
            question: "How do I trace issues across the string pipeline?",
            answer:
              "Include translation keys, resource file paths, and any relevant network responses showing the selected locale and payload.",
          },
        ]}
      />
    </>
  );
}

export default memo(Localization);
