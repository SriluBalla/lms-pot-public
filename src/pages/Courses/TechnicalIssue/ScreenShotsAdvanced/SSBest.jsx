import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSBest() {
  return (
    <>
      {/* Best Practices (advanced, de-duplicated, with optional hero image) */}
      <hr />
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices for Attaching Screenshots"
        headingLevel="h1"
        id="evidence-overview"
        imageSrc={`images/lms/issue/screenshot/SS-Final.png`}
        imageAlt="Full-page capture with URL/tab, DevTools panel, and subtle annotations"
        imagePosition="right"
      >
        <section aria-labelledby="evidence-overview">
          <p>
            For page-anchored issues, capture the <strong>full page</strong>{" "}
            with a visible <strong>URL</strong> and{" "}
            <strong>browser tab title</strong>. Add the relevant{" "}
            <strong>DevTools panel</strong> (Console/Network/CSS) when it
            reveals cause. Use <strong>minimal, consistent</strong> annotations
            so context stays clear and verifiable.
          </p>

          <h3>Best Practices</h3>
          <ul>
            <li>
              <strong>Show anchors:</strong> Keep URL, tab title,
              environment/flag banner, and timestamp/time zone in frame.
            </li>
            <li>
              <strong>Right scope:</strong> Whole screen for multi-app flows;
              app window for nav/header context; section for most UI defects;
              element close-up only when paired with a wider shot.
            </li>
            <li>
              <strong>Prove environment:</strong> Include the{" "}
              <strong>browser header</strong>
              (name + version). On mobile, attach a{" "}
              <strong>Settings/About</strong> screen (device model, OS,
              app/browser version).
            </li>
            <li>
              <strong>Consistency across comparisons:</strong> Use the same
              dataset, viewport/zoom, and UI state for multi-browser, device, or
              A/B captures. Label clearly (e.g., “Chrome 128”, “Safari iOS
              17.3”).
            </li>
            <li>
              <strong>Pair with DevTools when needed:</strong> Console errors;
              Network request/response (status, payload, request/correlation
              IDs); CSS Rules/Computed; Security panel for mixed content/CSP.
            </li>
            <li>
              <strong>Minimal annotations:</strong> Standard legend (🟥 problem,
              🟦 reference, 🟩 expected) and short labels (3–7 words). Do not
              cover critical UI.
            </li>
            <li>
              <strong>Time-sensitive flows:</strong> Include app timestamps{" "}
              <strong>and</strong>
              OS clock/time zone. Capture{" "}
              <strong>before → during → after</strong> around TTL/expiry,
              countdowns, session windows, or cron boundaries.
            </li>
            <li>
              <strong>Accessibility evidence:</strong> Show screen-reader
              output/rotor, focus order, visible focus indicators, and
              forced-colors/high-contrast views. Cite likely WCAG criterion when
              obvious.
            </li>
            <li>
              <strong>Localization evidence:</strong> Put source vs. target
              locale side-by-side, show the <strong>locale tag</strong> (e.g.,
              fr-FR), expected formats (date/currency), and translation{" "}
              <strong>keys/IDs</strong>.
            </li>
            <li>
              <strong>Error messages:</strong> Capture the exact text,{" "}
              <strong>trigger</strong>
              action, and <strong>placement</strong> (toast/inline/banner/modal)
              with surrounding UI. Include timestamps, status codes, and
              correlation IDs if visible.
            </li>
            <li>
              <strong>Mobile/responsive:</strong> Keep status/navigation bars;
              capture both orientations when relevant; show failing{" "}
              <strong>breakpoints</strong> (e.g., 375/414/768). Prefer at least
              one real device in addition to emulation.
            </li>
            <li>
              <strong>UI/UX deltas:</strong> Compare build vs. mock or tokens;
              measure typography, spacing, color, and component size
              numerically. Overlays/side-by-sides win debates fast.
            </li>
            <li>
              <strong>Privacy & security:</strong> Redact PII, tokens, internal
              hosts. Prefer partial masking (first/last chars) for traceability.
            </li>
            <li>
              <strong>Naming & sequence:</strong> Descriptive filenames with
              step numbers and suffixes like <code>_DevTools</code>,{" "}
              <code>_A</code>/<code>_B</code>, <code>_Pre</code>/
              <code>_Post</code>.
            </li>
          </ul>

          <h3>Why It Matters</h3>
          <p>
            Full-context, consistently annotated evidence{" "}
            <strong>proves location and environment</strong>, accelerates{" "}
            <strong>reproduction</strong>, and shortens{" "}
            <strong>time-to-fix</strong>. Adding DevTools, timestamps, and
            role/flag details connects symptoms to causes—reducing
            back-and-forth and preventing misdiagnosis.
          </p>
        </section>

        <Callout type="tip" title="Reviewer’s Three Questions" compact>
          One glance should answer: <strong>Where are we?</strong>{" "}
          <strong>What happened?</strong> <strong>Why does it break?</strong>
        </Callout>

        <Callout type="info" title="Ephemeral Messages" compact>
          Transient toasts/alerts are best shown as short clips; see the{" "}
          <strong>Video</strong> guidance.
        </Callout>

        <Callout type="danger" title="Redaction First" compact>
          Blur tokens, emails, phone numbers, addresses, internal hostnames, and
          any regulated data (PCI/PHI).
        </Callout>
      </CourseContent>
      {/* Quick Rules (up-leveled for advanced scenarios) */}
      <HeroTable
        heading="Attaching Evidence — Quick Rules"
        id="attach-rules"
        colorClass="course-color"
        headers={["Practice", "Why", "Tip"]}
        accessors={["p", "w", "t"]}
        rows={[
          {
            p: "Keep full-page anchors (URL, tab title, env/flag, time zone)",
            w: "Proves exact route, environment, and time context",
            t: "If private, redact the value—don’t crop out the anchor",
          },
          {
            p: "Show environment proof",
            w: "Removes guesswork about where it fails",
            t: "Browser header + version; on mobile, attach Settings/About",
          },
          {
            p: "Include DevTools when cause isn’t visual",
            w: "Turns symptoms into actionable signals",
            t: "Expand requests; include status, payload, request/correlation ID",
          },
          {
            p: "Lock scenario parity for comparisons",
            w: "Eliminates false diffs across browsers/devices",
            t: "Same dataset, viewport/zoom, and UI state; label panels clearly",
          },
          {
            p: "Capture mobile context and breakpoints",
            w: "Exposes orientation/viewport errors",
            t: "Portrait + landscape; failing widths (375/414/768) in frame",
          },
          {
            p: "Prove accessibility behavior",
            w: "Makes WCAG gaps concrete and testable",
            t: "Screen-reader output, focus order, forced colors, criterion code",
          },
          {
            p: "Show localization facts",
            w: "Prevents format/translation guesswork",
            t: "Locale tag, side-by-side source vs target, keys/IDs in ticket",
          },
          {
            p: "Document error messages with trigger + placement",
            w: "Speeds repro and log correlation",
            t: "Paste exact text; include timestamps/status/correlation ID",
          },
          {
            p: "Quantify UI/UX deltas",
            w: "Removes subjectivity",
            t: "Measure type/spacing/color; overlay build vs mock or tokens",
          },
          {
            p: "Use minimal, consistent annotations",
            w: "Guides attention without obscuring evidence",
            t: "Legend: 🟥 problem, 🟦 reference, 🟩 expected; ≤7-word labels",
          },
          {
            p: "Sequence time-based evidence",
            w: "Reveals drift and expiry windows",
            t: "Before → During → After with app time + OS clock/time zone",
          },
          {
            p: "Name files for traceability",
            w: "Searchable and easy to audit",
            t: "App(Env-Flag):Browser/OS:Module:DataID:_Step01[_DevTools].png",
          },
        ]}
      />
      <CourseContent
        colorClass="drawback"
        heading="Drawbacks for Advanced Screenshots (All Topics)"
        headingLevel="h3"
        id="adv-all-drawbacks"
      >
        <section aria-labelledby="adv-all-drawbacks">
          <ul>
            <li>
              <strong>Cropped anchors:</strong> Hiding URL, tab title, browser
              header, device/OS, or locale removes repro context.
            </li>
            <li>
              <strong>Scenario mismatch:</strong> Different data, state,
              viewport/zoom, flags, or roles across comparisons create false
              diffs.
            </li>
            <li>
              <strong>Missing environment proof:</strong> No browser version,
              device model, OS/app version, or mode (dark/high-contrast/RTL)
              leaves ambiguity.
            </li>
            <li>
              <strong>No time context:</strong> Time-sensitive bugs without UI
              timestamp and OS clock/zone (and server time when relevant) are
              unverifiable.
            </li>
            <li>
              <strong>Cache/extension noise:</strong> Stale cache, extensions,
              or experimental flags can fabricate bugs—normalize or disclose
              them.
            </li>
            <li>
              <strong>Annotation problems:</strong> Overlays that cover the UI
              or inconsistent legends force re-interpretation; too little markup
              hides the point.
            </li>
            <li>
              <strong>No source of truth:</strong> UI/UX or localization tickets
              without a mock/tokens or source-vs-target reference devolve into
              opinion.
            </li>
            <li>
              <strong>Unsearchable evidence:</strong> Not pasting exact strings,
              IDs, or keys/ETags kills traceability and dedup.
            </li>
            <li>
              <strong>Emulator-only validation:</strong> Skipping at-least-once
              verification on a real device misses OS/engine quirks.
            </li>
            <li>
              <strong>Redaction mistakes:</strong> Leaking PII/secrets—or
              over-redacting the very fields needed to debug—both waste cycles.
            </li>
            <li>
              <strong>Static for motion:</strong> Using still images for
              motion/sequence issues. (Use a short clip; see Video guidance.)
            </li>
          </ul>

          <Callout type="warning" title="Golden Pitfall">
            If a reviewer can’t answer <strong>Where?</strong>{" "}
            <strong>What?</strong> <strong>Why?</strong> from your capture
            alone, you’re missing anchors, parity, or proof.
          </Callout>
        </section>
      </CourseContent>
      /* --- Prasna Uttar — Common Q&A (applies to all topics) --- */
      <PrsnUttar
        id="qa-advanced-all"
        heading="Advanced Screenshots — All Topics"
        qaPairs={[
          {
            question:
              "What are the minimum anchors every screenshot should show?",
            answer:
              "Route (URL + tab title), environment/variant, and—when applicable—browser/device/OS/locale/mode. Add timestamps for time-sensitive flows.",
          },
          {
            question:
              "How do I choose scope (full page vs window vs section vs element)?",
            answer:
              "Start wide enough to prove location and environment; zoom to the element only when paired with a wider shot for context.",
          },
          {
            question: "How do I make comparisons fair across browsers/devices?",
            answer:
              "Lock dataset, steps, and state; match viewport/zoom; label tiles (e.g., Chrome 128, Safari 17.3 iOS); normalize cache/extensions.",
          },
          {
            question: "When should I include DevTools?",
            answer:
              "Any time cause isn’t purely visual: Console errors, Network status/payload/IDs, CSS Rules/Computed, cache headers/ETags, security/CSP.",
          },
          {
            question: "How do I keep UI/UX evidence objective?",
            answer:
              "Anchor to mock/tokens and measure deltas (px/rem/hex/contrast). Overlay or side-by-side to remove subjectivity.",
          },
          {
            question: "What proves localization and RTL issues?",
            answer:
              'Locale tag + source vs target side-by-side, correct formats (date/currency/separators), translation keys/IDs, and proof of dir="rtl" where applicable.',
          },
          {
            question: "What makes accessibility evidence credible?",
            answer:
              "Screen-reader output (name/role/value), focus order with visible indicators, and forced-colors/high-contrast captures; cite WCAG where obvious.",
          },
          {
            question: "How do I capture error messages effectively?",
            answer:
              "Trigger + exact text + placement (toast/inline/banner/modal) with surrounding UI; include timestamps, status codes, correlation/request IDs if shown.",
          },
          {
            question:
              "How do I handle time-sensitive problems (TTL/cron/session)?",
            answer:
              "Show pre → during → post with UI timestamp + OS clock/zone (+ server time if relevant). Take a second capture to expose drift.",
          },
          {
            question: "What about privacy and security?",
            answer:
              "Redact PII/tokens/internal hosts. Prefer partial masking to keep values traceable. Never crop out anchors to ‘hide’ secrets.",
          },
          {
            question: "How should I name and organize files?",
            answer:
              "Use descriptive, consistent patterns with step numbers and suffixes like _DevTools, _A/_B, _Pre/_Post for time-series.",
          },
          {
            question: "When do I switch to video?",
            answer:
              "For intermittent, motion-dependent, or transient UI. Keep clips short (<30s) and pair with one or two annotated stills. (Ephemeral toasts live in Video.)",
          },
        ]}
      />
    </>
  );
}

export default memo(SSBest);
