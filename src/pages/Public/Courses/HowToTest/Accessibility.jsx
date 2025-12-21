import CourseContent from "@hero/CourseContent";

export default function Accessibility() {
  return (
    <>
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-Accessibility.png`}
        imageAlt="Screenshot for Accessibility reader"
        imagePosition="right"
        colorClass="lite-blue-r"
        heading="Accessibility Mode"
        id="a11y-mode"
      >
        <section aria-labelledby="a11y-mode">
          <p>
            When documenting ADA/WCAG accessibility issues, show how the
            application behaves with assistive technologies or accessibility
            features enabled. Provide both the <strong>visual context</strong>{" "}
            and the <strong>tool/environment details</strong> so teams can
            reproduce and fix the problem effectively.
          </p>

          <h3>What to Capture</h3>
          <ul>
            <li>
              <strong>Screen reader output:</strong> Visual focus indicator and
              the spoken text/transcript from NVDA, JAWS, or VoiceOver.
            </li>
            <li>
              <strong>High‑contrast mode:</strong> Appearance in Windows High
              Contrast or macOS contrast settings.
            </li>
            <li>
              <strong>Color vision simulation:</strong> Screens for
              Deuteranopia/Protanopia/Tritanopia using simulators or browser
              tools.
            </li>
            <li>
              <strong>Text scaling/zoom:</strong> Behavior when system font size
              or browser zoom is increased (e.g., 125–200%).
            </li>
            <li>
              <strong>Keyboard navigation:</strong> Tab order, visible focus
              style, traps, and skip‑link behavior.
            </li>
            <li>
              <strong>Voice control:</strong> Interactions with Voice
              Control/Dragon (labels discoverable via voice, actionable
              elements).
            </li>
          </ul>

          <h4>Why This Matters</h4>
          <ul>
            <li>
              <strong>Reproducibility:</strong> Concrete tool/version details
              let developers recreate the exact conditions.
            </li>
            <li>
              <strong>User impact:</strong> Demonstrates how the barrier affects
              real users (e.g., unreadable text, unreachable actions).
            </li>
            <li>
              <strong>Compliance:</strong> Helps assess WCAG success criteria
              (e.g., 1.1.1 Text Alternatives, 2.1.1 Keyboard, 1.4.3 Contrast).
            </li>
          </ul>

          <h3>Best Practices</h3>
          <ul>
            <li>
              State <strong>AT name/version</strong>,{" "}
              <strong>OS/browser</strong>, <strong>app version</strong>, and{" "}
              <strong>settings</strong> used.
            </li>
            <li>
              Annotate with <strong>red boxes</strong> for problem areas and{" "}
              <strong>blue boxes</strong> for correct/reference elements.
            </li>
            <li>
              Include <strong>contrast ratios</strong> (use a WCAG contrast
              checker) when reporting color/contrast issues.
            </li>
            <li>
              Provide <strong>clear steps</strong> to enable the mode or tool
              and reach the affected screen/state.
            </li>
            <li>
              Keep screenshots legible (sufficient resolution); add short
              captions, avoid cluttered annotations.
            </li>
          </ul>

          <h4>Examples</h4>

          <article aria-labelledby="ex-missing-alt">
            <h5 id="ex-missing-alt">
              Example 1 — Missing or Incorrect Alt Text
            </h5>
            <ul>
              <li>
                <strong>Scenario:</strong> Image carousel items read as “Image”
                with no description.
              </li>
              <li>
                <strong>Capture:</strong> VoiceOver rotor output + focus
                highlight on the image.
              </li>
              <li>
                <strong>Context:</strong> iOS 17.3, Safari, VoiceOver enabled.
              </li>
              <li>
                <strong>Impact:</strong> Violates WCAG 1.1.1; users cannot
                perceive image purpose.
              </li>
            </ul>
          </article>

          <article aria-labelledby="ex-contrast">
            <h5 id="ex-contrast">
              Example 2 — Poor Contrast in High‑Contrast Mode
            </h5>
            <ul>
              <li>
                <strong>Scenario:</strong> Button labels become unreadable in
                Windows High Contrast.
              </li>
              <li>
                <strong>Capture:</strong> Side‑by‑side normal vs. high‑contrast
                screenshots.
              </li>
              <li>
                <strong>Context:</strong> Windows 11, Edge 128, High Contrast
                (Desert) theme.
              </li>
              <li>
                <strong>Impact:</strong> WCAG 1.4.3/1.4.11 failure; text
                contrast ratio &lt; 4.5:1.
              </li>
            </ul>
          </article>

          <article aria-labelledby="ex-colorblind">
            <h5 id="ex-colorblind">Example 3 — Color‑Only Status Indicators</h5>
            <ul>
              <li>
                <strong>Scenario:</strong> Success/Failure shown only by
                green/red dots; indistinguishable in Deuteranopia.
              </li>
              <li>
                <strong>Capture:</strong> Simulator screenshot demonstrating
                indistinguishable states.
              </li>
              <li>
                <strong>Context:</strong> Chrome 128 with colorblind simulation
                extension.
              </li>
              <li>
                <strong>Impact:</strong> WCAG 1.4.1 failure; needs text label or
                shape/icon differentiation.
              </li>
            </ul>
          </article>

          <article aria-labelledby="ex-text-scaling">
            <h5 id="ex-text-scaling">Example 4 — Text Scaling Breaks Layout</h5>
            <ul>
              <li>
                <strong>Scenario:</strong> At 200% system font size, button text
                truncates/overlaps neighboring controls.
              </li>
              <li>
                <strong>Capture:</strong> Screenshot at 200% with red box on
                overflow; blue box on intended layout reference.
              </li>
              <li>
                <strong>Context:</strong> Android 14, Chrome, system font size
                Large.
              </li>
              <li>
                <strong>Impact:</strong> WCAG 1.4.4/1.4.10 risk; content not
                reflowing properly.
              </li>
            </ul>
          </article>

          <article aria-labelledby="ex-keyboard">
            <h5 id="ex-keyboard">Example 5 — Broken Keyboard Navigation</h5>
            <ul>
              <li>
                <strong>Scenario:</strong> Tab order skips a form field; focus
                indicator not visible on buttons.
              </li>
              <li>
                <strong>Capture:</strong> GIF or stills showing Tab sequence and
                missing focus style.
              </li>
              <li>
                <strong>Context:</strong> macOS 14, Firefox 128, Full Keyboard
                Access on.
              </li>
              <li>
                <strong>Impact:</strong> WCAG 2.1.1/2.4.7 failure; keyboard
                users blocked.
              </li>
            </ul>
          </article>

          <h3>Quick Capture Checklist</h3>
          <ul>
            <li>
              <strong>Tool/mode details:</strong> AT name/version, OS,
              browser/app version, high‑contrast/theme settings.
            </li>
            <li>
              <strong>Exact steps:</strong> How you enabled the mode and reached
              the affected UI.
            </li>
            <li>
              <strong>Evidence:</strong> Screenshots (or short video) showing
              message/output, focus, and surrounding context.
            </li>
            <li>
              <strong>Annotations:</strong> Red = problem, Blue = reference;
              include contrast ratio for color issues.
            </li>
          </ul>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/defect-report/SS-DevTool.png`}
        imageAlt="Dev tools in Screenshots"
        imagePosition="right"
        colorClass="lite-blue-r"
        id="devtools-side-by-side"
        heading="UI and Browser DevTools — Side-by-Side Capture"
      >
        <section aria-labelledby="devtools-side-by-side-heading">
          <p>
            Pair the visible user interface (UI) with the{" "}
            <strong>Browser Developer Tools (DevTools)</strong> in a single
            screenshot or recording. This shows both the symptom on screen and
            the technical context behind it, accelerating investigation and
            reducing back‑and‑forth.
          </p>

          <h3>When to Use This Technique</h3>
          <ul>
            <li>
              <strong>Console errors/warnings:</strong> JavaScript exceptions,
              deprecated APIs, CSP violations.
            </li>
            <li>
              <strong>Network failures:</strong> 4xx/5xx responses, timeouts,
              CORS errors, oversized assets.
            </li>
            <li>
              <strong>CSS/layout issues:</strong> Overridden rules, specificity
              conflicts, incorrect selectors, broken responsive states.
            </li>
            <li>
              <strong>Missing assets:</strong> Images, fonts, or videos failing
              to load.
            </li>
            <li>
              <strong>Performance symptoms:</strong> Long script execution,
              large payloads, slow API responses.
            </li>
          </ul>

          <h3>Best Practices</h3>
          <ul>
            <li>
              <strong>Dock strategically:</strong> Dock DevTools to the
              right/bottom so both UI and DevTools are visible in one capture;
              for mobile testing, undock into a separate window and align
              side‑by‑side.
            </li>
            <li>
              <strong>Choose the right tab:</strong>
              <em>Console</em> (runtime errors), <em>Network</em> (failed
              requests), <em>Elements</em> (HTML/CSS), <em>Sources</em> (load
              issues),
              <em>Performance</em> (long tasks), <em>Application</em> (storage,
              service workers), <em>Security</em> (mixed content/CSP).
            </li>
            <li>
              <strong>Filter and focus:</strong> Filter to <em>Errors</em> in
              Console or <em>XHR/Fetch</em> in Network; select the exact
              request, node, or rule that explains the issue.
            </li>
            <li>
              <strong>Annotate clearly:</strong> Use red boxes for the UI
              symptom and the corresponding DevTools evidence; use red arrows to
              connect them.
            </li>
            <li>
              <strong>Preserve legibility:</strong> Capture at sufficient
              resolution; avoid shrinking panes so small that code/headers
              become unreadable.
            </li>
            <li>
              <strong>Add minimal metadata:</strong> Include browser/version,
              OS, and app build in the ticket text or a small caption.
            </li>
          </ul>

          <h3>Expanded Examples</h3>

          <article aria-labelledby="ex-missing-image">
            <h4 id="ex-missing-image">Example 1 — Missing Image (404)</h4>
            <ul>
              <li>
                <strong>UI:</strong> Product thumbnail appears as a broken image
                icon.
              </li>
              <li>
                <strong>DevTools:</strong> Network shows{" "}
                <code>GET /images/product123.jpg</code> →{" "}
                <code>404 Not Found</code>.
              </li>
              <li>
                <strong>Annotation:</strong> Red box on the broken thumbnail;
                red box on the failed request row.
              </li>
              <li>
                <strong>Likely cause:</strong> Incorrect path, missing file, or
                CDN mapping.
              </li>
            </ul>
          </article>

          <article aria-labelledby="ex-dead-click">
            <h4 id="ex-dead-click">Example 2 — Button Click Does Nothing</h4>
            <ul>
              <li>
                <strong>UI:</strong> “Submit” button has no visible effect.
              </li>
              <li>
                <strong>DevTools:</strong> Console shows{" "}
                <code>Uncaught TypeError: submitForm is not a function</code>.
              </li>
              <li>
                <strong>Annotation:</strong> Arrow from the button to the
                console error entry.
              </li>
              <li>
                <strong>Likely cause:</strong> Missing import, scope error, or
                event handler not bound.
              </li>
            </ul>
          </article>

          <article aria-labelledby="ex-responsive-overlap">
            <h4 id="ex-responsive-overlap">
              Example 3 — Responsive Layout Overlap
            </h4>
            <ul>
              <li>
                <strong>UI:</strong> Nav menu overlaps the logo at 768px width.
              </li>
              <li>
                <strong>DevTools:</strong> Elements → CSS shows{" "}
                <code>position:absolute</code> overriding the responsive layout
                rule.
              </li>
              <li>
                <strong>Annotation:</strong> Red box on overlapping area; red
                box on the offending CSS rule.
              </li>
              <li>
                <strong>Likely cause:</strong> Specificity conflict or missing
                media query.
              </li>
            </ul>
          </article>

          <article aria-labelledby="ex-slow-hero">
            <h4 id="ex-slow-hero">Example 4 — Slow Page Load</h4>
            <ul>
              <li>
                <strong>UI:</strong> Hero image appears after several seconds.
              </li>
              <li>
                <strong>DevTools:</strong> Network shows a 10MB JPEG with long
                download time; waterfall highlights blocking.
              </li>
              <li>
                <strong>Annotation:</strong> Box on the large asset; note to
                compress or serve next‑gen format (WebP/AVIF) via CDN.
              </li>
              <li>
                <strong>Likely cause:</strong> Unoptimized media or missing
                caching.
              </li>
            </ul>
          </article>

          <article aria-labelledby="ex-empty-chart">
            <h4 id="ex-empty-chart">
              Example 5 — Empty Chart Due to API Error
            </h4>
            <ul>
              <li>
                <strong>UI:</strong> Dashboard chart shows “No data”.
              </li>
              <li>
                <strong>DevTools:</strong> Network request to{" "}
                <code>/api/chartData</code> returns <code>500</code> with error
                payload.
              </li>
              <li>
                <strong>Annotation:</strong> Arrow from the chart to the failed
                XHR; expand the Response tab to show server message.
              </li>
              <li>
                <strong>Likely cause:</strong> Backend exception, bad query, or
                auth error.
              </li>
            </ul>
          </article>

          <h3>Why It Works</h3>
          <ul>
            <li>
              <strong>Direct cause‑and‑effect:</strong> Shows the symptom and
              its technical evidence together.
            </li>
            <li>
              <strong>Less reproduction effort:</strong> Developers can diagnose
              without first reproducing the full flow.
            </li>
            <li>
              <strong>Higher signal reports:</strong> Clear, actionable context
              shortens the path to a fix.
            </li>
          </ul>

          <h3>Quick Capture Checklist</h3>
          <ul>
            <li>UI pane shows the visible problem.</li>
            <li>
              DevTools pane on the <em>relevant tab</em>{" "}
              (Console/Network/Elements/etc.).
            </li>
            <li>
              Filters applied (e.g., Errors, XHR) and the exact item selected.
            </li>
            <li>
              Readable resolution; essential columns expanded (Status, Type,
              Name, Timing).
            </li>
            <li>Brief annotations linking UI symptom ↔ DevTools evidence.</li>
            <li>Browser/version and OS noted in the ticket.</li>
          </ul>
        </section>
      </CourseContent>
    </>
  );
}
