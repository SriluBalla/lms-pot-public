import CourseContent from "@/components/Course/CourseContent";
import { memo } from "react";

function StoryBagging() {
  return (
    <>
      <CourseContent
        imageSrc={`images/lms/qa-stories/Bagging-Area.png`}
        imagePosition="left"
        colorClass="purple"
        imageAlt="Unexpected item in bagging area"
        heading="Funny but True QA Story"
        headingLevel="h3"
        id="qa-story-bagging-area"
      >
        <p>
          Self-checkout systems in grocery stores are infamous for shouting
          <strong>“Unexpected item in bagging area”</strong> — even when nothing
          is there except a banana or the customer’s hand.
        </p>

        <p>
          QA testers flagged the issue during development, warning that
          <em>overly sensitive weight sensors</em> would frustrate real
          shoppers. But the requirement was to block every possible fraud
          attempt, so the system shipped anyway.
        </p>

        <p>
          The result? A generation of shoppers making memes about
          <strong>fighting robots over fruit</strong>, while QA quietly said,
          “We told you so.”
        </p>

        <Callout
          type="tip"
          title="Pro Tips"
          data-testid="usability-security-callout"
        >
          <ul>
            <li>
              Balance <strong>security requirements</strong> with real-world
              usability.
            </li>
            <li>
              Test with <strong>actual end-user behavior</strong> (bags, hands,
              light items) — not just lab data.
            </li>
            <li>
              Remember: <strong>annoyed users = failed functionality</strong>,
              even if the spec was met.
            </li>
          </ul>
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(StoryBagging);
