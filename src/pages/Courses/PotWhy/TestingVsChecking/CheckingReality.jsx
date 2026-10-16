import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function CheckingReality() {
  const checkingVsTestingColumns = [
    {
      title: "Planned Checking (90% of QA Activity)",
      colorClass: "red-c",
      content: (
        <ul>
          <li>
            <strong>Deterministic assertions:</strong> Verifies pre-formulated rules against binary Pass or Fail criteria.
          </li>
          <li>
            <strong>External permission:</strong> Relies on an external ticket, story criteria, or dev walkthrough to define what is "correct."
          </li>
          <li>
            <strong>Mechanical compliance:</strong> Steps through an expected sequence to confirm an expected result.
          </li>
          <li>
            <strong>Delegable to machines:</strong> Automation tools execute the exact steps programmed without observing context or unstated friction.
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
            <strong>Open-ended exploration:</strong> Probes the live system with two direct inquiries: <em>"How does it work?"</em> and <em>"Can it be improved?"</em>
          </li>
          <li>
            <strong>Historical intuition:</strong> Guided by system failure patterns, database constraints, and full-stack experience.
          </li>
          <li>
            <strong>Primary deliverable:</strong> Documents observable product truth across UI, API, and DB layers as durable Check Cases.
          </li>
          <li>
            <strong>Unplanned discovery:</strong> Catches visual collapse, security loopholes, and workflow deadlocks that nobody thought to write down.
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
        imageSrc="images/lms/pot-why/checking/QA-illusion.png"
        imageAlt="The Thermostat Analogy: Checking Cannot Uncover the Unknown"
        imagePosition="right"
      >
        <p>
          Take a look at how testing normally starts on an average Tuesday:
        </p>
        <p>
          A card slides into the "Ready for QA" column. The QA opens the ticket, skims the bullet points under Acceptance Criteria, and walks over to the developer's desk or sends a quick message on Slack: <em>"Hey, this build just deployed. How does it work? How should I test it?"</em>
        </p>
        <p>
          The developer gives their canned explanation: <em>"Just enter a valid email, click Save, and make sure the success banner shows up."</em>
        </p>
        <p>
          The QA types an email, clicks Save, watches the green banner flash, stamps the card "QA Passed," and pulls the next ticket from the top of the backlog.
        </p>
        <p>
          Across most delivery teams, roughly ninety percent of daily testing looks exactly like that. But stepping through a pre-calculated checklist to see if a screen responds is not testing at all. It is <strong>planned checking</strong>.
        </p>
      </CourseContent>

      <CourseContent
        id="the-waiting-trap"
        heading="The Waiting Trap: The 'Nobody Told Me' Excuse"
        headingLevel="h3"
      >
        <p>
          Notice the hidden dependency in that interaction: the QA feels completely paralyzed until someone else hands them an answer key.
        </p>
        <p>
          Every team has heard the excuses: <em>"I couldn't test this because the acceptance criteria were vague,"</em> or <em>"The developer hasn't had time to walk me through the feature yet."</em>
        </p>
        <p>
          This mindset reduces quality to passive clerical work. Worse, it provides a comfortable psychological shield. When an unexpected regression blows up in production, the QA points to the Jira card and shrugs: <em>"The ticket didn't say to test that."</em>
        </p>
        <p>
          Waiting for an external authority to define what is "correct" turns an engineer into an auditor of paperwork. If someone has to explain every step, the QA is acting as nothing more than a human script runner executing someone else's assumptions.
        </p>
      </CourseContent>

      <CourseContent
        id="why-this-is-checking"
        heading="The Thermostat Analogy: Checking Cannot Uncover the Unknown"
        colorClass="lite-blue-r"
        headingLevel="h3"
      >
        <p>
          Think of checking like walking up to a digital thermostat on the wall. The screen displays <strong>72°F</strong>. If your rule is: <em>"Does the screen say 72°F? Yes = PASS,"</em> the check is a total success.
        </p>
        <p>
          Meanwhile, you didn't notice that the window is wide open, freezing air is rushing in from the hallway, and water is leaking behind the baseboard. The thermostat isn't lying about its temperature sensor, but relying on that single reading keeps you blind to what is actually happening in the room.
        </p>
        <p>
          Checking is deterministic, mechanical, and binary. It asks: <em>"Does input A give back output B right now?"</em> It will repeat the exact same check a million times without missing a beat. That makes checking great for catching regressions on code that has already settled. But <strong>checking will never uncover the unknown</strong>.
        </p>
        <p>
          A check only evaluates what someone already remembered to write down ahead of time:
        </p>
        <ul>
          <li>
            <strong>Usability Friction:</strong> A check verifies that submitting a form redirects to <code>/dashboard</code>. It doesn't see that the submit button has zero contrast in daylight, or that the mobile keyboard completely covers the input fields.
          </li>
          <li>
            <strong>Accessibility Gaps:</strong> A flow can pass every functional check while remaining completely broken for keyboard users because pressing Tab skips straight past the form into the page footer.
          </li>
          <li>
            <strong>Security Blind Spots:</strong> A check verifies that an update profile form saves. It stays completely blind to whether the endpoint allows unauthenticated requests without asking for the user's current password.
          </li>
          <li>
            <strong>Silent System Failures:</strong> A check confirms that a green toast appeared on the page. It logs PASS. Behind the scenes, the browser fired a bad payload, the API threw a 500 error, and the database record was never updated.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        id="empirical-testing"
        heading="Testing: Human-Centric Empirical Exploration"
        headingLevel="h3"
      >
        <p>
          Testing does not ask for permission, and it does not wait around for an answer key. Testing is hands-on exploration.
        </p>
        <p>
          When you approach a running build, you bring two fundamental questions:
        </p>
        <ol>
          <li>
            <strong>"How does this actually work?"</strong> — Inspecting the real system across every layer (the UI controls, network calls in DevTools, and tables in the database) to observe what the software actually does, regardless of what was written on a Jira card.
          </li>
          <li>
            <strong>"Can this be improved?"</strong> — Spotting confusing layouts, awkward workflows, missing validations, and performance bottlenecks. There is always room for improvement; finding these gaps gives the team the hard facts they need to build a solid product.
          </li>
        </ol>
        <p>
          Testing relies on experience, pattern recognition, and gut intuition. While you can timebox an exploratory session (like spending 60 minutes poking at session timeouts and network drops), <strong>discovery cannot be stamped on an assembly line schedule</strong>. You cannot put a calendar invite on when you will uncover a race condition that nobody knew existed.
        </p>
        <p>
          Once human exploration understands how the feature works and resolves its contradictions, that verified truth gets documented into permanent <strong>Check Cases</strong>. The Check Case becomes the living blueprint for automated checks to run against—locking down settled ground so you can move on to explore new features.
        </p>
      </CourseContent>

      <Columns
        id="checking-vs-testing-breakdown"
        heading="The Foundational Divide"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={checkingVsTestingColumns}
      />

      <Callout type="warning">
        <strong>The Waiting Trap:</strong> Waiting for a ticket or a specification to tell you what to expect before exploring software is passive compliance. Checking confirms known parameters; testing ventures into the dark corners of running code to discover what was never written down.
      </Callout>

      <PrsnUttar
  id="prsn-checking-reality"
  heading="The Checking Reality"
  qaPairs={[
    {
      question: "Why do most teams spend ninety percent of their time on planned checking?",
      answer:
        "Because running down a ticket checklist is comfortable and easy to track. Management can count tickets, verify bullet points, and check boxes on a sprint burndown. It gives the illusion of progress, but verifying that code matches a few lines on a card doesn't tell you if the product actually works.",
    },
    {
      question: "What should I do if the developer or Product Owner hasn't provided testing instructions?",
      answer:
        "Open the application and explore it. The running build, its API network calls, and the database schema are the real source of truth. You don't need someone's permission to inspect payloads, try edge inputs, look for usability issues, or check if records persist in the database. Testing is discovery, not following someone else's script.",
    },
    {
      question: "Can Playwright or other test automation tools perform testing?",
      answer:
        "No. Automation tools execute explicit instructions written by humans. A runner executes deterministic code, checks binary assertions, and logs Pass or Fail. Tools lack eyes, common sense, and human empathy. Automation checks; only humans test.",
    },
    {
      question: "Does the POT framework get rid of automated checks?",
      answer:
        "Not at all. Checking is essential for regression safety. Once you explore settled software and verify how it actually behaves, you codify that truth into a permanent Check Case and hand it off to automation runners like Playwright. Checking holds the line on what is already built so humans can explore what's new.",
    },
    {
      question: "If I explore outside the ticket criteria and don't finish checking off every bullet on time, won't I get blamed for slowing down the sprint?",
      answer:
        "Checking off five bullets on a Jira card takes fifteen minutes. If that is all you do, you aren't protecting the sprint—you are rubber-stamping paperwork. Real speed comes from preventing production fires. If checking every box on paper takes all day because the steps are manual and repetitive, that is a signal to codify them into a Check Case and automate them with Playwright, freeing your time to investigate the real product.",
    },
    {
      question: "How can I tell in the moment whether I am testing or just checking?",
      answer:
        "Check your state of mind. If you are following a known sequence where you already know what the screen should say before you click, you are checking. If you are asking 'What happens if I enter an expired date here?', watching the DevTools network tab to see what the server responds with, or checking if the database locked a table row, you are testing.",
    },
    {
      question: "Why isn't a passing unit test suite enough to prove a feature works?",
      answer:
        "A unit test confirms that a small isolated block of logic returned an expected value inside a developer's local bubble. It knows nothing about real network latency, dirty database schemas, browser rendering quirks, or confused human users. Relying on unit tests to prove a product works is like checking that an engine spark plug sparks on a workbench and assuming the car can drive in a blizzard.",
    },
  ]}
/>
    </>
  );
}

export default memo(CheckingReality);