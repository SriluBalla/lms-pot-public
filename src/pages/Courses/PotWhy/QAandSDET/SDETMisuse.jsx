import CourseContent from "@components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function SDETMisuse() {
  const eraColumns = [
    {
      title: "The Microsoft Origin (Late 1990s)",
      colorClass: "lite-blue-c",
      content: (
        <>
          <p>
            <strong>Engineering Mandate:</strong> Systems engineers writing code to test systems code.
          </p>
          <p>
            <strong>The Reality:</strong> Testing shrink-wrapped enterprise software like Windows NT, SQL Server, and C++ compilers required building programmatic test harnesses, heap analyzers, and memory leak sniffers. Manual clicking could not scale to verify kernel drivers or compiler optimizations.
          </p>
        </>
      ),
    },
    {
      title: "The Agile Misunderstanding (2010s+)",
      colorClass: "red-c",
      content: (
        <>
          <p>
            <strong>Management Mandate:</strong> Hiring programmers to automate browser clicks at machine speed.
          </p>
          <p>
            <strong>The Reality:</strong> As two-week sprints exposed manual verification bottlenecks, leadership assumed SDETs were simply machines hired to press manual buttons faster. The discipline was stripped of systems engineering and reduced to scripting happy paths through web browsers.
          </p>
        </>
      ),
    },
  ];

  const misuseBreakdownRows = [
    [
      "Target Operational Layer",
      "Compilers, OS kernels, file systems, network sockets, memory heaps.",
      "Volatile DOM trees, CSS classes, HTML form inputs, modal dialogs.",
    ],
    [
      "Primary Engineering Focus",
      "Concurrency stress testing, memory leak profiling, protocol compliance.",
      "Hunting CSS selectors, debugging timing race conditions, configuring test runners.",
    ],
    [
      "Underlying Failure Mode",
      "System crashes, arithmetic buffer overflows, deadlocks under load.",
      "Flaky test timeouts, broken locators caused by styling updates, pipeline red builds.",
    ],
    [
      "Maintenance vs. Value Ratio",
      "Stable harnesses running against fixed binary and API contracts for years.",
      "High maintenance tax; 40% of sprint time spent repairing scripts that broke on UI tweaks.",
    ],
    [
      "System Insight Provided",
      "Proves deep architectural stability under extreme computing conditions.",
      "Replays known happy paths; blind to UX friction, database dropped rows, and layout breaks.",
    ],
  ];

  return (
    <>
      <Heading
        id="sdet-origin-intro"
        heading="Misuse of the Software Developer in Test"
        headingLevel="h2"
      />

      <CourseContent
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/qa-sdet/SDET-misuse.png"
        imagePosition="left"
        imageAlt="The transition of SDETs from systems engineering to UI click scripting"
      >
        <p>
          The title <strong>Software Development Engineer in Test (SDET)</strong> originated inside Microsoft during the late 1990s. It was designed to solve a hard systems engineering challenge: verifying massive platforms like Windows NT, Excel, and SQL Server. You cannot manually click through an operating system kernel, a compiler optimization pass, or a multi-threaded database transaction engine. Testing these layers required software engineers who wrote specialized software to stress-test other software.
        </p>
        <p>
          When the wider web and SaaS industry adopted two-week sprints, downstream testing quickly became the delivery bottleneck. Leadership looked at the SDET title and made a fatal simplification: they viewed manual testing as nothing more than the mechanical repetition of clicks, and assumed an SDET was simply a programmer hired to execute those exact same clicks at machine speed.
        </p>
        <p>
          Instead of leveraging SDETs to build deep architectural test harnesses, direct API contract verifiers, or data sanitization tools, organizations trapped them inside an <strong>automation bubble</strong>. Highly paid engineers were reduced to automated button-pushers, spending their careers wrestling with fragile browser locators and babysitting unstable CI pipelines.
        </p>
      </CourseContent>

      <Columns columns={eraColumns} />

      <Table
        id="sdet-evolution-table"
        heading="Systems Engineering vs. Agile Automation Misuse"
        headingLevel="h3"
        headers={["Engineering Dimension", "Original Microsoft Systems Mandate", "Modern Agile Team Misuse"]}
        rows={misuseBreakdownRows}
      />

      <Callout type="warning" title="The High-Cost Clicker">
        Hiring a skilled software engineer at full developer market rates only to have them spend their week maintaining Playwright locators for a shopping cart checkout form is an enormous misallocation of engineering talent. Automating a superficial manual test case does not make it deep; it just replays a surface check faster.
      </Callout>

      <CourseContent
        id="the-automation-trap-deep-dive"
        heading="Automating the Test Case Instead of Protecting the Product"
        headingLevel="h3"
      >
        <p>
          The core failure of modern SDET utilization is the target of automation. When an SDET is embedded in a delivery squad, management hands them a pile of manual test cases or ticket Acceptance Criteria and demands: <em>&quot;Automate this entire regression suite.&quot;</em>
        </p>
        <p>
          This forces the SDET to automate the <strong>test card</strong> rather than the <strong>product</strong>. If the original manual test case was a shallow verification of three bullet points on a Jira story, the automated script becomes an expensive, fragile mirror of that same superficial check. The SDET builds hundreds of lines of Page Object code to fill in form inputs, wait for spinners, and assert that a success toast appears.
        </p>
        <p>
          Meanwhile, the real system remains unmonitored. The script verifies that the button turned blue, but it has no visibility into whether the backend API dropped the user payload, whether the database orphaned a relational record, or whether an adjacent microservice threw a silent 500 error. The organization pays a premium for automation code that provides an illusion of safety while missing the actual seams where software breaks.
        </p>
      </CourseContent>

      <PrsnUttar
        id="prsn-sdet"
        heading="The Degradation of the SDET Discipline"
        qaPairs={[
          {
            question: "Why did web companies turn SDETs into UI automators instead of systems engineers?",
            answer:
              "Because management saw testing as a repetitive chore rather than an intellectual investigation. When manual testers couldn't keep up with two-week sprints, leadership assumed that writing automated scripts to click buttons faster was the solution. They treated the UI as the entire product, forcing SDETs to automate the presentation layer instead of testing system architecture.",
          },
          {
            question: "What happens to SDET frameworks when web applications inevitably change?",
            answer:
              "They collapse under locator and timing maintenance. Frontends mutate constantly: CSS classes change, DOM structures get refactored, and components render asynchronously. SDETs end up spending 40% to 60% of their working hours updating broken selectors, tweaking timeout thresholds, and re-running flaky pipeline jobs instead of evaluating software health.",
          },
          {
            question: "Why does automating a manual test case often produce zero added value?",
            answer:
              "Because junk in produces junk out at machine speed. If a manual test case was written just to check three superficial bullet points on a Jira ticket, writing a Playwright script to automate it only automates a narrow, deterministic check. It will never uncover unhandled edge states, layout regressions, or data persistence bugs that lie outside its explicit assertions.",
          },
          {
            question: "If an SDET shouldn't be writing brittle UI scripts all day, what should technical testing focus on?",
            answer:
              "Direct, durable layers of the system. High-value automated checks target fast, stable boundaries: API contracts that run in milliseconds, direct database state validations that confirm data persisted cleanly, and foundational harness tools that allow developers and human testers to spin up realistic environments instantly.",
          },
          {
            question: "Why do so many enterprise automation suites get abandoned after a year or two?",
            answer:
              "Because the checking tax eclipses the return on investment. As the suite grows to hundreds of end-to-end UI tests, the pipeline runtime stretches from five minutes to an hour, test flakiness explodes, and developers stop trusting the red builds. Eventually, the team realizes it takes more time to babysit the test suite than to fix actual bugs, and the repository is quietly turned off.",
          },
          {
            question: "How does the SDET role fit into the broader delivery team without becoming a bottleneck?",
            answer:
              "By acting as a tooling and infrastructure engineer rather than a test-case scripter. An SDET's job should be building developer tooling, managing ephemeral test environments, providing clean API test utilities, and maintaining lightning-fast CI/CD check runners—leaving open-ended product exploration to human testers.",
          },
        ]}
      />
    </>
  );
}

export default memo(SDETMisuse);