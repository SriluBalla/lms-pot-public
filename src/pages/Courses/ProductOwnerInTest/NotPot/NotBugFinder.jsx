import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function NotBugFinder() {
  const comparisonColumns = [
    {
      title: "Quality Assurance (QA)",
      colorClass: "red-c",
      content: (
        <ul>
          <li>
            <strong>Bug Hunter: </strong>
            Measures output by defect counts, Jira tickets, and finding visual defects. Testing becomes an end-of-line verification step where the tester is blamed if any production issue escapes.
          </li>
          <li>
            <strong>SScapegoat: </strong>
            When an organization views testers purely as bug catchers, testing is treated as an end-of-line filter. If a sprint ships smoothly, engineering takes credit; if a regression escapes to production, the QA tester is immediately blamed for missing it.
          </li>

        </ul>
      ),
    },
    {
      title: "Product Owner in Test (POT)",
      colorClass: "green-c",
      content:(
                            <ul>
                                <li>
                                    <strong>System Explorer:</strong>
                                    Builds the durable, living functional blueprint through Check Cases. Defects surface naturally as an empirical byproduct of full-stack system exploration rather than serving as the scorecard.
                                </li>
                                <li>
                                    <strong>Shared Engineering Accountability:</strong>
                                    The POT demonstrates software reality across UI, API, and database layers. Bugs are an inevitable byproduct of software evolution. Architectural stability, data sanity, and code hygiene remain the collective responsibility of the entire delivery team.
                                </li>
                            </ul>
                        ),
    },
  ];

  const forensicTableHeaders = [
    "Operational Area",
    "Traditional QA",
    "Product Owner in Test (POT)",
  ];

  const forensicTableAccessors = ["area", "qa", "pot"];

  const forensicTableRows = [
    {
      area: "Core Goal",
      qa: "Find defects and meet ticket closure quotas.",
      pot: "Discover system behavior and build living Check Cases.",
    },
    {
      area: "View of Defects",
      qa: "Mistakes to log and assign to developers.",
      pot: "Empirical findings that harden the system architecture.",
    },
    {
      area: "Team Role",
      qa: "Processed tied, held accountable for escaped bugs.",
      pot: "An objective advisor providing verified facts across the stack.",
    },
    {
      area: "Primary Deliverable",
      qa: "Disposable bug tickets closed after a sprint.",
      pot: "An enduring, living functional blueprint of the running software.",
    },
  ];

  const qaPairs = [
    {
      question: "If a POT is not measured by bug counts, how is effectiveness evaluated?",
      answer:
        "Effectiveness is measured by the clarity and coverage of living Check Cases, the absence of unmapped system surprises, and how thoroughly product behavior is verified across the UI, network payloads, and database records.",
    },
    {
      question: "Are defects found during exploration ignored?",
      answer:
        "No. Discovered defects are documented with reproduction steps, network payloads, and database states. The distinction is purpose: bugs are logged as operational findings during exploration, not treated as the goal or scorecard of the role.",
    },
    {
      question: "Why does measuring testers by bug counts create a scapegoat trap?",
      answer:
        "When an organization evaluates testers by defect counts, it implies testing is an inspection station that catches every flaw. If an issue reaches production, leadership blames the tester rather than addressing code complexity, tight deadlines, or flawed architecture.",
    },
    {
      question: "What is the difference between patching a bug and hardening the system?",
      answer:
        "Patching a bug typically applies a surface fix to suppress an error message or disable a button. Hardening addresses the root cause such as adding database constraints, enforcing idempotency, or handling API boundaries preventing the issue from recurring.",
    },
    {
      question: "How does the POT handle unexpected production issues?",
      answer:
        "By relying on verified Check Cases and system facts. The POT does not claim to inspect quality into code after the fact. Check Cases confirm tested paths, while unmapped areas represent acknowledged system risks shared across engineering and product management.",
    },
    {
      question: "Why are bugs considered opportunities rather than failures?",
      answer:
        "Requirements reflect what was hoped for, while defects reveal how the binaries actually behave under load or unexpected input. An unexpected response uncovers edge cases or conflicting business rules, offering concrete data to improve system architecture.",
    },
  ];

  return (
    <>
      <Heading
        id="not-a-bug-finder"
        heading="Not a Bug Finder"
        headingLevel="h2"
      />

      <CourseContent
        id="bug-finder-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/not-pot/NotBugCatcher.png"
        imagePosition="right"
        imageAlt="Not a Reactive bug hunter"
      >
        <p>
          Testing is often treated as an assembly-line inspection step where testers are
          placed at the end of a sprint to log defects before cutoff.
        </p>
        <p>
          This setup turns testing into an organizational scapegoat. If a release succeeds,
          delivery takes credit; if an unpredicted defect escapes into production, the
          tester takes the blame.
        </p>
        <p>
          A Product Owner in Test operates under a different model. Defects are not the
          primary objective; they are an expected byproduct of deep system exploration.
          The core deliverable is an authoritative functional blueprint of the software,
          focusing on system reality rather than defect tallies.
        </p>
      </CourseContent>

      <Columns
        id="qa-pot-comparison"
        heading="Mindset Contrast"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={comparisonColumns}
      />

      <Table
        id="qa-vs-pot-table"
        heading="Operational Differences"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={forensicTableHeaders}
        accessors={forensicTableAccessors}
        rows={forensicTableRows}
      />

      <Callout type="warning">
        <strong>The Operational Axiom:</strong> Evaluating testers by bug quotas encourages
        shallow surface logging over structural analysis. Defect discovery is a shared
        responsibility across the entire team; building and maintaining the functional
        blueprint belongs to the Product Owner in Test.
      </Callout>

      <PrsnUttar
        id="prsn-not-bug-finder"
        heading="POT is not a Bug Catcher"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NotBugFinder);