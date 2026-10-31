import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSName() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="screenshot-file-names-heading"
        heading="File Names for Screenshots"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="screenshot-file-names"
        dataTestId="screenshot-file-names"
        ariaLabel="How to create descriptive evidence file names"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-NameGood.png"
        imageAlt="Annotated example showing how a descriptive filename maps to UI context"
      >
        <p>
          Screenshots must be renamed so they are completely self-explanatory
          outside the ticket context. A reviewer or engineer should infer{" "}
          <strong>where</strong> the capture occurred, <strong>what</strong>{" "}
          component failed, and the exact <strong>state</strong> (before/after,
          pass/fail, or step index) directly from the filename alone.
        </p>

        <p>
          Names must remain concise, scannable, and directly aligned with the
          parent issue title. When assets are downloaded locally, forwarded over
          Slack, or audited in release retrospectives, a disciplined filename
          retains the runtime context that generic system captures destroy.
        </p>

        <Callout type="tip">
          <strong>Canonical Pattern:</strong>{" "}
          <code>App_Area_ScreenOrObject_Symptom[_State|StepN].ext</code>
          <br />
          <em>Example:</em>{" "}
          <code>Web_Checkout_CartSummary_PromoCodeRejects_Step2.png</code>
        </Callout>
      </CourseContent>

      {/* 3. System Defaults & Operational Pitfalls */}
      <CourseContent
        id="system-generated-names"
        dataTestId="system-generated-names"
        ariaLabel="System generated screenshot file names"
        heading="System-Generated File Names"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-Name.png"
        imageAlt="Examples of system-generated file names compared to meaningful renamed files"
      >
        <p>
          Operating systems and screen capture utilities automatically assign
          generic filenames by default. When multiple images are attached to an
          issue, these auto-generated labels provide zero signal regarding{" "}
          <strong>where</strong> the defect lives, <strong>what</strong> failure
          occurred, or <strong>why</strong> the image matters:
        </p>

        <ul>
          <li>
            <strong>Windows Snipping Tool:</strong>{" "}
            <code>Screenshot (23).png</code>, <code>Capture001.jpg</code>
          </li>
          <li>
            <strong>macOS:</strong>{" "}
            <code>Screen Shot 2026-10-30 at 10.43.12 AM.png</code>
          </li>
          <li>
            <strong>iOS & Android:</strong> <code>IMG_20261030_104312.png</code>,{" "}
            <code>Screenshot_20261030-104312.png</code>
          </li>
          <li>
            <strong>Browser Extensions:</strong>{" "}
            <code>FullPageCapture-1.png</code>, <code>Annotated-0.png</code>
          </li>
          <li>
            <strong>Enterprise Test Harnesses:</strong>{" "}
            <code>Screenshot-sysgen-0000.png</code>,{" "}
            <code>ExportFile12345.jpg</code>
          </li>
        </ul>

        <Callout type="warning">
          Always rename assets before uploading to an issue ticket. Default
          system names like <code>Screenshot (24).png</code> force engineers to
          open every file blindly to establish context. Structured names
          accelerate triage and preserve evidence clarity when downloaded
          locally.
        </Callout>
      </CourseContent>

      {/* 4. Best Practice Standards */}
      <CourseContent
        id="file-names-guidance"
        dataTestId="file-names-guidance"
        ariaLabel="Evidence file naming guidance"
        heading="Best Practices for Naming Screenshots"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Mirror the Issue Title:</strong> Carry over the same
            application, area, object, and symptom keywords established in the
            issue summary.
          </li>
          <li>
            <strong>Include Sequence or State Identifiers:</strong> Append{" "}
            <code>Step1</code>, <code>Step2</code>, <code>Before</code>,{" "}
            <code>After</code>, or <code>A</code>/<code>B</code> to preserve
            runtime chronological progression.
          </li>
          <li>
            <strong>Use Safe Separators:</strong> Standardize on underscores (
            <code>_</code>) or hyphens (<code>-</code>). Avoid whitespace,
            slashes, and colons (<code>:</code>) that corrupt file paths, URL
            encodings, or shell scripts.
          </li>
          <li>
            <strong>Be Concise yet Specific:</strong> Explicitly communicate{" "}
            <strong>where</strong>, <strong>what</strong>, and the active{" "}
            <strong>state</strong>.<br />
            <em>Example:</em>{" "}
            <code>Retail_Cart_QtyNotUpdating_Step2_Checkout.png</code>
          </li>
          <li>
            <strong>Select the Correct Extension:</strong> Standardize on{" "}
            <code>.png</code> for lossless screen captures, <code>.mp4</code>{" "}
            for video recordings, and <code>.gif</code> for short looping UI
            interactions.
          </li>
        </ul>

        <Callout type="info">
          Standardizing across a shared token pattern guarantees predictable
          filtering across CI artifacts and local downloads:{" "}
          <code>App_Area_Object_Symptom[_State|StepN].ext</code>
          <br />
          <em>Example:</em>{" "}
          <code>Web_Prod_Checkout_PromoRejects_Before.png</code>
        </Callout>
      </CourseContent>

      {/* 5. Structural Breakdown & Token Mapping */}
      <CourseContent
        id="descriptive-file-names"
        dataTestId="descriptive-file-names"
        ariaLabel="How to create descriptive evidence file names"
        heading="Descriptive File Names: What to Include"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <p>
          Every evidence asset must follow a standardized hierarchy so that any
          collaborator immediately recognizes its purpose:
        </p>

        <p>
          <code>App_Area_ScreenOrObject_Symptom[_State|StepN].ext</code>
        </p>

        <ul>
          <li>
            <strong>Application / Domain:</strong> Portal, Marketplace,
            Checkout, AdminConsole
          </li>
          <li>
            <strong>Screen / UI Component:</strong> CartSummary, PromoCodeInput,
            TotalsPanel, HeaderNavigation
          </li>
          <li>
            <strong>Defect Symptom:</strong> RejectsValidCode, QtyNotUpdating,
            ButtonOverlap, HTTP500OnSubmit
          </li>
          <li>
            <strong>State / Sequence (When Applicable):</strong> Before, After,
            Step1, Step2, FailureState
          </li>
          <li>
            <strong>Environment / Device (When Critical):</strong> Prod, QA,
            iOS, Android, Chrome
          </li>
        </ul>

        <Callout type="tip">
          Always pair uploaded attachments with a concise, explicit one-line
          caption inside the ticket text.
          <br />
          <em>Example:</em> &ldquo;Screenshot A: Cart totals calculation after
          incrementing item quantity to 2.&rdquo;
        </Callout>
      </CourseContent>

      {/* 6. Concrete Mappings: Issue Title to Evidence File */}
      <CourseContent
        id="example-issue-names"
        dataTestId="example-issue-names"
        ariaLabel="Examples mapping issue names to evidence file names"
        heading="Examples: Issue Name → Evidence File Name"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Issue:</strong> Retail: Cart: Quantity not updating for more
            than one item
            <br />
            <strong>File:</strong>{" "}
            <code>Retail_Cart_QtyNotUpdating_MoreThanOneItem.png</code>
          </li>
          <li>
            <strong>Issue:</strong> EU: Web: My Profile: Blank Email/Name
            displays NULL (should display DB data)
            <br />
            <strong>File:</strong>{" "}
            <code>EU_Web_MyProfile_NULLDisplayed_ShouldShowDBData.mp4</code>
          </li>
          <li>
            <strong>Issue:</strong> Calc: Addition: Calculation is inaccurate
            <br />
            <strong>File:</strong>{" "}
            <code>Calc_Addition_InaccurateCalculation.png</code>
          </li>
          <li>
            <strong>Issue:</strong> XLS: iOS: Account: Profile takes 10 minutes
            to update
            <br />
            <strong>File:</strong>{" "}
            <code>XLS_iOS_Account_ProfileUpdate_Takes10Min.mp4</code>
          </li>
          <li>
            <strong>Issue:</strong> Retail: Log out and back in: Duplicate cart
            items displayed
            <br />
            <strong>File:</strong>{" "}
            <code>Retail_Logout_LoginBack_DuplicateCartItems.png</code>
          </li>
        </ul>
      </CourseContent>

      {/* 7. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="screenshot-file-naming-qacontent"
        heading="File Names for Screenshots"
        headingLevel="h3"
        qaPairs={[
          {
            question: "Why are system-generated screenshot names problematic?",
            answer:
              "Auto-generated names like Screenshot (24).png or IMG_20261030.png contain zero environmental or functional context. Reviewers cannot determine the component, step sequence, or observed symptom without opening every file individually.",
          },
          {
            question: "What are common examples of system-generated names?",
            answer:
              "Windows generates Screenshot (23).png; macOS creates Screen Shot 2026-10-30 at 10.43.12 AM.png; iOS and Android produce IMG_20261030_104312.png; browser extensions output FullPageCapture-1.png; enterprise runners export Screenshot-sysgen-0000.png.",
          },
          {
            question:
              "What failure occurs when attaching multiple screenshots with default names?",
            answer:
              "Attachments appear sequentially as Screenshot (24).png, Screenshot (25).png, and Screenshot (26).png. Engineers cannot discern execution order, interaction stages, or failure points without manual inspection.",
          },
          {
            question:
              "What is the operational benefit of renaming visual evidence?",
            answer:
              "Standardized filenames make evidence self-describing, searchable in asset directories, and directly traceable to the parent issue title. Triage turnaround accelerates, and files retain context when downloaded or shared externally.",
          },
          {
            question: "What elements must a descriptive screenshot file include?",
            answer:
              "Core context tokens: Application/Domain, Screen/Component, Defect Symptom, and optional Sequence/State or Environment markers (e.g., Retail_Cart_QtyNotUpdating_Step2_Checkout.png).",
          },
          {
            question:
              "How does a filename effectively mirror the parent issue title?",
            answer:
              "By preserving the same structural hierarchy and keywords. An issue titled 'Retail: Cart: Quantity not updating' directly translates to 'Retail_Cart_QtyNotUpdating.png'.",
          },
          {
            question:
              "How should before/after or multi-step evidence be labeled?",
            answer:
              "Append deterministic state suffixes such as _Before / _After, _Step1 / _Step2, or _StateA / _StateB (for instance: Checkout_TotalMismatch_Before.png and Checkout_TotalMismatch_After.png).",
          },
          {
            question: "Which character separators are safe for evidence files?",
            answer:
              "Use underscores (_) or hyphens (-). Whitespace, colons (:), and slashes (/) break filesystem paths, URL encodings, and command-line execution scripts.",
          },
          {
            question: "Which file extensions must be used for issue evidence?",
            answer:
              "Use .png for static UI captures to preserve text legibility, .mp4 for video recordings to ensure cross-platform playback, and .gif only for short, self-contained interaction loops.",
          },
          {
            question:
              "When should environment or device tokens be included in filenames?",
            answer:
              "Whenever the defect is restricted to a specific host, build tier, or operating platform (such as Web_Prod_Checkout_DiscountMissing.png or iOS_QA_ProfileUpdate_Fails.png).",
          },
          {
            question: "What canonical template governs file naming consistency?",
            answer:
              "The standard token pattern: App_Area_Object_Symptom[_State|StepN].ext (e.g., Web_Prod_Checkout_PromoRejects_Before.png).",
          },
          {
            question:
              "Why is step sequencing critical when naming multiple files?",
            answer:
              "Appending step numbers (Step1, Step2) preserves the chronological flow of execution. Without explicit numbering, alphabetical or timestamp sorting can misrepresent the reproduction path.",
          },
          {
            question:
              "How does descriptive naming assist teams outside the issue tracker?",
            answer:
              "When attachments are extracted into local repositories, attached to emails, or reviewed during release audits, the filename preserves the reproduction context without requiring access to the original ticket.",
          },
          {
            question:
              "What naming anti-patterns must be systematically avoided?",
            answer:
              "Vague descriptors like Error.png or Bug.png, using spaces or special symbols, leaving raw OS camera defaults, and omitting sequence identifiers when illustrating state transitions.",
          },
          {
            question:
              "How granular should a screenshot filename be before it becomes unreadable?",
            answer:
              "Names must contain just enough tokens to isolate the location, component, and symptom. Comprehensive narrative descriptions belong in the ticket body and step definitions, not the file string.",
          },
          {
            question:
              "How do structured filenames support compliance and audit trails?",
            answer:
              "They preserve an unalterable, human-readable record that remains interpretable years later, even if the primary issue tracking system is deprecated or inaccessible.",
          },
          {
            question:
              "Do file naming standards need to match across different engineering squads?",
            answer:
              "A universal organization-wide standard is ideal, but maintaining a consistent pattern within a product module or repository ensures asset searchability and seamless cross-team triage.",
          },
          {
            question:
              "Can evidence files be renamed after being uploaded to a ticket?",
            answer:
              "While some issue trackers support attachment editing, renaming assets locally prior to upload ensures that downstream notification webhooks, automated logs, and API attachments retain canonical names.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSName);