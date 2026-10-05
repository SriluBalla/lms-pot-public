import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function ThePlannedCheckingReality() {
  const checkingVsTestingColumns = [
    {
      title: "Planned Checking (90% of QA Industry Activity)",
      colorClass: "red-c",
      content: (
        <ul>
          <li>
            <strong>Deterministic assertions:</strong> Strictly checks pre-formulated rules against binary Pass or Fail criteria.
          </li>
          <li>
            <strong>External confirmation:</strong> Dependent on an external party, acceptance ticket, or spec to declare what is "correct."
          </li>
          <li>
            <strong>Mechanical compliance:</strong> Stepping through a pre-calculated sequence to confirm an expected result.
          </li>
          <li>
            <strong>Delegable to automation:</strong> Tooling executes the exact steps programmed without observing adjacent context or unstated friction.
          </li>
        </ul>
      ),
    },
    {
      title: "Human Empirical Testing (The POT Standard)",
      colorClass: "green-c",
      content: (
        <ul>
          <li>
            <strong>Open-ended exploration:</strong> Probes the live system with two foundational questions: <em>"How does it work?"</em> and <em>"Can it be improved?"</em>
          </li>
          <li>
            <strong>Experience and history:</strong> Guided by intuition, previous system failures, and architectural pattern recognition across the full stack.
          </li>
          <li>
            <strong>Primary deliverable:</strong> Authoring durable Check Cases that document observable product truth across UI, API, and DB layers.
          </li>
          <li>
            <strong>Unplanned discovery:</strong> Uncovering unstated risks, security gaps, and usability friction that cannot be pre-scripted.
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      <Heading
        id="planned-checking-reality"
        heading="The Illusion of Verification"
        headingLevel="h2"
      />

      <CourseContent
        id="how-testing-starts"
        colorClass="lite-blue-r"
        imageSrc="images/lms/checkcase/intro/CheckvsTest.png"
        imageAlt="Human testing exploration contrasted with deterministic machine checking"
        imagePosition="right"
      >
        <p>
          Consider how testing typically starts across the software industry:
        </p>
        <p>
          A Product Owner drafts a requirement in a Jira card. A developer writes the code and moves the card to "Ready for QA." The tester opens the ticket, reads the bulleted Acceptance Criteria, and walks over to the developer's desk or sends a Slack message asking: <em>"Hey, how is this supposed to work? How should I test it?"</em>
        </p>
        <p>
          The developer gives their explanation: <em>"Just deploy the build to the lower QA environment, enter valid user data, click submit, and verify that the confirmation banner shows up."</em> The tester sits down, drafts a handful of test cases directly mirroring those acceptance criteria, waits for the build to hit the lower environment, runs the steps, watches the green banner appear, marks the ticket "QA Passed," and immediately moves to the next card in the backlog.
        </p>
        <p>
          In modern software delivery, approximately ninety percent of that daily activity is not testing at all. It is <strong>planned checking</strong>.
        </p>
      </CourseContent>

      <CourseContent
        id="the-waiting-trap"
        heading="The Waiting Trap: The 'Nobody Told Me' Syndrome"
        headingLevel="h3"
      >
        <p>
          Notice the hidden dependency in that common workflow: the tester feels paralyzed until someone else tells them what to do.
        </p>
        <p>
          Testers routinely feel like they cannot test because the Product Owner didn't write exhaustive criteria, or because the developer didn't provide a step-by-step walkthrough of the feature. This mindset treats software testing as passive execution—waiting for external authority to define what is "correct" before touching a screen.
        </p>
        <p>
          Waiting for someone else—a Product Owner, a business analyst, an Acceptance Criteria card, or a developer—to state the "correct result" before touching an application is checking. It turns the tester into an auditor of paperwork rather than an explorer of software truth. If an engineer has to explain every step, the tester is merely acting as a human script runner executing someone else's assumptions.
        </p>
      </CourseContent>

      <CourseContent
        id="why-this-is-checking"
        heading="Repeated Checking Cannot Uncover the Unknown"
        colorClass="lite-blue-r"
        headingLevel="h3"
      >
        <p>
          Checking is deterministic, algorithmic, and binary. It asks a narrow, literal question: <em>"Does state A produce expected output B right now?"</em> It relies entirely on explicit rules, pre-ordained answers, and known conditions.
        </p>
        <p>
          Checking will repeat the exact same sequence thousands of times with absolute fidelity. It is vital for regression protection on settled features. However, <strong>checking cannot uncover the unknown</strong>.
        </p>
        <p>
          A check only evaluates what someone already had the foresight to write into the rulebook. If an edge case, usability flaw, or architectural seam wasn't explicitly anticipated in the acceptance criteria, checking will glide right past it with a green badge:
        </p>
        <ul>
          <li>
            <strong>Usability and Visual Friction:</strong> The requirement might demand a login page for premium users. The developer delivers it, and the check verifies that entering credentials redirects to the dashboard. But the check cannot observe that the background and font colors have zero readability contrast, the tab navigation order is scrambled, or the error text is disorienting.
          </li>
          <li>
            <strong>Accessibility (ADA) Gaps:</strong> A flow can pass every functional check while remaining completely unusable to a keyboard-only user or invisible to a screen reader due to missing ARIA semantics.
          </li>
          <li>
            <strong>Security and Session Vulnerabilities:</strong> A check verifies that a password change form saves successfully. It remains completely oblivious to whether the endpoint permits unauthenticated updates without prompting for the existing password, exposing the user to an account takeover on an unattended laptop.
          </li>
          <li>
            <strong>Silent Data Disconnects (The Zombie Pass):</strong> A check clicks Save and confirms that a green toast notification appears. The check logs "PASS." Meanwhile, behind the scenes, the API threw a 500 error, dropped the payload, and updated nothing in the database. The requirement was satisfied, but the product lied to the user.
          </li>
        </ul>
      </CourseContent>

      <Table
        heading="The Illusion of Success: Requirement Check vs. Product Reality"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={[
          "Requirement / Ticket Scope",
          "The Planned Check (PASS)",
          "The Software Reality (Unknowns Uncovered)",
        ]}
        accessors={["scope", "checking", "reality"]}
        rows={[
          {
            scope: "Login page redesign for premium portal users",
            checking:
              "User enters valid email and password, clicks submit, and reaches /dashboard.",
            reality:
              "High-contrast color failure makes the form unreadable in daylight; keyboard tab focus skips directly past the password field into the footer.",
          },
          {
            scope: "Fast-track profile password update",
            checking:
              "User types new password into field, clicks Update, and banner confirms update.",
            reality:
              "The form doesn't require entering the old password; any coworker passing an unlocked workstation can hijack the account in 5 seconds.",
          },
          {
            scope: "Display confirmation banner on customer profile save",
            checking:
              "Banner displays 'Profile Updated Successfully' within 500ms of clicking Save.",
            reality:
              "Zombie Pass: UI showed success banner, but the API endpoint silently returned a 500 error and the database table dropped the update entirely.",
          },
        ]}
      />

      <CourseContent
        id="empirical-testing"
        heading="Testing: Human-Centric Empirical Exploration"
        colorClass="lite-blue-r"
        headingLevel="h3"
      >
        <p>
          Testing is human-centric empirical exploration. It does not ask for permission, nor does it depend on someone handing over a pre-scripted answer key.
        </p>
        <p>
          Testing approaches running software with two foundational questions:
        </p>
        <ol>
          <li>
            <strong>"How does this actually work?"</strong> — Digging into the full stack (UI interactions, network payloads, database tables, and system boundaries) to discover how the code behaves in reality, independent of what was written on the ticket.
          </li>
          <li>
            <strong>"Can this be improved?"</strong> — Identifying usability roadblocks, workflow deadlocks, missing validation, and architectural inconsistencies. There is always room for improvement; the findings provide the team with the empirical facts needed to make deliberate product decisions.
          </li>
        </ol>
        <p>
          Testing relies on experience, historical pattern recognition, and critical thinking. It can be timeboxed (for example, a dedicated 90-minute session exploring session boundaries) and prioritized by architectural risk. But <strong>genuine discovery cannot be scheduled like factory assembly</strong>. You cannot estimate how many minutes it will take to uncover an unhandled deadlock that nobody knew existed.
        </p>
        <p>
          Once human testing explores settled software, understands its real behavior, and resolves contradictions, that functional truth is codified into durable <strong>Check Cases</strong>. The Check Case becomes the permanent checklist for future automated checking—protecting settled ground while humans move on to explore new frontiers.
        </p>
      </CourseContent>

      <Columns
        id="checking-vs-testing-breakdown"
        heading="The Foundational Divide"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={checkingVsTestingColumns}
      />

      <Callout variant="warning">
        <strong>The Waiting Trap:</strong> Waiting for an external specification to define the correct outcome before exploring software is passive compliance. Checking confirms known parameters; testing ventures into the dark spots of running code to discover what was never documented.
      </Callout>

      <PrsnUttar
        id="prsn-planned-checking"
        heading="The Checking Reality"
        qaPairs={[
          {
            question: "Q: Why is ninety percent of industry testing categorized as planned checking?",
            answer:
              "A: Because most teams restrict testers to verifying Jira ticket bullet points. Walking down a pre-written list of expected outcomes to confirm a green checkbox is mechanical verification. It validates that code matches what was written down, but it does not explore how the software actually behaves as an integrated entity.",
          },
          {
            question: "Q: What should testers do when the developer or Product Owner hasn't provided testing instructions?",
            answer:
              "A: Explore the software directly. The running product, its APIs, and the database schema are the ultimate source of truth. Testers don't need a script written by others to inspect network payloads, probe edge values, evaluate user friction, or verify data persistence. Testing is discovery, not execution of assigned instructions.",
          },
          {
            question: "Q: Can automated test runners perform testing?",
            answer:
              "A: No. Automated tools execute instructions written by humans. A runner executes deterministic code, evaluates binary assertions, and logs Pass or Fail. Tools lack critical thinking, context, and the ability to notice unstated user friction or visual collapse. Automation checks; only humans test.",
          },
          {
            question: "Q: Does the POT model discard automated checking?",
            answer:
              "A: Not at all. Checking is essential for regression stability. Once human testing explores settled software and confirms how it behaves, that functional truth is codified into a permanent Check Case and handed over to automated runners like Playwright. Checking guards settled ground so humans can explore new territory.",
          },
        ]}
      />
    </>
  );
}

export default memo(ThePlannedCheckingReality);