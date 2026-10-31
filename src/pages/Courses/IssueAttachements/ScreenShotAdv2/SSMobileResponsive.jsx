import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSMobileResponsive() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="mobile-responsive-heading"
        heading="Mobile and Responsive Viewport Visual Evidence"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/SS-Mobile.png"
        imageAlt="Mobile devices and responsive breakpoint rendering"
        heading="Visual Verification Across Mobile Runtimes"
        headingLevel="h3"
        id="mobile-responsive"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <p>
          Documenting defects across handheld touchscreens and fluid web viewports
          requires capturing both <strong>runtime visual rendering</strong> and{" "}
          <strong>environmental telemetry</strong>. Layout presentation and
          interaction handling change across physical screen dimensions, device
          pixel ratios, operating system gesture zones, and active browser
          engines.
        </p>

        <p>
          Textual descriptions such as "broken on mobile" conceal critical
          mechanics. High-fidelity visual captures expose container boundary
          collisions, truncated touch targets, unhandled orientation reflows, and
          native operating system overlays directly at runtime.
        </p>

        <Callout type="warning">
          <strong>The Virtual Viewport Delusion:</strong> Synthetic desktop
          browser resizing (e.g., resizing Chrome DevTools to 375px) only alters
          window dimensions. It never triggers native mobile software keyboards,
          hardware gestures, or operating system background memory throttling.
          Visual verification requires exploring integrated builds on physical
          hardware once software settles.
        </Callout>
      </CourseContent>

      {/* 3. Core Operational Value */}
      <CourseContent
        id="mobile-why-matters"
        colorClass="lite-blue"
        heading="Operational Value of Handheld Visual Evidence"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Deterministic Environmental Scope:</strong> Uncropped status
            bars and explicit device settings eliminate speculation regarding
            whether a breakdown is isolated to an OS version, browser shell, or
            aspect ratio.
          </li>
          <li>
            <strong>Breakpoint Fault Isolation:</strong> Visual evidence captured
            at specific CSS media query boundaries (e.g., 375px, 414px, 768px)
            isolates fluid CSS flex/grid failures from data parsing errors.
          </li>
          <li>
            <strong>Physical Touch and Gesture Validation:</strong> Full-screen
            captures substantiate whether interactive components sit within
            ergonomic thumb reach zones or become trapped beneath operating
            system navigation bars.
          </li>
          <li>
            <strong>Rapid Engineering Reproduction:</strong> Pairing screen
            dimensions, orientation state, and build revisions enables triage
            teams to spin up identical hardware profiles immediately.
          </li>
        </ul>
      </CourseContent>

      {/* 4. Strategic Verification Domains */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/M-Best.png"
        imageAlt="Key failure points across mobile and responsive viewports"
        heading="Primary Failure Modes Across Responsive Interfaces"
        headingLevel="h3"
        id="mobile-watch-for"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Virtual Keyboard Viewport Collisions:</strong> Fixed-position
            containers with <code>overflow: hidden</code> pushed off-screen when
            the native software keyboard expands, trapping action buttons below
            the fold.
          </li>
          <li>
            <strong>Touch Target Compression:</strong> Interactive buttons or
            links compressed below the minimum accessible physical target size
            (44x44px), inducing accidental neighboring taps.
          </li>
          <li>
            <strong>Unresponsive Flexbox and Grid Stacking:</strong> Horizontal
            multi-column cards failing to reflow into a single column at narrow
            breakpoints, inducing horizontal window scrollbars.
          </li>
          <li>
            <strong>Orientation Reflow Breaks:</strong> Rotating from portrait to
            landscape clipping header navigation, hiding modals, or breaking
            infinite list viewports.
          </li>
          <li>
            <strong>Safe Area and Notch Collisions:</strong> Top status bars,
            camera notches, or bottom gesture pills overlapping application navigation
            menus due to missing <code>env(safe-area-inset-*)</code> rules.
          </li>
        </ul>
      </CourseContent>

      {/* 5. Best Practices & Traceability Standards */}
      <CourseContent
        heading="Best Practices for Capturing Mobile Evidence"
        headingLevel="h3"
        id="mobile-capture-practices"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Preserve Full-Screen Hardware Chrome:</strong> Retain the
            native operating system status bar, dynamic island/notch boundary, and
            bottom home indicator bar to substantiate device geometry.
          </li>
          <li>
            <strong>Capture Paired Orientation States:</strong> When investigating
            layout defects, provide side-by-side portrait and landscape captures
            to demonstrate container reflow behavior.
          </li>
          <li>
            <strong>Anchor Environmental Metadata:</strong> Attach a secondary
            snapshot of the device <em>Settings &gt; About</em> screen or display
            active runtime build details in the ticket description.
          </li>
          <li>
            <strong>Document Precise Responsive Breakpoints:</strong> When testing
            web viewports, record the exact CSS pixel width and height (e.g.,
            390x844px) alongside device pixel ratio scaling.
          </li>
          <li>
            <strong>Apply Standardized Visual Grammar:</strong> Use focused bounding
            boxes (<span style={{ color: "red" }}>Red</span> for layout overlap or
            clipping; <span style={{ color: "blue" }}>Blue</span> for baseline
            references) with concise 2–5 word labels.
          </li>
        </ul>

        <Callout type="tip">
          Always paste the exact device model, operating system build, browser
          version, and active viewport dimensions into the ticket body alongside
          the screenshot. Text metadata ensures tickets remain searchable in
          the backlog.
        </Callout>
      </CourseContent>

      {/* 6. Concrete Empirical Case Studies */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/M-Examples.png"
        imageAlt="Empirical examples of mobile and responsive layout defects"
        heading="Empirical Examples and Remediation Paths"
        headingLevel="h3"
        id="mobile-examples"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Action Button Obscured by Soft Keyboard (iOS Safari):</strong>
            <br />
            <em>Defect:</em> Tapping the card number input on an iPhone 14 Pro
            (iOS 17.3) summons the numeric keyboard, pushing the "Complete
            Order" button below the viewport fold with scroll physics disabled.
            <br />
            <em>Evidence:</em> Full-device capture showing the software keyboard
            obscuring the payment container with a red bounding box on the hidden
            CTA region.
            <br />
            <em>Remediation:</em> Replaced fixed pixel containers with dynamic
            viewport units (<code>100dvh</code>) and removed{" "}
            <code>overflow: hidden</code> on the modal wrapper.
          </li>
          <li>
            <strong>Product Grid Overflow at Narrow Breakpoint (Android Chrome):</strong>
            <br />
            <em>Defect:</em> At 360px viewport width on a Galaxy S22, a two-column
            merchandise grid forces horizontal scrolling and pushes the "Add to
            Cart" button off-screen.
            <br />
            <em>Evidence:</em> Uncropped capture displaying horizontal scrollbars
            and clipped pricing text bounded in red.
            <br />
            <em>Remediation:</em> Updated media query breakpoint to reflow
            columns into a single-column layout below 400px.
          </li>
          <li>
            <strong>Orientation Shift Navigation Lock (iPadOS WebKit):</strong>
            <br />
            <em>Defect:</em> Rotating a tablet from landscape to portrait fails to
            collapse the lateral navigation sidebar, obscuring 60% of the data
            table.
            <br />
            <em>Evidence:</em> Paired composite showing landscape (valid) versus
            portrait (nav colliding with data grid) views.
            <br />
            <em>Remediation:</em> Bound navigation collapse triggers to CSS
            orientation media queries rather than static initial-load width
            calculations.
          </li>
          <li>
            <strong>Safe Area Inset Collision (Native iOS Binary):</strong>
            <br />
            <em>Defect:</em> The primary back button on the profile header sits
            directly behind the iOS status bar clock, preventing tap interaction.
            <br />
            <em>Evidence:</em> Device screenshot showing the header text
            colliding with the top native clock and battery icons.
            <br />
            <em>Remediation:</em> Applied native safe area padding (
            <code>safe-area-inset-top</code>) across top navigation headers.
          </li>
        </ul>
      </CourseContent>

      {/* 7. Anti-Patterns & Risk Controls */}
      <CourseContent
        heading="Visual Anti-Patterns in Mobile Evidence"
        headingLevel="h3"
        id="mobile-drawbacks"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Cropping Away Operating System Chrome:</strong> Cutting out
            the status bar, browser address bar, or navigation gestures hides
            device model, screen orientation, and browser engine identity.
          </li>
          <li>
            <strong>Sole Reliance on Synthetic Emulators:</strong> Assuming
            passing checks in desktop DevTools guarantee mobile functionality,
            ignoring touch latency, soft keyboards, and physical gestures.
          </li>
          <li>
            <strong>Omission of Orientation Baselines:</strong> Reporting an
            isolated landscape defect without documenting whether the layout
            renders properly in portrait view.
          </li>
          <li>
            <strong>Unspecified Viewport Dimensions:</strong> Logging responsive
            bugs with generic labels like "tablet view" without recording exact
            CSS pixel measurements.
          </li>
          <li>
            <strong>Neglecting Hardware Scaling:</strong> Failing to note device
            pixel ratio (DPR) or accessibility font-scaling overrides enabled at
            the operating system level.
          </li>
        </ul>

        <Callout type="warning">
          <strong>The Physical Hardware Verification Rule:</strong> While
          desktop emulation provides initial layout feedback during code
          authoring, release-level verification requires tangible execution on
          physical hardware. Native keyboard emergence, haptic interactions, and
          touch responsiveness only exist on physical devices.
        </Callout>
      </CourseContent>

      {/* 8. Structural Comparison Matrix */}
      <HeroTable
        heading="Mobile Evidence Standards vs. Common Anti-Patterns"
        headingLevel="h3"
        id="table-mobile-matrix"
        colorClass="lite-blue"
        headers={["Anti-Pattern ❌", "Professional Standard ✅", "Operational Impact"]}
        accessors={["antiPattern", "standard", "impact"]}
        rows={[
          {
            antiPattern: "Cropping tightly to a clipped button or overlapping label",
            standard: "Full-display capture retaining native OS status bars and navigation rails",
            impact: "Preserves device form factor, aspect ratio, and viewport boundaries",
          },
          {
            antiPattern: "Relying purely on desktop DevTools device toggle",
            standard: "Physical device capture verifying software keyboard and gesture interactions",
            impact: "Exposes true runtime overlay bugs missed by synthetic viewport runners",
          },
          {
            antiPattern: "Logging 'layout broken on phone' without metadata",
            standard: "Explicit documentation: device model, OS build, browser version, and breakpoint",
            impact: "Allows developers to reproduce under identical hardware configurations",
          },
          {
            antiPattern: "Submitting a single static image for an orientation bug",
            standard: "Paired portrait and landscape composite highlighting layout reflow differences",
            impact: "Proves whether layout failures are specific to viewport rotation",
          },
          {
            antiPattern: "Default system filenames like IMG_4092.PNG",
            standard: "Canonical naming: App_Module_Scenario_Breakpoint_Device.ext",
            impact: "Maintains asset searchability across storage repositories and CI records",
          },
        ]}
      />

      {/* 9. Execution Verification Checklist */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/SS-Local.png"
        imageAlt="Checklist verification for mobile responsive captures"
        heading="Mobile Evidence Verification Checklist"
        headingLevel="h3"
        id="mobile-checklist"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            Retain <strong>full display chrome</strong>, including native OS
            status bars, notch regions, and browser address bars.
          </li>
          <li>
            Record explicit <strong>hardware and environmental telemetry</strong>{" "}
            (device model, OS version, browser build, display scaling).
          </li>
          <li>
            Capture both <strong>portrait and landscape</strong> orientations
            when verifying responsive layout reflows.
          </li>
          <li>
            Test and capture the active <strong>software keyboard state</strong>{" "}
            for all form submission and data entry interactions.
          </li>
          <li>
            Apply standardized <strong>color grammar</strong> (<span style={{ color: "red" }}>Red</span>{" "}
            for layout defects; <span style={{ color: "blue" }}>Blue</span>{" "}
            for reference baselines).
          </li>
        </ul>

        <Callout type="info">
          For transient mobile interactions—such as drawer slide-outs, gesture
          swipes, or keyboard dismissal animations—pair static screenshots with
          a concise 10–15 second MP4 screen recording to substantiate interaction
          physics.
        </Callout>
      </CourseContent>

      {/* 10. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-mobile-responsive"
        heading="Mobile and Responsive Viewport Visual Evidence"
        headingLevel="h3"
        qaPairs={[
          {
            question:
              "Why is capturing operating system chrome necessary on mobile screenshots?",
            answer:
              "The native status bar and navigation indicators establish aspect ratio, device generation, safe area boundaries, and OS version. Cropping them away forces engineers to guess the screen geometry.",
          },
          {
            question:
              "Why do desktop browser emulators fail to uncover software keyboard traps?",
            answer:
              "Desktop window resizing alters pixel boundaries but does not spawn an operating system keyboard overlay or trigger native keyboard resize events. On physical hardware, the onscreen keyboard covers 40% to 50% of the viewport, trapping fixed-position buttons.",
          },
          {
            question:
              "How should responsive web breakpoint issues be documented?",
            answer:
              "Document the exact CSS viewport dimensions (e.g., 375x667px) where the layout breaks, paired with captures at adjacent passing breakpoints (e.g., 414px) to pinpoint the exact media query boundary.",
          },
          {
            question:
              "When must evidence include both portrait and landscape views?",
            answer:
              "Whenever an issue involves layout reflow, element stacking, modal presentation, or fixed navigation headers. Providing both orientations proves whether the defect stems from width constraints or general component logic.",
          },
          {
            question:
              "What distinguishes a layout defect from an OS-level scaling defect?",
            answer:
              "Layout defects occur at standard display scaling due to CSS boundary constraints. OS-level scaling defects emerge when user accessibility settings (such as 150% dynamic text enlargement) cause text to clip inside fixed-height buttons.",
          },
          {
            question:
              "What canonical naming convention should be used for mobile visual assets?",
            answer:
              "Follow canonical naming: App_Module_Scenario_Device_Orientation.ext (for example: Retail_Checkout_ButtonOverlapped_iPhone14Pro_Portrait.png).",
          },
          {
            question:
              "How should dynamic mobile touch interactions be documented?",
            answer:
              "Pair an annotated static screenshot highlighting the initial state with a brief screen recording demonstrating gesture interactions, pull-to-refresh mechanics, or touch scrolling.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSMobileResponsive);