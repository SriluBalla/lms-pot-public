import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function DiagnosticIssues() {
  const qaPairs = [
    {
      question:
        "Why should defects be viewed as opportunities for improvement rather than failures?",
      answer:
        "Building software is a continuous process of discovery. Code fails because real-world interactions introduce boundary conditions, concurrency delays, and data states that no one predicted during initial design. Treating defects as opportunities for improvement removes personal blame, reframing every issue as an empirical signal to harden architecture and make the product more durable.",
    },
    {
      question:
        "Why must an issue report contain network payloads and database snapshots instead of just UI screenshots?",
      answer:
        "A screenshot only proves that a screen looks broken; it offers zero information about why it broke. Including network status codes, response payloads, console stack traces, and database records pinpoints the exact architectural seam that failed. This eliminates hours of back-and-forth debugging and allows engineers to address the root cause immediately.",
    },
    {
      question:
        "Does every logged issue require an immediate code fix?",
      answer:
        "No. Healthy engineering teams prioritize ruthlessly. Critical issues that corrupt data, block core user journeys, or expose security vulnerabilities require immediate resolution. Other issues highlight edge-case handling, ambiguous user flows, or minor performance dips that can be cataloged as technical debt, addressed in upcoming refactoring, or deliberately accepted.",
    },
    {
      question:
        "What is the relationship between an issue and a living Check Case?",
      answer:
        "An issue documents an unhandled contradiction in the software. Once engineering resolves the issue and the fix settles in a lower environment, the POT verifies the new behavior and updates or creates a permanent Check Case. What began as an unexpected defect becomes a permanent, guarded standard in the product blueprint.",
    },
    {
      question:
        "How does diagnostic issue logging change the working relationship between testers and developers?",
      answer:
        "It transforms an adversarial dynamic into an engineering partnership. Instead of a tester throwing a vague 'feature broken' ticket over a cubicle wall, the POT provides an exact reproduction sequence, the failing SQL query, and the network payload error. The developer receives actionable telemetry, not a complaint.",
    },
  ];

  return (
    <>
      <Heading
        id="diagnostic-issue-logging"
        heading="Issues: Opportunities to Improve"
        headingLevel="h2"
      />

      <CourseContent
        id="reframing-defects"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/access/IssueImprove.png"
        imagePosition="right"
        imageAlt="Bugs are always opportunities for improvement"
        
      >
        <p>
          Bugs are not the primary goal of testing—they are the natural byproduct of thorough, disciplined software exploration. When software behaves unexpectedly, it does not mean the application has failed; it reveals an empirical truth about where real runtime conditions diverge from human assumptions.
        </p>
        <p>
          In traditional testing, defects often trigger defensive disputes over ticket requirements and developer blame. A Product Owner in Test replaces surface complaints with deep diagnostic telemetry. Issues are logged with complete full-stack evidence: decoupled seed data references, minimal reproduction steps, network cURL payloads, console stack traces, and database record snapshots.
        </p>
      </CourseContent>

      <CourseContent
        id="prioritizing-telemetry"
        heading="Telemetry Over Complaints"
        headingLevel="h3"
      >
        <p>
          Issues are framed as opportunities to improve. By evaluating findings collaboratively with engineering and product leadership, the team decides which items require immediate resolution and which inform broader architectural hardening, turning discovered friction into a stronger product.
        </p>
        <p>
          Every issue logged by a POT serves as an engineering diagnostic package. By providing the exact network failure, the unhandled console error, and the database row state, the developer can immediately recreate the defect in their local debugger without guessing.
        </p>
      </CourseContent>

      <Callout type="tip">
        <strong>The Diagnostic Standard:</strong> An issue report must never be a vague complaint. It must provide full-stack telemetry—UI steps, network payloads, console traces, and database state—so the root cause is unmistakable before code is touched.
      </Callout>

      <PrsnUttar
        id="diagnostic-issue-logging-qa"
        heading="Inquiry: Diagnostic Telemetry & Issue Prioritization"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(DiagnosticIssues);