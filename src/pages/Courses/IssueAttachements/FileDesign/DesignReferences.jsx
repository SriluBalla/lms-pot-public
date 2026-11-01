import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function DesignReferences() {
  const designMismatchHeaders = [
    "Design Token Seam",
    "Rendered Production Observation",
    "Design Specification Standard",
    "Diagnostic Impact",
  ];
  const designMismatchAccessors = ["seam", "rendered", "spec", "impact"];
  const designMismatchRows = [
    {
      seam: <strong>Button Geometry & Surface Token</strong>,
      rendered: "Action button renders with sharp 0px corners, gray background, and static hover state",
      spec: "Figma design system specifies border-radius: 6px, primary brand blue token, and active hover elevation",
      impact: "Violates design system consistency and degrades primary call-to-action discoverability.",
    },
    {
      seam: <strong>Post-Authentication Landing Route</strong>,
      rendered: "Authenticated session immediately redirects to account settings page",
      spec: "User journey wireframe explicitly defines dashboard overview (/dashboard) as landing state",
      impact: "Breaks user onboarding and contradicts intended functional architecture.",
    },
    {
      seam: <strong>Responsive Viewport Overflow</strong>,
      rendered: "Modal dialog expands to 720px width, forcing primary CTA below the fold on mobile viewports",
      spec: "Responsive specification enforces max-width: 640px and fluid 16px lateral padding",
      impact: "Clips interactive buttons and prevents task completion on smaller viewports.",
    },
    {
      seam: <strong>Typography & Baseline Alignment</strong>,
      rendered: "Body copy renders at computed font-size: 14px with divergent +4px baseline drift",
      spec: "Design token sheet enforces font-size: 16px with line-height: 1.5 across product cards",
      impact: "Creates visual layout shifts and impairs text legibility across card grids.",
    },
    {
      seam: <strong>Keyboard Focus & Accessibility</strong>,
      rendered: "Interactive fields exhibit no visible border ring during tab-key navigation",
      spec: "Design system specifies 2px high-contrast blue focus ring meeting WCAG AA standards",
      impact: "Creates accessibility compliance violations for assistive and keyboard navigation.",
    },
  ];

  const attachmentStandardHeaders = [
    "Artifact Category",
    "Extraction & Packaging Protocol",
    "Diagnostic Objective",
  ];
  const attachmentStandardAccessors = ["category", "protocol", "objective"];
  const attachmentStandardRows = [
    {
      category: <strong>Design File Version & Direct Link</strong>,
      protocol: "Provide the canonical Figma or design system token URL with node ID and commit timestamp",
      objective: "Pins the baseline to an approved specification version, preventing drift against evolving drafts.",
    },
    {
      category: <strong>Side-by-Side Annotated Capture</strong>,
      protocol: "Export dual-panel composition: build vs. design spec with exact pixel or token callouts",
      objective: "Presents verifiable visual proof that eliminates subjective debates between teams.",
    },
    {
      category: <strong>Computed Style Telemetry</strong>,
      protocol: "Capture DevTools Elements/Computed styles pane displaying exact CSS values (hex, px, rem)",
      objective: "Isolates stylesheet specificity overrides from missing design token mappings.",
    },
    {
      category: <strong>Multi-Breakpoint Viewport Matrix</strong>,
      protocol: "Capture interface rendering across standardized viewports (390px, 768px, 1280px)",
      objective: "Identifies the exact breakpoint where responsive layouts collide or overflow.",
    },
  ];

  const qaPairs = [
    {
      question: "Why are design references essential when reporting visual or layout defects?",
      answer: "Screenshots of the running application prove what rendered, but design references prove the intended contract. Without citing approved specifications or design system tokens, layout, typography, and spacing defects risk being dismissed as subjective preferences rather than concrete defects.",
    },
    {
      question: "What is the risk of logging design discrepancies using phrases like 'looks misaligned' or 'feels off'?",
      answer: "Subjective language invites debate and delays triage. Effective reports state exact numeric deltas (for example, computed 14px versus specified 16px, or #0A84FF versus brand token #007AFF), turning cosmetic opinions into measurable technical requirements.",
    },
    {
      question: "How should an issue be documented when an approved design mockup does not exist?",
      answer: "Anchor the expected state to established product patterns: reference the shared design system token repository, analogous features within the application, or platform conventions like Material Design or Web Content Accessibility Guidelines (WCAG).",
    },
    {
      question: "Why must design file links include specific version tags or commit timestamps?",
      answer: "Design files change continuously during active sprints. Citing a live, unpinned design link allows specifications to shift underneath the report. Pinning the exact node identifier, version history, or approved export timestamp preserves the baseline used during testing.",
    },
    {
      question: "How should responsive viewport discrepancies be structured?",
      answer: "Capture the interface at the failing viewport alongside a passing breakpoint. Record the exact viewport dimensions, device pixel ratio, and browser layout ruler to identify whether the defect stems from a missing CSS media query or broken flexbox calculation.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        heading="Design References"
        headingLevel="h2"
        id="design-references-heading"
      />

      {/* 2. Primary Educational Content — CC 1 (lite-blue-r, image on right) */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/Design_Reference.png"
        colorClass="lite-blue-r"
        imageAlt="Design mockups compared with actual implementation"
        heading="Aligns Actual vs Intended"
        id="design-references"
      >
        <section aria-labelledby="design-references">
          <p>
            Defects are not limited to server exceptions or database write failures. When interface
            elements diverge from approved design system tokens, wireframes, or accessibility rules,
            the product breaks its behavioral and visual contract.
          </p>

          <p>
            Attaching design references—such as design system token specifications, versioned Figma
            node links, and side-by-side comparative stills—transforms subjective styling opinions into
            verifiable system mismatches. Anchoring the report to an immutable design baseline allows
            engineering and product teams to isolate the CSS token drift immediately.
          </p>
        </section>
      </CourseContent>

      {/* 3. Standalone Verification Matrix Table */}
      <Table
        id="table-design-mismatch-dimensions"
        heading="Design Token Mismatch Dimensions"
        colorClass="lite-blue"
        headers={designMismatchHeaders}
        accessors={designMismatchAccessors}
        rows={designMismatchRows}
      />

      {/* 4. Production Scenarios */}
      <IssueExample
        heading="Production Scenario: Primary Button Token Discrepancy"
        headingLevel="h3"
        labels={{ evidence: "Design Reference:", why: "Investigation Insight:" }}
        symptom={<>Primary &ldquo;Submit Application&rdquo; button renders with 0px sharp corners, neutral gray background, and no cursor hover feedback.</>}
        evidence={<>Design system token sheet defines <code>btn-primary</code> with <code>border-radius: 6px</code>, <code>background: #0284c7</code>, and <code>elevation: 2px</code> on hover.</>}
        why={<>DevTools inspection proves the button inherited default browser user-agent styles due to an unmapped CSS utility class.</>}
        attach={<><code>submit_button_prod_vs_spec.png</code> + <code>computed_button_styles.txt</code></>}
        issueTitle={<>Retail: Application Submission: Primary action button fails to inherit design token styling</>}
        expectedActual={{
          expected: <>Primary button reflects brand blue token #0284c7 with 6px rounded corners and interactive hover state.</>,
          actual: <>Button displays flat gray surface (#e2e8f0) with 0px corner radius and no hover transition.</>,
        }}
      />

      <IssueExample
        heading="Production Scenario: Post-Authentication Workflow Divergence"
        headingLevel="h3"
        labels={{ evidence: "Design Reference:", why: "Investigation Insight:" }}
        symptom={<>Upon completing user login, the application navigates immediately to the Account Settings page.</>}
        evidence={<>Approved onboarding wireframe flow (v2.4) defines landing target as the main Dashboard overview (/dashboard).</>}
        why={<>Routing configuration maps success redirect to user profile settings instead of the intended overview route.</>}
        attach={<><code>auth_redirect_wireframe.png</code> + <code>login_navigation_trace.har</code></>}
        issueTitle={<>Auth: Login Flow: Post-authentication redirect targets settings route instead of dashboard overview</>}
        expectedActual={{
          expected: <>Successful login redirects the authenticated session to /dashboard per approved onboarding journey.</>,
          actual: <>Session routes to /account/settings, requiring manual user navigation to access the workspace.</>,
        }}
      />

      {/* 5. Educational Content — CC 2 (Alternates to lite-blue, image on left) */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/E-Golden.png"
        colorClass="lite-blue-r"
        imageAlt="Operational standards for design attachments"
        heading="Evidence Standards for Visual and Layout Gaps"
        id="design-evidence-standards"
      >
        <section aria-labelledby="design-evidence-standards">
          <p>
            Vague assertions such as &ldquo;the layout looks wrong&rdquo; create friction between
            product designers and frontend engineers. Establishing high-signal design evidence
            requires objective measurements and verifiable references.
          </p>

          <ul>
            <li>
              <strong>State Measurable Deltas:</strong> Replace adjectives with concrete numeric
              differences: font size (14px vs. 16px), color hex values (#0A84FF vs. #007AFF), or
              container padding (8px vs. 16px).
            </li>
            <li>
              <strong>Preserve Contextual Rulers:</strong> Use DevTools layout overlays, flexbox guides,
              or viewport rulers in screen captures to document misaligned baselines and broken grids.
            </li>
            <li>
              <strong>Verify Across Viewports:</strong> For responsive defects, capture the viewport
              width where layout collapse occurs alongside the adjacent passing breakpoint.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* 6. Standalone Extraction Protocols Table */}
      <Table
        id="table-design-attachment-standards"
        heading="Design Reference Extraction & Delivery Protocols"
        colorClass="lite-blue"
        headers={attachmentStandardHeaders}
        accessors={attachmentStandardAccessors}
        rows={attachmentStandardRows}
      />

      {/* 7. Best Practices Callout */}
      <Callout
        type="tip"
        title="Standards for Design Reference Attachments"
        colorClass="green"
        listItems={[
          "Pin exact specification versions: Cite specific design file node URLs or dated export revisions rather than unversioned project links.",
          "Annotate exact mismatch areas: Use clean bounding boxes to isolate the specific component, spacing gap, or token inconsistency.",
          "Include computed CSS telemetry: Attach DevTools Computed tab excerpts showing line-height, padding, and font-family values.",
          "Document responsive boundaries: Note the exact pixel width (such as 768px) where responsive cards overflow or collide.",
        ]}
      />

      {/* 8. Practitioner Inquiries */}
      <PrsnUttar
        heading="Design References"
        id="qa-design-references"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(DesignReferences);