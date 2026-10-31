import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSDevTools() {
  const contrastPanels = [
    {
      title: "Isolated UI Screenshots (The Weak Practice)",
      colorClass: "rose",
      content: (
        <ul>
          <li>Captures only the surface symptom (a generic error modal or blank container).</li>
          <li>Hides HTTP status codes, failing API payloads, and CORS rejections.</li>
          <li>Obscures unhandled JavaScript exceptions, line traces, and console warnings.</li>
          <li>Forces engineering into speculative clarification and exploratory log hunts.</li>
        </ul>
      ),
    },
    {
      title: "Side-by-Side DevTools Forensics (The POT™ Standard)",
      colorClass: "teal",
      content: (
        <ul>
          <li>Pairs the runtime visual symptom directly with the underlying technical mechanism.</li>
          <li>Correlates UI failure states with exact HTTP statuses, request IDs, and payloads.</li>
          <li>Exposes unhandled client exceptions and CSS cascade/token overrides in one frame.</li>
          <li>Establishes immutable full-stack evidence that accelerates triage and root-cause repair.</li>
        </ul>
      ),
    },
  ];

  const diagnosticPanelsHeaders = [
    "Diagnostic Panel",
    "Targeted Runtime Failure",
    "Observable Technical Signals",
    "Operational Resolution Value",
  ];

  const diagnosticPanelsAccessors = ["panel", "failure", "signals", "value"];

  const diagnosticPanelsRows = [
    {
      panel: <strong>Console</strong>,
      failure: "Uncaught exceptions, script crashes, and lifecycle errors.",
      signals: "TypeError, null property reads, React unhandled boundaries, source-mapped stack traces.",
      value: "Pinpoints the exact component file and line number executing invalid logic.",
    },
    {
      panel: <strong>Network (Headers & Payload)</strong>,
      failure: "API integration contracts, gateway timeouts, and payload drops.",
      signals: "HTTP 4xx/5xx status codes, request/response JSON bodies, CORS preflight rejections.",
      value: "Separates client-side state bugs from backend service regressions and gateway policy drops.",
    },
    {
      panel: <strong>Network (Timing)</strong>,
      failure: "Latency bottlenecks, race conditions, and hung connections.",
      signals: "DNS lookup, Initial Connection, SSL negotiation, TTFB (Time to First Byte), download duration.",
      value: "Proves infrastructure and serialization delays without subjective speculation.",
    },
    {
      panel: <strong>Elements (Styles & Computed)</strong>,
      failure: "Layout breakage, viewport clipping, and design token drift.",
      signals: "Crossed-out overridden rules, selector specificity chains, box model dimensions, active pseudo-states.",
      value: "Identifies conflicting utility classes and rogue third-party stylesheets instantly.",
    },
    {
      panel: <strong>Application / Storage</strong>,
      failure: "Session corruption, stale cache, and authentication bleed.",
      signals: "LocalStorage keys, SessionStorage drafts, cookie flags (Secure, HttpOnly, SameSite), IndexedDB records.",
      value: "Exposes un-namespaced client storage collisions and multi-tab state contamination.",
    },
  ];

  const caseStudyHeaders = [
    "Scenario & Defect",
    "Runtime Symptom",
    "DevTools Empirical Signal",
    "Full-Stack Root Cause",
  ];

  const caseStudyAccessors = ["scenario", "symptom", "signal", "rootCause"];

  const caseStudyRows = [
    {
      scenario: <strong>Catalog Image Missing</strong>,
      symptom: "Product tile displays a broken asset placeholder.",
      signal: "Network tab shows GET /assets/p123.png returning HTTP 404 with outdated CDN host headers.",
      rootCause: "Deployment pipeline changed the static asset path without running CDN cache invalidation.",
    },
    {
      scenario: <strong>Silent Checkout Rejection</strong>,
      symptom: "Clicking 'Pay Now' displays a generic 'Unable to process' banner.",
      signal: "Network tab shows POST /api/v1/orders returning HTTP 500 with X-Correlation-ID in headers.",
      rootCause: "Backend floating-point precision rounding threw an unhandled arithmetic exception on currency conversion.",
    },
    {
      scenario: <strong>CTA Position Displacement</strong>,
      symptom: "Primary action button drops below the fold on promotional landing pages.",
      signal: "Elements > Computed shows margin: 32px winning specificity from vendor .promo .btn rule over .btn.primary.",
      rootCause: "Unscoped vendor stylesheet introduced high-specificity global class overrides.",
    },
    {
      scenario: <strong>Hollow Dashboard Route</strong>,
      symptom: "Dashboard shell renders navigation and layout, but inner data widgets remain blank.",
      signal: "Console displays TypeError: Cannot read properties of undefined (reading 'map') at AnalyticsGrid.tsx:42.",
      rootCause: "Upstream microservice returned null instead of an empty array [] on new accounts lacking telemetry.",
    },
    {
      scenario: <strong>Staging API Gateway Rejection</strong>,
      symptom: "Feature operates as expected in local development but stalls completely on staging servers.",
      signal: "Network displays OPTIONS preflight returning HTTP 403; response omits Access-Control-Allow-Origin.",
      rootCause: "API gateway security policy omitted staging domain origins from the CORS whitelist configuration.",
    },
  ];

  const qaPairs = [
    {
      question: "Which DevTools panel should be captured when an unexpected UI breakdown occurs?",
      answer:
        "The panel selection depends on the failure hypothesis. Select Console for runtime JavaScript exceptions and broken script bundles; Network for API request/response status codes, headers, and payloads; Elements and Computed for layout collapse and CSS specificity collisions; and Application storage when investigating auth token expiry or session bleed.",
    },
    {
      question: "Why must the browser address bar and viewport remain visible in DevTools captures?",
      answer:
        "The address bar verifies the route path, query parameters, and target environment tier (DEV, QA, STAGE). Cropping out the UI or top navigation removes spatial orientation and forces engineers to guess which view and build generated the telemetry.",
    },
    {
      question: "How should sensitive data, auth tokens, and customer PII be handled in Network captures?",
      answer:
        "Mask or blur authorization bearer tokens, session cookies, and customer identification fields before attaching evidence. Retain the structural schema, endpoint paths, header keys, and JSON parameter names so engineers can replay the request without exposing sensitive runtime data.",
    },
    {
      question: "When should synthetic network throttling or cache disabling be applied during visual capture?",
      answer:
        "Apply 'Disable cache' and explicit throttling profiles (such as Fast 3G or Slow 4G) when isolating cache invalidation failures, asset delivery order, or race conditions. Document any active throttle states in the reproduction notes to ensure repeatable triage conditions.",
    },
    {
      question: "When does a sequential multi-frame composite provide superior evidence over a single side-by-side shot?",
      answer:
        "A multi-frame sequence is required when documenting race conditions, async state transitions, or multi-panel interactions (such as Network preflight OPTIONS followed by a rejected POST). In those cases, chronological panels (Frame 1 → Frame 2 → Frame 3) provide clear diagnostic continuity.",
    },
    {
      question: "How does capturing DevTools side-by-side prevent the 'Zombie Pass' in test execution?",
      answer:
        "A 'Zombie Pass' occurs when the user interface renders an optimistic confirmation banner or returns to a default state while the underlying API call silently fails with an HTTP 500 error. Keeping DevTools open proves whether the transaction actually succeeded across the full stack or merely failed silently beneath the surface.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="ss-devtools-heading"
        heading="Side-by-Side Browser DevTools: Full-Stack Visual Forensics"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="ss-devtools"
        dataTestId="ss-devtools"
        ariaLabel="Side-by-side browser DevTools overview"
        colorClass="lite-blue-r"
        imageSrc="images/lms/issue/screenshot/SS-DevTools.png"
        imagePosition="right"
        imageAlt="UI and Chrome DevTools side by side showing console errors and failed network requests"
      >
        <p>
          Capturing the interface canvas together with browser Developer Tools (DevTools) transforms visible symptoms into undeniable technical proof. When Console exceptions, Network payloads, and CSS selector trees appear in the same frame as the user interface, invisible front-end anomalies become actionable evidence.
        </p>

        <p>
          Rather than reporting vague descriptions such as &ldquo;the button did nothing&rdquo; or &ldquo;the page broke,&rdquo; side-by-side captures expose missing CDN assets, unhandled JavaScript exceptions, HTTP status contract breaches, and stylesheet cascade conflicts in a single view.
        </p>

        <p>
          This method eliminates back-and-forth communication between testing, development, and triage teams. By establishing empirical truth directly from running binaries, issues move straight into triage with the underlying mechanism clearly documented.
        </p>
      </CourseContent>

      {/* 3. Mental Model / Contrast Panels */}
      <Columns
        id="devtools-contrast"
        heading="Visual Evidence Paradigms: Superficial UI Captures vs. Full-Stack Telemetry"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastPanels}
      />

      {/* 4. Panel Specification Matrix */}
      <Table
        id="table-devtools-panels"
        heading="DevTools Diagnostic Panels & Forensic Targets"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={diagnosticPanelsHeaders}
        accessors={diagnosticPanelsAccessors}
        rows={diagnosticPanelsRows}
      />

      {/* 5. Execution Protocols / Best Practices */}
      <CourseContent
        id="ss-devtools-best-practices"
        dataTestId="ss-devtools-best-practices"
        ariaLabel="Best practices for DevTools visual captures"
        heading="Forensic Standards: Capturing Actionable DevTools Telemetry"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-DevTools-Best.png"
        imageAlt="Best practices overlay showing Console, Network, and Styles panels captured with the UI"
      >
        <ul>
          <li>
            <strong>Align the Panel with the Technical Hypothesis:</strong> Target the Console panel for runtime script crashes; Network for HTTP contract verification and payload inspection; Elements and Computed for layout reflows; and Application for storage persistence.
          </li>
          <li>
            <strong>Preserve Environmental Anchors:</strong> Keep the browser address bar, route parameters, environment indicators (DEV, QA, STAGING), and host system timestamps visible to facilitate server log correlation.
          </li>
          <li>
            <strong>Capture Complete Network Context:</strong> Select the failing API transaction and document the complete exchange: HTTP Request method, endpoint URI, response status code, payload body, and response headers containing correlation IDs.
          </li>
          <li>
            <strong>Enforce Stable Execution Conditions:</strong> When isolating caching regressions, check <strong>Disable cache</strong> and execute a hard reload. For latency-sensitive flows, record active network throttling profiles (such as Fast 3G).
          </li>
          <li>
            <strong>Expose CSS Specificity and Box Boundaries:</strong> Expand the <strong>Styles</strong> and <strong>Computed</strong> tabs to expose selector depth, active CSS variables, and inheritance chains overriding expected design tokens.
          </li>
          <li>
            <strong>Maintain Unified Frame Integrity:</strong> Capture the UI symptom and the supporting DevTools telemetry in a single frame rather than attaching disjointed crops.
          </li>
          <li>
            <strong>Apply Minimal, Targeted Annotations:</strong> Use standardized markup—red boxes around status codes, arrows linking buttons to failing endpoints, and concise 2-to-5 word labels—without obscuring surrounding text.
          </li>
          <li>
            <strong>Sanitize Secrets While Preserving Schema:</strong> Mask passwords, session tokens, and customer PII, but leave JSON keys, status codes, and endpoint paths intact to allow reproduction.
          </li>
        </ul>

        <Callout type="danger">
          <strong>Never Crop DevTools Out of Technical Reports:</strong> Cropping away the developer tools preserves only the symptom while discarding the mechanism. Engineering should never be left guessing whether a blank viewport stems from a 500 API failure, an uncaught TypeError, or a CSS visibility rule.
        </Callout>
      </CourseContent>

      {/* 6. Concrete Forensic Case Studies */}
      <Table
        id="table-devtools-case-studies"
        heading="Forensic Case Studies: UI Symptoms vs. DevTools Reality"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={caseStudyHeaders}
        accessors={caseStudyAccessors}
        rows={caseStudyRows}
      />

      {/* 7. Pitfalls and Operational Risks */}
      <CourseContent
        id="ss-devtools-drawbacks"
        dataTestId="ss-devtools-drawbacks"
        ariaLabel="Drawbacks and operational risks of DevTools evidence"
        heading="Operational Pitfalls and Telemetry Risks"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Accidental Secret and PII Exposure:</strong> DevTools request headers and payload tabs can display raw JWT tokens, API keys, and unmasked user records. All sensitive data must be reviewed and sanitized before publishing.
          </li>
          <li>
            <strong>Active Filter Blind Spots:</strong> Active search or log-level filters (such as &ldquo;Errors only&rdquo; or specific regex queries) can hide preceding warnings or relevant preflight calls, presenting an incomplete picture of the failure.
          </li>
          <li>
            <strong>Simulated Environment Drift:</strong> DevTools device emulation and throttling profiles approximate mobile hardware but do not replicate physical touch sensors, mobile OS keyboards, or native memory constraints.
          </li>
          <li>
            <strong>Noise from Third-Party Scripts:</strong> Analytics trackers, marketing tags, and third-party widgets often generate non-critical console warnings that obscure the application&apos;s actual runtime failure.
          </li>
          <li>
            <strong>Missing Source Maps:</strong> Minified production bundles produce obfuscated stack traces (e.g., <code>app.min.js:1:3240</code>). Note when source maps are absent so developers can map traces to source code.
          </li>
          <li>
            <strong>Aggressive Over-Cropping:</strong> Cropping DevTools down to a single error message while excluding the address bar, network tab summary, or page context strips away essential environment markers.
          </li>
          <li>
            <strong>Uncompressed Asset Bloat:</strong> Full-resolution dual-panel captures can exceed attachment size limits in issue tracking systems. Export crisp, lossless PNGs at standard scaling to balance legibility and file size.
          </li>
        </ul>
      </CourseContent>

      {/* 8. Pre-Flight Verification Checklist */}
      <CourseContent
        id="ss-devtools-checklist"
        dataTestId="ss-devtools-checklist"
        ariaLabel="Pre-flight verification checklist for DevTools evidence"
        heading="Pre-Flight Verification Checklist: DevTools Evidence"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            Both the interface symptom and the supporting DevTools panel are visible and legible within a single frame.
          </li>
          <li>
            The browser URL bar, active route parameters, environment label, and host system clock are visible.
          </li>
          <li>
            For Network failures: the specific call is selected, displaying the HTTP method, status code, payload body, and response headers.
          </li>
          <li>
            For Console exceptions: the error stack trace is fully expanded and clearly linked to the triggering UI action.
          </li>
          <li>
            For CSS layout defects: the Elements, Styles, and Computed panes expose active selector rules and specificity overrides.
          </li>
          <li>
            Active throttling or cache configurations (e.g., <em>Disable cache</em>, <em>Fast 3G</em>) are noted in the report body.
          </li>
          <li>
            Authentication headers, session tokens, and customer PII are sanitized while keeping data structures intact.
          </li>
          <li>
            Supporting artifacts (such as HAR archives or <em>Copy as cURL</em> commands) are attached to facilitate local reproduction.
          </li>
        </ul>

        <Callout type="tip">
          <strong>The Ground Truth Axiom:</strong> The UI shows what the user experiences; DevTools reveals what the system executed. Pairing both turns visual reporting into verifiable software telemetry.
        </Callout>
      </CourseContent>

      {/* 9. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-devtools"
        heading="Side-by-Side Browser DevTools: Practitioner Inquiries"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SSDevTools);