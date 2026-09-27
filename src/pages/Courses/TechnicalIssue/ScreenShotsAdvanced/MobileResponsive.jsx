import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function MobileResponsive() {
  return (
    <>
      <hr />

      {/* Intro (h1, course-color default, image mandatory) */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/SS-Mobile.png`}
        imageAlt="Mobile devices or responsive views"
        heading="Mobile Responsive Screenshots"
        headingLevel="h1"
        id="mobile-responsive"
        data-testid="course-content--mobile-responsive"
      >
        <section
          aria-labelledby="mobile-responsive"
          data-testid="section--mobile-responsive"
        >
          <p>
            When documenting issues in mobile apps or responsive web pages,
            capture both the <strong>visual behavior</strong> and the{" "}
            <strong>environmental context</strong>. Device model, OS/browser
            versions, orientation, and network can all change how the UI renders
            and behaves. Providing this context lets teams reproduce the issue
            accurately and validate fixes on the right configurations.
          </p>

          <h3 id="mobile-why-matters">
            Why it matters for Mobile Responsive Screenshots
          </h3>
          <ul>
            <li>
              <strong>Reproducibility:</strong> Device and environment details
              allow defects to be replicated reliably.
            </li>
            <li>
              <strong>Scope clarity:</strong> Evidence shows whether the bug is
              device-, OS-, browser-, or orientation-specific.
            </li>
            <li>
              <strong>Validation:</strong> Fixes are confirmed across the
              configurations where users actually encounter the issue.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* Best Practices (h2, best-practices) */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/M-Best.png`}
        imageAlt="Best practices for mobile responsive screenshots"
        colorClass="best-practices"
        heading="Best Practices for Mobile Responsive Screenshots"
        headingLevel="h2"
        id="mobile-capture-practices"
        data-testid="course-content--mobile-capture-practices"
      >
        <section
          aria-labelledby="mobile-capture-practices"
          data-testid="section--mobile-capture-practices"
        >
          <ul>
            <li>
              <strong>Start with context:</strong> include{" "}
              <strong>About/Settings</strong> screens showing OS, device model,
              and app version.
            </li>
            <li>
              <strong>Use device-specific tools:</strong> iOS (Side + Volume
              Up), Android (Power + Volume Down); for web, use DevTools device
              emulation.
            </li>
            <li>
              <strong>Show the entire screen:</strong> include status/navigation
              bars, headers, and footers; crop only for privacy or focus.
            </li>
            <li>
              <strong>Test orientations:</strong> capture both portrait and
              landscape when relevant.
            </li>
            <li>
              <strong>Highlight breakpoints (web):</strong> capture at widths
              where the issue appears (e.g., 375, 414, 768).
            </li>
            <li>
              <strong>Annotate clearly:</strong> use consistent boxes/arrows and
              short labels; avoid clutter.
            </li>
          </ul>

          <Callout
            type="warning"
            title="Emulator vs Real Device"
            compact
            dataTestId="callout--emulator-vs-device"
          >
            DevTools emulation is great for layout, but hardware/OS quirks often
            appear only on real devices. Validate fixes on at least one physical
            device.
          </Callout>
        </section>
      </CourseContent>

      {/* Examples (h3, examples) */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/M-Examples.png`}
        imageAlt="Examples of mobile responsive issues"
        colorClass="examples"
        heading="Examples for Mobile Responsive Screenshots"
        headingLevel="h3"
        id="mobile-examples"
        data-testid="course-content--mobile-examples"
      >
        <section
          aria-labelledby="mobile-examples"
          data-testid="section--mobile-examples"
        >
          <article>
            <h4>1) Mobile App Button Overlap</h4>
            <p>
              <strong>What happened:</strong> On iOS 17.3.1 (iPhone 14 Pro Max),
              the “Checkout” button overlapped the “Total” field in portrait
              mode. Layout was correct in landscape.
              <br />
              <strong>What was captured:</strong> Screenshots in both
              orientations plus Settings/About screen.
              <br />
              <strong>Outcome:</strong> Responsive CSS failed at portrait
              breakpoint; developer fixed spacing rules for narrow widths.
            </p>
          </article>

          <article>
            <h4>2) Responsive Website Alignment</h4>
            <p>
              <strong>What happened:</strong> At ~412px width, product images
              pushed “Add to Cart” off-screen in Chrome DevTools Pixel 7
              emulation.
              <br />
              <strong>What was captured:</strong> Portrait vs landscape views at
              the breakpoint with browser headers visible.
              <br />
              <strong>Outcome:</strong> Breakpoint issue between 400–480px; fix
              applied with min-width rule.
            </p>
          </article>

          <article>
            <h4>3) Time-Sensitive Mobile Bug</h4>
            <p>
              <strong>What happened:</strong> On Android 14 (Galaxy S22 Ultra),
              “Session Expired” appeared immediately after login.
              <br />
              <strong>What was captured:</strong> System clock and Settings
              screen confirming OS/app version, plus screenshot of error state.
              <br />
              <strong>Outcome:</strong> Token/session timing defect identified;
              backend fix resolved premature expiry.
            </p>
          </article>
        </section>
      </CourseContent>

      {/* Checklist (h4, check-list) */}
      <CourseContent
        colorClass="check-list"
        heading="Checklist for Mobile Responsive Screenshots"
        headingLevel="h4"
        id="mobile-checklist"
        data-testid="course-content--mobile-checklist"
      >
        <section
          aria-labelledby="mobile-checklist"
          data-testid="section--mobile-checklist"
        >
          <ul>
            <li>
              Settings screenshot showing <strong>device model</strong>,{" "}
              <strong>OS version</strong>, and{" "}
              <strong>app/browser version</strong>.
            </li>
            <li>
              Screenshots/videos of the issue in both{" "}
              <strong>portrait</strong> and <strong>landscape</strong>.
            </li>
            <li>
              Notes on <strong>network conditions</strong> and{" "}
              <strong>responsive breakpoints</strong>.
            </li>
            <li>
              Clear <strong>annotations</strong> highlighting the exact issue.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* QAContent — heading auto-prefixed */}
      <PrsnUttar
        id="qa-mobile-responsive"
        heading="Mobile Responsive Screenshots"
        data-testid="qacontent--mobile-responsive"
        qaPairs={[
          {
            question:
              "Why is device and environment context critical for mobile issues?",
            answer:
              "Because behavior can vary by device model, OS, browser/app version, orientation, and network. Without this context, issues may not reproduce reliably or fixes may miss the real configuration.",
          },
          {
            question: "What’s the fastest way to document device context?",
            answer:
              "Attach one Settings/About screenshot that shows the device model, OS version, and app/browser version alongside your UI evidence.",
          },
          {
            question:
              "How should screenshots be captured on mobile or responsive views?",
            answer:
              "Capture the entire screen including status/navigation bars, headers, and footers. Crop only for privacy or focus. Show both portrait and landscape if relevant.",
          },
          {
            question: "Why should I test across responsive breakpoints?",
            answer:
              "Because issues often occur only at certain widths (e.g., 375, 414, 768). Capturing these breakpoints helps identify layout-specific problems and prevents false assumptions.",
          },
          {
            question: "Are emulators enough for testing?",
            answer:
              "No. DevTools emulation is useful for layout checks, but hardware/OS quirks often appear only on real devices. Always validate at least once on physical hardware.",
          },
          {
            question:
              "What belongs in a quick capture checklist for mobile issues?",
            answer:
              "Settings/About screenshot, issue screenshots/videos in both orientations, notes on network conditions, and clear annotations highlighting the exact problem area.",
          },
        ]}
      />
    </>
  );
}

export default memo(MobileResponsive);
