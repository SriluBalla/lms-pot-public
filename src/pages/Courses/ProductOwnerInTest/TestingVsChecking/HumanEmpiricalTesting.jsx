import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function HumanEmpiricalTesting() {
  return (
    <>
      <CourseContent
        id="human-empirical-testing"
        heading="Human-Centric Testing: Exploration, Timeboxes & The Check Case Deliverable"
        headingLevel="h2"
        colorClass="lite-blue"
      >
        <p>
          Testing is human-centric. It is backed by experience, context, and technical pattern recognition, but it cannot be planned to a step-by-step script. Following a script is checking.
        </p>
        <p>
          Exploration cannot be estimated like assembly-line piecework. One cannot reliably estimate how long it will take to uncover what is currently unknown. Instead, testing is governed through <strong>timeboxing</strong> and <strong>risk prioritization</strong>—allocating focused windows to probe high-impact boundaries like session persistence, database cascades, and security boundaries.
        </p>
        <p>
          Testing continually asks two core questions:
        </p>
        <ul>
          <li>
            <strong>How does it work?</strong> Tracing actual runtime behavior across UI, network payloads, and database records.
          </li>
          <li>
            <strong>Can it be improved?</strong> Identifying structural flaws, user friction, and architectural gaps for the delivery team to evaluate.
          </li>
        </ul>
        <p>
          The direct deliverable of human testing is the <strong>Check Case</strong>. What testing uncovers is codified into an authoritative functional blueprint. Today's exploratory discovery becomes tomorrow's deterministic checklist for automated checking.
        </p>
      </CourseContent>

      <Callout variant="tip">
        <strong>The Check Case Hand-Off:</strong> Discovery cannot be scripted upfront. But once human exploration reveals how a feature actually behaves, that settled truth is codified into a permanent Check Case. The Check Case becomes the living contract that can be safely automated.
      </Callout>

      <PrsnUttar
        id="prsn-human-testing"
        heading="Probing Human Exploration"
        qaPairs={[
          {
            question: "Q: If uncovering behaviors cannot be reliably estimated, how is testing planned?",
            answer:
              "A: Testing is governed by risk prioritization and timeboxes, not linear ticket estimates. Dedicated exploration windows focus on critical system boundaries like session handoffs, database persistence, and integration seams.",
          },
          {
            question: "Q: What is the direct output of human exploration?",
            answer:
              "A: The Check Case library. Human testing explores settled software, understands its real behavior, and mints permanent, repeatable Check Cases that document how the product functions.",
          },
          {
            question: "Q: What happens after a behavior is documented into a Check Case?",
            answer:
              "A: It enters the checking pipeline. Once functional truth is verified and codified, it serves as the exact specification for automated runners to guard against regression, freeing the human to explore the next frontier.",
          },
        ]}
      />
    </>
  );
}

export default memo(HumanEmpiricalTesting);