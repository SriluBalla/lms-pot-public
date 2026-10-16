import CourseContent from "@components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function QACannotAssure() {
  const semanticColumns = [
    {
      title: "Quality Cannot Be Injected Downstream",
      colorClass: "red-c",
      content: (
        <>
          <p>
            <strong>The Misconception:</strong> Quality is something a tester adds to the build before deployment.
          </p>
          <p>
            <strong>The Reality:</strong> Quality is baked into architecture, database normalization, system boundaries, and code design weeks before a build is cut. An inspector standing at the end of the line cannot inspect quality into software that was built fragile.
          </p>
        </>
      ),
    },
    {
      title: "Assurance Is a Contractual Fiction",
      colorClass: "lite-blue-c",
      content: (
        <>
          <p>
            <strong>The Misconception:</strong> A QA sign-off guarantees the release will not fail in production.
          </p>
          <p>
            <strong>The Reality:</strong> Testing only proves that the specific, pre-calculated paths executed during verification did not crash. No human or script can guarantee stability across infinite production permutations, flaky third-party APIs, and mutating user states.
          </p>
        </>
      ),
    },
    {
      title: "The Compliance Shield",
      colorClass: "red-c",
      content: (
        <>
          <p>
            <strong>The Misconception:</strong> Passing every card's Acceptance Criteria equals product health.
          </p>
          <p>
            <strong>The Reality:</strong> Traditional QA operates as a paperwork compliance checkpoint. Checking boxes confirms that developers built what was asked on a card, but it remains blind to whether the software actually holds together as a cohesive product.
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <Heading
        id="semantic-lie-intro"
        heading="Quality Assurance cannot Assure Quality"
        headingLevel="h2"
      />

      <CourseContent
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/qa-sdet/QAnotQA.png"
        imagePosition="right"
        imageAlt="Quality Assurance is not set up to Assure Quality"
      >
        <p>
          The title <strong>&quot;Quality Assurance&quot;</strong> is one of the most misleading labels in corporate software delivery. It makes two fundamental promises that no downstream verification discipline can ever keep: it promises to deliver <strong>Quality</strong>, and it promises to provide <strong>Assurance</strong>.
        </p>
        <p>
          In practice, traditional QA can achieve neither. You cannot inspect quality into software after it is already written. Quality is a structural property established when architects design schemas, developers structure domain logic, and teams establish infrastructure resilience. A downstream verifier observing a running application in a staging environment can only observe symptoms—they cannot inject structural integrity into code they did not design.
        </p>
        <p>
          Worse, the word &quot;Assurance&quot; implies a guarantee. When leadership hears &quot;QA signed off,&quot; they believe the application has been proven stable. But testing cannot prove the absence of errors; it can only demonstrate that the specific scenarios checked did not break. Calling this discipline &quot;Quality Assurance&quot; confuses passive compliance checking with genuine product integrity.
        </p>
      </CourseContent>

      <Columns columns={semanticColumns} />

      <Table
        id="semantic-deconstruction-table"
        heading="Deconstructing 'Quality Assurance'"
        headingLevel="h3"
        headers={["Term", "Corporate Promise", "Day-to-Day Engineering Reality"]}
        rows={[
          [
            "Quality",
            "Ensuring the software is robust, reliable, performant, intuitive, and fit for purpose.",
            "Quality is determined by architectural decisions, clean data modeling, and coding discipline. Downstream observation cannot repair fragile schemas or unhandled race conditions.",
          ],
          [
            "Assurance",
            "A formal guarantee that the release will not fail under real-world production conditions.",
            "Testing only verifies that expected assertions passed in a controlled environment. It provides zero guarantee against edge cases, concurrency deadlocks, or distributed network latency.",
          ],
          [
            "The Role (QA)",
            "Strategic stewards guiding system health and release readiness.",
            "Downstream ticket processors trapped in Jira queues, rubber-stamping story cards to satisfy sprint velocity deadlines.",
          ],
        ]}
      />

      <Callout type="warning" title="Observation vs. Creation">
        A thermometer measures temperature; it does not set the heat. Calling a downstream verification team &quot;Quality Assurance&quot; confuses the instrument with the furnace. When leadership believes QA guarantees quality, developers and architects are absolved of structural accountability, creating a dangerous handoff where quality degrades across the entire organization.
      </Callout>

      <CourseContent
        id="the-handoff-hazard"
        heading="The Danger of the Psychological Handoff"
        headingLevel="h3"
      >
        <p>
          When an organization designates a group of people as &quot;The Quality Department,&quot; it unintentionally undermines the engineering culture. Developers subconsciously think: <em>&quot;My job is to write the code and meet the Acceptance Criteria; QA&apos;s job is to catch the bugs.&quot;</em>
        </p>
        <p>
          This division of labor breaks ownership. Engineers toss half-baked branches over the wall to &quot;Ready for QA,&quot; relying on downstream testers to act as an external safety net. But because testers are outnumbered and constrained to the ticket, they cannot catch deep architectural issues. When bugs inevitably land in production, the entire system resorts to finger-pointing: management blames QA for missing the defect, QA blames the developer for bad code, and developers blame product managers for vague tickets.
        </p>
      </CourseContent>

      <PrsnUttar
        id="prsn-semantic-lie"
        heading="Quality Assurance cannot Assure Quality"
        qaPairs={[
          {
            question: "If traditional QA cannot assure quality, what are they actually doing every sprint?",
            answer:
              "In typical agile squads, traditional QA functions as an Acceptance Criteria Compliance Officer. They confirm whether specific, explicitly documented ticket bullet points were implemented. That is an administrative check of paperwork requirements, but it is not quality assurance.",
          },
          {
            question: "Why is the title 'Quality Assurance' harmful to software developers?",
            answer:
              "It creates a dangerous psychological handoff. When developers believe a downstream safety net exists to ensure quality, they stop owning the operational resilience of their code. Accountability shifts away from the author of the system to a downstream observer who lacks the architectural leverage to fix it.",
          },
          {
            question: "Can an organization ever achieve 100% 'Assurance' before a release ships?",
            answer:
              "Never. Software operates across unpredictable networks, multi-tenant database states, device permutations, and human behaviors. Testing demonstrates only that pre-scripted conditions behaved as expected under specific test conditions. Promising complete 'assurance' is a corporate fiction that sets teams up for blame.",
          },
          {
            question: "Why does verifying a ticket's Acceptance Criteria fail to guarantee system quality?",
            answer:
              "Because Acceptance Criteria represent the bare minimum instructions needed to close a story card. A ticket might say 'Allow user to change email address without re-entering password.' The developer writes it, the tester verifies it, and the ticket passes. But that feature introduces a catastrophic security flaw. The ticket was verified, yet product quality was severely compromised.",
          },
          {
            question: "How does the thermometer analogy reflect daily testing work?",
            answer:
              "A thermometer only reads the ambient air; it cannot make a freezing room warm. Similarly, a tester observing deployed code can only report what happened during an interaction. They cannot rewrite database indexes, fix memory leaks, or repair bad system boundaries. Holding the observer responsible for the health of the system confuses reporting data with building architecture.",
          },
        ]}
      />
    </>
  );
}

export default memo(QACannotAssure);