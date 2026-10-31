import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSAccessibility() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="ss-accessibility-heading"
        heading="Accessibility and Assistive Technology Visual Evidence"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/SS-Accessibility.png"
        imageAlt="High-contrast mode and screen reader speech output displayed with the application interface"
        heading="Visual Verification Across Assistive Modalities"
        headingLevel="h3"
        id="ss-accessibility"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <p>
          Documenting accessibility failures requires empirical visual proof of
          how software behaves under <strong>assistive technologies</strong>.
          Standard desktop mouse navigation routinely conceals catastrophic
          accessibility blockers: missing keyboard focus indicators, non-linear
          tabbing sequences, unannounced programmatic states, and color
          differentiation voids.
        </p>

        <p>
          Text descriptions alone fail to communicate spatial disconnects
          between visual DOM focus and underlying screen reader speech output.
          High-fidelity visual evidence freezes accessibility defects against
          formal <strong>WCAG 2.x Success Criteria</strong>, establishing the
          exact failure state across forced-colors modes, screen reader speech
          viewers, and keyboard navigation paths.
        </p>

        <Callout type="warning">
          <strong>The "Visual Pass" Fallacy:</strong> An interface can look
          pristine to sighted mouse users while remaining entirely inoperable for
          keyboard and screen reader users. Visual accessibility testing requires
          verifying the DOM tree, accessible names, programmatic roles, and focus
          boundaries on running binaries.
        </Callout>
      </CourseContent>

      {/* 3. Core Operational Value */}
      <CourseContent
        id="ss-accessibility-why"
        colorClass="lite-blue"
        heading="Operational Value of Accessibility Visual Evidence"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Deterministic Defect Attribution:</strong> Pairing visible UI
            components with screen reader speech viewers (e.g., VoiceOver, NVDA,
            JAWS) provides undeniable proof of missing labels, silent state
            updates, and unannounced error toasts.
          </li>
          <li>
            <strong>Auditable WCAG Alignment:</strong> Anchoring visual defects to
            explicit success criteria (e.g., WCAG 1.4.3 Contrast, WCAG 2.1.2
            No Keyboard Trap) eliminates subjective design debate and targets
            immediate technical remediation.
          </li>
          <li>
            <strong>Legal and Compliance Risk Mitigation:</strong> Visual records
            freeze accessibility barriers across critical user journeys
            (authentication, onboarding, checkout, and account settings) to
            prioritize high-liability compliance gaps.
          </li>
          <li>
            <strong>Immediate Engineering Diagnosis:</strong> Capturing the
            Accessibility pane or DevTools DOM tree alongside the UI exposes
            missing <code>aria-*</code> bindings, invalid roles, and clipped focus
            outlines without requiring secondary triage walkthroughs.
          </li>
        </ul>
      </CourseContent>

      {/* 4. Strategic Verification Domains */}
      <CourseContent
        heading="Primary Failure Modes Across Assistive Interfaces"
        headingLevel="h3"
        id="ss-accessibility-watch-for"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Focus Traps and Lost Tab Navigation:</strong> Modals, slide-out
            drawers, or inline datepickers trapping keyboard focus permanently,
            or focus resetting to document body on escape/submission.
          </li>
          <li>
            <strong>Invisible or Suppressed Focus Indicators:</strong> CSS rules
            such as <code>outline: none</code> or <code>outline: 0</code> stripping
            the active browser focus ring without providing an accessible token
            replacement.
          </li>
          <li>
            <strong>Text and Icon Contrast Collapse:</strong> Critical text
            glyphs or iconography dropping below WCAG AA thresholds (4.5:1 for
            standard text, 3:1 for large text and UI components), especially
            in dark themes or Windows Forced Colors mode.
          </li>
          <li>
            <strong>Silent Dynamic DOM Mutations:</strong> Async alerts, error
            banners, or cart subtotal recalculations that fail to declare{" "}
            <code>aria-live="polite"</code> or <code>assertive</code>, leaving
            non-sighted users unaware of state changes.
          </li>
          <li>
            <strong>Color-Only State Communication:</strong> Status badges,
            validation outlines, or pipeline stages relying exclusively on green
            and red fills without supplemental text labels or unique icons.
          </li>
        </ul>
      </CourseContent>

      {/* 5. Best Practices & Traceability Standards */}
      <CourseContent
        heading="Best Practices for Capturing Accessibility Evidence"
        headingLevel="h3"
        id="ss-accessibility-best-practices"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Capture Assistive Speech Viewers In-Frame:</strong> Display
            the running screen reader speech window (VoiceOver Speech Viewer, NVDA
            Speech Viewer) adjacent to the active UI to verify announced labels,
            roles, and value states.
          </li>
          <li>
            <strong>Map Explicit Keyboard Navigation Paths:</strong> Trace the
            chronological <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> progression
            using numbered sequential index badges (① &rarr; ② &rarr; ③) to document
            tab order discrepancies and focus skips.
          </li>
          <li>
            <strong>Construct Forced-Colors Comparative Composites:</strong> Place
            standard theme rendering side-by-side with Windows Forced Colors
            (High Contrast) or simulated color-vision views to make visual
            washouts undeniable.
          </li>
          <li>
            <strong>Document Objective Color Contrast Ratios:</strong> Include
            the DevTools contrast measurement tooltip or color picker calculation
            showing exact numerical ratios (e.g., <code>2.1:1 (Fails AA)</code>).
          </li>
          <li>
            <strong>Apply Standardized Visual Grammar:</strong> Frame defects with
            focused rectangular bounding boxes (<span style={{ color: "red" }}>Red</span>{" "}
            for inaccessible elements or traps; <span style={{ color: "blue" }}>Blue</span>{" "}
            for baseline anchors or accessible references).
          </li>
        </ul>

        <Callout type="danger">
          <strong>Prioritize Core Functional Journeys:</strong> Accessibility
          blockers in authentication flows, payment checkouts, and primary
          navigation structures carry severe legal and operational liability.
          Triage and remediate blockers in primary journeys before auditing
          cosmetic edge modules.
        </Callout>
      </CourseContent>

      {/* 6. Concrete Empirical Case Studies */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/SS-Accessibility-Examples.png"
        imageAlt="Empirical examples of missing alt text, keyboard traps, and contrast collapses"
        heading="Empirical Examples and Remediation Paths"
        headingLevel="h3"
        id="ss-accessibility-examples"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Modal Dialog Keyboard Trap (Checkout Flow):</strong>
            <br />
            <em>Defect:</em> Activating the shipping address modal captures
            keyboard focus, but pressing <kbd>Tab</kbd> cycles infinitely
            between two inputs without reaching the "Close" or "Save" buttons, and
            pressing <kbd>Esc</kbd> fails to dismiss the dialog.
            <br />
            <em>Evidence:</em> Annotated screenshot displaying the active modal
            with numbered focus path markers trapped within the inner container,
            paired with a short 10-second clip demonstrating failed exit.
            <br />
            <em>Remediation:</em> Implemented ARIA dialog focus management,
            restricting tab loops to active modal controls and binding the{" "}
            <kbd>Esc</kbd> key to modal closure (WCAG 2.1.2).
          </li>
          <li>
            <strong>High-Contrast Text Token Collapse (Primary Action):</strong>
            <br />
            <em>Defect:</em> Enabling Windows High Contrast Mode causes the
            primary "Pay Now" CTA button text to render white over a pure white
            background, rendering the button illegible.
            <br />
            <em>Evidence:</em> Side-by-side composite contrasting standard theme
            rendering against high-contrast mode, with a red bounding box around
            the invisible button text.
            <br />
            <em>Remediation:</em> Added <code>forced-colors: active</code> CSS
            media queries utilizing system color tokens (<code>ButtonText</code>,{" "}
            <code>ButtonFace</code>) (WCAG 1.4.3, WCAG 1.4.6).
          </li>
          <li>
            <strong>Missing Programmatic Name on Form Input:</strong>
            <br />
            <em>Defect:</em> Screen reader speech viewer outputs generic "edit
            text" when tabbing into the account verification input, omitting
            the visual field prompt.
            <br />
            <em>Evidence:</em> Dual capture showing the focused input alongside
            the NVDA Speech Viewer logging empty label output, supported by a
            DevTools Elements inspection showing missing <code>id</code> and{" "}
            <code>for</code> associations.
            <br />
            <em>Remediation:</em> Explicitly bound the visible <code>&lt;label&gt;</code>{" "}
            to the input using matching <code>id</code> attributes and applied{" "}
            <code>aria-describedby</code> for secondary instruction text (WCAG 3.3.2).
          </li>
          <li>
            <strong>Status Discrimination Exclusively by Color:</strong>
            <br />
            <em>Defect:</em> Transaction status badges indicate "Approved" and
            "Declined" using green and red circle badges without textual labels
            or icon differentiation.
            <br />
            <em>Evidence:</em> Deuteranopia color-vision simulator capture
            displaying identical brownish hues across both status chips.
            <br />
            <em>Remediation:</em> Added distinct vector icons (checkmark vs.
            cross) and persistent text labels alongside color tokens (WCAG 1.4.1).
          </li>
        </ul>
      </CourseContent>

      {/* 7. Anti-Patterns & Risk Controls */}
      <CourseContent
        heading="Visual Anti-Patterns in Accessibility Evidence"
        headingLevel="h3"
        id="ss-accessibility-drawbacks"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Cropping Away Surrounding Context:</strong> Isolating an
            unlabeled input field while cropping away section headers and form
            boundaries conceals which workflow is affected.
          </li>
          <li>
            <strong>Documenting Deficiencies Without Criteria:</strong> Submitting
            vague notes like "hard to read" rather than citing explicit WCAG
            checkpoints and empirical contrast ratios.
          </li>
          <li>
            <strong>Omitting the Assistive Output Window:</strong> Claiming an
            image lacks an accessible name without capturing the screen reader
            speech transcript or the DevTools accessibility tree.
          </li>
          <li>
            <strong>Static Captures for Dynamic Focus Jumps:</strong> Attempting
            to illustrate complex focus loops or modal traps with a single static
            screenshot instead of sequential numbered frames or a short clip.
          </li>
          <li>
            <strong>Neglecting Production PII Redaction:</strong> Leaking real
            customer data, account identifiers, or authentication tokens within
            unmasked form fields.
          </li>
        </ul>

        <Callout type="warning">
          <strong>The Synthetic Tooling Limitation:</strong> Automated
          accessibility scanners (e.g., axe-core, Lighthouse) detect only ~30%
          to 40% of WCAG violations. Manual visual exploration—evaluating
          logical reading order, dynamic focus management, and assistive speech
          fidelity—remains essential.
        </Callout>
      </CourseContent>

      {/* 8. Structural Comparison Matrix */}
      <HeroTable
        heading="Accessibility Evidence Standards vs. Common Anti-Patterns"
        headingLevel="h3"
        id="table-accessibility-matrix"
        colorClass="lite-blue"
        headers={["Anti-Pattern ❌", "Professional Standard ✅", "Operational Impact"]}
        accessors={["antiPattern", "standard", "impact"]}
        rows={[
          {
            antiPattern: "Logging 'text hard to read' without measurement",
            standard: "Full-window capture showing DevTools contrast measurement tooltip with exact ratio",
            impact: "Establishes undeniable non-compliance against WCAG 1.4.3 criteria",
          },
          {
            antiPattern: "Reporting screen reader errors without speech logs",
            standard: "Side-by-side capture of the UI element paired with the active Speech Viewer window",
            impact: "Proves exact spoken string and missing ARIA attributes",
          },
          {
            antiPattern: "Single static frame attempting to show a keyboard trap",
            standard: "Numbered sequence or short 10-second video demonstrating cyclic tab focus lock",
            impact: "Allows developers to trace and reproduce focus handling failures immediately",
          },
          {
            antiPattern: "Cropping tightly to a button lacking focus indicator",
            standard: "Full-page capture demonstrating active focus ring absence across neighboring elements",
            impact: "Differentiates component-level styling overrides from global CSS resets",
          },
          {
            antiPattern: "System filenames like ScreenShot_A11y.png",
            standard: "Canonical naming: App_Module_Scenario_WCAG-Criterion_Locale.ext",
            impact: "Ensures evidence remains searchable across compliance audits and defect trackers",
          },
        ]}
      />

      {/* 9. Execution Verification Checklist */}
      <CourseContent
        imageSrc="images/lms/issue/screenshot/SS-Accessibility-Examples.png"
        imageAlt="Checklist verification for accessibility visual evidence"
        heading="Accessibility Evidence Verification Checklist"
        headingLevel="h3"
        id="ss-accessibility-checklist"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            Display the running <strong>screen reader speech viewer</strong> or
            DevTools accessibility tree adjacent to the active component.
          </li>
          <li>
            Record explicit <strong>WCAG Success Criteria</strong> (e.g., 1.1.1,
            1.4.3, 2.1.1, 2.4.7) in the evidence body.
          </li>
          <li>
            Capture <strong>visible focus indicators</strong> or document their
            absence across interactive tab targets.
          </li>
          <li>
            Provide <strong>side-by-side comparative views</strong> when
            evaluating forced-colors or color-deficiency modes.
          </li>
          <li>
            Apply standardized <strong>color grammar</strong> (<span style={{ color: "red" }}>Red</span>{" "}
            bounding boxes for accessibility blockers; <span style={{ color: "blue" }}>Blue</span>{" "}
            for reference baselines).
          </li>
        </ul>

        <Callout type="info">
          For dynamic keyboard interactions—such as focus movement through a
          multi-step wizard or focus return after dismissing a slide-over panel—pair
          an annotated static screenshot with a 10–15 second video clip to capture
          runtime focus progression.
        </Callout>
      </CourseContent>

      {/* 10. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-accessibility"
        heading="Accessibility and Assistive Technology Visual Evidence"
        headingLevel="h3"
        qaPairs={[
          {
            question:
              "Which screen reader tooling produces credible visual evidence for engineering squads?",
            answer:
              "VoiceOver Speech Viewer (macOS/iOS), NVDA Speech Viewer (Windows), or JAWS Speech History. Capturing the speech window in the same frame as the UI provides unambiguous proof of the announced text, roles, and states.",
          },
          {
            question:
              "Why is capturing the browser address bar essential in accessibility tickets?",
            answer:
              "The URL establishes the active route, query parameters, and deployment environment tier (DEV, QA, STAGING, PROD), ensuring engineering reproduces the issue under the identical build and feature flag configuration.",
          },
          {
            question:
              "How should non-sighted reading order issues be captured in static screenshots?",
            answer:
              "Overlay chronological index badges (①, ②, ③) across the interface to contrast the visual reading hierarchy against the actual DOM tab sequence announced by the screen reader.",
          },
          {
            question:
              "When should a video recording accompany static accessibility screenshots?",
            answer:
              "When demonstrating active focus traps, non-linear keyboard tabbing cycles, focus loss on modal dismissal, or dynamic live-region announcements that cannot be conveyed in a single static frame.",
          },
          {
            question:
              "What distinguishes an accessibility defect from a general UI styling flaw?",
            answer:
              "Accessibility defects represent non-compliance with WCAG standards that directly impede assistive technology users—such as missing keyboard focus rings, absence of accessible programmatic names, or sub-threshold contrast ratios.",
          },
          {
            question:
              "What canonical naming convention ensures accessibility assets remain traceable?",
            answer:
              "Follow canonical naming: App_Module_Scenario_WCAG-Criterion_Context.ext (for instance: SwiftPay_Checkout_ModalFocusTrap_WCAG-2-1-2_Desktop.png).",
          },
          {
            question:
              "Why are automated accessibility scores (like Lighthouse) insufficient on their own?",
            answer:
              "Automated scanners only evaluate static DOM attributes, catching approximately 30% to 40% of barriers. They cannot evaluate logical focus progression, keyboard trap traps, or whether alt text accurately describes an image in context.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSAccessibility);