import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SSPage() {
  return (
    <>
      {/* SINGLE PAGE */}
      <hr />
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/SS-Page.png`}
        imageAlt="Single Page Screenshot"
        heading="Single Page Screenshot"
        headingLevel="h1"
        id="single-page-issues"
        data-testid="course-content--single-page-issues"
      >
        <section
          aria-labelledby="single-page-issues"
          data-testid="section--single-page-issues"
        >
          <p>
            When the issue is specific to one page, capture the{" "}
            <strong>entire context</strong>: the full-page view, the{" "}
            <strong>URL</strong>, and the <strong>browser tab</strong>. These
            establish precise location, page identity, and environment. After
            capture, remove only the whitespace that doesn’t aid
            understanding—keep anchors visible.
          </p>
        </section>

        <h3 id="single-page-why">Why This Matters</h3>
        <section
          aria-labelledby="single-page-why"
          data-testid="section--single-page-why"
        >
          <ul>
            <li>
              <strong>Page identity:</strong> URL + tab prevent confusion across
              similar layouts and multiple environments (Dev/QA/Prod).
            </li>
            <li>
              <strong>Faster triage:</strong> A clean, anchored image lets
              reviewers grasp the problem quickly.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* SINGLE PAGE — Examples */}
      <CourseContent
        colorClass="course-color"
        imageSrc={`images/lms/issue/screenshot/SS-Page-Example.png`}
        imageAlt="Single-page screenshot examples with URL/tab anchors visible"
        heading="Single Page Screenshots — Examples"
        headingLevel="h3"
        id="single-page-examples"
        data-testid="course-content--single-page-examples"
      >
        <section
          aria-labelledby="single-page-examples"
          data-testid="section--single-page-examples"
        >
          <article aria-labelledby="example-single-settings">
            <h4 id="example-single-settings">Settings Disclosure</h4>
            <ul>
              <li>
                <strong>Context:</strong> {`{Product X}`} — URL and tab shown
                for page identity.
              </li>
              <li>
                <strong>Issue:</strong> <strong>Submit</strong> button disabled
                after valid input.
              </li>
              <li>
                <strong>Capture:</strong> One full-page screenshot (with address
                bar + tab), plus a second cropped inset highlighting the
                disabled button and related field.
              </li>
            </ul>
          </article>

          <article aria-labelledby="example-single-validation">
            <h4 id="example-single-validation">Inline Validation</h4>
            <ul>
              <li>
                <strong>Context:</strong> Registration form — URL and tab
                visible to confirm environment.
              </li>
              <li>
                <strong>Issue:</strong> Inline message next to the password
                field: <code>Must be 8–64 characters</code>.
              </li>
              <li>
                <strong>Capture:</strong> Full page (with anchors) + a cropped
                shot still showing the field label, error text, and the visible{" "}
                <strong>Submit</strong> button.
              </li>
            </ul>
          </article>
        </section>
      </CourseContent>

      <CourseContent
        colorClass="best-practices"
        heading="Best Practices (Single Page)"
        headingLevel="h3"
        id="single-page-best"
        data-testid="course-content--single-page-best"
      >
        <section
          aria-labelledby="single-page-best"
          data-testid="section--single-page-best"
        >
          <ul>
            <li>
              <strong>Show URL + Tab:</strong> Keep the address bar and tab
              title in frame to anchor the page and environment.
            </li>
            <li>
              <strong>Focus the relevant section:</strong> Highlight the defect
              while keeping nearby labels/controls visible.
            </li>
            <li>
              <strong>Clean cropping:</strong> Remove only irrelevant
              whitespace; never crop away anchors or headers/footers.
            </li>
            <li>
              <strong>Concise annotations:</strong> Boxes/arrows/labels with 3–7
              words; avoid covering the defect.
            </li>
          </ul>
        </section>

        <Callout
          type="tip"
          title="Fastest Win"
          compact
          dataTestId="callout--single-fastest-win"
          listItems={[
            "Capture once, then duplicate and crop a second copy to zoom the problem area; include both in the ticket.",
          ]}
        />
      </CourseContent>

      <hr />
      {/* MULTIPLE PAGES */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/SS-Pages.png`}
        imageAlt="Multiple Pages Screenshot"
        heading="Multiple Pages Screenshot"
        headingLevel="h1"
        id="multiple-pages"
        data-testid="course-content--multiple-pages"
      >
        <section
          aria-labelledby="multiple-pages"
          data-testid="section--multiple-pages"
        >
          <p>
            If the issue spans several screens, present the flow in a way that
            preserves <strong>sequence</strong>, <strong>labels</strong>, and{" "}
            <strong>comparability</strong>. Your goal is to let reviewers see
            the user journey and the change across pages at a glance.
          </p>

          <h3 id="multiple-pages-presenting">Presenting Multi-Page Issues</h3>
          <ul>
            <li>
              <strong>Side-by-side arrangement:</strong> Place pages in order (1
              → 2 → 3) to show the flow in one frame.
            </li>
            <li>
              <strong>Individual shots in a grid/table:</strong> One screenshot
              per page, labeled with screen name and purpose.
            </li>
            <li>
              <strong>Merged composite:</strong> Combine into a single image
              when it improves comparison without sacrificing readability.
            </li>
          </ul>
        </section>
      </CourseContent>

      {/* MULTIPLE PAGES — Examples */}
      <CourseContent
        imageSrc={`images/lms/issue/screenshot/SS-MultiPage.png`}
        imageAlt="Multi-page composite examples arranged in user-flow order"
        heading="Multiple Pages Screenshots — Examples"
        headingLevel="h3"
        id="multiple-pages-examples"
        data-testid="course-content--multiple-pages-examples"
      >
        <section
          aria-labelledby="multiple-pages-examples"
          data-testid="section--multiple-pages-examples"
        >
          <article aria-labelledby="example-multi-checkout">
            <h4 id="example-multi-checkout">
              Checkout Flow (Cart → Shipping → Payment)
            </h4>
            <ul>
              <li>
                <strong>Context:</strong> Three screens placed side-by-side in
                order (1 → 2 → 3).
              </li>
              <li>
                <strong>Issue:</strong> Discount line present in Cart, missing
                on Payment.
              </li>
              <li>
                <strong>Capture:</strong> Composite at consistent zoom; align
                totals row; thin highlight boxes around discount lines for quick
                comparison.
              </li>
            </ul>
          </article>

          <article aria-labelledby="example-multi-permissions">
            <h4 id="example-multi-permissions">
              Permissions Mismatch (Role A vs Role B)
            </h4>
            <ul>
              <li>
                <strong>Context:</strong> Two pages with the same feature shown
                side-by-side, labeled with role and screen name.
              </li>
              <li>
                <strong>Issue:</strong> Role B can access “Admin” panel after
                refresh.
              </li>
              <li>
                <strong>Capture:</strong> Matching zoom; call out
                navbar/access-state differences; brief captions under each image
                (Role, Purpose).
              </li>
            </ul>
          </article>
        </section>
      </CourseContent>

      <CourseContent
        colorClass="best-practices"
        heading="Best Practices (Multiple Pages)"
        headingLevel="h3"
        id="multiple-pages-best"
        data-testid="course-content--multiple-pages-best"
      >
        <section
          aria-labelledby="multiple-pages-best"
          data-testid="section--multiple-pages-best"
        >
          <ul>
            <li>
              <strong>Keep order explicit:</strong> Number each page (1/2/3) and
              include brief captions (screen name + goal).
            </li>
            <li>
              <strong>Align like-for-like elements:</strong> Headers, nav, and
              key fields should line up to ease visual comparison.
            </li>
            <li>
              <strong>Use consistent zoom:</strong> Match the scale across pages
              so elements are comparable.
            </li>
            <li>
              <strong>Call out diffs:</strong> Subtle changes (labels, totals,
              states) get a thin highlight box—avoid heavy blocks.
            </li>
          </ul>
        </section>

        <Callout
          type="tip"
          title="Composite Hygiene"
          compact
          dataTestId="callout--multi-composite"
          listItems={[
            "If text becomes unreadable after merging, keep individual images and provide links to full-size shots.",
          ]}
        />
      </CourseContent>

      {/* QUICK CHECKLIST (covers both) */}
      <CourseContent
        colorClass="check-list"
        heading="Quick Capture Checklist"
        headingLevel="h3"
        id="ss-checklist"
        data-testid="course-content--ss-checklist"
      >
        <section
          aria-labelledby="ss-checklist"
          data-testid="section--ss-checklist"
        >
          <ul>
            <li>
              <strong>Anchors visible:</strong> Include URL, tab title, and
              headers/footers.
            </li>
            <li>
              <strong>Context + focus:</strong> Provide a full shot and (if
              helpful) a second cropped copy for the problem area.
            </li>
            <li>
              <strong>Sequence clarity:</strong> For multi-page, number in user
              order (1 → 2 → 3) and keep consistent zoom.
            </li>
            <li>
              <strong>Readable labels:</strong> 3–7 words; avoid covering the
              defect.
            </li>
          </ul>
        </section>

        <Callout
          type="info"
          title="Privacy & Redaction"
          compact
          dataTestId="callout--privacy-redaction"
          listItems={[
            "Redact personal or sensitive data before sharing; keep anchors intact.",
          ]}
        />
      </CourseContent>

      {/* Q&A (Prashn Uttar) */}
      <PrsnUttar
        heading="Single and Multiple Page Screenshots"
        id="qa-ss-screenshots"
        qaPairs={[
          {
            question:
              "Why keep the URL and tab visible for single-page issues?",
            answer:
              "They anchor the exact page and environment, reducing guesswork and speeding up triage.",
          },
          {
            question: "When should I build a composite for multiple pages?",
            answer:
              "Use a composite when it improves comparison without sacrificing readability; keep order explicit and zoom consistent.",
          },
          {
            question: "How do I show detail without losing context?",
            answer:
              "Attach both: one full-page screenshot with anchors, and a second cropped inset focused on the defect.",
          },
          {
            question: "What breaks multi-page comparisons?",
            answer:
              "Out-of-order images, mixed zoom levels, unlabeled screens, and overcrowded composites.",
          },
          {
            question: "How do I keep long flows readable?",
            answer:
              "Split long flows into logical chunks or use sequential screenshots. Avoid cramming 8+ screens into a single composite.",
          },
          {
            question: "When do I add captions to multi-page composites?",
            answer:
              "Always. Each screen should be labeled with its step number and purpose, so reviewers don’t need to infer order or context.",
          },
          {
            question: "How much annotation is enough?",
            answer:
              "Use minimal arrows, boxes, or 3–7 word labels. Over-annotation clutters the image and makes the defect harder to spot.",
          },
          {
            question: "Should I explain everything on the screenshot itself?",
            answer:
              "No. Keep screenshots visual. Save detailed narration for the issue description, not the image.",
          },
          {
            question: "Why not crop out headers, footers, or anchors?",
            answer:
              "Headers, footers, and anchors confirm page identity. Cropping them away forces reviewers to guess which page or environment you captured.",
          },
          {
            question: "Can I crop whitespace or empty areas?",
            answer:
              "Yes. Remove whitespace that adds no value, but leave visible context—like labels, controls, or reference points—intact.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSPage);
