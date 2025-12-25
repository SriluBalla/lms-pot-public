import CourseContent from "@hero/CourseContent";
import { memo } from "react";

function SSAdvancedIntro() {
  return (
    <>
      {/* Page Intro */}
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/screenshot/SSAdv.png`}
        imageAlt="Screenshots for various scenarios"
        id="screenshots-adv-intro"
      >
        <section aria-labelledby="screenshots-adv-intro">
          <p>
            <strong>Advanced screenshots</strong> go beyond basic capture and
            highlighting. They help communicate{" "}
            <strong>complex scenarios</strong>
            —multi-page flows, browser-specific issues, cross-application
            dependencies, dynamic transitions, mobile breakpoints, and
            localization quirks. When a single static image can’t tell the full
            story, advanced techniques provide a clear, navigable narrative for
            reviewers.
          </p>

          <p>
            Use this section when you need to show{" "}
            <strong>sequence, contrast, or context at scale</strong>:
            side-by-side browser comparisons, before/after states, step-by-step
            collages, or evidence stitched across apps and devices. The goal is
            to reduce ambiguity and rework by giving developers, designers, and
            product owners a <strong>shared, authoritative view</strong> of the
            problem.
          </p>

          <p>
            <strong>You’ll learn to:</strong>
          </p>
          <ol>
            <li>
              Structure screenshots into <strong>logical sequences</strong>{" "}
              (1→2→3) and before/after comparisons.
            </li>
            <li>
              Capture <strong>browser-specific</strong> and{" "}
              <strong>device-specific</strong> issues with clear environment
              context.
            </li>
            <li>
              Build <strong>cross-application</strong> narratives that show
              dependencies and failure points.
            </li>
            <li>
              Document <strong>UI/UX discrepancies</strong> (pixels, tokens,
              spacing, color, alignment) with precise callouts.
            </li>
            <li>
              Handle <strong>dynamic content</strong> (flicker, transitions)
              using short recordings and annotated key frames.
            </li>
            <li>
              Account for <strong>localization</strong> (locale, RTL/LTR,
              truncation) and <strong>accessibility</strong> (alt text, PII
              redaction).
            </li>
          </ol>
        </section>
      </CourseContent>
    </>
  );
}

export default memo(SSAdvancedIntro);
