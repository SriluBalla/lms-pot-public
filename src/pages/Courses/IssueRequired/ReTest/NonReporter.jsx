import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function NonReporter() {
  const nonReporterColumns = [
    {
      title: "Rubber-Stamp Checking (The Fragile Habit)",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Skims the Jira card and mechanically executes the original bullet points without checking prerequisites.",
        "Relies on the original author's mental assumptions and assumes unstated staging states are present.",
        "Marks the issue 'Fixed' to clear sprint burndown without uploading fresh session telemetry.",
        "Leaves tickets in limbo when the original reporter leaves, stalling release progress.",
        "Enables 'The Blind Pass' where defects escape because no one questioned the initial test baseline.",
      ],
    },
    {
      title: "Independent Certification (The POT Standard)",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Treats the retest as an autonomous product certification, independent of the original author.",
        "Re-documents steps in deterministic, Type-First language and provides explicit data inputs.",
        "Attaches fresh multi-layer evidence (UI viewports, network HARs, database snapshots) from the live run.",
        "Takes formal ownership of the validation record, becoming the technical contact for the fix.",
        "Evaluates the blast radius across upstream dependencies, downstream consumers, and shared schemas.",
      ],
    },
  ];

  const scenarioMatrixHeaders = [
    "Reporter Context",
    "Operational Risk",
    "Mandatory POT Protocol",
    "Defensible Audit Artifact",
  ];

  const scenarioMatrixAccessors = [
    "scenario",
    "risk",
    "protocol",
    "artifact",
  ];

  const scenarioMatrixRows = [
    {
      scenario: "Reporter Available (Same Pod)",
      risk: "Diffusion of responsibility, duplicate retests, and unaligned scope assumptions.",
      protocol: "Tag the reporter on assignment, confirm environmental parity, and re-run steps independently.",
      artifact: "Tagged ticket comment with retest commitment and independent verification telemetry.",
    },
    {
      scenario: "Reporter Departed / Transferred",
      risk: "Context decay, undocumented local dependencies, and reliance on outdated mental models.",
      protocol: "Establish a new baseline: inspect PR diffs, rebuild seed data, and execute a fresh 360° audit.",
      artifact: "Fully rewritten deterministic steps, SQL seed parameters, and full-stack proof.",
    },
    {
      scenario: "Reporter Is an External Customer",
      risk: "Technical jargon confusing stakeholders and failure to isolate specific account configurations.",
      protocol: "Verify against representative customer accounts; document outcomes in clear, auditable language.",
      artifact: "Sanitized client-facing verification summary paired with internal network logs and SQL dumps.",
    },
    {
      scenario: "Terse Engineering Self-Filing",
      risk: "Steps assume deep internal code knowledge and omit user journeys or UI interaction points.",
      protocol: "Deconstruct the PR diff into user-facing flows, test edge inputs, and audit related routes.",
      artifact: "Living Check Case mapping the user journey, commit hash, and network response contracts.",
    },
  ];

  const qaPairs = [
    {
      question: "What is the primary objective of a Non-Reporter retest?",
      answer:
        "The objective is to provide an objective, independent technical certification of software remediation. A non-reporter brings a fresh perspective, confirming that the fix holds in running software without relying on tribal knowledge or author confirmation bias.",
    },
    {
      question: "How does a non-reporter establish formal ownership upon marking a ticket 'Fixed'?",
      answer:
        "Ownership is established by documenting the validation in the ticket record. The practitioner attaches fresh session evidence, references the verified commit hash and target environment, and serves as the technical point of contact for the verification.",
    },
    {
      question: "Why must reproduction steps be re-documented during a non-reporter retest?",
      answer:
        "Original tickets often contain vague phrases like 'use valid user' or skip environment configurations. Re-documenting with Type-First actions, exact seed IDs, and verifiable prerequisites ensures the ticket stands as a self-contained engineering record.",
    },
    {
      question: "What protocol is followed when the original defect reporter is no longer with the organization?",
      answer:
        "The practitioner notes the reporter's departure, consults the code diff or PR conversation to understand the change, builds a fresh baseline using dedicated seed scripts, and conducts full-stack verification across UI, API, and database layers.",
    },
    {
      question: "How should a non-reporter handle defects originally submitted by customers?",
      answer:
        "Customer tickets require dual documentation. The practitioner must document internal technical telemetry (API payloads, database queries, build SHAs) alongside a clear, professional summary suitable for support teams to communicate to the customer.",
    },
    {
      question: "Why is rubber-stamping an existing ticket without fresh telemetry considered an operational failure?",
      answer:
        "Rubber-stamping creates 'The Blind Pass.' If the original reporter made invalid assumptions or the underlying fix caused a regression, closing the card without empirical proof pushes unverified code into production pipelines.",
    },
    {
      question: "How does tagging the original reporter support verification without slowing delivery?",
      answer:
        "A prompt tag (e.g., '@Name validating this fix for release/2.4') notifies the original author that work is progressing. It provides an opportunity to share unwritten edge cases without blocking verification progress.",
    },
    {
      question: "What should be done if the non-reporter cannot reproduce the original defect in pre-fix environments?",
      answer:
        "Testing halts. The practitioner cross-references original payloads, tenant settings, and environment configs with the author or engineering team to identify missing preconditions before verifying the candidate build.",
    },
    {
      question: "How does a non-reporter prevent scope drift while checking peripheral workflows?",
      answer:
        "By consulting the pull request diff to establish clear boundaries. Testing focuses on the code modifications and their immediate upstream dependencies, downstream consumers, and shared database models, avoiding arbitrary testing of unrelated modules.",
    },
    {
      question: "What immediate action is required if a non-reporter discovers an adjacent regression during verification?",
      answer:
        "The original ticket remains open or blocked, and an independent, cross-linked defect is filed with full 360° telemetry. Regressions are never buried in informal comments on the primary ticket.",
    },
  ];

  return (
    <>
      <Heading
        heading="Non-Reporter Retest Guide"
        id="non-reporter-guide-root"
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/NonReporter.png"
        imageAlt="Non-Reporter retesting a fix"
        colorClass="lite-blue-r"
        id="non-reporter-retest"
      >
        <p>
          Retesting an issue logged by a peer is a routine requirement in
          software engineering. Sprint turnover, off-shift rotations, team
          reorganizations, or customer escalations frequently require an
          engineer to validate code they did not originally inspect. In this
          context, the non-reporter serves as an objective validator,
          confirming software stability without the influence of prior assumptions.
        </p>

        <p>
          Validating a peer&apos;s ticket requires discipline. The verifier
          cannot assume the original description was complete, that test data
          remains valid, or that environmental prerequisites were captured
          accurately. The non-reporter re-establishes context from the running
          binaries, confirms the remediation against the pull request diff, and
          leaves a verifiable audit record.
        </p>

        <h4>Core Value Drivers:</h4>
        <ul>
          <li>
            <strong>Independent Verification:</strong> Fresh eyes approach the
            workflow without confirmation bias, exposing gaps in the original
            investigation.
          </li>
          <li>
            <strong>Operational Continuity:</strong> Progress continues when the
            original reporter is out of office, on vacation, or reassigned.
          </li>
          <li>
            <strong>Audit Integrity:</strong> Independent validation backed by
            fresh telemetry provides solid support for compliance and release
            readiness.
          </li>
          <li>
            <strong>Defect Prevention:</strong> Re-evaluating steps and
            preconditions prevents incomplete or vague tickets from slipping
            into production.
          </li>
        </ul>

        <Callout type="warning" title="The Assumption Vulnerability">
          Assuming an earlier ticket contains every required detail introduces
          risk. Always verify the active commit SHA, database preconditions, and
          pull request diff before evaluating remediated software.
        </Callout>
      </CourseContent>

      <Columns
        heading="Non-Reporter Execution Paradigms"
        id="non-reporter-paradigms"
        colorClass="lite-blue"
        columns={nonReporterColumns}
      />

      <Table
        heading="Reporter Scenario Matrix"
        id="non-reporter-scenarios-table"
        colorClass="lite-blue-r"
        headers={scenarioMatrixHeaders}
        accessors={scenarioMatrixAccessors}
        rows={scenarioMatrixRows}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/SRightEnv.png"
        imageAlt="Story about non-reporter validation failure"
        heading="Story: The Inherited Ticket"
        colorClass="story-course"
        id="story-inherited-ticket"
      >
        <p>
          A high-priority bug was filed by a senior tester who departed the
          company two days later: multi-currency transactions were throwing
          unhandled exceptions during settlement. The developer committed a
          patch, merged the pull request, and assigned the card to a secondary
          tester for retest.
        </p>
        <p>
          Eager to clear the release queue, the new verifier followed the brief
          reproduction steps: selected a secondary currency, submitted an order,
          and observed a green UI confirmation toast. The verifier transitioned
          the ticket to <strong>Fixed</strong> without inspecting the database or
          checking the currency exchange tables.
        </p>
        <p>
          In production, settlement workers began dropping jobs immediately.
          The code patch had only handled the frontend checkout submission,
          leaving the backend database settlement script unpatched. Because the
          verifier relied on the surface steps without auditing the underlying
          data model, an incomplete fix was certified, requiring an emergency
          patch deployment during business hours.
        </p>

        <Callout type="warning" title="Surface Certification Risk">
          Closing an inherited issue without inspecting API contracts and
          database persistence often conceals underlying system failures behind
          a passing UI.
        </Callout>

        <Callout type="info" title="Operational Takeaway">
          Taking ownership of an issue requires verifying the complete stack.
          The practitioner signing off on a defect owns the operational outcome
          of that fix.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Non-Reporter Retest Guide"
        id="non-reporter-qacontent"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NonReporter);