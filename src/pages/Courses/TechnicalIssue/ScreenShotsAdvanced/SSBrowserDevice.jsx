import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SSBrowserDevice() {
  return (
    <>
      <hr />

      {/* Intro (h1, default color, image mandatory) */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/SS-Browser.png`}
        imageAlt="Comparison of browser and device-specific issues"
        heading="Browser & Device-Specific Issues"
        headingLevel="h1"
        id="browser-device-issues"
        data-testid="course-content--browser-device-issues"
      >
        <section
          aria-labelledby="browser-device-issues"
          data-testid="section--browser-device-issues"
        >
          <p>
            Browser and device-specific issues are mismatches that appear in one
            environment but not another—Safari renders flat corners while Chrome
            shows rounded; iPhone clips a CTA while Android doesn’t; a Firefox
            build misaligns tables that look perfect in Edge. The fastest path
            to root cause is evidence that proves <strong>where</strong> the
            problem occurs and <strong>what</strong> changed between contexts.
          </p>

          {/* Why it matters (h3) */}
          <h3 id="browser-device-why">Why it matters</h3>
          <ul>
            <li>
              <strong>Environment clarity:</strong> Visible browser and device
              details remove guesswork and prevent invalid repro attempts.
            </li>
            <li>
              <strong>Comparative diagnosis:</strong> Side-by-side captures make
              engine, GPU, font, and CSS differences obvious.
            </li>
            <li>
              <strong>Faster triage:</strong> Clear labeling keeps QA, dev, and
              design aligned on the failing context and likely owner.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (h2, green) */}
      <CourseContent
        colorClass="best-practices"
        heading="Best Practices"
        id="browser-device-best-practices"
        data-testid="course-content--browser-device-best-practices"
      >
        <section
          aria-labelledby="browser-device-best-practices"
          data-testid="section--browser-device-best-practices"
        >
          <ul>
            <li>
              <strong>Capture the browser shell:</strong> Include the top chrome
              with browser name and version; this proves the environment.
            </li>
            <li>
              <strong>Show device evidence:</strong> For mobile, attach a
              Settings/About screenshot with device model, OS, and app/browser
              version. Keep both the issue view and the About view.
            </li>
            <li>
              <strong>Label every frame:</strong> Overlay or caption with
              concise tags such as Chrome 128, Safari 17.3 iOS, Firefox 120
              Windows. Consistency beats decoration.
            </li>
            <li>
              <strong>Compare like for like:</strong> Match URL, viewport, zoom,
              and state. Change a single variable at a time so differences
              remain attributable.
            </li>
            <li>
              <strong>Consolidate for scanning:</strong> Merge captures into a
              2–3 panel layout (pass vs fail) with labels aligned along the top.
            </li>
          </ul>

          <Callout
            type="tip"
            title="Fastest Win"
            compact
            dataTestId="callout--browser-device-fastest"
            listItems={[
              "One screenshot with the browser header + visible issue saves multiple back-and-forths about versions and platforms.",
            ]}
          />
        </section>
      </CourseContent>

      {/* Examples (h3) — mini case studies */}
      <CourseContent
        heading="Examples"
        headingLevel="h3"
        colorClass="examples"
        id="browser-device-examples"
        data-testid="course-content--browser-device-examples"
        imageSrc={`images/lms/issue/screenshot/BD-Examples.png`}
        imageAlt="Examples of browser and device-specific issues"
      >
        <section
          aria-labelledby="browser-device-examples"
          data-testid="section--browser-device-examples"
        >
          <article>
            <h4>1) Safari vs Chrome — Border Radius Mismatch</h4>
            <p>
              <strong>What happened:</strong> Primary buttons looked flat in
              Safari but rounded in Chrome on the same page.
              <br />
              <strong>What was captured:</strong> Two screenshots of the same
              form at identical viewport/zoom, each with the browser header
              visible and labels Chrome 128 vs Safari 17.3.
              <br />
              <strong>Outcome:</strong> CSS reset interacted with WebKit
              defaults; a targeted override fixed Safari without changing the
              design tokens.
            </p>
          </article>

          <article>
            <h4>2) Firefox Table Alignment — Windows Only</h4>
            <p>
              <strong>What happened:</strong> Numeric columns drifted 2–4 px in
              Firefox 120 on Windows; Chrome/Edge were correct.
              <br />
              <strong>What was captured:</strong> Side-by-side table captures
              aligned to the same row, plus about:support details.
              <br />
              <strong>Outcome:</strong> Subpixel rounding from a flex +
              min-width combo; switching to CSS grid stabilized widths across
              engines.
            </p>
          </article>

          <article>
            <h4>3) iOS vs Android — Modal CTA Clipped</h4>
            <p>
              <strong>What happened:</strong> The modal’s bottom CTA was cut off
              on Android 14, but fit correctly on iOS 17.3.
              <br />
              <strong>What was captured:</strong> Issue screenshot from Android
              with system nav visible, matching iOS capture, and Settings/About
              pages for both devices.
              <br />
              <strong>Outcome:</strong> Safe area insets and viewport units
              behaved differently; switching to large viewport units and
              accounting for gesture insets resolved Android.
            </p>
          </article>

          <article>
            <h4>4) Mixed Content — Edge Warns, Chrome Silent</h4>
            <p>
              <strong>What happened:</strong> Edge surfaced a mixed-content
              warning on a dashboard; Chrome loaded without a banner.
              <br />
              <strong>What was captured:</strong> Full-page captures with the
              security icon state and DevTools Security panel open.
              <br />
              <strong>Outcome:</strong> An image over HTTP snuck into a CDN
              path; forcing HTTPS and updating CSP closed the gap across
              browsers.
            </p>
          </article>

          <article>
            <h4>5) Touch vs Click — Dropdown Fails on iOS</h4>
            <p>
              <strong>What happened:</strong> Desktop click worked everywhere;
              tapping the dropdown on Safari iOS did nothing.
              <br />
              <strong>What was captured:</strong> Short screen recording showing
              two taps with no open state, plus a still capture including the
              Safari iOS header.
              <br />
              <strong>Outcome:</strong> Hover-only trigger blocked touch
              activation; adding explicit onClick and focus management restored
              accessibility and parity.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Prasn Uttar (QAContent) — always included */}
      <PrsnUttar
        heading="Prasn Uttar — Browser & Device-Specific Screenshots"
        headingLevel="h2"
        id="qa-browser-device"
        data-testid="qacontent--browser-device"
        qaPairs={[
          {
            question:
              "Why include the browser header instead of just the page?",
            answer:
              "It proves the exact environment and version so developers can reproduce in the right engine without guesswork.",
          },
          {
            question: "How do I present device-specific issues cleanly?",
            answer:
              "Pair the failing view with a Settings/About screen and label both. Keep viewports, zoom, and state identical across comparisons.",
          },
          {
            question: "What’s the most effective comparison layout?",
            answer:
              "Side-by-side (Pass vs Fail) with consistent labels along the top: Chrome 128, Safari 17.3 iOS, Firefox 120 Windows.",
          },
          {
            question: "What if the bug is intermittent or timing-related?",
            answer:
              "Try to repro on two environments. If timing is involved, include the system clock/time zone and repeat quickly to show stability or drift.",
          },
          {
            question: "When should this escalate to DevTools investigation?",
            answer:
              "If visuals differ with identical HTML/CSS, capture computed styles, layout tools, and console warnings in each browser to pinpoint the engine-specific behavior.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSBrowserDevice);
