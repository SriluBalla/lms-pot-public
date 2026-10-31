import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSPage() {
  const contrastPanels = [
    {
      title: "Superficial Viewport Crops (The Weak Practice)",
      colorClass: "rose",
      content: (
        <ul>
          <li>Crops tightly around a defective component, stripping away headers, navigation, and page breadcrumbs.</li>
          <li>Hides the browser address bar, route parameters, and environment tier markers (DEV, QA, STAGING, PROD).</li>
          <li>Excludes the browser tab title and favicon, confusing identical layouts across multi-tenant instances.</li>
          <li>Forces engineering and triage squads into speculative clarification cycles to identify which view failed.</li>
        </ul>
      ),
    },
    {
      title: "Anchored Page Forensics (The POT™ Standard)",
      colorClass: "teal",
      content: (
        <ul>
          <li>Preserves the complete window context: browser address bar, route path, tab title, and system boundaries.</li>
          <li>Pairs full-page environmental grounding with a secondary magnified inset targeting the defect.</li>
          <li>Structures multi-page user journeys into chronologically numbered composites (1 &rarr; 2 &rarr; 3).</li>
          <li>Maintains uniform display scaling, aligned baseline elements, and strict data sanitization across frames.</li>
        </ul>
      ),
    },
  ];

  const pageForensicsHeaders = [
    "Capture Scope / Strategy",
    "Target Failure Pattern",
    "Observable Environmental Anchors",
    "Diagnostic Triage Value",
  ];

  const pageForensicsAccessors = ["scope", "failure", "anchors", "value"];

  const pageForensicsRows = [
    {
      scope: <strong>Single-Page Anchored Capture</strong>,
      failure: "Inline form validation errors, disabled action buttons, typography truncation, or localized DOM state drops.",
      anchors: "Full browser window, route URL with query params, active tab title, and section container headers.",
      value: "Proves exact execution route and environment while preserving spatial orientation across components.",
    },
    {
      scope: <strong>Dual-Asset Pairing (Full + Inset)</strong>,
      failure: "Sub-pixel layout misalignments, minute icon rendering artifacts, or fine validation text collisions.",
      anchors: "Primary full-window context capture paired with an adjacent magnified crop focused strictly on the defect.",
      value: "Delivers granular diagnostic focus without sacrificing page identity, environment, or route context.",
    },
    {
      scope: <strong>Multi-Page Composite Collage</strong>,
      failure: "Step-bound state drops across sequential wizards (e.g., Cart &rarr; Shipping &rarr; Payment) and session bleed.",
      anchors: "Side-by-side progression labeled (Step 1, Step 2, Step 3) with aligned totals, headers, and identical entity IDs.",
      value: "Maps multi-view user journeys in a single scannable asset, exposing where state diverged across screens.",
    },
    {
      scope: <strong>Comparative Multi-Page Matrix</strong>,
      failure: "Permission and role entitlement leaks, responsive viewport reflow breaks, or localization container clipping.",
      anchors: "Identical routes rendered side-by-side under divergent conditions (Admin vs. Member, EN vs. FR, Mobile vs. Desktop).",
      value: "Exposes authorization discrepancies and design token shifts across equivalent screen views.",
    },
  ];

  const caseStudyHeaders = [
    "Investigation Scenario",
    "Screen Scope & Arrangement",
    "Empirical Telemetry Captured",
    "Root-Cause Finding & Remediation",
  ];

  const caseStudyAccessors = ["scenario", "scope", "evidence", "outcome"];

  const caseStudyRows = [
    {
      scenario: <strong>Settings Disclosure Lockout</strong>,
      scope: "Single Page: Full Window + Inset",
      evidence:
        "Full-page capture displays the active route /settings/profile on Staging with tab title visible; second cropped inset shows button Submit disabled despite all mandatory fields containing valid entries.",
      outcome:
        "Client-side dirty-checking state failed to evaluate an unmasked phone input field; added dirty-state re-evaluation on input blur.",
    },
    {
      scenario: <strong>Inline Validation Contradiction</strong>,
      scope: "Single Page: Full Window + Inset",
      evidence:
        "Registration view shows URL bar and environment tag; inline warning reads 'Must be 8–64 characters' directly adjacent to a 12-character input, with the Submit button disabled.",
      outcome:
        "Validation regex checked byte length rather than character length, rejecting multi-byte Unicode strings; updated schema validation rules.",
    },
    {
      scenario: <strong>Checkout Discount Eviction</strong>,
      scope: "Multi-Page: Sequential Collage (1 → 2 → 3)",
      evidence:
        "Three-page composite (Cart &rarr; Shipping &rarr; Payment) at 100% zoom; thin red bounding box shows promo discount line item present on Cart and Shipping, but missing from Payment totals.",
      outcome:
        "Payment service initialization payload omitted the applied_discounts array during session re-hydration; resolved payload serialization mapping.",
    },
    {
      scenario: <strong>Role Entitlement Access Leak</strong>,
      scope: "Multi-Page: Role Matrix (Role A vs. Role B)",
      evidence:
        "Two side-by-side screens showing the identical feature path; Role A (Editor) correctly shows administrative controls; Role B (Viewer) renders accessible 'Admin' navigation items post-refresh.",
      outcome:
        "Client-side navigation bar evaluated cached localStorage role claims rather than active server session tokens; implemented token re-validation on page mount.",
    },
  ];

  const qaPairs = [
    {
      question: "Why must the browser address bar and tab title remain visible in single-page captures?",
      answer:
        "The browser URL bar and tab title establish page identity, active route parameters, query filters, and the targeted environment tier (DEV, QA, STAGING, PROD). Cropping them away removes location identity, forcing engineering and triage squads to guess which view, build, and tenant produced the failure.",
    },
    {
      question: "How can high-resolution detail be presented without losing broader page context?",
      answer:
        "Apply the dual-asset capture standard: provide one full-page screenshot preserving all anchors (URL, tab, headers, footers), accompanied by a second cropped inset zoomed directly into the defect area. This satisfies environmental provenance while isolating fine typographical or visual flaws.",
    },
    {
      question: "When should a single composite collage be chosen over a multi-file sequential set for multi-page flows?",
      answer:
        "Use a single composite collage for short, linear user journeys spanning up to three or four screens, such as a three-step checkout wizard. If the workflow exceeds four screens, involves dense data grids, or features branching decision paths, transition to a chronologically numbered multi-file sequence (01, 02, 03) to ensure text remains crisp at 100% native scaling.",
    },
    {
      question: "What visual anti-patterns undermine multi-page comparative screenshots?",
      answer:
        "Multi-page comparisons fail when captures use mismatched display zoom levels, unaligned headers, missing step labels, or inverted chronological order. Reviewers must be able to scan horizontally or vertically across aligned baseline elements without cognitive friction.",
    },
    {
      question: "How should sensitive customer records or credentials be handled in full-page captures?",
      answer:
        "Adhere to strict data sanitization rules: mask customer PII, session bearer tokens, and payment credentials using solid neutral fills. Never crop away headers or structural data containers to hide sensitive fields; redact the data values while keeping labels, breadcrumbs, and layout boundaries intact.",
    },
    {
      question: "Can empty whitespace be cropped from a full-page capture?",
      answer:
        "Whitespace that adds no diagnostic value may be cropped, provided surrounding structural anchors—such as section headers, persistent navigation bars, form boundaries, and status indicators—remain completely visible in the frame.",
    },
    {
      question: "Why should detailed step narrative be kept off the screenshot pixels?",
      answer:
        "Screenshots provide visual proof, not narrative documentation. Extensive text callouts clutter the canvas and obscure runtime state. Restrict annotations to concise 2-to-5 word labels and clean bounding boxes, reserving comprehensive step-by-step reproduction instructions for the ticket description.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="ss-page-heading"
        heading="Single and Multiple Page Screenshots: Structural Evidence"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset: Single Page Context */}
      <CourseContent
        id="single-page-issues"
        dataTestId="course-content--single-page-issues"
        ariaLabel="Single Page Screenshot Overview"
        colorClass="lite-blue-r"
        imageSrc="images/lms/issue/screenshot/SS-Page.png"
        imagePosition="right"
        imageAlt="Single Page Screenshot showing complete window context"
        heading="Single Page Screenshot: Contextual Anchoring"
        headingLevel="h3"
      >
        <p>
          When an issue is specific to a single view, capturing the <strong>entire context</strong> is non-negotiable: the full-page view, the <strong>URL address bar</strong>, and the <strong>browser tab</strong>. These anchors establish undeniable proof of page identity, active routing parameters, and deployment environment tier (DEV, QA, STAGING, PROD).
        </p>

        <p>
          Isolating an individual form input or button while cropping away the surrounding interface destroys environmental and spatial orientation. Triage teams are left guessing which modal, route, or tenant produced the anomaly.
        </p>

        <p>
          After capturing the full window, remove only the whitespace that does not contribute to understanding—keeping section headers, parent containers, and navigational landmarks fully visible.
        </p>

        <h4 id="single-page-why">Why This Matters</h4>
        <ul>
          <li>
            <strong>Page Identity:</strong> The URL path, query strings, and tab title prevent confusion across identical multi-tenant layouts and deployment tiers.
          </li>
          <li>
            <strong>Faster Triage:</strong> A clean, fully anchored image allows engineers and triage squads to grasp the runtime failure immediately without clarification cycles.
          </li>
        </ul>
      </CourseContent>

      {/* 3. Mental Model / Contrast Panels */}
      <Columns
        id="page-evidence-contrast"
        heading="Visual Evidence Paradigms: Superficial Crops vs. Anchored Forensics"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastPanels}
      />

      {/* 4. Multi-Scope Diagnostic Specification Matrix */}
      <Table
        id="table-page-forensics"
        heading="Page Capture Scopes & Forensic Targets"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={pageForensicsHeaders}
        accessors={pageForensicsAccessors}
        rows={pageForensicsRows}
      />

      {/* 5. Single Page Examples */}
      <CourseContent
        id="single-page-examples"
        dataTestId="course-content--single-page-examples"
        ariaLabel="Single-page screenshot examples with URL and tab anchors"
        colorClass="lite-blue"
        heading="Single Page Screenshots — Examples"
        headingLevel="h3"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-Page-Example.png"
        imageAlt="Single-page screenshot examples with URL/tab anchors visible"
      >
        <article aria-labelledby="example-single-settings">
          <h4 id="example-single-settings">Settings Disclosure</h4>
          <ul>
            <li>
              <strong>Context:</strong> Active product settings view—URL address bar and browser tab visible to confirm page identity and staging environment tier.
            </li>
            <li>
              <strong>Issue:</strong> <strong>Submit</strong> button disabled after valid inputs are entered across all required fields.
            </li>
            <li>
              <strong>Capture Standard:</strong> One full-page screenshot (with address bar and tab), plus a second cropped inset highlighting the disabled button and its related validation state.
            </li>
          </ul>
        </article>

        <article aria-labelledby="example-single-validation">
          <h4 id="example-single-validation">Inline Validation</h4>
          <ul>
            <li>
              <strong>Context:</strong> Registration form—URL address bar and tab title visible to confirm build tier and route.
            </li>
            <li>
              <strong>Issue:</strong> Inline validation message next to the password field displays: <code>Must be 8–64 characters</code> despite compliant input.
            </li>
            <li>
              <strong>Capture Standard:</strong> Full-page view (with environmental anchors) paired with a cropped inset preserving the field label, error text string, and the visible <strong>Submit</strong> button.
            </li>
          </ul>
        </article>
      </CourseContent>

      {/* 6. Single Page Best Practices */}
      <CourseContent
        id="single-page-best"
        dataTestId="course-content--single-page-best"
        ariaLabel="Best practices for single page screenshots"
        colorClass="lite-blue-r"
        heading="Best Practices (Single Page)"
        headingLevel="h3"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Show URL + Tab:</strong> Keep the browser address bar and active tab title in frame to anchor the page, route parameters, and deployment environment.
          </li>
          <li>
            <strong>Focus the Relevant Section:</strong> Highlight the defect using standardized bounding perimeters while keeping nearby labels and interactive controls visible.
          </li>
          <li>
            <strong>Clean Cropping:</strong> Remove only irrelevant whitespace; never crop away structural anchors, headers, breadcrumbs, or navigation footers.
          </li>
          <li>
            <strong>Concise Annotations:</strong> Apply bounding boxes, directional vectors, and concise labels (2 to 5 words); never occlude surrounding text or UI inputs.
          </li>
        </ul>

        <Callout
          type="tip"
          title="Fastest Win: The Dual-Asset Rule"
          compact
          dataTestId="callout--single-fastest-win"
          listItems={[
            "Capture the full window once to preserve environmental context, then duplicate and crop a second inset copy to magnify the defect area; include both in the defect report.",
          ]}
        />
      </CourseContent>

      {/* 7. Multiple Pages Flow */}
      <CourseContent
        id="multiple-pages"
        dataTestId="course-content--multiple-pages"
        ariaLabel="Multiple Pages Screenshot Overview"
        colorClass="lite-blue"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-Pages.png"
        imageAlt="Multiple Pages Screenshot showing sequential flow"
        heading="Multiple Pages Screenshot: Journey & Progression"
        headingLevel="h2"
      >
        <p>
          When an issue spans several screens, present the flow in a manner that preserves <strong>chronological sequence</strong>, <strong>screen labels</strong>, and <strong>comparability</strong>. The objective is to enable reviewers to evaluate the user journey and cross-screen state mutations at a glance.
        </p>

        <h3 id="multiple-pages-presenting">Presenting Multi-Page Issues</h3>
        <ul>
          <li>
            <strong>Side-by-Side Arrangement:</strong> Place sequential pages in execution order (1 &rarr; 2 &rarr; 3) to demonstrate state progression within a single frame.
          </li>
          <li>
            <strong>Individual Shots in a Numbered Grid:</strong> One screenshot per page, strictly labeled with step sequence, screen name, and operational purpose.
          </li>
          <li>
            <strong>Merged Composite Collage:</strong> Combine assets into a unified composite when doing so enhances side-by-side comparison without sacrificing typographic legibility.
          </li>
        </ul>
      </CourseContent>

      {/* 8. Multiple Pages Examples */}
      <CourseContent
        id="multiple-pages-examples"
        dataTestId="course-content--multiple-pages-examples"
        ariaLabel="Multi-page composite examples arranged in user-flow order"
        colorClass="lite-blue-r"
        heading="Multiple Pages Screenshots — Examples"
        headingLevel="h3"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-MultiPage.png"
        imageAlt="Multi-page composite examples arranged in user-flow order"
      >
        <article aria-labelledby="example-multi-checkout">
          <h4 id="example-multi-checkout">
            Checkout Flow (Cart &rarr; Shipping &rarr; Payment)
          </h4>
          <ul>
            <li>
              <strong>Context:</strong> Three screens placed side-by-side in chronological order (1 &rarr; 2 &rarr; 3).
            </li>
            <li>
              <strong>Issue:</strong> Discount line item is present in Cart, retained in Shipping, but dropped on Payment.
            </li>
            <li>
              <strong>Capture Standard:</strong> Composite maintained at consistent 100% zoom; totals row aligned horizontally across panels; thin highlight boxes isolating discount lines for immediate comparison.
            </li>
          </ul>
        </article>

        <article aria-labelledby="example-multi-permissions">
          <h4 id="example-multi-permissions">
            Permissions Mismatch (Role A vs. Role B)
          </h4>
          <ul>
            <li>
              <strong>Context:</strong> Two screens displaying the identical feature path rendered side-by-side, labeled with role and view name.
            </li>
            <li>
              <strong>Issue:</strong> Role B (Read-Only) gains access to the &ldquo;Admin&rdquo; configuration panel following a manual page refresh.
            </li>
            <li>
              <strong>Capture Standard:</strong> Matching viewport zoom; callouts highlighting navigation bar and access-state divergence; concise captions beneath each panel (Role, Purpose).
            </li>
          </ul>
        </article>
      </CourseContent>

      {/* 9. Multiple Pages Best Practices */}
      <CourseContent
        id="multiple-pages-best"
        dataTestId="course-content--multiple-pages-best"
        ariaLabel="Best practices for multiple pages screenshots"
        colorClass="lite-blue"
        heading="Best Practices (Multiple Pages)"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Keep Order Explicit:</strong> Number each page chronologically (1 / 2 / 3) and provide concise captions indicating the screen name and action goal.
          </li>
          <li>
            <strong>Align Like-for-Like Elements:</strong> Ensure headers, navigation menus, and key data fields align horizontally to facilitate rapid visual scanning.
          </li>
          <li>
            <strong>Maintain Consistent Scaling:</strong> Standardize zoom (100%) and native resolution across all panels so layout elements remain comparable.
          </li>
          <li>
            <strong>Call Out Diffs Minimally:</strong> Isolate subtle changes (labels, calculation totals, button states) using thin bounding boxes rather than heavy, obstructive overlays.
          </li>
          <li>
            <strong>Enforce Canonical File Naming:</strong> Prefix sequential assets chronologically: <code>01-Cart-Summary.png</code>, <code>02-Shipping-Address.png</code>, <code>03-Payment-Totals.png</code>.
          </li>
        </ul>

        <Callout
          type="tip"
          title="Composite Hygiene"
          compact
          dataTestId="callout--multi-composite"
          listItems={[
            "If text becomes unreadable or scales below native resolution after merging into a composite, maintain individual numbered images and attach full-resolution assets.",
          ]}
        />
      </CourseContent>

      {/* 10. Concrete Case Studies Table */}
      <Table
        id="table-page-case-studies"
        heading="Forensic Summary: Single & Multi-Page Case Studies"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={caseStudyHeaders}
        accessors={caseStudyAccessors}
        rows={caseStudyRows}
      />

      {/* 11. Quick Capture Checklist */}
      <CourseContent
        id="ss-checklist"
        dataTestId="course-content--ss-checklist"
        ariaLabel="Quick capture checklist for single and multiple pages"
        colorClass="lite-blue"
        heading="Quick Capture Checklist"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Anchors Visible:</strong> Browser address bar, URL route parameters, tab title, and structural headers/footers remain in frame.
          </li>
          <li>
            <strong>Context + Focus:</strong> Full-window view provided first, accompanied by a focused cropped inset for granular defects where needed.
          </li>
          <li>
            <strong>Sequence Clarity:</strong> For multi-page journeys, screens are arranged and numbered in execution order (1 &rarr; 2 &rarr; 3) at uniform scaling.
          </li>
          <li>
            <strong>Readable Labels:</strong> Annotations are concise (2 to 5 words) and positioned outside bounding borders to avoid occluding data.
          </li>
          <li>
            <strong>Visual Uniformity:</strong> Identical viewport zoom (100%), matching browser theme (light/dark), and consistent aspect ratios maintained throughout.
          </li>
        </ul>

        <Callout
          type="info"
          title="Privacy & Data Sanitization"
          compact
          dataTestId="callout--privacy-redaction"
          listItems={[
            "Redact Personally Identifiable Information (PII), customer records, and authentication credentials before sharing; keep structural table boundaries and UI labels intact.",
          ]}
        />
      </CourseContent>

      {/* 12. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-ss-screenshots"
        heading="Single and Multiple Page Screenshots: Practitioner Inquiries"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SSPage);