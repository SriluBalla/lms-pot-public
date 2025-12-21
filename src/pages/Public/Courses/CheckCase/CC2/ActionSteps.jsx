// src/pages/CheckCase/sections/WritingActionSteps.jsx
import CourseContent from "@components/Hero/CourseContent";
import HeroTable from "@hero/HeroTable";

const BASE = import.meta.env.BASE_URL;

export default function ActionSteps() {
  return (
    <>
      <CourseContent
        imageSrc={`${BASE}images/lms/other-topics/action-steps.png`}
        imageAlt="Writing Action Steps"
        imagePosition="left"
        colorClass="lite-blue-r"
        heading="Action Steps: Write What the Tester Does"
        headingLevel="h2"
        id="action-steps"
      >
        <p>
          Use one action per step, present tense, and exact targets (field, button,
          link, menu path). Reference concrete data sources (tables, spreadsheets,
          wiki anchors).
        </p>
      </CourseContent>

      <HeroTable
        heading="Action Steps: Do’s and Don’ts"
        id="action-steps-dos-donts"
        colorClass="lite-blue-r"
        headers={["Do", "Don’t"]}
        accessors={["col1", "col2"]}
        rows={[
          {
            col1: "One atomic action per step; name the exact UI element.",
            col2: "Don’t cram multiple actions; don’t say “repeat steps 3–7”.",
          },
          {
            col1: "Reference exact data sources (Users.xlsx › tab1 › column2).",
            col2: "Don’t say “use valid/invalid data”.",
          },
          {
            col1: "Use present tense; be literal about the UI.",
            col2: "Don’t rely on jargon or internal shorthand.",
          },
        ]}
      />
    </>
  );
}
