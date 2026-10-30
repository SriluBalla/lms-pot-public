import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSDrawback() {
  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="drawbacks-screenshots-heading"
        heading="Screenshot Pitfalls and Visual Anti-Patterns"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor & Core Warning */}
      <CourseContent
        id="drawbacks-screenshots"
        dataTestId="drawbacks-screenshots"
        ariaLabel="Common drawbacks when using screenshots"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <p>
          Poorly captured or carelessly annotated visual assets generate
          diagnostic friction, degrade report credibility, and delay defect
          triage. Screenshots must function as objective, verifiable records
          that establish empirical system reality rather than forcing reviewers
          to decipher incomplete or ambiguous images.
        </p>

        <p>
          Eliminating common capture pitfalls ensures every attached asset
          clarifies the runtime breakdown, preserves necessary system context,
          and accelerates root-cause investigation across triage and development
          teams.
        </p>

        <Callout type="warning">
          <strong>Avoid Visual Anti-Patterns:</strong> Over-cropping, desktop
          clutter, uncompressed blurriness, and chaotic annotations represent
          the most frequent reasons triage teams reject or misunderstand visual
          evidence. Provide adequate context, capture the proper scope, and
          maintain complete legibility.
        </Callout>
      </CourseContent>

      {/* 3. Pitfall: Over-Cropping */}
      <CourseContent
        id="pitfall-over-cropping"
        dataTestId="pitfall-over-cropping"
        ariaLabel="Common Mistakes - over-cropping screenshots"
        colorClass="lite-blue"
        heading="Over-Cropping: Removing Identity and Context"
        headingLevel="h3"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-NoContext.png"
        imageAlt="Capturing Only the Problem Element"
      >
        <p>
          Isolating an individual UI element while cropping away the surrounding
          interface destroys environmental and spatial context. Without parent
          landmarks, reviewers cannot identify where the element resides, what
          system route was loaded, or which environment tier generated the
          failure.
        </p>

        <p>
          <em>Example:</em> A capture shows a typographical error on an isolated
          action button. Without the surrounding header, form card, or
          navigation landmarks, engineering cannot identify which modal or
          workflow is affected.
        </p>

        <Callout type="tip">
          <strong>Retain Context Anchors:</strong> Keep application page titles,
          breadcrumb trails, section headers, and form labels visible in the
          frame. For web applications, always include the browser address bar to
          verify the active route, query parameters, and environment tier (DEV,
          QA, PROD).
        </Callout>

        <Callout type="warning">
          Avoid extreme close-up zooms that eliminate orientation landmarks.
          Never force engineering or triage reviewers to guess the target screen
          or functional module.
        </Callout>
      </CourseContent>

      {/* 4. Pitfall: Cluttered Scope */}
      <CourseContent
        id="pitfall-cluttered"
        dataTestId="pitfall-cluttered"
        ariaLabel="Common Mistakes - cluttered screenshots"
        colorClass="lite-blue-r"
        heading="Desktop Clutter and Scope Selection"
        headingLevel="h3"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Clutter.png"
        imageAlt="Cluttered screenshot with unrelated applications in Screenshot"
      >
        <p>
          Capturing an entire multi-monitor workstation desktop littered with
          unrelated background applications, personal messenger chats, or
          extraneous browser tabs dilutes diagnostic focus and risks leaking
          confidential data. Reviewers should never have to hunt across thousands
          of unrelated pixels to spot the defect.
        </p>

        <Callout type="info">
          <strong>Selecting the Proper Capture Scope:</strong>
          <ul>
            <li>
              <strong>Active Window:</strong> Optimal when overall page layout,
              route URLs, breadcrumbs, and cross-component relationships matter.
            </li>
            <li>
              <strong>Dedicated Region:</strong> Appropriate when an anomaly is
              strictly localized within a specific side drawer, data table, or
              configuration card, provided parent section headers remain
              visible.
            </li>
            <li>
              <strong>Isolated Element:</strong> Permissible only when
              illustrating granular component states (such as an icon rendering
              artifact), provided adjacent field labels remain in frame to anchor
              identity.
            </li>
          </ul>
        </Callout>

        <Callout type="warning">
          Never attach raw, full-desktop captures that reveal private employee
          data, internal customer IDs, credentials, or unrelated browser tabs.
          Close or minimize background applications prior to recording evidence.
        </Callout>

        <Callout type="tip">
          Utilize native operating system region tools to isolate the active
          application window cleanly, eliminating distracting desktop wallpaper
          and unrelated taskbars.
        </Callout>
      </CourseContent>

      {/* 5. Pitfall: Image Degradation & Compression */}
      <CourseContent
        id="pitfall-low-quality"
        dataTestId="pitfall-low-quality"
        ariaLabel="Common Mistakes - low-quality screenshots"
        colorClass="lite-blue"
        heading="Low-Quality Assets and Artifact Distortion"
        headingLevel="h3"
        imagePosition="left"
      >
        <p>
          Severely compressed, blurry, or low-resolution captures obscure
          essential numerical values, error codes, and fine typographical
          boundaries. Triage teams cannot evaluate visual defects when
          compression artifacts degrade textual clarity.
        </p>

        <p>
          <em>Example:</em> An over-compressed screenshot of a financial summary
          table renders ledger balances illegible, creating unnecessary
          back-and-forth communication to verify raw figures.
        </p>

        <Callout type="tip">
          Capture evidence at native 100% display scaling before cropping the
          canvas. Verify that all typography, data fields, and UI borders remain
          crisp and legible at standard viewing resolutions.
        </Callout>

        <Callout type="info">
          <strong>PNG vs. JPG:</strong> Use lossless PNG formatting for user
          interface screenshots to preserve sharp vector borders, typography, and
          icons. Reserve JPG compression exclusively for photo-dense content
          where minor artifacting will not impair readability.
        </Callout>
      </CourseContent>

      {/* 6. Pitfall: Inconsistent Visual Annotation */}
      <CourseContent
        id="highlighting-inconsistent"
        dataTestId="highlighting-inconsistent"
        ariaLabel="Screenshots - Common Mistake: Inconsistent Highlighting"
        colorClass="lite-blue-r"
        heading="Inconsistent Highlighting Standards"
        headingLevel="h3"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Irrelevant.png"
        imageAlt="Common Mistake: Inconsistent Highlighting"
      >
        <p>
          Arbitrary shapes, random color choices, and fluctuating markup styles
          confuse the reader and distract from the actual defect. When evidence
          lacks a visual grammar standard, reviewers must spend effort decoding
          the markup before they can assess the software.
        </p>

        <p>
          <em>Example:</em> One attachment marks a failure with an unlabelled
          yellow circle, another uses blue arrows for errors, and a third
          includes random purple scribbles with no explanatory key, leaving the
          viewer unsure what indicates a bug versus valid reference context.
        </p>

        <p>
          Adopt an unambiguous, standardized visual grammar: <strong>Red</strong>{" "}
          identifies defective components or triggers, <strong>Blue</strong>{" "}
          identifies environmental context or baseline references, and{" "}
          <strong>Green</strong> demonstrates expected or remediated states.
          Consistent geometry and brief callouts ensure immediate comprehension.
        </p>

        <Callout type="tip">
          When multiple annotations appear across ticket attachments, reinforce
          the standard in the initial description: &ldquo;Red = defect, Blue =
          context/baseline, Green = expected/verified.&rdquo;
        </Callout>

        <Callout type="info">
          Ensure annotations maintain high contrast against both light and dark
          UI themes. Never rely on color alone; pair colored borders with concise
          text labels or numbered badges to accommodate color-blind reviewers.
        </Callout>
      </CourseContent>

      {/* 7. Pitfall: Over-Annotation and Visual Noise */}
      <CourseContent
        id="overuse-annotations"
        dataTestId="overuse-annotations"
        ariaLabel="Screenshots - Common Mistake: Overuse of Annotations"
        colorClass="lite-blue"
        heading="Over-Annotation and Visual Clutter"
        headingLevel="h3"
        imagePosition="left"
        imageSrc="images/lms/issue/screenshot/SS-Clutt.png"
        imageAlt="Common Mistake: Overuse of Annotations"
      >
        <p>
          Excessive annotation—layering dozens of crossing arrows, dense text
          blocks, and overlapping boxes—obscures the underlying software state.
          The more visual noise added to the canvas, the harder it becomes to
          discern the runtime failure.
        </p>

        <p>
          <em>Example:</em> A single screen capture marked with six crossing
          arrows, five text callouts, and four bounding circles leaves reviewers
          unable to determine which interaction triggered the defect.
        </p>

        <p>
          Apply minimal, surgical annotations that direct focus directly to the
          failure. When documenting a complex multi-stage failure, divide the
          evidence into an ordered sequence of focused captures rather than
          crowding everything into a single chaotic image.
        </p>

        <Callout type="tip">
          Aim for one primary focal highlight per image. When multiple elements
          interact, produce an ordered sequence (Frame A, Frame B, Frame C)
          accompanied by concise step captions.
        </Callout>

        <Callout type="warning">
          Keep annotation text between 2 and 5 words. Position labels adjacent to
          bounding boxes rather than directly on top of form fields, buttons, or
          error messages.
        </Callout>
      </CourseContent>

      {/* 8. Pitfall: Default System Filenames */}
      <CourseContent
        id="file-names-system"
        dataTestId="file-names-system"
        ariaLabel="Screenshots - Common Mistake: System-Generated File Names"
        colorClass="lite-blue-r"
        heading="System-Generated File Names"
        headingLevel="h3"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Name.png"
        imageAlt="Common Mistake: System-Generated File Names"
      >
        <p>
          Operating system defaults such as <code>Screenshot_0001.png</code>,{" "}
          <code>Capture.jpg</code>, or <code>Screen Shot 2026-10-30.png</code>{" "}
          strip all operational meaning from attachments. Once extracted from the
          ticket, evidence becomes disconnected from its execution context.
        </p>

        <p>
          Reviewers must download and open every asset individually to infer
          order, target area, and symptom, creating unnecessary triage drag and
          preventing effective search across project asset repositories.
        </p>

        <p>
          <em>Example:</em> An issue containing eight attachments labeled{" "}
          <code>Screenshot (1).png</code> through <code>Screenshot (8).png</code>{" "}
          leaves triage engineers unable to discern reproduction order or
          distinguish baseline setups from final error states.
        </p>

        <Callout type="tip">
          Apply canonical naming before uploading:{" "}
          <code>App_Area_ScreenOrObject_Symptom[_State|StepN].ext</code>
          <br />
          <em>Example:</em>{" "}
          <code>Web_Checkout_PaymentModal_CardDeclined_Step3.png</code>
        </Callout>
      </CourseContent>

      {/* 9. Pitfall: Unreferenced Visual Attachments */}
      <CourseContent
        id="without-reference"
        dataTestId="without-reference"
        ariaLabel="Screenshots - Common Mistake: Visuals without reference in description"
        colorClass="lite-blue"
        heading="Unreferenced Attachments in Ticket Descriptions"
        headingLevel="h3"
        imagePosition="left"
      >
        <p>
          Attaching visual files without explicitly citing them inside the
          reproduction steps undermines their utility. Reviewers may overlook
          critical evidence if it is not mapped to the specific interaction
          point where the defect manifests.
        </p>

        <p>
          <em>Example:</em> Multiple screenshots sit in the ticket attachment
          tray, but the reproduction narrative never mentions them, leaving
          readers unaware of which image corresponds to which step.
        </p>

        <p>
          Explicitly integrate visual assets into the reproduction steps: &ldquo;In
          Step 3, click button Submit =&gt; see <strong>Screenshot A</strong> for
          the unhandled validation overlap.&rdquo; Ensure the identifier matches
          both the filename and the inline caption.
        </p>

        <Callout type="tip">
          Maintain standardized sequential references (Screenshot A, B, C or
          Step 1, 2, 3) and cite them directly beside the corresponding action in
          the written steps.
        </Callout>
      </CourseContent>

      {/* 10. Summary Matrix */}
      <HeroTable
        heading="Screenshot Anti-Patterns vs. Professional Standards"
        headingLevel="h3"
        id="table-drawbacks-matrix"
        colorClass="lite-blue"
        headers={["Anti-Pattern ❌", "Professional Standard ✅", "Operational Impact"]}
        accessors={["antiPattern", "standard", "impact"]}
        rows={[
          {
            antiPattern: "Over-Cropping to an isolated button or icon",
            standard: "Capture the full window with URL, section headers, and route breadcrumbs",
            impact: "Preserves environment, route, and screen identity without ambiguity",
          },
          {
            antiPattern: "Capturing entire multi-monitor desktop with personal apps",
            standard: "Isolate the active window or relevant section using window capture",
            impact: "Eliminates visual clutter and prevents PII or sensitive data leakage",
          },
          {
            antiPattern: "Heavy JPG compression resulting in blurry typography",
            standard: "Export crisp, lossless PNGs captured at native 100% display scaling",
            impact: "Keeps status codes, ledger figures, and fine UI text readable",
          },
          {
            antiPattern: "Inconsistent, multi-colored markup with no key",
            standard: "Standardized visual grammar: Red (defect), Blue (context), Green (expected)",
            impact: "Enables instant visual parsing across development and triage teams",
          },
          {
            antiPattern: "Dozens of crossing arrows and long text paragraphs on screen",
            standard: "Single focused callout with 2–5 word labels placed outside bounding borders",
            impact: "Keeps the underlying interface visible and verifiable",
          },
          {
            antiPattern: "Default system filenames like Screenshot (24).png",
            standard: "Structured canonical naming: App_Area_Object_Symptom_StepN.png",
            impact: "Maintains asset searchability and context across storage systems",
          },
          {
            antiPattern: "Unreferenced attachments dumped into the ticket tray",
            standard: "Inline citations mapped directly to reproduction steps (e.g., 'See Image A')",
            impact: "Connects visual proof directly to the reproduction narrative",
          },
        ]}
      />

      {/* 11. Inquisitive Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="screenshots-drawbacks-qa"
        dataTestId="screenshots-drawbacks-qa"
        ariaLabel="Questions and answers about screenshot drawbacks and anti-patterns"
        heading="Screenshot Pitfalls and Visual Anti-Patterns"
        headingLevel="h3"
        qaPairs={[
          {
            question:
              "Why is capturing an isolated UI element considered an anti-pattern?",
            answer:
              "Cropping away page titles, breadcrumbs, and address bars strips away environmental and route identity. Triage teams are forced to guess which screen, build tier, or tenant generated the defect.",
          },
          {
            question:
              "When is capturing the entire desktop display appropriate?",
            answer:
              "Almost never. Desktop-wide captures introduce visual noise, expose unrelated open applications, and risk leaking sensitive data. Always isolate the active application window or relevant functional container.",
          },
          {
            question:
              "Why should PNG be chosen over JPG for interface screenshots?",
            answer:
              "PNG uses lossless compression, keeping fine typography, numerical figures, and thin UI borders crisp. JPG introduces compression artifacts around text and icons, making error codes and data values harder to read.",
          },
          {
            question:
              "How does inconsistent annotation styling slow defect remediation?",
            answer:
              "When markup colors and shapes fluctuate without a clear standard, reviewers must spend time interpreting the annotations before they can evaluate the defect. Consistent color semantics allow engineers to grasp the problem instantly.",
          },
          {
            question:
              "What is the maximum recommended text length for on-image annotations?",
            answer:
              "Keep annotations between 2 and 5 words. Concise phrases such as 'Wrong Subtotal' or 'Null Email' guide the eye without covering the UI. Detailed narrative explanations belong in the written ticket steps.",
          },
          {
            question:
              "What problem occurs when uploading attachments with default filenames?",
            answer:
              "Generic names like Screenshot_001.png force engineers to open every file blindly to establish context. When files are exported locally or attached to automated alerts, they lose all connection to the parent issue.",
          },
          {
            question:
              "How should attachments be linked to written reproduction steps?",
            answer:
              "Assign each asset a sequential label (Screenshot A, B, C or Step 1, 2, 3) and cite that label directly alongside the action in the reproduction path where the behavior occurs.",
          },
        ]}
      />
    </>
  );
}

export default memo(SSDrawback);