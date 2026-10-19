import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function LivingCheckCases() {
  const qaPairs = [
    {
      question:
        "Why are Check Cases authored only after exploring deployed software rather than during requirements grooming?",
      answer:
        "Requirements describe what someone hoped would happen before code was written. Writing test cases against paper specifications produces documentation full of assumptions that change the moment real code is built. Check Cases capture observable reality: how the software actually behaves, how data flows across services, and how the system handles real-world inputs.",
    },
    {
      question:
        "Why must a Check Case be written with such extreme clarity that anyone on the team can execute it?",
      answer:
        "A testing document that requires the original author to explain it is an organizational bottleneck. Living Check Cases serve as the functional blueprint of the product. They are designed so that an unfamiliar developer, product manager, or external auditor can execute the sequence with complete precision on day one, without asking clarifying questions.",
    },
    {
      question:
        "What is the mechanical value of using Type-First syntax like 'Click button Save' instead of 'Click Save'?",
      answer:
        "Type-First syntax explicitly identifies the control element before the action. On modern web pages containing icons, links, and buttons with identical text, instructions like 'Click Settings' leave the executor guessing. Stating 'Click link Settings' or 'Click button Settings' removes all ambiguity, providing an exact blueprint for both human execution and automation tooling.",
    },
    {
      question:
        "How do integrated 360° assertions eliminate the danger of a 'Zombie Pass'?",
      answer:
        "A Zombie Pass happens when the UI displays a green success alert, but the underlying API returns a masked 500 error or the database quietly drops the record. By requiring the expected result to confirm UI presentation, network payload, and database persistence together, the Check Case guarantees complete system integrity.",
    },
    {
      question:
        "How does a Check Case differ from a standard manual QA test case in everyday maintenance?",
      answer:
        "Standard test cases are written for two-week Jira tickets and abandoned the moment the sprint closes. Check Cases are organized hierarchically by product and feature, forming a permanent living asset. They trace chronological user journeys where yesterday's verified pass becomes today's prerequisite setup, continuously documenting the true functional baseline of the application.",
    },
  ];

  return (
    <>
      <Heading
        id="living-check-cases"
        heading="Living Check Cases: The Blueprint"
        headingLevel="h2"
      />

      <CourseContent
        id="check-cases-foundations"
        colorClass="lite-blue-r"
        imageSrc="images/lms/checkcase/steps/ExpectedResults.png"
        imagePosition="right"
        imageAlt="Living Check Cases move with the product to tell a story"
      >
        <p>
          Testing results are not measured by the number of closed sprint tickets or pass/fail checkboxes. The primary deliverable of a Product Owner in Test is the living Check Case library the definitive, executable functional blueprint of the entire product.
        </p>
        <p>
          Traditional test cases rot quickly because they are written before code exists, filled with vague instructions, and tightly coupled to temporary sprint requirements. Once the ticket is closed, the test case is rarely read again, quickly turning into documentation debt.
        </p>
      </CourseContent>

      <CourseContent
        id="the-check-case-standard"
        heading="The Anatomy of Living Truth"
        headingLevel="h3"
      >
        <p>
          A Check Case is designed with strict discipline. Using hierarchical addresses, navigation breadcrumbs, Type-First action syntax, decoupled data links, and integrated multi-tier assertions, it captures observable product reality.
        </p>
        <p>
          Every movement is written so cleanly that anyone on the team can execute it without external guidance. Crucially, every step asserts 360° truth: confirming what happened on the user interface, what payload returned over the network, and what state was written to the database. It serves as an authoritative guide for anyone who needs to understand, verify, or automate the product throughout its operational life.
        </p>
      </CourseContent>

      <Callout type="tip">
        <strong>The Blueprint Standard:</strong> A Check Case is an authoritative operational contract. If the running system diverges from the documented Check Case, either an unhandled regression occurred or the product contract evolved.
      </Callout>

      <PrsnUttar
        id="living-check-cases-qa"
        heading="Living Check Case Standards & Architecture"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(LivingCheckCases);