import CourseContent from "@components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function ShiftLeft() {
  const illusionColumns = [
    {
      title: "Binary Checking (What Automation Does)",
      colorClass: "lite-blue-c",
      content: (
        <>
          <p>
            <strong>Mechanism:</strong> Deterministic assertions running against anticipated, fixed outcomes.
          </p>
          <p>
            <strong>The Scope:</strong> Evaluates only what an author scripted. If a test asserts <code>response.status === 200</code>, it reports green even if the returned payload has null fields or corrupted billing records.
          </p>
        </>
      ),
    },
    {
      title: "The Refactoring Penalty",
      colorClass: "blue",
      content: (
        <>
          <p>
            <strong>Mechanism:</strong> Tight coupling between unit assertions, private implementation details, and synthetic mocks.
          </p>
          <p>
            <strong>The Cost:</strong> Modular code should be easy to rewrite and optimize. Under Shift-Left, altering a internal function signature breaks dozens of dependent tests, turning routine architectural refactoring into a high-friction expense.
          </p>
        </>
      ),
    },
    {
      title: "The Checking Tax (ROI Collapse)",
      colorClass: "red-c",
      content: (
        <>
          <p>
            <strong>Mechanism:</strong> Babysitting fragile browser and unit test suites across fast-moving codebases.
          </p>
          <p>
            <strong>The Reality:</strong> A developer makes a 3-line structural improvement; the team burns hours rewriting mocks, fixtures, and selectors. Pipelines take 35 minutes to spin up and fail on an unrelated timing blip.
          </p>
        </>
      ),
    },
  ];

  const checkingTaxRows = [
    [
      "Internal Architecture Refactoring",
      "Restructure 3 helper methods into a clean unified class",
      "Rewrite 45 unit checks and rebuild deeply nested mock objects",
      "High developer time wasted; red CI pipeline on valid code",
      "The code became more modular, but the test suite punished the improvement.",
    ],
    [
      "Evolving Feature Requirements",
      "Update a multi-step checkout workflow to reduce user friction",
      "Overhaul dozens of rigid assertion scripts written for outdated specifications",
      "Sprint delays as engineers fix broken tests instead of shipping",
      "Shift-left locked the team into stale early assumptions, actively penalizing iteration.",
    ],
    [
      "Component Layout Modernization",
      "Change markup structure to improve accessibility or responsiveness",
      "Update 30+ DOM locators, wrapper queries, and component harnesses",
      "Multiple CI test container rebuilds to diagnose selector diffs",
      "The check suite passes, but offers zero insight into actual layout usability on real hardware.",
    ],
    [
      "Third-Party Gateway Latency",
      "0 lines modified (Upstream network jitter or API latency)",
      "Complex retry policies, custom timeouts, and synthetic stubs",
      "Entire deployment pipeline blocked by brittle timeout assertions",
      "Passes against local mocks, but fails in production under real customer traffic.",
    ],
  ];

  return (
    <>
      <Heading
        id="automation-illusion-heading"
        heading="Shift-Left Testing Pyramid: The Mountain of Checks & The Refactoring Tax"
        headingLevel="h2"
      />

      <CourseContent
        id="automation-illusion-intro"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/testFramework/ShiftLeft.png"
        imagePosition="right"
        imageAlt="The Testing Pyramid costs to refactor"
      >
        <p>
          Modern engineering culture preaches an unquestioned dogma: push every verification step to the absolute left of the delivery pipeline, automate everything at the base of the pyramid, and bugs will cease to exist. CI/CD pipelines glow green with thousands of checks per commit, and engineering leadership celebrates vanity metrics like 95% automated test coverage.
        </p>
        <p>
          This confidence rests on a flawed premise. <strong>Automation only checks; it never tests.</strong> A script cannot observe, reason, or explore. It executes deterministic assertions against anticipated outcomes. Stacking thousands of isolated checks at the left of the timeline only confirms that yesterday's code matches yesterday's rigid specifications.
        </p>
        <p>
          More critically, <strong>Shift-Left quietly destroys architectural agility</strong>. Good code should be modular, decoupled, and easy to refactor as real customer requirements become clear. But when you wrap every internal function in brittle unit checks and synthetic mocks before the software has even stabilized, refactoring becomes prohibitively expensive.
        </p>
      </CourseContent>

      <Columns columns={illusionColumns} />

      <CourseContent
        id="shift-left-rigidity"
        heading="The Rigidity Paradox: Why Shift-Left Freezes Design"
        headingLevel="h3"
      >
        <p>
          Agile development claims that requirements evolve as working software is explored. Yet the Shift-Left paradigm relies on the opposite: <em>it assumes requirements are crystal clear from the start.</em>
        </p>
        <p>
          When developers write extensive unit checks before or during initial feature construction, they encode hypothetical requirements into the test harness. Later, when production insights or user testing reveal that the workflow should change, engineers face the <strong>Refactoring Tax</strong>. 
        </p>
        <p>
          Updating three lines of source logic suddenly requires rewriting forty unit tests and realigning twenty nested mocks. Rather than encouraging clean architecture, Shift-Left creates an environment where developers avoid refactoring altogether because breaking the test suite consumes more sprint capacity than shipping the feature.
        </p>
      </CourseContent>

      <Table
        id="checking-tax-matrix"
        heading="The True Cost of Code Evolution vs. Shift-Left Test Overhead"
        headingLevel="h3"
        headers={[
          "Change Scenario",
          "Source Code Modification",
          "Required Automation Overhead",
          "CI / Pipeline Friction",
          "System Reality & Operational Value",
        ]}
        rows={checkingTaxRows}
      />

      <Callout type="warning" title="The Green Dashboard Lie">
        A 100% green build in a CI pipeline does not prove the software works. It only proves that previously scripted assertions did not throw an unhandled exception under controlled parameters. Passing checks only confirm what an author remembered to verify; they remain blind to unscripted failure modes, usability friction, and broken user journeys.
      </Callout>

      <CourseContent
        id="shift-left-reality-gap"
        heading="Checking Knowns and Missing Product Reality"
        headingLevel="h3"
      >
        <p>
          When an engineer writes a unit check for a calculation helper or component boundary, they define the input, control the environment, and assert the output. That verifies an algorithm in a vacuum, but it is not testing the software.
        </p>
        <p>
          A passing unit check cannot tell you that an on-screen keyboard covers the submit button on an actual mobile device, that session tokens drop silently on tab changes, or that an unannounced database migration locked a critical table.
        </p>
        <p>
          True software resilience requires evaluating the integrated, running product across UI presentation, API payloads, and database persistence once code settles into a tangible environment.
        </p>
      </CourseContent>

      <PrsnUttar
        id="prsn-illusion"
        heading="Shift-Left & The Refactoring Dilemma"
        qaPairs={[
          {
            question: "Q: Why does Shift-Left make refactoring modular code so expensive?",
            answer:
              "A: Because low-level unit tests and component mocks are tightly coupled to internal implementation details. When you refactor code to make it cleaner or more modular, the external behavior often remains identical, yet dozens of internal unit tests break simply because function signatures or private structures changed. Engineers end up spending more time updating tests than improving the codebase.",
          },
          {
            question: "Q: Does Shift-Left actually rely on rigid, waterfall-style requirements?",
            answer:
              "A: Yes. Shift-Left assumes you know the exact input, output, and behavior of a component before or immediately as you write it. But in living software, requirements are hypotheses that mutate as the team sees the product in action. Writing extensive checks against early, speculative requirements anchors the team to unproven assumptions and makes future pivots painful.",
          },
          {
            question: "Q: Are unit checks and component tests completely useless then?",
            answer:
              "A: No. Fast, isolated checks are useful developer tools for complex algorithms, parsers, and pure mathematical helpers. The danger arises when teams mandate 90%+ coverage across the entire application, forcing engineers to mock external databases, network calls, and UI containers. Those mocks create a brittle shell that provides false confidence while punishing every refactor.",
          },
          {
            question: "Q: What is the 'Checking Tax' in day-to-day engineering?",
            answer:
              "A: The Checking Tax is the recurring maintenance overhead required to babysit test suites. When engineers spend 40% to 60% of their working hours updating broken selectors, rewriting stale mocks, and chasing flaky pipeline timeouts rather than exploring the running system, automation has become a technical drag rather than a safety net.",
          },
          {
            question: "Q: What is a 'Zombie Pass' in automated CI/CD suites?",
            answer:
              "A: A Zombie Pass occurs when an automated check logs green while the application actually failed. For instance, a script clicks Save and confirms that a green confirmation alert appears in the DOM. The check passes, but behind the scenes, the API returned a silent 500 error and no record was saved to the database. The check verified the superficial expectation, but the product failed the user.",
          },
          {
            question: "Q: When should checks actually be written in the POT framework?",
            answer:
              "A: At the Settled Threshold. 'You cannot weigh a baby before it is born.' Writing automation during mid-sprint code churn is a waste of time. Once working software is deployed, integrated, and empirically explored across the full stack (UI, API, and Database), you codify that verified truth into durable Check Cases and automate them.",
          },
        ]}
      />
    </>
  );
}

export default memo(ShiftLeft);