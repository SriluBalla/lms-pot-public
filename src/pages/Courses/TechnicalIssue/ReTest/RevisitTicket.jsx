import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function RevisitTicket() {
  return (
    <>
      <hr />
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/RevisitTicket.png`}
        imageAlt="Reviewing ticket details and history"
        heading="Revisit the Ticket"
        headingLevel="h1"
        id="revisit-the-ticket"
      >
        <p>
          Before starting the retest, always revisit the original ticket. Read
          the description carefully, review attached evidence, and scan the
          conversation history, including reproduction attempts and comments.
          The goal is to <strong>refresh the context</strong>: why did this
          issue matter? Understanding the original impact prevents mechanical
          retesting and ensures the validation is sharp and intentional.
        </p>
        <p>
          Skipping this step often leads to “checkbox testing,” where the
          symptom is checked in isolation but the original risk (lost revenue,
          corrupted data, compliance breach, user frustration) is forgotten.
          Re-establishing the context ensures the retest addresses the same
          seriousness as when the bug was first raised.
        </p>

        <h4>Key actions include:</h4>
        <ul>
          <li>
            <strong>Read</strong> the issue description and attachments.
          </li>
          <li>
            <strong>Review</strong> comments, conversation threads, and prior
            reproduction attempts.
          </li>
          <li>
            <strong>Capture</strong> the original failure conditions clearly.
          </li>
          <li>
            <strong>Ask:</strong> Why did this matter? — was it revenue, data
            integrity, compliance, or user trust?
          </li>
        </ul>

        <Callout type="tip" title="Scope boundaries">
          Document what is <strong>in-scope</strong> and what is{" "}
          <strong>out-of-scope</strong> before starting. Clear scope boundaries
          prevent expectation drift and make retest results easier to defend
          later.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Revisit the Ticket"
        headingLevel="h2"
        id="revisit-ticket"
        qaPairs={[
          {
            question: "What should be reviewed before starting a retest?",
            answer:
              "Read the issue description, study attached evidence, and scan conversation threads including prior reproduction attempts and developer notes. This refreshes the context and ensures the retest is aligned with the original impact.",
          },
          {
            question: "Why is revisiting ticket history important?",
            answer:
              "It prevents mechanical 'checkbox testing.' Understanding why the issue mattered—such as lost revenue, corrupted data, compliance breaches, or user frustration—keeps validation sharp and intentional.",
          },
          {
            question: "What conditions must be captured?",
            answer:
              "Record the original failure conditions clearly: input data, environment, sequence of actions, and observed outcomes. These serve as a baseline for meaningful retest results.",
          },
          {
            question: "How should scope boundaries be handled?",
            answer:
              "Define what is in-scope and what is out-of-scope before testing begins. Clear scope boundaries prevent expectation drift, reduce misunderstandings, and make retest results easier to defend later.",
          },
          {
            question: "What guiding question helps maintain focus?",
            answer:
              "Always ask: Why did this issue matter in the first place? This links the retest back to business value, data integrity, compliance, or user trust.",
          },
        ]}
      />

      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/Story_WrongThing.png`}
        imageAlt="Cautionary tale about verifying the wrong thing"
        heading="Story: When the Wrong Thing Gets Verified"
        headingLevel="h3"
        colorClass="purple"
        id="story-wrong-thing-verified"
      >
        <p>
          A login defect was reported where users with{" "}
          <strong>expired passwords</strong> could not reset them. The developer
          fixed the reset flow and moved the ticket to{" "}
          <strong>Ready for Test</strong>.
        </p>
        <p>
          The tester jumped straight into env - QA, tried logging in with a
          valid user, and confirmed that standard login worked. The ticket was
          marked <strong>Fixed</strong>.
        </p>
        <p>
          Two weeks later, production support flagged that password resets were
          still broken for users with expired credentials. The team had to
          reopen the issue, patch it urgently, and explain to leadership why the
          bug had been “signed off” but never truly fixed.
        </p>

        <Callout type="warning" title="Don’t skip the story">
          Skipping <strong>Revisit the Ticket</strong> risks certifying the
          wrong fix. Always reload the original failure story before validating
          the solution.
        </Callout>

        <Callout type="info" title="Lesson learned">
          The tester never revisited the original ticket. By forgetting the
          specific failure conditions (expired password reset), they verified a{" "}
          <strong>related but different</strong> flow (standard login). The
          result was a false closure, a credibility hit for Tester, and
          avoidable rework for the team.
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(RevisitTicket);
