import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function DevOpsRoboticLine() {
  return (
    <>
      <Heading
        heading="DevOps Robotics"
        headingLevel="h2"
      />

      <CourseContent
        heading="Optical Sensors and Pneumatic Arms"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="industrial-robotics-origins"
        imageSrc="images/lms/pot-why/manufacturing/SDLC-DevOps.png"
        imagePosition="right"
        imageAlt="Automated robotic testing arms versus deep human system exploration"
      >
        <p>
          By the late 20th century, physical manufacturing underwent its next massive evolution: industrial robotics. Automotive plants replaced human laborers on the assembly line with hydraulic robotic arms, laser calipers, and high-speed optical inspection cameras.
        </p>
        <p>
          In a physical car plant, automation is extraordinarily effective. A robotic arm spots a car frame entering station 42, grabs a windshield with vacuum suction, applies polyurethane adhesive along an unchanging coordinate path, and presses the glass into place with exact pneumatic force. Directly downstream, laser sensors measure the gap around the frame down to tenths of a millimeter. If the gap is off, a mechanical sorter diverts the chassis.
        </p>
        <p>
          The plant runs 24 hours a day with zero fatigue. But that mechanical miracle works because of three physical conditions:
        </p>
        <ul>
          <li><b>Static Physical Geometry:</b> Every chassis rolling down the line has the exact same dimensions and weight.</li>
          <li><b>Deterministic Environment:</b> Factory temperatures, conveyor speeds, and part tolerances are rigidly controlled.</li>
          <li><b>Binary Rejection:</b> The optical sensor does not evaluate automotive safety; the mechanism only checks whether a laser beam was broken at coordinate X.</li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="The Pipeline: Automated Test Runners, Headless Check Suites"
        headingLevel="h3"
        colorClass="head-color"
        id="cicd-pipeline-translation"
      >
        <p>
          In the 2010s, software engineering faced its own deployment bottleneck. Releasing code required manual coordination between developers, system administrators, and QA teams. Deployments happened once a month, late at night, and were notorious for server outages.
        </p>
        <p>
          Software leaders looked once again at modern automotive plants and asked: <i>What if engineering automates the entire conveyor belt?</i>
        </p>
        <p>
          The result was the <b>Continuous Integration and Continuous Delivery (CI/CD) pipeline</b>. The factory robotics playbook was mapped directly to code repositories:
        </p>
        <ul>
          <li>The factory conveyor belt became the <b>Git commit and deployment pipeline</b>.</li>
          <li>Robotic assembly stations became <b>Docker build and compilation stages</b>.</li>
          <li>Downstream optical laser sensors became <b>headless Playwright and unit test suites</b>.</li>
          <li>The mechanical sorting gate became the <b>blocking Pull Request (PR) check</b>.</li>
        </ul>
        <p>
          The pipeline promised the ultimate engineering goal: "zero-touch delivery." A developer commits code, automated scripts run across virtual runners, and if every check turns green, the system pushes straight to production without human intervention.
        </p>
      </CourseContent>

      <CourseContent
        heading="Automation Tax: Spending Half Week Fixing Selectors"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="script-maintenance-tax"
      >
        <p>
          Automating deployment infrastructure solved immense operational headaches. But automating the verification of living user interfaces unleashed an industry-wide trap: <b>The Script Maintenance Tax</b>.
        </p>
        <p>
          A physical robotic arm never has to guess the location of a windshield because steel parts do not change physical layout unannounced. But in a modern frontend application, developers refactor DOM trees, change CSS class names, update Tailwind utility tags, modify component libraries, and adjust asynchronous state lifecycles every single day.
        </p>
        <p>
          Because legacy automation frameworks interact with the fragile, shifting presentation layer of the browser, test suites begin to fail not because business logic broke, but because test script locators rotted:
        </p>
        <ul>
          <li>An engineer changes a parent wrapper from a <code>&lt;div&gt;</code> to a <code>&lt;section&gt;</code>, and twenty end-to-end tests throw locator timeout errors.</li>
          <li>A third-party analytics script takes 400 milliseconds longer to resolve on a virtual runner, causing random assertion timeouts.</li>
          <li>A dynamic dropdown renders slightly outside the headless viewport, throwing element-not-clickable exceptions.</li>
        </ul>
        <p>
          Testing teams quickly become full-time script repair crews. Instead of exploring how the running system handles edge cases or verifying database persistence, automation engineers spend 40% to 60% of their working hours updating fragile XPath strings, adjusting arbitrary wait timers, and re-running failed CI jobs.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Automation Delusion: Green Pipelines Ship Broken Products"
        headingLevel="h3"
        colorClass="head-color"
        id="automation-delusion"
      >
        <p>
          The most dangerous outcome of the robotic assembly mindset is <b>The Automation Delusion</b>.
        </p>
        <p>
          When an engineering director sees a dashboard showing 600 tests passed with a bright green banner, management experiences an immediate sense of relief. Leadership assumes that because the automated suite is green, the product is stable, secure, and ready for customers.
        </p>
        <p>
          That confidence is an illusion built on a misunderstanding of what scripts actually do:
        </p>
        <ul>
          <li><b>Blind to Visual Disasters:</b> A script clicks a button and asserts that a modal exists in the DOM. The script lacks eyes; the runner cannot see that the modal rendered completely off-screen, or that white text rendered invisibly on a white background.</li>
          <li><b>Blind to Silent System Failures:</b> A checkout script fills in mock payment data and verifies that a "Thank You" banner appears. The test passes green. Meanwhile, behind the scenes, the payment microservice threw a 500 error, logged an unhandled exception, and failed to write the transaction to the database table. The UI displayed success, but the business lost the order.</li>
          <li><b>Flaky Test Tolerance:</b> When suites fail unpredictably, teams stop treating test failures as signals of system risk. Engineers hit "Re-run failed jobs" until the pipeline turns green by luck, officially certifying broken code for production release.</li>
        </ul>
      </CourseContent>

      <Callout type="warning">
        <strong>Checking vs. Testing:</strong> A script only <i>checks</i>; only a human <i>tests</i>. An automated script is a deterministic algorithm that asks one rigid, pre-programmed question: "Did the element at locator X match value Y?" The script cannot observe context, evaluate human usability, sense sluggishness, or ask "What happens if a user submits this form twice while the network lags?" Confusing automated checks for product testing creates a false sense of security that crumbles the moment real users hit the application.
      </Callout>

      <PrsnUttar
        heading="DevOps Hand-Me-Down"
        id="prsn-devops-robotic-line"
        qaPairs={[
          {
            question: "Why does automated testing work so well on a factory floor, but create endless maintenance in software?",
            answer:
              "Factories operate in a world of physical invariance. A stamped steel fender has static physical dimensions, and factory cameras check the exact same physical coordinates millions of times. Software is living logic. Frontends mutate, CSS structures shift, database schemas migrate, and asynchronous networks jitter. Trying to use rigid, coordinate-based test scripts on an evolving application means scripts break whenever developers touch the code.",
          },
          {
            question: "Is CI/CD automation bad for software engineering?",
            answer:
              "Not at all. Automating builds, bundling assets, running fast unit tests, spinning up ephemeral environments, and deploying containers are monumental engineering wins. The mistake isn't using CI/CD pipelinesit's the 'Automation Delusion': believing that because teams wrote 500 superficial browser clicks into a pipeline runner, the organization no longer needs human intelligence exploring the running system.",
          },
          {
            question: "Why do teams keep ignoring flaky tests instead of fixing them?",
            answer:
              "When an automation suite grows large without clean architectural boundaries, maintaining the checks becomes an impossible tax. When a build fails on a pull request and the developer knows the code change never touched that feature, faith in the suite evaporates. Once teams normalize re-running pipelines until securing a random green build, the automation stops acting as a quality gate and starts acting as an expensive lottery.",
          },
          {
            question: "How does a Product Owner in Test (POT) utilize automation without falling into the maintenance trap?",
            answer:
              "A POT avoids brittle end-to-end UI scripts that click every button on a page. Automation is used strategically: first by defining unambiguous, living Check Cases based on functional product truth, then by partnering with developers to automate deterministic checks at the right layersfast unit checks, API contract verifications, and atomic data validationsreserving human energy for deep, 360-degree exploration across UI, network payloads, and database tables.",
          },
        ]}
      />
    </>
  );
}

export default memo(DevOpsRoboticLine);