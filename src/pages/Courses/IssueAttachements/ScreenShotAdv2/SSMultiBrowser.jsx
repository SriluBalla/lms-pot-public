import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSMultiBrowser() {
  const contrastPanels = [
    {
      title: "Isolated Browser Captures (The Weak Practice)",
      colorClass: "rose",
      content: (
        <ul>
          <li>Captures an isolated failure in one browser without showing passing baselines.</li>
          <li>Crops away the address bar, navigation shell, and engine version markers.</li>
          <li>Compares mismatched zoom levels, divergent viewports, or differing test accounts.</li>
          <li>Leaves triage squads debating whether the failure is a browser bug or general code defect.</li>
        </ul>
      ),
    },
    {
      title: "Multi-Browser Visual Matrices (The POT™ Standard)",
      colorClass: "teal",
      content: (
        <ul>
          <li>Constructs side-by-side comparative matrices pairing failing engines with passing baselines.</li>
          <li>Preserves top browser chrome, active URL parameters, and exact engine build versions.</li>
          <li>Enforces strict parity: identical viewports, 100% zoom, identical seed data, and synced timestamps.</li>
          <li>Isolates rendering discrepancies (WebKit vs. Blink vs. Gecko) from application business logic.</li>
        </ul>
      ),
    },
  ];

  const browserEngineHeaders = [
    "Rendering Engine / Browser",
    "Primary Divergence Domain",
    "Observable Technical Breakdown",
    "Diagnostic Triage Value",
  ];

  const browserEngineAccessors = ["engine", "domain", "breakdown", "value"];

  const browserEngineRows = [
    {
      engine: <strong>WebKit (Safari / iOS)</strong>,
      domain: "CSS Form Resets & Touch Events",
      breakdown:
        "Stripped border-radii on input buttons, suppressed tap handlers, unhandled hover pseudo-classes, and dynamic viewport unit (dvh) collapses.",
      value:
        "Isolates Apple-specific rendering pipeline and WebKit default styling overrides from design token definitions.",
    },
    {
      engine: <strong>Blink (Chrome / Edge / Opera)</strong>,
      domain: "Compositing & Modern Web APIs",
      breakdown:
        "Subpixel antialiasing differences, aggressive background timer throttling, and divergent HTML5 native constraint validation popups.",
      value:
        "Establishes the de facto Chromium baseline, separating standards-compliant behavior from proprietary fallback logic.",
    },
    {
      engine: <strong>Gecko (Firefox)</strong>,
      domain: "Subpixel Math & Flex/Grid Specs",
      breakdown:
        "Table column subpixel rounding drift (2–4px horizontal crawl), image downscaling blur, and strict flexbox min-width adherence.",
      value:
        "Reveals specification-strict layout calculations that more forgiving Blink engines silently auto-correct.",
    },
    {
      engine: <strong>Cross-Browser Security / CSP</strong>,
      domain: "Mixed Content & CORS Preflight",
      breakdown:
        "Edge surfaces strict mixed-content warning shields or blocks HTTP assets that Chrome loads silently without warnings.",
      value:
        "Exposes varying browser security strictness and Content Security Policy gaps across enterprise deployment tiers.",
    },
  ];

  const caseStudyHeaders = [
    "Investigation Scenario",
    "Browser Comparison Setup",
    "Empirical Telemetry Captured",
    "Root-Cause Finding & Remediation",
  ];

  const caseStudyAccessors = ["scenario", "setup", "evidence", "outcome"];

  const caseStudyRows = [
    {
      scenario: <strong>Button Styling & Border Discrepancy</strong>,
      setup: "Chrome 128 vs. Safari 17.3 vs. Firefox 120",
      evidence:
        "Side-by-side composite of the identical form at 1280x800px; Chrome renders 8px rounded corners; Safari renders square edges; Firefox displays misaligned internal padding.",
      outcome:
        "WebKit default appearance reset was missing, and Firefox evaluated button padding differently; applied explicit button reset tokens with -webkit-appearance: none.",
    },
    {
      scenario: <strong>Dropdown Interaction Inversion</strong>,
      setup: "Blink (Chrome) vs. Gecko (Firefox) vs. WebKit (Safari)",
      evidence:
        "Three-panel composite with browser version headers; Chrome requires a direct pointer click, Firefox opens on hover, and Safari does not open at all.",
      outcome:
        "Custom select component relied on hover-only CSS triggers without binding click event listeners or ARIA expanded states; bound explicit onClick and keyboard handlers.",
    },
    {
      scenario: <strong>Product Image Downscaling Distortion</strong>,
      setup: "Chrome Desktop vs. Firefox on Windows 11",
      evidence:
        "Direct image asset comparison; Chrome displays crisp high-resolution typography; Firefox applies poor bilinear downscaling resulting in blurred product copy.",
      outcome:
        "Firefox downscaling algorithm degraded image quality under flexbox sizing; added explicit object-fit: contain and image-rendering: -webkit-optimize-contrast rules.",
    },
    {
      scenario: <strong>Divergent HTML5 Form Validation</strong>,
      setup: "Chrome 128 vs. Safari 17.3 vs. Edge 128",
      evidence:
        "Same invalid form submission; Chrome renders native inline validation bubble; Safari triggers a generic modal prompt; Edge allows form submission completely.",
      outcome:
        "HTML5 pattern and required attributes behave inconsistently across engines; implemented custom application-level form validation to enforce uniform user feedback.",
    },
  ];

  const qaPairs = [
    {
      question: "What defines a genuine multi-browser defect?",
      answer:
        "A multi-browser defect occurs when identical application code, data payloads, and URL parameters produce divergent rendering, styling, or interaction behaviors across different browser engines (Blink, WebKit, Gecko). The defect is rooted in engine implementation differences rather than backend system state.",
    },
    {
      question: "Why is attaching a single failing browser screenshot considered an anti-pattern?",
      answer:
        "An isolated screenshot showing a broken layout in Safari does not prove a cross-browser bug. It leaves open the possibility that the build was broken everywhere or that the test account had bad data. Pairing the failing engine side-by-side with a passing baseline proves the code executed properly in one engine while failing in another.",
    },
    {
      question: "What visual elements must be visible in multi-browser captures to guarantee credibility?",
      answer:
        "Captures must retain the top browser chrome: the full URL address bar, active tab title, browser brand, and build version. Displaying the Help > About dialog or about:support panel directly in-frame confirms the exact engine version and eliminates reproduction debates.",
    },
    {
      question: "What experimental control variables must remain locked during cross-browser capture?",
      answer:
        "All variables except the browser engine must remain identical: the viewport width and height, display zoom (strictly 100%), authentication credentials, session seed data, network conditions, and time window. Changing multiple variables at once invalidates the comparison.",
    },
    {
      question: "How do side-by-side multi-browser captures support regression defense?",
      answer:
        "They establish an immutable visual record of cross-platform parity. When layout engines release monthly updates, historical multi-browser composites serve as regression baselines to verify that patches hold across future browser versions.",
    },
    {
      question: "When should multi-browser visual evidence expand into browser DevTools?",
      answer:
        "When the same CSS rule renders differently across engines. Open the Elements and Computed tabs in both browsers side-by-side to show selector specificity chains, box model calculations, and overridden vendor properties.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="multi-browser-issues-heading"
        heading="Multi-Browser Issue Screenshots: Cross-Engine Forensics"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="multi-browser-issues"
        dataTestId="course-content--multi-browser-issues"
        ariaLabel="Multi-browser issue screenshots overview"
        colorClass="lite-blue-r"
        imageSrc="images/lms/issue/screenshot/SS-Browsers.png"
        imagePosition="right"
        imageAlt="Multi-browser comparison of an issue across Chrome, Safari, and Firefox"
        heading="Cross-Engine Visual Verification"
        headingLevel="h3"
      >
        <p>
          Multi-browser issues occur when the identical frontend codebase
          executes with divergent visual rendering, layout geometry, or event
          handling across different browser engines. A primary action button
          functions smoothly in Blink (Chrome) but fails to register click
          events in WebKit (Safari), or financial data columns align precisely
          in Edge but drift out of container bounds in Gecko (Firefox).
        </p>

        <p>
          Subjective ticket statements such as &ldquo;the styling looks broken
          on Mac&rdquo; delay remediation. Diagnosing cross-browser
          discrepancies demands <strong>consistent, synchronized visual
          evidence</strong> presented in an aligned matrix that exposes the
          exact engine divergence at runtime.
        </p>

        <Callout type="warning">
          <strong>The Engine Emulation Trap:</strong> Resizing a desktop browser
          window or switching user-agent strings inside DevTools only tests
          viewport responsiveness. It does not load the native WebKit or Gecko
          rendering engines, replicate OS-level font rasterization, or execute
          vendor-specific event loops. Reliable multi-browser evidence requires
          running on actual target browser binaries.
        </Callout>
      </CourseContent>

      {/* 3. Core Operational Value */}
      <CourseContent
        id="multi-browser-why"
        colorClass="lite-blue"
        heading="Operational Value of Multi-Browser Visual Evidence"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Deterministic Engine Fault Isolation:</strong> Side-by-side
            evidence proves that a defect stems from browser engine rendering
            discrepancies rather than backend API payloads or corrupt session
            state.
          </li>
          <li>
            <strong>Accelerated Engineering Remediation:</strong> Capturing
            exact browser build numbers and top chrome markers directs the issue
            immediately to the responsible UI squad without secondary
            reproduction passes.
          </li>
          <li>
            <strong>Preservation of Functional Pass Metrics:</strong> Visual
            proof demonstrates that core business logic succeeded while the
            client layout engine failed, preventing misleading global failure
            metrics.
          </li>
          <li>
            <strong>Immutable Regression Baselines:</strong> Side-by-side
            matrices establish durable benchmarks, ensuring that CSS resets and
            vendor prefixes do not regress during subsequent browser engine
            updates.
          </li>
        </ul>
      </CourseContent>

      {/* 4. Mental Model / Contrast Panels */}
      <Columns
        id="multi-browser-contrast"
        heading="Visual Evidence Paradigms: Isolated Captures vs. Multi-Browser Matrices"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastPanels}
      />

      {/* 5. Engine Divergence Specification Matrix */}
      <Table
        id="table-browser-engines"
        heading="Browser Rendering Engines & Diagnostic Targets"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={browserEngineHeaders}
        accessors={browserEngineAccessors}
        rows={browserEngineRows}
      />

      {/* 6. Recommended Forensic Practices */}
      <CourseContent
        id="multi-browser-best-practices"
        dataTestId="course-content--multi-browser-best-practices"
        ariaLabel="Recommended practices for multi-browser screenshots"
        colorClass="lite-blue"
        heading="Best Practices for Multi-Browser Screenshots"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Preserve Browser Chrome and Headers:</strong> Retain the
            address bar, tab title, and window header. In multi-browser captures,
            top chrome proves which browser engine generated which output.
          </li>
          <li>
            <strong>Lock Viewport and Scale Parity:</strong> Standardize zoom
            strictly at 100% and align viewport dimensions (e.g., 1280x800px)
            identically across all browsers to ensure comparisons evaluate
            rendering, not responsive reflow.
          </li>
          <li>
            <strong>Construct Aligned Comparative Matrices:</strong> Merge
            captures into a unified side-by-side panel (Pass vs. Fail) with
            explicit platform labels (e.g., Chrome 128 macOS vs. Safari 17.3 iOS)
            aligned along the top.
          </li>
          <li>
            <strong>Execute Identical Workflow Preconditions:</strong> Run the
            exact same sequential steps, test accounts, and data payloads
            across all browsers; otherwise differences represent false
            signals.
          </li>
          <li>
            <strong>Apply Standardized Visual Grammar:</strong> Frame defects
            with focused rectangular bounding boxes (<span style={{ color: "red" }}>Red</span>{" "}
            for rendering breaks; <span style={{ color: "blue" }}>Blue</span>{" "}
            for passing baselines) paired with concise 2-to-5 word labels.
          </li>
        </ul>

        <Callout
          type="tip"
          title="Comparison Tip: The Single-Panel Standard"
          compact
          dataTestId="callout--multi-browser-tip"
          listItems={[
            "A single unified image presenting multiple browsers side-by-side delivers instant diagnostic clarity—engineers see the discrepancy immediately without cross-referencing separate files.",
          ]}
        />
      </CourseContent>

      {/* 7. Concrete Case Studies */}
      <CourseContent
        id="multi-browser-examples"
        dataTestId="course-content--multi-browser-examples"
        ariaLabel="Case studies illustrating multi-browser evidence patterns"
        heading="Empirical Examples and Case Studies"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/MB-Examples.png"
        imageAlt="Examples of issues across multiple browsers"
      >
        <Table
          id="table-browser-case-studies"
          heading="Cross-Browser Diagnostic Case Studies"
          headingLevel="h4"
          colorClass="lite-blue"
          headers={caseStudyHeaders}
          accessors={caseStudyAccessors}
          rows={caseStudyRows}
        />
      </CourseContent>

      {/* 8. Operational Pitfalls and Risks */}
      <CourseContent
        id="multi-browser-drawbacks"
        dataTestId="course-content--multi-browser-drawbacks"
        ariaLabel="Drawbacks and operational risks in multi-browser evidence"
        heading="Operational Pitfalls to Avoid"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Single-Browser Isolation:</strong> Submitting a screenshot
            of a broken button in Firefox without showing it functioning in
            Chrome leaves engineering unsure whether the code is broken globally.
          </li>
          <li>
            <strong>Mismatched Viewports and Zoom:</strong> Capturing Chrome at
            100% zoom and Safari at 125% zoom creates false visual layout shifts
            that waste debugging effort.
          </li>
          <li>
            <strong>Cropping Away Platform Identity:</strong> Trimming the browser
            address bar or version header strips away the technical proof needed
            to identify the rendering engine.
          </li>
          <li>
            <strong>Data Payload Drift:</strong> Testing one browser with a long
            customer name and another with a short name confuses container
            truncation with browser-specific font wrapping.
          </li>
          <li>
            <strong>Default Operating System Filenames:</strong> Uploading
            generic names like <code>Screenshot_1.png</code> and{" "}
            <code>Screenshot_2.png</code> breaks traceability when assets are
            downloaded locally.
          </li>
        </ul>

        <Callout type="warning">
          <strong>The Variable Control Rule:</strong> When constructing
          cross-browser evidence, change exactly one variable: the browser
          engine. If the URL, account, session state, zoom level, or window
          dimensions differ, the comparison is technically invalid.
        </Callout>
      </CourseContent>

      {/* 9. Pre-Flight Verification Checklist */}
      <CourseContent
        id="multi-browser-checklist"
        dataTestId="course-content--multi-browser-checklist"
        ariaLabel="Pre-flight verification checklist for multi-browser evidence"
        heading="Pre-Flight Verification Checklist"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Local.png"
        imageAlt="Checklist verification for multi-browser visual evidence"
      >
        <ul>
          <li>
            All comparative frames retain <strong>browser chrome</strong>,
            address bars, and version identifiers.
          </li>
          <li>
            Viewport dimensions, <strong>100% display zoom</strong>, and system
            scaling are identical across all compared browsers.
          </li>
          <li>
            Both the <strong>failing browser</strong> and the <strong>passing
            baseline browser</strong> appear in the comparative view.
          </li>
          <li>
            Identical test accounts, input parameters, and seed records are
            used throughout.
          </li>
          <li>
            Assets adhere to structured canonical naming:{" "}
            <code>App_Module_Scenario_BrowserMatrix_StepN.ext</code>.
          </li>
          <li>
            Annotations follow standardized visual grammar (<span style={{ color: "red" }}>Red</span>{" "}
            for defect bounds; <span style={{ color: "blue" }}>Blue</span>{" "}
            for passing baselines).
          </li>
        </ul>

        <Callout type="info">
          For cross-browser interaction anomalies—such as drag-and-drop failures,
          touch gesture misfires, or hover-only dropdown locks—pair the
          annotated side-by-side image with a short screen recording
          demonstrating the event handler failure.
        </Callout>
      </CourseContent>

      {/* 10. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-multi-browser"
        heading="Multi-Browser Issue Screenshots"
        headingLevel="h3"
        data-testid="qacontent--multi-browser"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SSMultiBrowser);