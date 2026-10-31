import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function ScreenshotsIntro() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="screenshots-intro-heading"
        heading="Screenshots in Issue Evidence"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="screenshots-intro"
        dataTestId="screenshots-intro"
        ariaLabel="Screenshots introduction"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/Screenshot.png"
        imageAlt="Screenshots"
      >
        <p>
          Screenshots serve as the primary and most decisive form of visual
          issue evidence. A single high-fidelity capture records what written
          summaries often struggle to convey: the defect, the environmental
          context, and the systemic impact in one immediate view.
        </p>

        <p>
          This module examines when screenshots deliver maximum diagnostic value,
          how much of the interface canvas to capture, how to apply standardized
          visual callouts, and how to construct descriptive canonical filenames.
          Following these standards eliminates ambiguity, preserves execution
          context, and enables engineering teams to isolate, reproduce, and
          verify defects without back-and-forth friction.
        </p>

        <p>
          By applying these principles, issue reports deliver self-explanatory,
          verifiable proof that accelerates triage decisions and shortens resolution
          turnaround.
        </p>

        <p>
          A screenshot freezes what was visible at runtime, in the exact
          environment, at that exact moment. Capturing the entire context reveals
          critical details that text-only steps omit: the exact coordinate placement
          of an unhandled error, layout container shifts, or subtle timing artifacts
          that disappear after page navigation.
        </p>

        <p>
          Visual evidence removes subjective debate, avoids repetitive clarification
          cycles, and provides all stakeholders—engineers, product owners, and
          triage teams—with an identical view of the runtime failure. A single
          well-framed capture often replaces paragraphs of speculative explanation,
          ensuring the defect is both documented and demonstrated with empirical
          certainty.
        </p>

        <Callout type="note">
          <strong>A Picture Speaks a Thousand Words:</strong> Visual proof brings
          immediate clarity where verbal descriptions can become vague, incomplete,
          or misinterpreted.
        </Callout>
      </CourseContent>

      {/* 3. Core Operational Value */}
      <CourseContent
        id="why-screenshots"
        dataTestId="why-screenshots"
        ariaLabel="Why include screenshots"
        colorClass="lite-blue"
        imagePosition="left"
        heading="Why Include Screenshots"
        headingLevel="h3"
        imageSrc="images/lms/issue/screenshot/SS-ui.png"
        imageAlt="Why Include Screenshots"
      >
        <ul>
          <li>
            <strong>Eliminating Ambiguity:</strong> Instead of relying on lengthy
            prose or subjective phrasing, a screenshot captures the exact state of
            the interface at runtime. Reviewers do not have to guess which form
            field, button variant, or dialog triggered the failure, drastically
            reducing misinterpretations.
          </li>
          <li>
            <strong>Accelerating Defect Triage:</strong> With direct visual proof,
            engineers and triage teams can pinpoint the root cause immediately
            without round-trip requests for clarification. A single glance reveals
            the trigger, the placement, and the visual outcome, expediting local
            reproduction and component isolation.
          </li>
          <li>
            <strong>Establishing an Immutable System Record:</strong> A capture
            freezes what occurred, where it took place, and the operational
            context of the run. This audit record survives lower-environment
            rebuilds, subsequent commits, and shifting memories, proving invaluable
            during regression tracking and post-mortem investigations.
          </li>
        </ul>

        <p>
          Screenshots establish verifiable, objective evidence. They remove
          speculation, streamline investigation, and preserve system context—saving
          measurable development time throughout the defect lifecycle.
        </p>
      </CourseContent>

      {/* 4. Strategic Capture Scenarios */}
      <CourseContent
        id="when-screenshot-helps"
        dataTestId="when-screenshot-helps"
        ariaLabel="When a screenshot helps most"
        colorClass="lite-blue-r"
        imagePosition="right"
        heading="When a Screenshot Helps Most"
        headingLevel="h3"
        imageSrc="images/lms/issue/screenshot/SS-CrossDevice.png"
        imageAlt="When a Screenshot Helps Most"
      >
        <ul>
          <li>
            <strong>When Responsive Layouts Break:</strong> Misaligned typography,
            overlapping containers, or broken viewport scaling become obvious
            instantly, showing reviewers exactly which elements collide.
          </li>
          <li>
            <strong>When Unhandled Error Messages Occur:</strong> Capturing the
            verbatim message alongside error codes, correlation IDs, and nearby
            screen anchors simplifies server log queries and targeted reproduction.
          </li>
          <li>
            <strong>When Data Binds or Displays Incorrectly:</strong> Showing
            missing or corrupted field values alongside their corresponding UI
            labels clarifies whether the failure stems from layout formatting or
            underlying API payloads.
          </li>
          <li>
            <strong>When Visual Transitions Fail:</strong> Paired before-and-after
            captures prove that user interactions—such as form submissions, toggles,
            or modal dismissals—failed to trigger the expected DOM update.
          </li>
          <li>
            <strong>When Cross-Platform Behavior Diverges:</strong> Side-by-side
            comparisons across operating systems, browsers, or viewports expose
            rendering discrepancies that standard console or server logs never
            surface.
          </li>
        </ul>
      </CourseContent>

      {/* 5. Concrete Real-World Examples */}
      <CourseContent
        id="screenshot-examples"
        dataTestId="screenshot-examples"
        ariaLabel="Illustrative examples for screenshots"
        colorClass="lite-blue"
        imagePosition="left"
        heading="Illustrative Examples"
        headingLevel="h3"
        imageSrc="images/lms/issue/screenshot/SS-Intermittent.png"
        imageAlt="Illustrative Examples"
      >
        <ul>
          <li>
            <strong>Visual Layout Confirmation:</strong> A capture highlights an
            overlapping checkout button and misaligned inputs on a tablet viewport.
            Keeping the application header and breadcrumb trail visible confirms
            the exact route and demonstrates the broken alignment.
          </li>
          <li>
            <strong>Error Dialogs and Popups:</strong> A capture preserves an
            unexpected <code>404 Not Found</code> screen with the browser URL bar
            intact. Retaining query parameters and route paths accelerates server
            log tracing.
          </li>
          <li>
            <strong>Data Rendering and Calculation Discrepancies:</strong> A
            checkout summary highlights missing customer identifiers alongside an
            incorrect tax calculation, confirming a data-binding defect in the
            billing summary card.
          </li>
          <li>
            <strong>Styling and Visual Token Inconsistencies:</strong> A capture
            exposes divergent font weights, incorrect padding, or mismatched theme
            colors against production style standards, helping design systems teams
            isolate CSS token overrides.
          </li>
          <li>
            <strong>Cross-Browser and Multi-Device Variations:</strong>
            <ul>
              <li>
                <strong>Mobile Drawer Collision:</strong> The navigation drawer
                collides with the sticky bottom action bar, rendering the primary
                call-to-action unclickable.
              </li>
              <li>
                <strong>Modal Overlay Blocking:</strong> A dismissed backdrop
                remains active at a high <code>z-index</code>, silently intercepting
                pointer events across the page.
              </li>
              <li>
                <strong>Accessibility and Contrast Deficiencies:</strong> Low
                contrast between text and interactive background tokens fails
                baseline visual accessibility criteria.
              </li>
            </ul>
          </li>
        </ul>

        <Callout type="info">
          For intermittent anomalies, supply an ordered visual sequence (before →
          during → after) to trace state progression. If the defect involves race
          conditions, animation stutter, or rapid DOM teardowns, supplement the
          screenshot with a focused video clip.
        </Callout>
      </CourseContent>

      {/* 6. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="screenshots-intro-qacontent"
        heading="Screenshots in Issue Evidence"
        headingLevel="h3"
        qaPairs={[
          {
            question:
              "When should visual evidence take precedence over a text description?",
            answer:
              "Whenever the defect involves interface state, element collisions, broken typography, or unhandled dialogs. A capture proves the exact rendered state and spatial context without relying on subjective descriptions.",
          },
          {
            question: "How much of the screen canvas must be captured?",
            answer:
              "Include the full application window containing route markers: the address bar, screen titles, parent containers, and nearby state labels. Tight crops that isolate an isolated button remove environmental identity.",
          },
          {
            question: "Why is preserving the URL and environment marker critical?",
            answer:
              "The browser address bar contains routing paths, query parameters, and domain tokens (such as DEV, QA, or PROD). For native mobile applications, the top navigation header provides identical location verification.",
          },
          {
            question:
              "How should multi-step interactions be documented with screenshots?",
            answer:
              "Provide a chronological, ordered sequence (A → B → C). Keep visual callouts focused, avoid clutter, and reference each image step in the written execution sequence.",
          },
          {
            question: "When is a video capture more appropriate than static screenshots?",
            answer:
              "When the failure involves timing-sensitive animations, sub-second screen flicker, loading spinner lockups, or asynchronous race conditions that cannot be conveyed in static frames.",
          },
          {
            question: "What standardized visual highlighting system should be applied?",
            answer:
              "Use red boxes or arrows to pinpoint failures, blue markers for reference points or contextual elements, and green markers for expected or corrected states. Keep pointer lines minimal and avoid obscuring surrounding text.",
          },
          {
            question:
              "What canonical naming convention ensures files are self-explanatory?",
            answer:
              "Follow a structured hierarchy that mirrors the defect: App_Area_Component_DefectSymptom_StepIndex.ext (for instance: Web_Checkout_CartSummary_PromoDiscountMissing_Step2.png).",
          },
          {
            question: "What common visual evidence anti-patterns should be avoided?",
            answer:
              "Aggressively cropped images that obscure page headers, hidden browser URLs, excessive annotations covering UI elements, generic operating system default filenames, and mismatched annotation styles.",
          },
          {
            question: "How can business or operational impact be displayed visually?",
            answer:
              "Ensure calculated subtotals, error badges, or blocked checkout CTAs remain in frame. For mathematical errors, display the broken result alongside the expected source data.",
          },
          {
            question:
              "When are timestamps and system clocks required in visual evidence?",
            answer:
              "Include visible system clocks when investigating time-sensitive logic, such as token expiration windows, scheduled worker jobs, cache TTL invalidations, or timezone shifts.",
          },
          {
            question:
              "How should cross-browser and cross-device defects be structured?",
            answer:
              "Capture comparable viewports using identical test accounts and preconditions. Present them side by side with explicit platform labels (Chrome Desktop, Safari iOS) and focused highlights on the discrepancy.",
          },
          {
            question:
              "How must sensitive customer identifiers and secrets be protected?",
            answer:
              "Redact Personally Identifiable Information (PII), payment numbers, and session authentication tokens prior to attaching. Use synthetic test accounts and seeded test records whenever possible.",
          },
          {
            question:
              "Should developer tooling panels be visible in issue screenshots?",
            answer:
              "Yes, whenever network status codes, console stack traces, or payload inspection provide direct proof of the UI breakdown. Ensure the DevTools pane remains legible without occluding the affected interface.",
          },
          {
            question:
              "How can visual evidence be made accessible to every collaborator?",
            answer:
              "Use high-contrast annotations, avoid color-only indicators by combining colors with text labels, maintain native zoom (75%–100%), and include descriptive text captions directly in the report.",
          },
          {
            question:
              "What image resolution and compression standards should be used?",
            answer:
              "Capture at native display resolution so text stays crisp. Avoid heavy compression artifacts, but do not export uncompressed RAW files that slow down report loading.",
          },
          {
            question: "When should screenshots be omitted entirely?",
            answer:
              "When an issue is strictly backend or headless—such as a scheduled queue delay, a silent database update failure, or an internal microservice timeout. In those scenarios, attach structured JSON payloads and server logs instead.",
          },
          {
            question:
              "How can visual annotations be kept clean and legible?",
            answer:
              "Use minimal rectangular bounding boxes and concise label tags positioned adjacent to, rather than directly on top of, critical form inputs and text.",
          },
          {
            question: "How does a screenshot guarantee reproducible triage?",
            answer:
              "By capturing the environment URL, active user role, form values, and visual error message together, establishing an exact replica of runtime state alongside the written execution steps.",
          },
          {
            question:
              "Can the same screenshot be linked across multiple defect tickets?",
            answer:
              "Only when the defect context, execution route, and symptom are completely identical. If the failure differs in scope or step progression, capture a distinct, context-specific asset.",
          },
          {
            question:
              "What structure produces an informative inline screenshot caption?",
            answer:
              "State the asset reference, interface location, and specific failure: 'Capture B: Checkout summary after promo submission; subtotal remains unchanged and discount line item is missing.'",
          },
          {
            question:
              "How should Before vs After comparisons be formatted?",
            answer:
              "Present two images using identical viewports and framing labeled 'Before' and 'After', or use a unified two-column composite with aligned headings.",
          },
          {
            question:
              "How should visual evidence files be stored and referenced?",
            answer:
              "Upload files using canonical naming conventions directly into the ticket repository or centralized document store, and link each asset directly within the corresponding test step.",
          },
          {
            question:
              "How do screenshots support compliance audits and engineering reviews?",
            answer:
              "They preserve an unalterable, time-stamped record of system behavior that persists through subsequent code deployments, providing empirical traceability for compliance audits and architectural post-mortems.",
          },
        ]}
      />
    </>
  );
}

export default memo(ScreenshotsIntro);