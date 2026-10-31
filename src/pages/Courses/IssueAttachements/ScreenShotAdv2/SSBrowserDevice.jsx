import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSBrowserDevice() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="browser-device-issues-heading"
        heading="Browser & Device-Specific Issues"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/SS-Browser.png"
        imageAlt="Comparison of browser rendering engines and physical device runtime discrepancies"
        heading="Cross-Runtime Visual Verification"
        headingLevel="h3"
        id="browser-device-issues"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <p>
          Browser- and device-specific defects represent divergent execution
          states where an application behaves as expected in one client
          environment but breaks in another. WebKit might suppress border
          radii on form controls that render smoothly in Blink; mobile Safari
          might clip a sticky call-to-action behind native gesture bars while
          Android Chrome displays it cleanly; or subpixel font antialiasing on
          Windows might force a data grid to wrap while macOS preserves the table
          width.
        </p>

        <p>
          Subjective statements such as &ldquo;the button looks off in Safari&rdquo;
          delay engineering remediation. Uncropped, structured visual evidence
          grounds the issue in system reality by proving both <strong>where</strong>{" "}
          the defect manifests and <strong>what structural variables</strong>{" "}
          diverge across client runtimes.
        </p>

        <Callout type="warning">
          <strong>The Engine Emulation Illusion:</strong> Emulating mobile
          viewports inside desktop browser developer tools only modifies pixel
          dimensions. It does not load the native WebKit or Blink mobile rendering
          subsystems, summon software keyboards, or replicate physical operating
          system safe-area insets. Production verification requires testing on
          actual physical hardware.
        </Callout>
      </CourseContent>

      {/* 3. Core Operational Value */}
      <CourseContent
        id="browser-device-why"
        colorClass="lite-blue"
        heading="Operational Value of Multi-Platform Visual Proof"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Deterministic Environment Scope:</strong> Capturing top
            browser chrome and native operating system metadata eliminates
            guesswork regarding build versions, patch levels, and rendering
            engines.
          </li>
          <li>
            <strong>Comparative Fault Isolation:</strong> Side-by-side visual
            composites expose layout engine shifts, subpixel rounding, hardware
            compositing quirks, and vendor-prefixed CSS conflicts.
          </li>
          <li>
            <strong>Accelerated Defect Routing:</strong> Explicit environmental
            markers route issues directly to layout or platform-specific owners
            without repeated verification rounds.
          </li>
          <li>
            <strong>Separation of Logic and Compatibility:</strong> Visual proof
            substantiates whether business logic passed while an execution
            environment failed, preventing misleading functional pass-rate metrics.
          </li>
        </ul>
      </CourseContent>

      {/* 4. Strategic Verification Domains */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/BD-Examples.png"
        imageAlt="Primary failure modes across browsers and physical devices"
        heading="Primary Failure Modes Across Client Runtimes"
        headingLevel="h3"
        id="browser-device-watch-for"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>CSS Engine and Layout Inconsistencies:</strong> Layout
            discrepancies between WebKit, Blink, and Gecko engines—such as flexbox
            gap parsing, subpixel table border collapse, and default form reset
            handling.
          </li>
          <li>
            <strong>Operating System Safe Area Incursions:</strong> Fixed-position
            footers, action banners, or modals occluded by native device
            notches, bottom gesture pills, or Android dynamic navigation bars.
          </li>
          <li>
            <strong>Pointer and Touch Event Divergence:</strong> Dropdown menus,
            tooltips, or custom select pickers relying exclusively on hover
            states that fail on touch-first mobile interfaces.
          </li>
          <li>
            <strong>Mixed Content and Security Policy Divergence:</strong> Strict
            browsers surfacing active mixed-content warnings or blocking unencrypted
            CDN assets that pass without notice in less restrictive environments.
          </li>
          <li>
            <strong>Hardware Acceleration &amp; Font Antialiasing:</strong> Text
            overflows or blurry canvas components resulting from operating system
            font-hinting differences between macOS Core Text and Windows DirectWrite.
          </li>
        </ul>
      </CourseContent>

      {/* 5. Best Practices & Traceability Standards */}
      <CourseContent
        heading="Best Practices for Capturing Cross-Runtime Evidence"
        headingLevel="h3"
        id="browser-device-best-practices"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Capture Top Browser Chrome:</strong> Retain the browser
            address bar, active tab title, and version markers to establish the
            running environment.
          </li>
          <li>
            <strong>Document Device Telemetry In-Frame:</strong> For mobile or
            embedded platforms, attach a companion capture of the native{" "}
            <em>Settings &gt; About</em> screen showing the device model, operating
            system build, and browser engine version.
          </li>
          <li>
            <strong>Enforce Like-for-Like Comparisons:</strong> Verify that URL
            parameters, user permissions, viewport dimensions, zoom levels, and
            seed data remain identical across comparing environments.
          </li>
          <li>
            <strong>Construct Side-by-Side Composites:</strong> Combine passing
            and failing states into a clean multi-panel composite with consistent
            platform labels aligned along the top header.
          </li>
          <li>
            <strong>Standardize Color Highlighting:</strong> Apply focused bounding
            boxes (<span style={{ color: "red" }}>Red</span> for rendering
            defects; <span style={{ color: "blue" }}>Blue</span> for baseline
            references) with concise 2–5 word labels.
          </li>
        </ul>

        <Callout type="tip">
          One uncropped capture displaying the browser header, full URL, and
          rendering failure eliminates round-trip debates regarding browser
          versions, caching states, and execution platforms.
        </Callout>
      </CourseContent>

      {/* 6. Concrete Empirical Case Studies */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/BD-Examples.png"
        imageAlt="Annotated case studies of browser and device discrepancies"
        heading="Empirical Examples and Remediation Paths"
        headingLevel="h3"
        id="browser-device-examples"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Button Corner Clipping (WebKit vs. Blink):</strong>
            <br />
            <em>Defect:</em> Primary checkout buttons render with flat, square
            corners in Safari 17.3, but display with the specified 8px border
            radius in Chrome 128.
            <br />
            <em>Evidence:</em> Side-by-side composite capturing both browsers at
            identical viewports with address headers and browser versions
            visible.
            <br />
            <em>Remediation:</em> Added <code>-webkit-appearance: none</code> to
            the button reset styles to prevent native macOS control styling from
            overriding CSS border tokens.
          </li>
          <li>
            <strong>Subpixel Table Overflow (Firefox Windows vs. Chrome):</strong>
            <br />
            <em>Defect:</em> Financial data columns drift 3px horizontally in
            Firefox on Windows 11, wrapping the final balance column and forcing
            unwanted horizontal scrolling.
            <br />
            <em>Evidence:</em> Aligned side-by-side table captures showing
            row-to-row drift, supported by Firefox <code>about:support</code>{" "}
            graphics diagnostics.
            <br />
            <em>Remediation:</em> Replaced flexbox container min-widths with CSS
            Grid layout definitions, eliminating rounding discrepancies across
            Gecko and Blink engines.
          </li>
          <li>
            <strong>Bottom Action Occlusion (Android Gesture Bar):</strong>
            <br />
            <em>Defect:</em> The modal &ldquo;Confirm Payment&rdquo; button is cut
            off behind the Android 14 native navigation bar, while displaying
            correctly on iOS 17.3.
            <br />
            <em>Evidence:</em> Full-display captures showing Android system
            navigation overlapping the button, paired with device About screens
            for both handsets.
            <br />
            <em>Remediation:</em> Applied <code>env(safe-area-inset-bottom)</code>{" "}
            padding rules and migrated modal wrappers from fixed heights to{" "}
            <code>100dvh</code> dynamic viewport units.
          </li>
          <li>
            <strong>Mixed Content Ingestion (Edge vs. Chrome):</strong>
            <br />
            <em>Defect:</em> Edge blocks an unencrypted CDN icon path and displays
            a mixed-content security shield, while Chrome loads the asset without
            a visual indicator.
            <br />
            <em>Evidence:</em> Side-by-side capture with the Edge Security URL bar
            icon expanded alongside the Console mixed-content error log.
            <br />
            <em>Remediation:</em> Enforced HTTPS across all static CDN endpoints
            and updated the Content Security Policy (CSP) headers.
          </li>
        </ul>
      </CourseContent>

      {/* 7. Anti-Patterns & Risk Controls */}
      <CourseContent
        heading="Visual Anti-Patterns in Multi-Platform Evidence"
        headingLevel="h3"
        id="browser-device-drawbacks"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Cropping Away Platform Chrome:</strong> Trimming the browser
            address bar or operating system status rail removes proof of version,
            tier, and rendering context.
          </li>
          <li>
            <strong>Uncontrolled Variable Comparisons:</strong> Comparing a defect
            across different browser viewports, zoom levels, or user accounts,
            making it impossible to isolate environmental causes.
          </li>
          <li>
            <strong>Conflating Emulators with Physical Hardware:</strong> Marking
            an issue verified solely through desktop DevTools device toggles
            without testing on physical devices.
          </li>
          <li>
            <strong>Missing Build and Architecture Metadata:</strong> Logging a
            platform failure without noting OS architecture, hardware model, or
            graphics configuration.
          </li>
          <li>
            <strong>Uncalibrated Multi-Panel Overload:</strong> Cramming six
            unscaled windows into a single image, rendering text and UI borders
            illegible.
          </li>
        </ul>

        <Callout type="warning">
          <strong>The Variable Isolation Rule:</strong> When comparing runtimes,
          isolate a single environmental variable at a time (e.g., identical
          viewport, URL, account, and data payload, differing only by browser
          engine). Changing multiple parameters simultaneously invalidates the
          comparison.
        </Callout>
      </CourseContent>

      {/* 8. Structural Comparison Matrix */}
      <HeroTable
        heading="Platform Evidence Standards vs. Common Anti-Patterns"
        headingLevel="h3"
        id="table-browser-device-matrix"
        colorClass="lite-blue"
        headers={["Anti-Pattern ❌", "Professional Standard ✅", "Operational Impact"]}
        accessors={["antiPattern", "standard", "impact"]}
        rows={[
          {
            antiPattern: "Cropping away browser header and URL bar",
            standard: "Full-window capture showing browser shell, version, and complete address bar",
            impact: "Proves exact runtime engine and route parameters without ambiguity",
          },
          {
            antiPattern: "Logging 'Broken on phone' without device details",
            standard: "UI defect paired with device Settings/About screen confirming hardware and OS",
            impact: "Enables engineering to reproduce under identical hardware configurations",
          },
          {
            antiPattern: "Comparing mismatched viewports (e.g., 375px vs 768px)",
            standard: "Standardized like-for-like viewports across all comparison captures",
            impact: "Separates viewport layout reflow bugs from rendering engine discrepancies",
          },
          {
            antiPattern: "Attaching single failing screenshot without baseline",
            standard: "Side-by-side composite contrasting failing runtime against approved baseline",
            impact: "Clarifies expected UI behavior without requiring manual secondary testing",
          },
          {
            antiPattern: "Default system filenames like Screenshot_2.png",
            standard: "Canonical naming: App_Module_Scenario_BrowserOrDevice_StepN.ext",
            impact: "Maintains asset searchability and traceability across project repositories",
          },
        ]}
      />

      {/* 9. Execution Verification Checklist */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/SS-Local.png"
        imageAlt="Checklist verification for browser and device visual evidence"
        heading="Browser & Device Evidence Verification Checklist"
        headingLevel="h3"
        id="browser-device-checklist"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            Retain <strong>full browser or operating system chrome</strong>,
            including the address bar, tab title, and system tray.
          </li>
          <li>
            Document explicit <strong>runtime telemetry</strong> (browser build,
            device model, operating system version, display zoom).
          </li>
          <li>
            Construct a <strong>side-by-side comparative composite</strong>{" "}
            aligning the failing context directly against the approved baseline.
          </li>
          <li>
            Ensure <strong>input data, viewport size, and session state</strong>{" "}
            remain identical across comparison captures.
          </li>
          <li>
            Apply standardized <strong>color grammar</strong> (<span style={{ color: "red" }}>Red</span>{" "}
            for defect bounds; <span style={{ color: "blue" }}>Blue</span>{" "}
            for baseline context).
          </li>
        </ul>

        <Callout type="info">
          When dealing with touch-specific failures—such as tap gesture dead zones,
          mobile drawer swipes, or hover-dependent dropdown menus—pair static
          captures with a short screen recording demonstrating the physical tap
          interaction.
        </Callout>
      </CourseContent>

      {/* 10. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-browser-device"
        heading="Browser & Device-Specific Issues"
        headingLevel="h3"
        qaPairs={[
          {
            question:
              "Why must the browser header be included rather than cropping to the page canvas?",
            answer:
              "The browser chrome confirms the exact browser engine, active version, protocol security state, and active tab identity. Cropping it away removes essential environment context and leads to invalid reproduction attempts.",
          },
          {
            question:
              "How should device-specific mobile defects be documented cleanly?",
            answer:
              "Attach the full-screen issue view paired with a second capture of the device Settings > About screen displaying the hardware model and OS build. Keep orientation, viewport dimensions, and user state identical.",
          },
          {
            question:
              "What layout structure provides the most effective visual comparison?",
            answer:
              "A side-by-side composite (Passing Baseline vs. Failing Runtime) with explicit labels along the top (e.g., Chrome 128 macOS vs. Safari 17.3 iOS) and highlighted boundaries on the discrepancy.",
          },
          {
            question:
              "How should intermittent or timing-sensitive browser discrepancies be documented?",
            answer:
              "Reproduce across two distinct environments under identical network conditions. Include the visible system clock or DevTools network timeline, and supplement with a concise screen recording to illustrate race conditions or font flash.",
          },
          {
            question:
              "When should visual evidence expand into browser DevTools panels?",
            answer:
              "When two browsers render differing layouts from identical HTML/CSS source code. Capture the Computed Styles, Box Model, or Console warnings in both browsers to expose vendor-prefixed overrides or unsupported properties.",
          },
          {
            question:
              "What canonical naming convention should be used for cross-platform visual assets?",
            answer:
              "Follow canonical naming: App_Module_Scenario_BrowserOrDevice_StepN.ext (for instance: SwiftPay_Checkout_ButtonRadius_Safari17_Step2.png).",
          },
          {
            question:
              "Why is failing an entire functional test misleading when an issue only occurs in one browser?",
            answer:
              "Because the underlying business logic and API processing work correctly. The defect represents a client compatibility failure rather than broken product functionality, and should be reported as such to maintain accurate reporting metrics.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSBrowserDevice);