import { memo } from "react";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import HeroTable from "@/components/Course/Table";
import Callout from "@/components/Course/Callout";

function PillarMap() {
  const prsnUttarPairs = [
    {
      question:
        "If every Check Case is autonomous, why connect them inside a Product Map?",
      answer:
        "Autonomy guarantees that each check runs independently, while the Product Map provides overall system visibility. Without a map, a test suite is just a pile of isolated scripts with no clear view of overall coverage. The Product Map organizes checks into functional coordinates, showing the full protected surface area and exposing unverified dark spots.",
    },
    {
      question:
        "How does optimized pathing work without making test cases codependent?",
      answer:
        "The difference comes down to sequencing versus codependency. Checks do not rely on previous tests to create their state; each check is fully autonomous. But when executing a suite, ordering runs so the end state of one check sits close to the starting breadcrumbs of the next saves massive time by cutting out redundant browser resets, repeated logins, and navigation loops.",
    },
    {
      question:
        "How do coordinate addresses speed up engineering bug triage?",
      answer:
        "When an issue gets logged with a coordinate address like 'Billing: Subscriptions / Invoices: Download PDF: 500 Server Error,' developers skip the back-and-forth asking where the failure happened. Because the Check Case is binary and autonomous, the failure point acts like an automated sensor isolating whether the break is a code regression, an environment glitch, or bad data.",
    },
    {
      question:
        "What happens to the Product Map when multiple microservices interact on a single screen?",
      answer:
        "The map organizes by functional feature and user journey, not internal service boundaries. The Check Case tracks the user flow while inspecting the network payloads and database writes across each involved service, making cross-service communication breakdowns immediately visible.",
    },
    {
      question:
        "How does a team know when the Product Map has uncovered all dark spots in a feature?",
      answer:
        "Dark spots surface naturally when mapping functional coordinates against real user flows. If an entire workflow, secondary branch, or error state has no coordinate address in the map, that area is unverified. Coverage is measured by protected functional coordinates, not simple line counts or ticket completion checklists.",
    },
  ];

  return (
    <>
      <Heading
        heading="Pillar: Map"
        headingLevel="h2"
        id="the-map-heading"
      />

      <CourseContent
        imageSrc="images/lms/checkcase/intro/Pillar3.png"
        imageAlt="The Map: Diagnostic Visibility and System Coverage"
        colorClass="lite-blue-r"
        id="the-map-architecture"
      >
        <p>
          The final output of testing is not a disposable pass/fail spreadsheet;
          it is a <strong>High-Resolution Diagnostic Map</strong>. While
          Product Belonging governs when a check is codified and Autonomy
          ensures it runs independently, The Map delivers system visibility.
        </p>

        <h3>Optimized Pathing & Execution Efficiency</h3>
        <p>
          A Check Case suite is an intentionally structured sequence, not a
          haphazard pile of test scripts. Traditional testing burns hours
          repeating identical login steps and dashboard setups for every single
          ticket.
        </p>
        <ul>
          <li>
            <strong>Smart Sequencing:</strong> Check runs follow the natural
            flow of the application to eliminate redundant setup. If Check 1
            navigates to user preferences, Check 2 picks up from that general
            area rather than starting from a blank browser each time.
          </li>
          <li>
            <strong>Natural Continuity:</strong> The application is treated as a
            continuous landscape, ordering checks so execution moves smoothly
            across features without needless teardowns and rebuilds.
          </li>
          <li>
            <strong>High-Speed Verification:</strong> The suite covers maximum
            product surface area in minimum time, with efficiency engineered
            directly into the layout of the map.
          </li>
        </ul>

        <h3>Visual Transparency & Exposing Dark Spots</h3>
        <p>
          The Map serves as a living operational dashboard. It shifts delivery
          conversations from <em>&quot;Did we check off all the Jira tickets?&quot;</em>{" "}
          to <em>&quot;Here is the exact product surface area under protection.&quot;</em>
        </p>
        <ul>
          <li>
            <strong>Coordinate Structure:</strong> The system is mapped into a
            clean hierarchy:{" "}
            <code>Pages &gt; Elements &gt; Flows &gt; Functions &gt; Features</code>.
          </li>
          <li>
            <strong>Revealing Dark Spots:</strong> Because the map outlines the
            entire functional layout, unmapped paths stand out immediately as
            dark spots with zero test protection.
          </li>
          <li>
            <strong>Clear Risk Decisions:</strong> Instead of hiding gaps in
            closed sprint folders, dark spots stay visible so engineering leads
            and product owners can make informed calls about product risk.
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="Pinpointing Failures by Coordinate"
        id="diagnostic-coordinates"
      >
        <p>
          In the POT model, a failure is a clear diagnostic coordinate. Because
          the steps and data criteria are binary, a failure acts like a sensor
          tripping at a specific operational junction.
        </p>

        <Callout type="info" title="Rapid Root-Cause Triage" compact>
          The Map pinpoints the failure coordinate for immediate routing:
          <ul>
            <li>
              <strong>Build Regression:</strong> Core feature logic broke along
              a stable, previously settled coordinate.
            </li>
            <li>
              <strong>Platform Issue:</strong> Infrastructure latency or network
              timeouts triggering connection drops across multiple flows.
            </li>
            <li>
              <strong>Data Mismatch:</strong> Database setup criteria or seed
              records failed validation during initialization.
            </li>
          </ul>
        </Callout>
      </CourseContent>

      <HeroTable
        heading="Visibility & Diagnostics Comparison"
        id="map-comparison-table"
        headers={[
          "Dimension",
          "Traditional Test Cases (TC)",
          "POT Product Map (CC)",
        ]}
        accessors={["dimension", "traditional", "pot"]}
        rows={[
          {
            dimension: <strong>Organization</strong>,
            traditional: "Flat ticket lists scattered across sprint tasks",
            pot: "Pages > Elements > Flows > Functions > Features",
          },
          {
            dimension: <strong>Execution Flow</strong>,
            traditional: "Heavy redundancy: Repeating logins and setups",
            pot: "Optimized pathing: Structured natural progression",
          },
          {
            dimension: <strong>Failure Analysis</strong>,
            traditional: "Time-consuming manual triage to find the break",
            pot: "Instant root-cause detection via coordinate address",
          },
        ]}
      />

      <CourseContent heading="The Core Axiom" id="the-map-axiom">
        <p>
          The Map is the end-to-end operational truth of the software. It turns
          test suites into a living dashboard of product health, showing teams
          exactly which functional boundaries are rock-solid and where risk
          actually lies.
        </p>

        <Callout type="danger" title="The Non-Negotiable Standard" compact>
          A Check Case is an autonomous manual that carries the burden of its own
          truth. If a test is missing any of the foundational pillars, it is an
          isolated script, not an architectural Check Case.
        </Callout>
      </CourseContent>

      <PrsnUttar
        id="the-map-prsn"
        heading="The Map"
        headingLevel="h3"
        qaPairs={prsnUttarPairs}
      />
    </>
  );
}

export default memo(PillarMap);