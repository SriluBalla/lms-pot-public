import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function ErrorMessages() {
  const contrastPanels = [
    {
      title: "Superficial Error Crops (The Weak Practice)",
      colorClass: "rose",
      content: (
        <ul>
          <li>Crops tightly around a floating toast or error banner, stripping out all surrounding inputs and controls.</li>
          <li>Pastes generic summaries like &ldquo;Submit failed&rdquo; without the verbatim message string, error code, or correlation ID.</li>
          <li>Conceals whether the notification is an inline field validation, a transient toast, a top banner, or an active modal.</li>
          <li>Forces engineering into speculative clarification and exploratory server log hunts without an execution anchor.</li>
        </ul>
      ),
    },
    {
      title: "Contextual Error Forensics (The POT™ Standard)",
      colorClass: "teal",
      content: (
        <ul>
          <li>Preserves the complete interface context: the active trigger action, parent container, and surrounding input fields.</li>
          <li>Pairs visual notification placement directly with verbatim error strings, HTTP status codes, and server trace IDs.</li>
          <li>Retains environmental anchors (browser URL bar, route parameters, and host system clock/timezone) in frame.</li>
          <li>Establishes immutable full-stack telemetry that maps directly to backend exceptions and client validation logic.</li>
        </ul>
      ),
    },
  ];

  const notificationPatternHeaders = [
    "Notification Pattern",
    "Targeted Runtime Failure",
    "Observable Technical Signals",
    "Diagnostic Triage Value",
  ];

  const notificationPatternAccessors = ["pattern", "failure", "signals", "value"];

  const notificationPatternRows = [
    {
      pattern: <strong>Inline Field Alert</strong>,
      failure: "Client-side schema validation mismatches, regex rejections, or type bounds.",
      signals: "Red border highlights around specific inputs, helper text below the field, active focus rings.",
      value: "Pinpoints the exact form control and validation boundary rejecting user input.",
    },
    {
      pattern: <strong>Transient Toast / Snackbar</strong>,
      failure: "Asynchronous worker failures, network gateway timeouts, or background task rejections.",
      signals: "Self-dismissing notification containers, countdown progress bars, UUID correlation IDs.",
      value: "Identifies non-blocking background transaction failures that occur after user interaction.",
    },
    {
      pattern: <strong>Persistent Banner / Alert Bar</strong>,
      failure: "Session-level authorization drops, tenant maintenance locks, or system-wide outage flags.",
      signals: "Top-level sticky viewport container, dismissible close icons, role or permission status tags.",
      value: "Separates route-level and tenant-level blocks from localized form component errors.",
    },
    {
      pattern: <strong>Modal Dialog Lockout</strong>,
      failure: "Authentication token expiration, unhandled 5xx exceptions, or critical workflow gates.",
      signals: "High z-index backdrop overlay, trapped pointer focus, primary retry or sign-in CTA buttons.",
      value: "Documents hard user journey blocks that interrupt navigation and require explicit dismissal.",
    },
  ];

  const caseStudyHeaders = [
    "Investigation Scenario",
    "Error Presentation & Placement",
    "Full-Stack Telemetry Captured",
    "Root-Cause Finding & Remediation",
  ];

  const caseStudyAccessors = ["scenario", "placement", "evidence", "outcome"];

  const caseStudyRows = [
    {
      scenario: <strong>Form Submission Rejection</strong>,
      placement: "Inline Validation Alert",
      evidence:
        "Filled form view shows email field highlighted in red with inline copy 'Invalid email' below the field, the Submit button active, and the parent section header visible.",
      outcome:
        "Client-side regex rejected RFC-compliant sub-domain email addresses; aligned client schema validation with backend email parser.",
    },
    {
      scenario: <strong>Profile Persistence Stoppage</strong>,
      placement: "Transient Toast with Trace ID",
      evidence:
        "Save button click state paired with top-right toast displaying 'Something went wrong. ID: 6f2a-89bc', host clock timestamp 14:02:15 EDT, and browser URL visible.",
      outcome:
        "Infrastructure engineering queried distributed logs using correlation ID 6f2a-89bc; resolved an internal gRPC microservice timeout.",
    },
    {
      scenario: <strong>Post-MFA Session Expiry</strong>,
      placement: "Modal Dialog Lockout",
      evidence:
        "OTP verification screen shows submitted code, immediate transition to modal displaying 'Session expired', system taskbar clock at 10:14:00, and auth endpoint in DevTools.",
      outcome:
        "Redis session token TTL was configured to 30 seconds instead of 300 seconds; lengthened token lifespan and updated dialog copy with a retry CTA.",
    },
    {
      scenario: <strong>Restricted Admin Route Block</strong>,
      placement: "Sticky Viewport Banner",
      evidence:
        "Navigation to /admin displays persistent red top banner reading 'Access denied', complete browser address bar, user role tag 'Viewer' in header, and active route breadcrumbs.",
      outcome:
        "Role-based access control (RBAC) mapping omitted route permissions for the Viewer tier; corrected gateway policy and added a 'Request Access' button.",
    },
  ];

  const qaPairs = [
    {
      question: "What makes an error message screenshot credible and actionable to engineering?",
      answer:
        "A credible capture proves the trigger, visual placement, and verbatim error text in a single frame. Including request IDs, correlation UUIDs, HTTP status codes, and synchronized timestamps allows developers to connect visual interface symptoms directly with backend server traces without speculative log filtering.",
    },
    {
      question: "How should visual scope be selected between toasts, inline alerts, banners, and modals?",
      answer:
        "Always capture the error component in situ alongside surrounding interface landmarks. For inline alerts, keep form labels and the active submit button visible; for toasts, keep the parent page and trigger action in frame; for modals, retain the backdrop and browser address bar. When fine error typography requires magnification, apply the dual-asset rule: attach a full-window context capture paired with a magnified crop.",
    },
    {
      question: "Why must the verbatim text of an error message be pasted into the defect ticket alongside the image?",
      answer:
        "Pasting the exact error string verbatim ensures the defect is indexed and searchable across bug trackers, alert dashboards, and code repositories. It enables automated duplicate detection, allows engineers to search the codebase for the exact string or translation key, and preserves accessibility for screen readers.",
    },
    {
      question: "When does a screen recording provide superior evidence over a static screenshot for errors?",
      answer:
        "A screen recording is required when errors are transient (such as auto-dismissing toasts lasting under 3 seconds), trigger dynamic interface flicker, or result from asynchronous race conditions across multiple steps. In those scenarios, attach a concise 10-to-20 second recording paired with an annotated still frame capturing the peak error state.",
    },
    {
      question: "How do synchronized timestamps accelerate error triage across distributed systems?",
      answer:
        "Timestamps ground user-visible client failures in absolute time, allowing backend engineers to align the failure with distributed server logs, microservice traces, cron worker schedules, and deployment rollouts. Specifying the host clock, timezone offset (e.g., UTC, EDT), and on-screen application timestamps eliminates multi-hour log search windows.",
    },
    {
      question: "How should customer PII and sensitive data be handled when capturing error screens?",
      answer:
        "Adhere to strict data sanitization rules: mask customer passwords, credit card numbers, personal identity fields, and authorization bearer tokens with solid neutral fills. Never redact structural field names, JSON parameter keys, error codes, or trace UUIDs, as these are mandatory for technical root-cause reproduction.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="errors-notifications-heading"
        heading="Error Message Screenshots: Contextual Forensics"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="errors-notifications"
        dataTestId="course-content--errors-notifications"
        ariaLabel="Error Message Screenshots Overview"
        colorClass="lite-blue-r"
        imageSrc="images/lms/issue/screenshot/ErrMess.png"
        imagePosition="right"
        imageAlt="Error messages example showing context and placement"
        heading="Contextual Error Forensics"
        headingLevel="h3"
      >
        <p>
          When capturing an error notification, the diagnostic value is not found in the error text alone—it resides in the <strong>message combined with its surrounding operational context</strong>. Tight crops that isolate a floating dialog or error label destroy vital clues: the input fields that contained invalid values, the button that dispatched the request, and the surrounding UI container.
        </p>

        <p>
          Documentation, acceptance criteria, and bug summaries express human expectations; running binaries dictate empirical truth. Capturing the complete interface canvas turns an ambiguous visual warning into an undeniable, actionable defect report.
        </p>

        <p>
          Preserving environmental anchors—including the browser address bar, route parameters, and host system clocks—connects visible frontend failure states with underlying backend exceptions and API contracts.
        </p>

        <h4 id="why-context-matters">Why Context Matters for Error Message Screenshots</h4>
        <ul data-testid="list--why-context">
          <li>
            <strong>Deterministic Reproduction:</strong> Proves the exact form inputs, interaction trigger, and component placement that produced the runtime exception.
          </li>
          <li>
            <strong>Root-Cause Diagnosis:</strong> Clarifies whether the notification is an inline field validation, an asynchronous toast, a sticky viewport banner, or a blocking modal dialog.
          </li>
          <li>
            <strong>Quality &amp; Design Consistency:</strong> Confirms whether error copy, typography tokens, visual tone, and action CTAs conform to established design system standards.
          </li>
        </ul>
      </CourseContent>

      {/* 3. Mental Model / Contrast Panels */}
      <Columns
        id="error-evidence-contrast"
        heading="Visual Evidence Paradigms: Superficial Crops vs. Contextual Telemetry"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastPanels}
      />

      {/* 4. Notification Pattern Specification Matrix */}
      <Table
        id="table-notification-patterns"
        heading="Error Notification Patterns & Diagnostic Targets"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={notificationPatternHeaders}
        accessors={notificationPatternAccessors}
        rows={notificationPatternRows}
      />

      {/* 5. Recommended Best Practices */}
      <CourseContent
        id="error-best-practices"
        dataTestId="course-content--error-best-practices"
        ariaLabel="Best Practices for Error Message Screenshots"
        colorClass="lite-blue"
        heading="Best Practices for Error Message Screenshots"
        headingLevel="h3"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/GoodError.png"
        imageAlt="Recommended error capture method showing full context"
      >
        <ul>
          <li>
            <strong>Capture Full Error Text:</strong> Expand truncated containers, multi-line alerts, tooltips, and &ldquo;View details&rdquo; accordions before capturing to ensure zero text is clipped.
          </li>
          <li>
            <strong>Prove the Interaction Trigger:</strong> Frame the input controls and interactive actions involved (e.g., the clicked <strong>Submit</strong> button with completed form inputs visible).
          </li>
          <li>
            <strong>Display Placement in Context:</strong> Make the structural notification container obvious—preserving surrounding landmarks to distinguish toasts, inline alerts, top banners, and modal dialogs.
          </li>
          <li>
            <strong>Preserve Server Metadata:</strong> Keep on-screen error codes, HTTP status badges, correlation IDs, and request trace UUIDs legible in the capture.
          </li>
          <li>
            <strong>Paste Verbatim Strings in the Ticket:</strong> Copy the exact error text into the defect description to support keyword indexing, duplicate detection, and codebase searches.
          </li>
          <li>
            <strong>Ground Time-Sensitive Errors:</strong> For session timeouts, MFA expirations, and rate limits, keep the operating system clock, timezone offset, and application timestamps visible in frame.
          </li>
        </ul>

        <Callout type="warning" title="Common Pitfalls to Avoid" compact>
          Avoid aggressive crops that isolate error text while removing parent forms, submitting tickets with only pasted text and no visual proof, and cropping away the browser address bar.
        </Callout>
      </CourseContent>

      {/* 6. Concrete Case Studies */}
      <CourseContent
        id="error-examples"
        dataTestId="course-content--error-examples"
        ariaLabel="Examples for Error Message Screenshots"
        colorClass="lite-blue-r"
        heading="Examples &amp; Forensic Case Studies"
        headingLevel="h3"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/BadError.png"
        imageAlt="Ineffective error capture method contrasted with full-stack evidence"
      >
        <Table
          id="table-error-case-studies"
          heading="Diagnostic Error Case Studies"
          headingLevel="h4"
          colorClass="lite-blue"
          headers={caseStudyHeaders}
          accessors={caseStudyAccessors}
          rows={caseStudyRows}
        />
      </CourseContent>

      {/* 7. Pitfalls and Operational Anti-Patterns */}
      <CourseContent
        id="error-pitfalls-section"
        dataTestId="course-content--error-pitfalls"
        ariaLabel="Common mistakes when capturing error messages"
        heading="Operational Pitfalls in Error Evidence"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Over-Cropping to Isolated Error Text:</strong> Cropping away the URL bar, navigation breadcrumbs, and form fields strips away spatial orientation and environmental context.
          </li>
          <li>
            <strong>Omitting Server Correlation Telemetry:</strong> Ignoring visible request IDs, trace hashes, or HTTP status codes forces backend teams into speculative log hunts across distributed clusters.
          </li>
          <li>
            <strong>Unrecorded Temporal Context:</strong> Documenting session expiration or token rejection dialogs without visible system clocks prevents developers from distinguishing logic defects from local clock drift.
          </li>
          <li>
            <strong>Missing Input Values:</strong> Capturing a validation error message without showing the data values entered into the input fields prevents accurate boundary reproduction.
          </li>
          <li>
            <strong>PII &amp; Credential Exposure:</strong> Leaving real passwords, session JWTs, or customer personal data visible in captures violates privacy policies. Always redact secrets with clean neutral fills.
          </li>
        </ul>

        <Callout type="tip">
          <strong>The Dual-Asset Rule:</strong> If an error message font is small or dense, attach a full-window screenshot to establish route and environment identity, paired with a second cropped inset focusing sharply on the error component.
        </Callout>
      </CourseContent>

      {/* 8. Pre-Flight Verification Checklist */}
      <CourseContent
        id="error-checklist-section"
        dataTestId="course-content--error-checklist"
        ariaLabel="Pre-flight verification checklist for error screenshots"
        heading="Pre-Flight Verification Checklist: Error Evidence"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            The full error message text is completely legible and expanded without truncation.
          </li>
          <li>
            The interaction trigger (clicked button, toggled switch, unmounted field) and surrounding form values remain visible in frame.
          </li>
          <li>
            The structural notification pattern (inline alert, toast, banner, or modal) is identifiable within the surrounding layout.
          </li>
          <li>
            Browser URL address bar, route parameters, and deployment environment tier (DEV, QA, STAGING) are clearly visible.
          </li>
          <li>
            Server-side metadata—such as error codes, correlation IDs, and HTTP status codes—are preserved and legible.
          </li>
          <li>
            For time-sensitive failures, host system clocks and timezone offsets are visible.
          </li>
          <li>
            The verbatim error message string is copied into the ticket text body for search indexing.
          </li>
          <li>
            Customer PII, authentication tokens, and secrets are sanitized while keeping data structures intact.
          </li>
        </ul>

        <Callout type="tip">
          <strong>The Ground Truth Rule:</strong> An error message describes what the application thinks happened; the surrounding context and telemetry prove what the system actually executed.
        </Callout>
      </CourseContent>

      {/* 9. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-error-messages"
        heading="Error Message Screenshots: Practitioner Inquiries"
        headingLevel="h3"
        data-testid="qacontent--error-messages"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ErrorMessages);