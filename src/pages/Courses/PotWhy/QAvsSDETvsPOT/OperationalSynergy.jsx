import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function OperationalSynergy() {
  return (
    <>
      <Heading
        heading="Operational Synergy: How the Triad Collaborates"
        headingLevel="h2"
        id="operational-synergy"
      />

      <CourseContent
        heading="Eliminating the Friction Points"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="eliminating-friction"
      >
        <p>
          In traditional setups, the relationship between manual testers, automation engineers, and developers is fraught with friction. Testers write vague step descriptions, SDETs spend weeks guessing business requirements, and developers get interrupted by shallow bug reports that lack network logs or database IDs.
        </p>
        <p>
          The POT framework replaces that confusion with clean operational handoffs. The POT does not replace the QA or the SDET; the POT provides the authoritative functional blueprints that make the other two roles effective.
        </p>
      </CourseContent>

      <Columns
        id="synergy-handoffs"
        heading="Operational Handoffs in the Triad"
        headingLevel="h3"
        notes="Clear artifacts eliminate communication guesswork between disciplines."
        columns={[
          {
            title: "POT to SDET: The Automation Blueprint",
            colorClass: "green-c",
            itemsAs: "ul",
            marker: "check",
            items: [
              <>SDETs waste substantial time guessing business rules from vague story tickets.</>,
              <>The POT delivers living Check Cases written in standardized Type-First syntax.</>,
              <>Every Check Case specifies exact UI actions, API endpoints, payload contracts, and database assertions.</>,
              <>The SDET automates the Check Case directly in Playwright without needing to ask clarifying questions.</>,
            ],
          },
          {
            title: "POT to QA: Standardized Regression Execution",
            colorClass: "blue-c",
            itemsAs: "ul",
            marker: "dash",
            items: [
              <>During major release hardening cycles, full product verification requires structured execution.</>,
              <>The POT curates the central Check Case suite and maintains sanitized lower-environment test data.</>,
              <>Quality Assistants execute prioritized check suites on local release branches.</>,
              <>The POT delegates execution work cleanly without acting as an administrative manager.</>,
            ],
          },
          {
            title: "POT to Engineering: Live Reality Demonstrations",
            colorClass: "lite-blue-c",
            itemsAs: "ul",
            marker: "dash",
            items: [
              <>Replaces ceremonial pass/fail spreadsheets with working software walkthroughs.</>,
              <>Demonstrates real user workflows down to network requests and database persistence.</>,
              <>Highlights identified dark spots and system edge cases directly to architects and tech leads.</>,
              <>Gives leadership empirical data to make informed go/no-go release decisions.</>,
            ],
          },
        ]}
      />

      <CourseContent
        heading="The Pre-Release System Demonstration"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="system-demonstrations"
      >
        <p>
          A critical responsibility of the POT is leading the pre-release demonstration. This is not a superficial marketing showcase of new features. It is a dual-track technical and functional verification of working software:
        </p>
        <ul>
          <li>
            <b>Technical Walkthrough:</b> Conducted for lead developers and architects, tracing user actions directly through API payloads, background queues, and database records.
          </li>
          <li>
            <b>Product &amp; Stakeholder Walkthrough:</b> Conducted for product management and leadership, demonstrating core user workflows against living Check Cases, highlighting open system risks, and confirming operational stability.
          </li>
        </ul>
      </CourseContent>

      <Callout
        type="tip"
        heading="The Advisory Model"
        id="advisory-model-callout"
      >
        <p>
          The POT does not act as a release gatekeeper. The POT presents verified system reality and architectural risk data so that engineering and product leadership can make informed business decisions.
        </p>
      </Callout>

      <PrsnUttar
        id="prsn-operational-synergy"
        heading="Operational Synergy"
        headingLevel="h3"
        qaPairs={[
          {
            question: "How does having a POT make the SDET more productive?",
            answer:
              "SDETs are software engineers who build test frameworks. Without a POT, they spend half their time chasing developers to understand how a screen is supposed to behave. With the POT, the SDET receives a precise, verified Check Case with exact selectors, API routes, and DB assertions, allowing them to focus entirely on writing clean Playwright automation.",
          },
          {
            question: "Does the POT assign daily tasks to Quality Assistants?",
            answer:
              "No. Quality Assistants take operational direction from their sprint backlog. However, for whole-product regression and release verification, they pull prioritized suites directly from the POT's Check Case library and rely on the POT's test data wikis.",
          },
          {
            question: "What happens when a demo exposes a major system defect right before release?",
            answer:
              "The POT does not hide it or scramble to find someone to blame. The POT demonstrates the defect's exact behavior, provides the API payloads and database state, and explains the impact. Leadership then decides whether to patch, mitigate, or hold the release based on verified facts.",
          },
        ]}
      />
    </>
  );
}

export default memo(OperationalSynergy);