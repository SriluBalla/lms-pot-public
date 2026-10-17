import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function StandardizingLowerEnvironments() {
  const contrastColumns = [
    {
      title: "Ad-Hoc Environment Chaos",
      colorClass: "rose",
      content: (
        <ul>
          <li>Teams spin up servers with arbitrary names: "Test", "Sandbox", "QA2", "Demo", or "DevStaging".</li>
          <li>No clear operational rules dictate which environment handles automated checks versus client demos.</li>
          <li>Lower environments point to shared databases, causing silent data mutations and cross-team test collisions.</li>
          <li>Code moves to production without ever running in an environment that truly mirrors production architecture.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Structured Topology",
      colorClass: "teal",
      content: (
        <ul>
          <li>Strict tier designations: DEV/Sandbox, QA/Test, Staging/Demo, and Production across all business units.</li>
          <li>Every tier has a singular purpose, isolated infrastructure, and explicit entry and exit criteria.</li>
          <li>Database endpoints, auth scopes, and third-party webhooks are completely sandboxed per tier.</li>
          <li>Environment parity ensures behaviors observed during testing replicate accurately in production releases.</li>
        </ul>
      ),
    },
  ];

  const environmentHeaders = [
    "Environment Tier",
    "Designated Purpose",
    "Deployment Cadence",
    "Isolation Boundaries",
  ];

  const environmentAccessors = ["tier", "purpose", "cadence", "isolation"];

  const environmentRows = [
    {
      tier: "DEV / Sandbox",
      purpose: "Sprint feature assembly, developer unit testing, exploratory branch verification",
      cadence: "Continuous, per-commit or PR merge",
      isolation: "Local/isolated databases; mock external payment and email gateways",
    },
    {
      tier: "QA / Dedicated Test",
      purpose: "System integration testing, POT exploratory investigation, Check Case authoring",
      cadence: "Nightly or per release-candidate build",
      isolation: "Dedicated sanitized test DB; sandboxed third-party services with isolated API keys",
    },
    {
      tier: "Staging / Demo",
      purpose: "Release rehearsal, production parity checks, executive/stakeholder demonstrations",
      cadence: "Pre-release freeze deployments only",
      isolation: "1:1 infrastructure mirror of Production; anonymized schema; production-scale configurations",
    },
    {
      tier: "Production",
      purpose: "Live business transactions and end-user operations",
      cadence: "Scheduled release windows following strict sign-off",
      isolation: "Zero lower-environment network routes; isolated VPC; restricted database access",
    },
  ];

  const qaPairs = [
    {
      question: "Why do engineering teams frequently build features without designated lower environments?",
      answer: "Speed and budget pressures lead teams to build directly on local developer machines or shared development instances. Without standardized environment designations, teams treat environments as an afterthought until integration conflicts and data corruption derail release schedules."
    },
    {
      question: "What is the concrete danger of Staging databases communicating with Production infrastructure?",
      answer: "Shared database connections or leaky environment variables mean an update query or test script executed in Staging can write to, mutate, or purge live customer records in Production without triggering obvious application errors."
    },
    {
      question: "Why must the POT insist that Staging is never used for in-sprint testing?",
      answer: "Staging exists solely to mirror production for final validation and release rehearsal. If in-sprint code churn occurs in Staging, product stability cannot be confirmed, and stakeholders cannot run predictable product demonstrations."
    }
  ];

  return (
    <>
      <Heading
        id="standardizing-lower-environments"
        heading="Standardizing Lower Environments"
        headingLevel="h2"
      />

      <CourseContent
        id="standardizing-envs-intro"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/org-responsiblities/LowerEnvs.png"
        imagePosition="right"
        imageAlt="Hierarchical diagram of software promotion: Dev to QA to Staging to Production"
      >
        <p>
          In immature engineering organizations, projects begin with excitement around features, while infrastructure planning is neglected. Code is written, but no isolated environments exist for dedicated verification. When servers are finally deployed, teams assign arbitrary names, mix configurations, and cross-wire databases.
        </p>
        <p>
          A Product Owner in Test advocates for structured, uniform environment designations across the entire organization. Every application must pass through clearly delineated tiers: DEV/Sandbox, QA/Test, Staging/Demo, and Production. Standardizing these designations guarantees operational predictability and isolates test states from live business risk.
        </p>
      </CourseContent>

      <Columns
        id="environment-standards-comparison"
        heading="Environment Governance Breakdown"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="warning">
        <strong>The Parity Rule:</strong> An environment is only as valuable as its architectural fidelity. If Staging does not mirror Production configurations, database topologies, and network routing, passing a test in Staging provides zero guarantee of production stability.
      </Callout>

      <Table
        id="environment-topology-matrix"
        heading="Standardized Organization Environment Tiers"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={environmentHeaders}
        accessors={environmentAccessors}
        rows={environmentRows}
      />

      <PrsnUttar
        id="prsn-lower-environments"
        heading="Inquiries: Standardizing Lower Environments"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(StandardizingLowerEnvironments);