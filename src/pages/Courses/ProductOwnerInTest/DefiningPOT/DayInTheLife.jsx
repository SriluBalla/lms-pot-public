import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function DayInTheLife() {
  return (
    <>
      <CourseContent
        heading="A Day in the Life: POT vs. Quality Assistant"
        headingLevel="h1"
        id="day-in-the-life-intro"
      >
        <section
          aria-labelledby="day-in-the-life-intro"
          data-testid="section--day-in-the-life-intro"
        >
          <p>
            The difference between the Product Owner in Test (POT) and the Quality Assistant (QA) is not just theoretical; it impacts every hour of their workday. While the QA focuses on <strong>tactical execution</strong> within the sprint, the POT focuses on <strong>strategic quality</strong> for the entire product and organization.
          </p>
          <p>
            Understanding this practical split is essential for managing expectations and ensuring both roles contribute maximum value.
          </p>
        </section>
      </CourseContent>

      <HeroTable
        heading="Daily Activities: Strategy vs. Execution"
        id="daily-activities-comparison"
        colorClass="lite-blue-r"
        headers={["Time / Focus", "POT (Strategic Focus)", "Quality Assistant (Tactical Focus)"]}
        accessors={["time", "pot", "qa"]}
        rows={[
          {
            time: "Morning Planning (Standup)",
            pot: "Attending Product Leadership sync to discuss cross-product dependencies and organizational releases.",
            qa: "Attending Scrum Standup to report on ticket blockers, progress, and feature acceptance testing.",
          },
          {
            time: "Mid-Day Core Work",
            pot: "Conducting exploratory testing on older modules or edge-case integrations to understand system dependencies outside of ticket scope.",
            qa: "Executing Check Cases on a new feature ticket, following documented steps to validate acceptance criteria.",
          },
          {
            time: "Collaboration",
            pot: "Meeting with the Engineering Architect to standardize environment naming conventions across Dev, QA, and Staging.",
            qa: "Working directly with the feature developer to re-test a code fix for a bug found in the current sprint ticket.",
          },
          {
            time: "Documentation",
            pot: "Creating or updating comprehensive product wikis that map data flow and integration points across multiple services.",
            qa: "Writing clear, repeatable Check Cases for the completed feature, ensuring all execution steps are standardized.",
          },
        ]}
      />

      <Callout type="tip" title="Focus: Exploration vs. Validation" compact>
        The POT's day is dominated by <strong>Testing</strong> (exploration to learn the unknown) while the QA's day is dominated by <strong>Checking</strong> (validation of the known state against requirements).
      </Callout>
      
      <CourseContent
        heading="The Strategic Intervention"
        headingLevel="h2"
        id="strategic-intervention"
      >
        <section aria-labelledby="strategic-intervention">
          <p>
            The POT's independent position allows for critical strategic intervention where the embedded QA cannot act:
          </p>
          <ul>
            <li>
              <strong>Unbiased Reporting:</strong> The POT can provide an objective assessment of overall product health without the pressure of a sprint deadline.
            </li>
            <li>
              <strong>Veto Power on Quality:</strong> The POT provides recommendations and may exercise veto power over processes (e.g., preventing a release if production data sanctity is violated), while the QA can only flag issues on specific tickets.
            </li>
            <li>
              <strong>Systemic Improvement:</strong> When the POT observes a pattern (e.g., three teams using inconsistent authentication logic), they implement a single organizational standard to fix the systemic issue. The QA can only log three separate bugs.
            </li>
          </ul>
        </section>
      </CourseContent>
    </>
  );
}

export default memo(DayInTheLife);