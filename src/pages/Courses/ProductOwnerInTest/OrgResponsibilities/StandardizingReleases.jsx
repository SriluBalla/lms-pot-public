import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function StandardizingReleases() {
  const contrastColumns = [
    {
      title: "Chaotic Release Practices",
      colorClass: "rose",
      content: (
        <ul>
          <li>Tickets tagged arbitrarily with version numbers for cosmetic compliance rather than actual releases.</li>
          <li>Unmanaged Git branching where developers commit untested bug fixes minutes before production deployment.</li>
          <li>Arbitrary release timings that trigger mid-day outages and leave teams without rollback plans.</li>
          <li>Teams running regression cycles on features that were quietly cancelled from the production scope.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Predictable Release Governance",
      colorClass: "teal",
      content: (
        <ul>
          <li>Enforced semantic versioning, strict build labeling, and synchronized Git release branches.</li>
          <li>Non-negotiable code freeze windows that allow software to settle before production deployment.</li>
          <li>Transparent product scope: features stripped from a release are documented immediately to stop wasted checks.</li>
          <li>Documented production verification runbooks with clear Go/No-Go criteria and explicit rollback protocols.</li>
        </ul>
      ),
    },
  ];

  const releaseProtocolHeaders = [
    "Release Phase",
    "Operational Trigger",
    "Engineering & POT Standard",
    "Verification Output",
  ];

  const releaseProtocolAccessors = ["phase", "trigger", "standard", "output"];

  const releaseProtocolRows = [
    {
      phase: "Code Freeze",
      trigger: "T-minus 48 hours to production deployment",
      standard: "Zero feature commits; only critical P1 blocker fixes permitted via dedicated release branch PRs",
      output: "Stable release candidate build hash deployed to Staging environment",
    },
    {
      phase: "Release Verification Rehearsal",
      trigger: "Release candidate stabilized in Staging",
      standard: "Execution of the capstone Check Case regression baseline; validation of migration scripts",
      output: "Comprehensive Go/No-Go telemetry briefing delivered to stakeholders",
    },
    {
      phase: "Production Deployment",
      trigger: "Scheduled maintenance or low-traffic operational window",
      standard: "Automated blue/green or canary deployment pipeline execution with active telemetry tracking",
      output: "Production environment running verified release build artifacts",
    },
    {
      phase: "Post-Release Verification",
      trigger: "Deployment pipeline completion",
      standard: "Non-destructive production smoke verification; validation of third-party webhooks and logging",
      output: "Official sign-off memo and transition to steady-state operational monitoring",
    },
  ];

  const qaPairs = [
    {
      question: "Why do engineering teams repeatedly fail to adhere to code freezes without external enforcement?",
      answer: "Under delivery pressure, teams treat code freezes as flexible buffers to squeeze in late features. Without a POT establishing that unverified last-minute commits invalidate the entire testing baseline, developers push changes that trigger unforeseen production regressions."
    },
    {
      question: "What is the cost of poor ticket labeling and release tagging across multiple products?",
      answer: "It breaks operational traceability. When a critical defect surfaces in production, incident response teams cannot map the running binary back to the specific pull requests, tickets, or commits that introduced it, delaying root-cause analysis and hotfix deployment."
    },
    {
      question: "Why must the POT confirm which features are excluded from a release before testing starts?",
      answer: "In disjointed organizations, features are frequently scrapped or delayed without updating the testing team. QA teams waste days executing deep regression checks on code that will not ship, burning capacity that should focus on active production risks."
    }
  ];

  return (
    <>
      <Heading
        id="standardizing-releases"
        heading="Standardizing Releases"
        headingLevel="h2"
      />

      <CourseContent
        id="standardizing-releases-intro"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/org-responsiblities/Releases.png"
        imagePosition="right"
        imageAlt="Predictable release pipeline detailing code freeze, staging rehearsal, and production sign-off"
      >
        <p>
          Software teams frequently struggle to establish clean release schedules. Without enforced standards, tickets are tagged cosmetically, Git branches are maintained sloppily, and code freezes exist only on paper. Developers merge unreviewed fixes minutes before deployment, turning every release into a chaotic emergency.
        </p>
        <p>
          The POT introduces discipline and uniformity to the release lifecycle. By defining predictable release intervals, strict naming conventions, and non-negotiable code freeze protocols, the POT ensures that production deployments are routine, structured engineering events rather than volatile gambles.
        </p>
      </CourseContent>

      <Columns
        id="release-governance-comparison"
        heading="Release Management Disciplines"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="warning">
        <strong>The Code Freeze Rule:</strong> A code freeze is absolute. If new code is merged to a release candidate after the freeze begins, the entire verification baseline is reset. Releasing untested, last-minute code is engineering negligence.
      </Callout>

      <Table
        id="release-lifecycle-matrix"
        heading="Standardized Release Lifecycle Protocols"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={releaseProtocolHeaders}
        accessors={releaseProtocolAccessors}
        rows={releaseProtocolRows}
      />

      <PrsnUttar
        id="prsn-releases"
        heading="Inquiries: Standardizing Releases"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(StandardizingReleases);