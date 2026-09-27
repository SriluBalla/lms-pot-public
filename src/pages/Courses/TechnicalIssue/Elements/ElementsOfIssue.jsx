import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ElementsOfIssue() {
  return (
    <>
      <HeroColumn
        heading="Issue Report Elements"
        columns={[
          {
            colorClass: "blue-c",
            title: "Core Elements (Required)",
            itemsAs: "ul",
            marker: "check",
            items: [
              <>
                {" "}
                <strong>Name</strong> – concise, descriptive title.{" "}
              </>,
              <>
                {" "}
                <strong>Steps to Reproduce</strong> – clear, numbered actions.{" "}
              </>,
              <>
                {" "}
                <strong>Expected vs. Actual</strong> – what happened vs. what
                should have happened.{" "}
              </>,
            ],
          },
          {
            colorClass: "purple-c",
            title: "Supporting Elements (Optional but Valuable)",
            itemsAs: "ul",
            marker: "dash",
            items: [
              <>
                {" "}
                <strong>Screenshots</strong> – visual evidence.{" "}
              </>,
              <>
                {" "}
                <strong>Files</strong> – logs/exports.{" "}
              </>,
              <>
                {" "}
                <strong>Data</strong> – test inputs.{" "}
              </>,
              <>
                {" "}
                <strong>Prerequisites / Setup</strong> – env/config.{" "}
              </>,
            ],
          },
        ]}
      />

      <CourseContent
        colorClass="navy"
        heading="Minimum Required Elements"
        id="why-elements-are-needed"
      >
        <p>
          An issue report is only meaningful when it includes the minimum
          required elements:{" "}
        </p>
        <ul>
          <li>
            A concise <strong>Name</strong> to identify it{" "}
          </li>
          <li>
            <strong>Steps to Reproduce</strong> that are numbered and repeatable{" "}
          </li>
          <li>
            <strong>Actual Result</strong> to show what’s happening, and the{" "}
          </li>
          <li>
            <strong>Expected Result</strong> to define what should happen and
            guide the fix.
          </li>
        </ul>
        <Callout type="warning" compact>
          Without a clear identifier, a deterministic path, and a side-by-side
          actual vs. expected comparison, teams can’t verify, triage, or resolve
          the problem.
        </Callout>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/issue/elements/Jira.png`}
        imageAlt="Purpose of an issue ticket"
        imagePosition="right"
        heading="Purpose of an issue ticket"
        id="issue-ticket-purpose"
      >
        <section id="issue-ticket-purpose">
          <Callout type="tip" compact>
            Log issues so they are clear, reproducible, and resolvable.
          </Callout>
          <ul className="bullet-no">
            <li>
              <strong>Communicate clearly:</strong> make the problem
              reproducible for anyone who didn’t witness it.
            </li>
            <li>
              <strong>Enable prioritization:</strong> capture impact and
              severity so the team can triage effectively.
            </li>
            <li>
              <strong>Assign ownership:</strong> convert the observation into
              accountable work for a specific owner.
            </li>
            <li>
              <strong>Preserve evidence &amp; context:</strong> attach artifacts
              and details that support accurate diagnosis.
            </li>
            <li>
              <strong>Provide traceability:</strong> link commits/PRs, check
              cases, and releases for an auditable record.
            </li>
            <li>
              <strong>Support verification:</strong> allow re-tests against
              expected behavior to confirm the fix.
            </li>
            <li>
              <strong>Build knowledge:</strong> create a durable reference that
              prevents regressions and aids future teams.
            </li>
          </ul>
        </section>
      </CourseContent>
      
    </>
  );
}

export default memo(ElementsOfIssue);
