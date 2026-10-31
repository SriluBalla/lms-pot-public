import { memo } from "react";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import PrsnUttar from "@components/Course/PrsnUttar";

function ElementsOfIssue() {
  const issueColumns = [
    {
      colorClass: "blue-c",
      title: "Core Elements (Required)",
      itemsAs: "ul",
      marker: "check",
      items: [
        <>
          <strong>Name</strong> – concise, descriptive title.
        </>,
        <>
          <strong>Steps to Reproduce</strong> – clear, numbered actions.
        </>,
        <>
          <strong>Expected vs. Actual</strong> – what happened vs. what should
          have happened.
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
          <strong>Screenshots</strong> – visual evidence.
        </>,
        <>
          <strong>Files</strong> – logs/exports.
        </>,
        <>
          <strong>Data</strong> – test inputs.
        </>,
        <>
          <strong>Prerequisites / Setup</strong> – env/config.
        </>,
      ],
    },
  ];

  const qaPairs = [
    {
      question:
        "Why are Name, Steps, and Expected vs. Actual considered non-negotiable minimums?",
      answer:
        "Without a specific name, the issue cannot be indexed or searched in the backlog. Without numbered steps, an engineer cannot reproduce the failure deterministically. Without a clear contrast between expected and actual behavior, the team cannot agree on whether the software is truly broken or functioning as designed.",
    },
    {
      question:
        "What is the most frequent flaw seen in the 'Actual Result' section of an issue ticket?",
      answer:
        "Describing the symptom vaguely (such as 'it failed' or 'button does not work') instead of recording the exact observable behavior, such as 'Spinner continues indefinitely, console displays 500 Internal Server Error, and database row is not created.'",
    },
    {
      question:
        "How do supporting elements like logs and network traces accelerate bug triage?",
      answer:
        "Visual evidence shows what happened on screen, but log snippets and API payloads show where the system broke under the hood. Providing the endpoint, response payload, and request ID eliminates guesswork and directs the ticket straight to the responsible service team.",
    },
    {
      question:
        "What should be done if an issue depends on complex environmental configuration?",
      answer:
        "Document the exact system state in the setup notes: feature flags enabled, tenant permissions, database seed conditions, and browser or OS specifications. If an engineer cannot recreate the state, they cannot verify the fix.",
    },
    {
      question:
        "How does writing clean issue elements support long-term product health?",
      answer:
        "A well-structured issue ticket serves as historical documentation. When regressions occur months later, engineers and product owners rely on the original ticket's evidence, root-cause notes, and resolution trail to protect against repeat architectural flaws.",
    },
  ];

  return (
    <>
      {/* Module Title */}
      <Heading
        heading="Elements of an Issue Report"
        headingLevel="h2"
        id="elements-of-issue-head"
        data-testid="heading--elements-of-issue-head"
      />

      {/* Columns: Core vs Supporting Elements */}
      <Columns
        heading="Issue Report Elements"
        headingLevel="h3"
        id="issue-report-elements-columns"
        columns={issueColumns}
      />

      {/* Minimum Required Elements */}
      <CourseContent
        colorClass="lite-blue-r"
        heading="Minimum Required Elements"
        headingLevel="h3"
        id="why-elements-are-needed"
        data-testid="course-content--why-elements-are-needed"
      >
        <p>
          An issue report is only meaningful when it includes the minimum
          required elements:
        </p>
        <ul>
          <li>
            A concise <strong>Name</strong> to identify it
          </li>
          <li>
            <strong>Steps to Reproduce</strong> that are numbered and repeatable
          </li>
          <li>
            <strong>Actual Result</strong> to show what’s happening, and the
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

      {/* Purpose of an Issue Ticket */}
      <CourseContent
        imageSrc="images/lms/issue/elements/Jira.png"
        imageAlt="Purpose of an issue ticket"
        imagePosition="right"
        heading="Purpose of an Issue Ticket"
        headingLevel="h3"
        id="issue-ticket-purpose"
        colorClass="lite-blue"
        data-testid="course-content--issue-ticket-purpose"
      >
        <section id="issue-ticket-purpose-section">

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
        <Callout type="tip" compact>
          Log issues so they are clear, reproducible, and resolvable.
        </Callout>
      </CourseContent>

      {/* Inquiry-Driven Dialogue */}
      <PrsnUttar
        heading="Elements of an Issue Report"
        id="elements-issue-qa"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ElementsOfIssue);