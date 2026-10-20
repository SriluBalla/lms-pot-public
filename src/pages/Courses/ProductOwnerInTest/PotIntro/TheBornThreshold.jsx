import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function TheBornThreshold() {
  const timingColumns = [
    {
      title: "The Mid-Sprint Churn Trap",
      colorClass: "red-c",
      content: (
        <ul>
          <li>Attempting to test incomplete branches with mutating code and mock stubs.</li>
          <li>Wasting hours logging bug tickets on features whose APIs and schemas change hourly.</li>
          <li>High friction between developers and testers over transient, incomplete code.</li>
          <li>Creating administrative documentation that expires before the sprint completes.</li>
        </ul>
      ),
    },
    {
      title: "The Settled Threshold Standard",
      colorClass: "green-c",
      content: (
        <ul>
          <li>Testing begins only after functional features are completed and integrated.</li>
          <li>Exploration is grounded in tangible software binaries running in stable lower environments.</li>
          <li>Pre-deployment sprint time is spent preparing seed data, diagnostic queries, and API collections.</li>
          <li>Discoveries surface real system contradictions rather than transient development artifacts.</li>
        </ul>
      ),
    },
  ];

  const qaPairs = [
    {
      question: "Doesn't waiting until features are finished violate Shift-Left principles?",
      answer: "No. Shift-Left applies to developer-level verification: unit tests, linting, contract checks, and architectural reviews. Attempting deep exploratory testing on half-written code is not shifting left; it is administrative theater. Shift-Left for a POT means preparing diagnostic SQL queries, API harnesses, and clean test data environments before code lands.",
    },
    {
      question: "Why is testing completed features considered timely rather than late?",
      answer: "Testing cannot occur in the absence of something to test. Attempting to evaluate software before it runs is guessing, not testing. Once integrated code lands in a lower environment, testing is timely, rigorous, and grounded in running reality.",
    },
    {
      question: "What should a POT do while developers are actively writing code?",
      answer: "The POT reviews architectural changes, maps data flows, standardizes seed data sets, creates diagnostic queries, and defines environment boundaries. When the build is deployed, exploratory testing proceeds immediately without delays.",
    },
  ];

  return (
    <>
      <Heading
        id="the-born-threshold-heading"
        heading="Strategic Timing: Wait for the right time"
        headingLevel="h2"
      />

      <CourseContent
        id="the-born-threshold-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot-why/softwareUnique/WeighBaby.png"
        imagePosition="right"
        imageAlt="Software can be tested only after it is built, containerized, and deployed to a lower environment"
      >
        <p>
          A foundational axiom of the POT framework is straightforward: <em>You cannot weigh a baby until the baby is born.</em>
        </p>
        <p>
          Testing a product after its features are completed is not late at all. Conversely, pretending to test a product before it is ready is not testing. Attempting to execute deep exploratory validation against half-baked branches, mutating schemas, and stubbed endpoints burns hours logging phantom defects that disappear on the next commit.
        </p>
        <p>
          True testing requires a tangible entity to evaluate. When integrated code lands in a dedicated lower environment, the POT conducts Testing 360° across the running system without the noise of mid-sprint code churn.
        </p>
      </CourseContent>

      <Columns
        id="timing-comparison-columns"
        heading="Mid-Sprint Guesswork vs. Focused Evaluation"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={timingColumns}
      />

      <Callout type="warning">
        <strong>The Settled Threshold:</strong> Testing starts when software is tangible, stable, and running. Spending time trying to inspect half-written code creates confusion and waste. Ground testing in working binaries.
      </Callout>

      <PrsnUttar
        id="prsn-born-threshold"
        heading="Weighing the Baby After Birth"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(TheBornThreshold);