import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function SettledThreshold() {
  return (
    <>
      <Heading
        heading="The Settled Threshold"
        headingLevel="h2"
      />
      <CourseContent
        heading="Exploring Product Reality"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="settled-threshold"
        imageSrc="images/lms/pot-why/softwareUnique/WeighBaby.png"
        imagePosition="right"
        imageAlt="Software can be tested only after it is built, containerized, and deployed to a lower environment"
      >
        <p>
          There is an old, unbreakable physical rule in the POT framework: <b>&quot;You cannot weigh a baby before it is born.&quot;</b>
        </p>
        <p>
          Agile delivery pipelines routinely pressure teams into committing this exact mistake. Early in a sprint, testers are instructed to draft dozens of test cases against fluid user stories, debate acceptance criteria that mutate three days later, or poke at unmerged local branches where code changes every few hours.
        </p>
        <p>
          Testing during active code churn burns cognitive energy on phantom features. Locators shift, state variables change names, endpoints get rewritten, and test data crafted in the morning gets wiped out by a single git rebase. The integrity of an artifact cannot be evaluated before it settles into tangible reality.
        </p>
      </CourseContent>

      <CourseContent
        heading="Requirements as Hypotheses, Not Blueprints"
        headingLevel="h3"
        id="requirements-as-hypotheses"
      >
        <p>
          A user story or Product Requirements Document (PRD) states business intent what someone <i>hopes</i> the software will do. It represents a hypothesis, not system reality.
        </p>
        <p>
          When delivery teams treat Jira tickets like frozen architectural blueprints, finger-pointing follows. A ticket can satisfy every single Acceptance Criteria checkbox while the underlying system quietly corrupts database records, times out under payload load, or exposes open security holes.
        </p>
        <p>
          The <b>Settled Threshold</b> marks the point where code stops thrashing, clears compilation, and deploys as a tangible, integrated system into a testable lower environment. True empirical testing begins only after the software is real and observable.
        </p>
      </CourseContent>

      <CourseContent
        heading="The 360° Living View"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="three-sixty-living-view"
      >
        <p>
          Once working software crosses the threshold, systematic exploration begins across the entire architecture rather than along a paper checklist:
        </p>
        <ul>
          <li>
            <strong>The User Interface:</strong> Discovering layout friction, input validation quirks, and visual clipping under real viewport dimensions.
          </li>
          <li>
            <strong>The Network &amp; API Layer:</strong> Inspecting payload schemas, HTTP status codes, headers, and latency spikes across integrated services.
          </li>
          <li>
            <strong>The Database:</strong> Running direct SQL queries against test schemas to confirm records, relations, and timestamps persist accurately.
          </li>
          <li>
            <strong>The Living Check Case:</strong> Documenting verified reality into definitive, environment-agnostic Check Cases that establish the permanent blueprint of product truth.
          </li>
        </ul>
      </CourseContent>

      <Callout type="tip">
        <strong>The Settled Threshold Axiom:</strong> <em>&quot;You cannot weigh a baby before it is born.&quot;</em> Comprehensive testing begins when working software is deployed to a testable environment. Engaging in requirement debates during code churn burns cognitive energy on transient features that mutate before release. Test the running software against reality, not against fluid speculation.
      </Callout>

      <PrsnUttar
        heading="The Settled Threshold"
        id="prsn-settled-threshold"
        qaPairs={[
          {
            question: "Does waiting for the Settled Threshold mean sitting idle during early sprint days?",
            answer:
              "Not at all. While developers write code, foundational preparation takes place: securing lower-environment database access, updating SQL seed scripts, reviewing API schemas, and organizing test criteria in the Master Data wiki. Setting up diagnostic tools upfront ensures that when the build settles, hands-on exploration begins immediately with zero downtime.",
          },
          {
            question: "Isn't waiting for deployed code the opposite of 'Shift-Left' testing?",
            answer:
              "Traditional 'Shift-Left' often turns into quality engineering noise: nitpicking design mocks or drafting brittle test steps before an architecture even executes. Developers already run automated unit checks for syntax and isolated logic. Software integrity requires auditing the living, integrated system once UI, APIs, and databases are wired together.",
          },
          {
            question: "What should happen when a developer asks to test an unmerged feature on a local machine?",
            answer:
              "A local machine is an artificial bubble. It runs with zero network lag, mocked third-party services, and unseeded database tables. Testing against a local branch violates the Settled Threshold. Software must be built, containerized, and deployed to a shared lower environment where real integration faults can surface.",
          },
          {
            question: "How are requirement surprises prevented without debating every ticket before coding?",
            answer:
              "Requirements represent business intent, not operational reality. Instead of burning sprint hours arguing over hypothetical Jira edge cases, the running software is evaluated as built. If the system operates cleanly across the full 360° stack, that truth is captured into a living Check Case. If the implementation breaks or creates user friction, the issue is flagged with live UI, network payload, and database evidence.",
          },
        ]}
      />
    </>
  );
}

export default memo(SettledThreshold);