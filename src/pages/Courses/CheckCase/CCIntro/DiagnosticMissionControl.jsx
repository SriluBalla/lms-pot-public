import { memo } from "react";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import HeroColumn from "@/components/Course/Columns";
import Callout from "@/components/Course/Callout";
import PrsnUttar from "@/components/Course/PrsnUttar";

function ProductMapAndTriage() {
  const prsnUttarPairs = [
    {
      question:
        "Why is an application coordinate address more actionable than a standard defect ticket?",
      answer:
        "A defect ticket stating 'Login failed' provides no structural context and forces engineers to spend hours diagnosing whether the root cause is frontend layout, API routing, server down-time, or bad database records. A coordinate address pinpoints the exact functional layer and state immediately. Because the setup query already proved the data and environment were healthy before the check ran, a failure at that specific coordinate confirms an immediate build regression without investigation delays.",
    },
    {
      question:
        "How does a product map uncover dark spots that conventional pass/fail test metrics conceal?",
      answer:
        "Standard test suites present pass/fail percentages against whatever scripts happen to exist in a folder. If fifty tests pass, the dashboard glows green even if half the feature workflows are completely undocumented. The Product Map organizes the system hierarchically across Pages, Elements, Flows, Functions, and Features. Any node on that tree lacking an associated Check Case stands out as a dark spot, shifting the delivery review to exact surface area exposure.",
    },
    {
      question:
        "What prevents optimized pathing from introducing hidden execution dependencies between checks?",
      answer:
        "Optimized pathing arranges execution sequences so that one run finishes near where the next run begins, eliminating redundant browser restarts and repetitive login loops. However, every check remains strictly autonomous: each maintains its own setup query and data criteria in the Product Data Sheet. If run in isolation for hotfix verification, the check establishes its own state independently.",
    },
    {
      question:
        "Why route failure types across four separate technical owners instead of logging everything to a shared QA bug queue?",
      answer:
        "Dumping all failures into a general backlog creates triage bottlenecks where developers spend time reassigning environment outages or bad data seeds. Classifying the failure at the point of breakage immediately routes database setup issues to data teams, container or gateway timeouts to platform leads, and functional UI regressions directly to feature developers.",
    },
    {
      question:
        "How does diagnostic triage distinguish between a platform outage and an application regression?",
      answer:
        "A platform outage produces simultaneous failures across unrelated coordinates sharing common infrastructure, such as database connection pools or API gateways. A regression isolates to a specific functional coordinate where the underlying environment and seed queries pass, but the newly deployed application code fails its binary verification assertion.",
    },
  ];

  const comparisonColumns = [
    {
      content: (
        <div style={{ borderLeft: "3px solid #ccc", paddingLeft: "1rem" }}>
          <strong>Traditional QA:</strong>
          <p>
            <em>
              &quot;The checkout flow failed. An investigation is needed across
              the database, backend logs, and frontend build to determine why
              the cart dropped the item.&quot;
            </em>
          </p>
        </div>
      ),
    },
    {
      content: (
        <div style={{ borderLeft: "3px solid #4A90E2", paddingLeft: "1rem" }}>
          <strong>The POT Standard:</strong>
          <p>
            <em>
              &quot;Failure at Coordinate Retail: Cart / Items: Quantity Increase.
              Setup Query confirmed valid inventory in DB, API returned 200 OK,
              but UI total failed to increment. This is a frontend Build
              Regression.&quot;
            </em>
          </p>
        </div>
      ),
    },
  ];

  return (
    <>
      <Heading
        heading="The Product Map & Rapid Triage" 
        headingLevel="h2"
        id="product-map-and-triage-heading"
      />

      <CourseContent
        imageSrc="images/lms/checkcase/intro/DiagnosticMap.png"
        imageAlt="High-Resolution Diagnostic Map showing coordinates and dark spots"
        colorClass="lite-blue-r"
        id="the-diagnostic-map"
      >
        <p>
          Testing deliverables must move beyond passive status reports and
          misleading pass/fail percentages. When the Check Case life cycle and
          architectural pillars are followed, the deliverable is a living{" "}
          <strong>High-Resolution Product Map</strong>.
        </p>
        <p>
          This operational map gives teams total system visibility, turning
          unpredictable troubleshooting into direct, coordinate-driven
          engineering action.
        </p>
      </CourseContent>

      <CourseContent heading="The Coordinate System" id="coordinate-system">
        <p>
          Because Check Cases are built on autonomous and binary logic, every
          failure acts like a tripped sensor on a grid. Root causes are not
          guessed; the system coordinate reveals the point of failure
          immediately.
        </p>

        <HeroColumn
          id="diagnostic-comparison"
          columns={comparisonColumns}
          margin="1.5rem 0"
          gap="1.5rem"
        />
      </CourseContent>

      <CourseContent
        heading="Rapid Triage: The 4 Failure Types"
        id="rapid-triage-4-failure-types"
        colorClass="lite-blue-r"
      >
        <p>
          The Product Map enables instantaneous failure routing, cutting
          down triage overhead by identifying root causes at the point of
          breakage:
        </p>

        <ul className="triage-list">
          <li>
            <strong>Build Issue:</strong> Code logic broken or interface element
            missing.
            <br />
            <em>Route directly to: Feature Developer.</em>
          </li>
          <li>
            <strong>Data Issue:</strong> Setup query or seed records failed
            criteria verification.
            <br />
            <em>Route directly to: Data Engineer or Database Lead.</em>
          </li>
          <li>
            <strong>Platform Issue:</strong> Infrastructure latency, CDN drop,
            or network gateway failure.
            <br />
            <em>Route directly to: Platform / DevOps Engineer.</em>
          </li>
          <li>
            <strong>Regression:</strong> Previously settled and stable behavior
            broken by a recent merge.
            <br />
            <em>Route directly to: Product Owner and Tech Lead.</em>
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="Exposing Dark Spots"
        id="eliminating-dark-spots"
      >
        <p>
          A test suite that only highlights passing checks creates false
          security. The Product Map prioritizes identifying{" "}
          <strong>Dark Spots</strong>—unverified functional surface area with
          zero documented coverage.
        </p>

        <Callout type="warning" title="Visibility Over Comfort" compact>
          The map hierarchy (Pages &gt; Elements &gt; Flows &gt; Functions &gt;
          Features) visually isolates every branch lacking an authoritative Check
          Case.
        </Callout>

        <p>
          This structural transparency transforms conversations during release
          readiness: instead of debating abstract percentages, the conversation
          centers on verified reality:
          <br />
          <em>
            &quot;85% of total product surface area is protected by Check Cases;
            here is the 15% dark spot area exposed to production risk.&quot;
          </em>
        </p>
      </CourseContent>

      <CourseContent
        heading="Optimized Pathing: Execution Flow"
        colorClass="lite-blue-r"
        id="optimized-pathing-efficiency"
      >
        <p>
          The map sequences checks along the natural user journey rather than
          running tests in random or alphabetical order.
        </p>
        <ul>
          <li>
            <strong>Natural Continuity:</strong> The completion state of one check
            places the execution state near the starting breadcrumbs of the next,
            eliminating redundant logins and repeated navigation steps.
          </li>
          <li>
            <strong>High-Speed Coverage:</strong> Maximum product surface area
            is verified in minimal execution time without compromising check
            independence.
          </li>
        </ul>

        <Callout type="info" title="The Operational Standard" compact>
          From &quot;Is it broken?&quot; to &quot;The failure is isolated to
          Coordinate X, with verified database state.&quot;
        </Callout>

        <blockquote>
          The Map serves as the living blueprint of running software—the
          definitive operational record where system behavior is codified
          against live environments.
        </blockquote>
      </CourseContent>

      <PrsnUttar
        id="product-map-and-triage-prsn"
        heading="The Product Map & Rapid Triage"
        headingLevel="h3"
        qaPairs={prsnUttarPairs}
      />
    </>
  );
}

export default memo(ProductMapAndTriage);