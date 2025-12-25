// src/pages/LMS/IssueEvidence/ScreenshotSteps.jsx
import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

function SSName() {
  return (
    <>
      <hr />

      {/* Intro */}
      <CourseContent
        id="screenshot-file-names"
        dataTestId="screenshot-file-names"
        ariaLabel="How to create descriptive evidence file names"
        heading="File Names for Screenshots"
        headingLevel="h1"
      >
        <section
          aria-labelledby="screenshot-file-names"
          className="wrap-anywhere"
        >
          <p>
            Rename screenshots so they are self-explanatory outside the ticket:
            a reviewer should infer <strong>where</strong> it was taken,{" "}
            <strong>what</strong> it shows, and the <strong>state</strong>{" "}
            (before/after, pass/fail) from the filename alone. Keep names short,
            scannable, and consistent with your issue title.
          </p>
          <Callout type="tip" compact>
            Canonical pattern:{" "}
            <code>App_Area_ScreenOrObject_Symptom[_State|StepN].ext</code>
            &nbsp;• Example:{" "}
            <code>Web_Checkout_CartSummary_PromoCodeRejects_Step2.png</code>
          </Callout>
        </section>
      </CourseContent>

      {/* System defaults (drawback) */}
      <CourseContent
        id="system-generated-names"
        dataTestId="system-generated-names"
        ariaLabel="System generated screenshot file names"
        heading="System-Generated File Names"
        headingLevel="h2"
        colorClass="drawback"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-Name.png`}
        imageAlt="Examples of system-generated file names compared to meaningful renamed files"
      >
        <section
          aria-labelledby="system-generated-names"
          className="wrap-anywhere"
        >
          <p>
            Many tools auto-assign generic names. With multiple attachments,
            these become meaningless—no signal about <strong>where</strong> the
            image belongs, <strong>what</strong> it highlights, or{" "}
            <strong>why</strong> it matters.
          </p>

          <ul>
            <li>
              <strong>Windows:</strong> <code>Screenshot (23).png</code>,{" "}
              <code>Capture001.jpg</code>
            </li>
            <li>
              <strong>macOS:</strong>{" "}
              <code>Screen Shot 2025-09-16 at 10.43.12 AM.png</code>
            </li>
            <li>
              <strong>iOS/Android:</strong> <code>IMG_20250916_104312.png</code>
              , <code>Screenshot_20250916-104312.png</code>
            </li>
            <li>
              <strong>Browser extensions:</strong>{" "}
              <code>FullPageCapture-1.png</code>, <code>Annotated-0.png</code>
            </li>
            <li>
              <strong>Enterprise tools:</strong>{" "}
              <code>Screenshot-sysgen-0000.png</code>,{" "}
              <code>ExportFile12345.jpg</code>
            </li>
          </ul>

          <Callout type="warning" compact>
            Rename before attaching. Defaults like{" "}
            <code>Screenshot (24).png</code> force reviewers to guess;
            contextual names speed triage and keep evidence useful when
            downloaded or shared.
          </Callout>
        </section>
      </CourseContent>

      {/* Best practices (consolidated) */}
      <CourseContent
        id="file-names-guidance"
        dataTestId="file-names-guidance"
        ariaLabel="Evidence file naming guidance"
        heading="Best Practices for Naming Screenshots"
        headingLevel="h2"
        colorClass="best-practices"
      >
        <section
          aria-labelledby="file-names-guidance"
          className="wrap-anywhere"
        >
          <ul>
            <li>
              <strong>Mirror the issue title:</strong> carry the same
              area/object/symptom keywords.
            </li>
            <li>
              <strong>Include sequence or state:</strong> <code>Step1</code>,{" "}
              <code>Step2</code>, <code>Before</code>, <code>After</code>,{" "}
              <code>A</code>/<code>B</code>.
            </li>
            <li>
              <strong>Use safe separators:</strong> prefer <code>_</code> or{" "}
              <code>-</code>; avoid spaces and colons.
            </li>
            <li>
              <strong>Be concise yet specific:</strong> include{" "}
              <strong>where</strong>, <strong>what</strong>,{" "}
              <strong>state</strong>.
              <br />
              Example:{" "}
              <code>Retail_Cart_QtyNotUpdating_Step2_Checkout.png</code>
            </li>
            <li>
              <strong>Right extension:</strong> use <code>.png</code> (screens),{" "}
              <code>.mp4</code> (video), <code>.gif</code> (short loops).
            </li>
          </ul>

          <Callout type="info" compact>
            Consider a token template for consistency:{" "}
            <code>App_Area_Object_Symptom[_State|StepN].ext</code>
            &nbsp;• Example:{" "}
            <code>Web_Prod_Checkout_PromoRejects_Before.png</code>
          </Callout>
        </section>
      </CourseContent>

      {/* Descriptive names (structure + elements) */}
      <CourseContent
        id="descriptive-file-names"
        dataTestId="descriptive-file-names"
        ariaLabel="How to create descriptive evidence file names"
        heading="Descriptive File Names — What to Include"
        headingLevel="h2"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-NameGood.png`}
        imageAlt="Annotated example showing how a descriptive filename maps to UI context"
      >
        <section
          aria-labelledby="descriptive-file-names"
          className="wrap-anywhere"
        >
          <h3>Recommended Structure</h3>
          <p>
            <code>App_Area_ScreenOrObject_Symptom[_State|StepN].ext</code>
          </p>

          <h3>Common Elements</h3>
          <ul>
            <li>
              <strong>Application/Area:</strong> Portal, Marketplace, Checkout
            </li>
            <li>
              <strong>Screen/Object:</strong> CartSummary, PromoCodeInput,
              TotalsPanel
            </li>
            <li>
              <strong>Symptom:</strong> RejectsValidCode, QtyNotUpdating,
              Overlap
            </li>
            <li>
              <strong>State/Sequence (optional):</strong> Before, After, Step1,
              Step2
            </li>
            <li>
              <strong>Environment/Device (if needed):</strong> Prod, QA, iOS,
              Android, Chrome
            </li>
          </ul>

          <Callout type="tip" compact>
            Add a one-line caption in the ticket for each file, e.g.,{" "}
            <strong>“Screenshot A — totals after adding 2 items”</strong>.
          </Callout>
        </section>
      </CourseContent>

      {/* Issue → Evidence filename examples */}
      <CourseContent
        id="example-issue-names"
        dataTestId="example-issue-names"
        ariaLabel="Examples mapping issue names to evidence file names"
        colorClass="examples"
        heading="Examples — Issue Name → Evidence File Name"
        headingLevel="h2"
      >
        <section
          aria-labelledby="example-issue-names"
          className="wrap-anywhere"
        >
          <ul>
            <li>
              <strong>Issue:</strong> Retail: Cart: quantity not updating for
              more than one item
              <br />
              <strong>File:</strong>{" "}
              <code>Retail_Cart_QtyNotUpdating_MoreThanOneItem.png</code>
            </li>
            <li>
              <strong>Issue:</strong> EU: Web: My Profile: blank Email/Name
              displays NULL (should display DB data)
              <br />
              <strong>File:</strong>{" "}
              <code>EU_Web_MyProfile_NULLDisplayed_ShouldShowDBData.mp4</code>
            </li>
            <li>
              <strong>Issue:</strong> Calc: Addition: calculation is inaccurate
              <br />
              <strong>File:</strong>{" "}
              <code>Calc_Addition_InaccurateCalculation.png</code>
            </li>
            <li>
              <strong>Issue:</strong> XLS: iOS: Account: profile takes 10
              minutes to update
              <br />
              <strong>File:</strong>{" "}
              <code>XLS_iOS_Account_ProfileUpdate_Takes10Min.mp4</code>
            </li>
            <li>
              <strong>Issue:</strong> Retail: Log out and back in: duplicate
              cart items displayed
              <br />
              <strong>File:</strong>{" "}
              <code>Retail_Logout_LoginBack_DuplicateCartItems.png</code>
            </li>
          </ul>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Screenshot File Naming"
        id="screenshot-file-naming-qacontent"
        qaPairs={[
          {
            question: "Why are system-generated screenshot names a problem?",
            answer:
              "They are generic (e.g., Screenshot (24).png, IMG_20250916.png) and give no hint about context, step, or purpose. Reviewers are left guessing which image goes with which part of the issue.",
          },
          {
            question:
              "What are some common examples of system-generated names?",
            answer:
              "Windows: Screenshot (23).png; macOS: Screen Shot 2025-09-16 at 10.43.12 AM.png; iOS/Android: IMG_20250916_104312.png; Browser extensions: FullPageCapture-1.png; Enterprise tools: Screenshot-sysgen-0000.png.",
          },
          {
            question:
              "What happens if I attach multiple screenshots with default names?",
            answer:
              "They appear as Screenshot (24).png, Screenshot (25).png, Screenshot (26).png — reviewers cannot tell the order, purpose, or difference without opening each file.",
          },
          {
            question: "What is the benefit of renaming screenshots?",
            answer:
              "Clear filenames make the evidence self-describing, searchable, and aligned with the issue title. It speeds triage, reduces back-and-forth, and keeps files meaningful when downloaded or shared later.",
          },
          {
            question: "What should a good screenshot file name include?",
            answer:
              "Key context elements: Application/Area, Screen/Object, Symptom, and optionally State/Sequence or Environment. Example: Retail_Cart_QtyNotUpdating_Step2_Checkout.png.",
          },
          {
            question: "How can I mirror the issue title in the file name?",
            answer:
              "Use the same key terms (App, Area, Object, Symptom) as in the issue title. Example: Issue — Cart: Quantity not updating; File — Retail_Cart_QtyNotUpdating.png.",
          },
          {
            question: "How should I name before/after or multi-step evidence?",
            answer:
              "Add suffixes: _Before / _After, Step1 / Step2, or A / B. Example: Checkout_TotalMismatch_Before.png and Checkout_TotalMismatch_After.png.",
          },
          {
            question: "Which separators are recommended in file names?",
            answer:
              "Underscores (_) or hyphens (-). Avoid spaces and colons (:) because they cause issues across operating systems or URLs.",
          },
          {
            question: "What file extensions should be used?",
            answer:
              "Use the correct extension for the media type: .png for screenshots, .mp4 for videos, .gif for short loops.",
          },
          {
            question: "Can I include environment or device info in filenames?",
            answer:
              "Yes, if relevant. For example: Web_Prod_Checkout_DiscountMissing.png or iOS_QA_ProfileUpdate_Fails.png.",
          },
          {
            question: "What is a good template or token pattern for naming?",
            answer:
              "App_Area_Object_Symptom[_State|StepN].ext. Example: Web_Prod_Checkout_PromoRejects_Before.png.",
          },
          {
            question: "Why is sequence important in file naming?",
            answer:
              "Sequence numbers or labels (Step1, Step2) preserve the narrative order of evidence. Without them, reviewers may misinterpret the flow.",
          },
          {
            question:
              "How does descriptive naming help outside the issue tracker?",
            answer:
              "When files are downloaded, emailed, or archived, they remain self-explanatory and searchable, without needing to re-open the original ticket.",
          },
          {
            question:
              "What mistakes should I avoid when naming evidence files?",
            answer:
              "Using vague names like Error.png or PageNotWorking.png; mixing spaces and colons; leaving system-generated defaults; failing to add sequence/state when needed.",
          },
          {
            question: "How detailed should filenames be?",
            answer:
              "Concise but complete. Include just enough to identify where, what, and the state. Leave long explanations for the ticket body.",
          },
          {
            question: "How do descriptive names support audits or compliance?",
            answer:
              "They provide an objective record that can be understood months later, even if the issue tracker is unavailable. This supports traceability in regulated environments.",
          },
          {
            question: "Do filenames need to match exactly across all teams?",
            answer:
              "No, but adopting a shared convention (tokens, separators, order) within a project or organization ensures consistency and searchability.",
          },
          {
            question: "Can I rename files after uploading them to a ticket?",
            answer:
              "Yes, most issue trackers allow you to edit attachment names. If not, rename before uploading to preserve clarity.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSName);
