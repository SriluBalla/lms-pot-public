import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import { memo } from "react";

function SSDrawback() {
  return (
    <>
      {/* Common Drawbacks (section intro) */}
      <CourseContent
        id="drawbacks-screenshots"
        dataTestId="drawbacks-screenshots"
        ariaLabel="Common drawbacks when using screenshots"
        colorClass="drawback"
        heading="Common Drawbacks for screenshots"
        headingLevel="h2"
      >
        <section aria-labelledby="drawbacks-screenshots">
          <p>
            Poorly captured or presented images create confusion and delay.
            Avoid these pitfalls so your screenshots add value instead of
            friction.
          </p>

          <Callout type="warning" title="Avoid these anti-patterns">
            Over-cropping, cluttered captures, and low-resolution images are the
            top reasons reviewers can’t find or trust the issue. Include enough
            context, capture the right scope, and keep text legible.
          </Callout>
        </section>
      </CourseContent>

      {/* Pitfall: Over-cropping (h3) */}
      <CourseContent
        id="pitfall-over-cropping"
        dataTestId="pitfall-over-cropping"
        ariaLabel="Common Mistakes — over-cropping screenshots"
        colorClass="drawback"
        heading="Capturing Only the Problem Element for screenshots"
        headingLevel="h3"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-NoContext.png`}
        imageAlt="Capturing Only the Problem Element"
      >
        <section aria-labelledby="pitfall-over-cropping">
          <p>
            Over-cropping removes important context, making it unclear where the
            element exists in the UI or which environment you captured.
          </p>
          <p>
            <strong>Example:</strong> A screenshot shows a typo on a button
            label, but without the surrounding layout, reviewers can’t tell
            which screen it belongs to or its function.
          </p>

          {/* Replaces "Include Context vs Isolate the Element" Do/Don't table */}
          <Callout type="tip" title="Include context anchors">
            Show a clear page title, breadcrumbs or section header, keep nearby
            labels/controls visible, and include the URL/address bar for web
            pages. These anchors orient reviewers immediately.
          </Callout>
          <Callout type="warning" compact>
            Avoid over-zooming that hides where the element lives or cuts off
            anchors and orientation cues—don’t force reviewers to guess the
            screen or module.
          </Callout>
        </section>
      </CourseContent>

      {/* Pitfall: Cluttered screenshot (h3) */}
      <CourseContent
        id="pitfall-cluttered"
        dataTestId="pitfall-cluttered"
        ariaLabel="Common Mistakes — cluttered screenshots"
        colorClass="drawback"
        heading="Cluttered Screenshot for screenshots"
        headingLevel="h3"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-Clutter.png`}
        imageAlt="Cluttered screenshot with unrelated applications in Screenshot"
        imagePosition="right"
      >
        <section aria-labelledby="pitfall-cluttered">
          <p>
            Capturing the full desktop with unrelated windows, apps, or personal
            information distracts reviewers and makes the issue harder to spot.
          </p>

          {/* Replaces "Capture the Right Scope" Do/Don't table */}
          <Callout type="info" title="Choose the right scope">
            <ul>
              <li>
                <strong>Window</strong>: When the whole app view matters.
              </li>
              <li>
                <strong>Region</strong>: When the issue is limited to a panel or
                section.
              </li>
              <li>
                <strong>Element</strong>: When a single control/state is the
                problem—keep nearby labels in frame.
              </li>
            </ul>
          </Callout>

          <Callout type="warning" compact>
            Avoid desktop-wide shots with unrelated apps or tabs, exposing
            personal information (names, emails, IDs), or forcing reviewers to
            hunt for the issue area.
          </Callout>

          <Callout type="tip" compact>
            Use your OS/app snipping tool to capture the <strong>window</strong>{" "}
            or <strong>region</strong>. Close or hide unrelated apps/tabs before
            capturing.
          </Callout>
        </section>
      </CourseContent>

      {/* Pitfall: Low-quality images (h3) */}
      <CourseContent
        id="pitfall-low-quality"
        dataTestId="pitfall-low-quality"
        ariaLabel="Common Mistakes — low-quality screenshots"
        colorClass="drawback"
        heading="Low-Quality Screenshots for screenshots"
        headingLevel="h3"
      >
        <section aria-labelledby="pitfall-low-quality">
          <p>
            Blurry, pixelated, or overly compressed images obscure key details
            and force the team to guess.
          </p>
          <p>
            <strong>Example:</strong> A blurry data table makes values
            unreadable, causing unnecessary back-and-forth.
          </p>

          <Callout type="tip" compact title="Capture and crop cleanly">
            Capture at native scale, then crop to the relevant region. Keep text
            legible and avoid heavy compression.
          </Callout>

          <Callout type="info" compact title="PNG vs JPG">
            PNG preserves crisp UI text and icons. Use JPG only for photo-heavy
            content or to reduce size when necessary. Always verify legibility
            before posting.
          </Callout>
        </section>
      </CourseContent>

      {/* Section: Annotation Consistency */}
      <CourseContent
        id="highlighting-inconsistent"
        dataTestId="highlighting-inconsistent"
        ariaLabel="Screenshots — Common Mistake: Inconsistent Highlighting"
        colorClass="red"
        heading="Screenshots — Common Mistake: Inconsistent Highlighting for screenshots"
        headingLevel="h1"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-Irrelevant.png`}
        imageAlt="Common Mistake: Inconsistent Highlighting"
        imagePosition="right"
      >
        <section aria-labelledby="highlighting-inconsistent">
          <p>
            Mixing shapes, colors, or styles without a standard confuses the
            viewer and dilutes attention from the actual problem. Inconsistent
            annotation means reviewers must first decode your visuals before
            they can understand the issue.
          </p>
          <p>
            <strong>Example:</strong> Some screenshots use red boxes, others
            yellow arrows, and a few random circles with no legend. The eye
            doesn’t know which element signifies the bug versus the reference.
          </p>
          <p>
            <strong>Better Approach:</strong> Adopt a simple, consistent legend:
            <strong> Red</strong> = faulty behavior, <strong>Blue</strong> =
            setup or reference, <strong>Green</strong> = correct behavior. Keep
            the same box/arrow style and short labels across all visuals so
            pattern recognition works in your favor.
          </p>

          <Callout type="tip" compact>
            Add a one-line legend the first time you use annotations in a
            ticket:{" "}
            <strong>“Red = bug, Blue = context, Green = expected.”</strong>
          </Callout>

          <Callout type="info" compact>
            Ensure annotations meet contrast needs: choose shades that are
            visible over both light and dark UI backgrounds and avoid relying on
            red/green alone. Consider underline or dashed outlines as secondary
            cues.
          </Callout>
        </section>
      </CourseContent>

      {/* Section: Overuse of annotations */}
      <CourseContent
        id="overuse-annotations"
        dataTestId="overuse-annotations"
        ariaLabel="Screenshots — Common Mistake: Overuse of Annotations"
        colorClass="red"
        heading="Screenshots — Common Mistake: Overuse of Annotations for screenshots"
        headingLevel="h2"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-Clutt.png`}
        imageAlt="Common Mistake: Overuse of Annotations"
        imagePosition="right"
      >
        <section aria-labelledby="overuse-annotations">
          <p>
            Over-annotating (many arrows, boxes, and long text labels)
            overwhelms the viewer and hides the signal. The more marks you add,
            the harder it becomes to see the actual defect.
          </p>
          <p>
            <strong>Example:</strong> A single page is marked with five arrows,
            three callouts, and two circles pointing to unrelated items.
            Reviewers can’t tell what to verify first.
          </p>
          <p>
            <strong>Better Approach:</strong> Use minimal, targeted annotations
            that guide the eye to the main problem. If multiple points matter,
            split across a short ordered sequence and label them clearly.
          </p>

          <Callout type="tip" compact>
            Prefer <strong>one focused highlight per image</strong>. If you need
            more, create a sequence (A, B, C) with short captions, rather than a
            single crowded screenshot.
          </Callout>

          <Callout type="warning" compact>
            Keep labels to <strong>3–7 words</strong>. Avoid covering the defect
            itself—place boxes/labels adjacent so the element remains visible.
          </Callout>
        </section>
      </CourseContent>

      {/* Section: System-Generated File Names (problem) */}
      <CourseContent
        id="file-names-system"
        dataTestId="file-names-system"
        ariaLabel="Screenshots — Common Mistake: System-Generated File Names"
        colorClass="red"
        heading="Screenshots — Common Mistake: System-Generated File Names for screenshots"
        headingLevel="h2"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SS-Name.png`}
        imageAlt="Common Mistake: System-Generated File Names"
      >
        <section aria-labelledby="file-names-system">
          <p>
            Generic names like <strong>Screenshot_0001.png</strong> or{" "}
            <strong>Video.mov</strong> make it hard to match visuals to specific
            steps or scenarios. Evidence becomes unsearchable and easy to
            duplicate accidentally.
          </p>
          <p>
            <strong>Problem:</strong> Reviewers must open each file to learn its
            context, slowing triage and making evidence hard to search or reuse.
            Sequence and intent get lost in long threads and shared drives.
          </p>
          <p>
            <strong>Example:</strong> Ten attachments named “Screenshot-1” to
            “Screenshot-10” with no indication of order or purpose. No one can
            tell which shows the failure versus the expected state.
          </p>
        </section>
      </CourseContent>

      {/* Section: Visuals referenced in the ticket body */}
      <CourseContent
        id="without-reference"
        dataTestId="without-reference"
        ariaLabel="Screenshots — Common Mistake: Visuals without reference in description"
        colorClass="red"
        heading="Screenshots — Common Mistake: Visuals Without Reference in Description for screenshots"
        headingLevel="h2"
      >
        <section aria-labelledby="without-reference">
          <p>
            Attaching images or videos without mentioning them in the ticket
            body reduces visibility and usefulness. Reviewers might miss
            critical evidence because it wasn’t referenced where the steps were
            described.
          </p>
          <p>
            <strong>Example:</strong> Screenshots are attached but never
            referenced by step or label, so readers don’t know they exist or how
            they relate to the reproduction flow.
          </p>
          <p>
            <strong>Better Approach:</strong> In your description, explicitly
            call out the visual: “See <strong>Screenshot A</strong> for the
            alignment issue.” Use the same label in the file name and in the
            caption.
          </p>

          <Callout type="tip" compact>
            Use consistent labels (<strong>Screenshot A, B, C…</strong>) and
            reference them inline at the exact step where they apply. Add a
            short caption for each attachment.
          </Callout>
        </section>
      </CourseContent>
    </>
  );
}

export default memo(SSDrawback);
