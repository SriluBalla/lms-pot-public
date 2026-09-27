import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function FinalPriority() {
  return (
    <>
      <HeroTable
        id="issue-labels-table"
        data-testid="issue-labels-table"
        aria-label="Software issue labels and purposes"
        headers={["Name", "Label", "Purpose"]}
        accessors={["name", "label", "purpose"]}
        rows={[
          {
            name: "Compliance Breach",
            label: "compliance",
            purpose:
              "Violates legal, regulatory, or accessibility requirements (e.g., ADA 508, GDPR, HIPAA). User flows may work, but the business faces legal/financial exposure.",
          },
          {
            name: "Reputational Issue",
            label: "trivial",
            purpose:
              "Impacts brand trust or credibility when visible to customers, regulators, or investors. Example: inappropriate error messages, broken public dashboards.",
          },
          {
            name: "Performance Degradation",
            label: "performance",
            purpose:
              "Functionality technically works but with unacceptable delays, memory leaks, or poor scalability. Leads to churn, SLA violations, or lost conversions.",
          },
          {
            name: "Data Integrity Risk",
            label: "data",
            purpose:
              "Data is processed, stored, or transferred incorrectly (not just displayed wrong). Silent but dangerous; undermines trust and business operations.",
          },
          {
            name: "Environment-Specific Showstopper",
            label: "env",
            purpose:
              "Blocks builds, tests, or deployment pipelines in lower environments. Critical to delivery even if production is not yet impacted.",
          },
          {
            name: "Regression / Stability Risk",
            label: "stability",
            purpose:
              "Previously working functionality breaks due to new changes. Damages confidence in release quality; must be addressed quickly.",
          },
          {
            name: "Hidden Latent Risk",
            label: "risk",
            purpose:
              "Future time bombs (e.g., unchecked nulls, date rollovers, expiring certificates). Needs fixing proactively before surfacing in production.",
          },
          {
            name: "Business Process Blocker",
            label: "business-process",
            purpose:
              "End-user can complete tasks, but downstream workflows fail (e.g., invoices generated but undeliverable). Threatens business continuity even if UI seems fine.",
          },
          {
            name: "Security Vulnerability",
            label: "security",
            purpose:
              "Risk of exploitation through unsafe coding, exposure of endpoints, weak authentication, or insecure configurations. Prioritized even if not actively exploited.",
          },
          {
            name: "Usability Friction",
            label: "ux",
            purpose:
              "Small but cumulative interaction pain points that frustrate end-users and increase abandonment. Example: form resets on error, forcing re-entry.",
          },
          {
            name: "Scalability Risk",
            label: "scalable",
            purpose:
              "Issue prevents smooth scaling under load or user growth, even if current performance is acceptable. Example: hard-coded limits or synchronous batch jobs.",
          },
          {
            name: "Third-Party Dependency Failure",
            label: "thir-party",
            purpose:
              "Breakage caused by external APIs, services, or libraries. Example: payment gateway timeout or broken Google Maps integration.",
          },
          {
            name: "Localization / Internationalization",
            label: "local-international",
            purpose:
              "Issues with date formats, translations, right-to-left layouts, or currency handling. Example: prices shown only in USD for EU customers.",
          },
          {
            name: "Accessibility Gap",
            label: "accessiblity",
            purpose:
              "Accessibility barrier beyond compliance, directly impacting users with assistive technologies. Example: screen reader skips essential buttons.",
          },
          {
            name: "Configuration Drift",
            label: "configuration",
            purpose:
              "Mismatch between environments (dev/test/prod) due to undocumented or inconsistent settings. Example: feature works locally but fails in QA.",
          },
          {
            name: "Monitoring / Observability Gap",
            label: "loggin",
            purpose:
              "Insufficient logging, metrics, or alerts make diagnosis harder. Example: silent job failures without error reporting in production.",
          },
          {
            name: "Customer Experience Risk",
            label: "ux",
            purpose:
              "Issues that disproportionately affect perception and satisfaction, even if minor technically. Example: frequent 'try again later' banners eroding trust.",
          },
          {
            name: "Upgrade / Migration Risk",
            label: "system",
            purpose:
              "Issue triggered during system upgrades or migrations. Example: breaking changes after upgrading a database engine or React version.",
          },
          {
            name: "Licensing / IP Violation",
            label: "licence",
            purpose:
              "Improper use of third-party components or expired licenses. Example: using an expired SaaS license leading to disruption.",
          },
        ]}
      />

      <CourseContent
        heading="3. Final Priority (The Cells: What is the Action?)"
        id="issue-priority-guide"
        headingLevel="h2"
        data-testid="issue-priority-guide"
        aria-label="Issue Priority Guide"
      >
        <p data-testid="priority-intro" aria-label="Priority Introduction">
          The guide combines <strong> Scope</strong> and{" "}
          <strong> Severity</strong>
          to yield a final <strong> Priority</strong>, which dictates the
          urgency and timing of the fix in the development lifecycle.
        </p>

        <h3 data-testid="priority-low-heading" aria-label="Low Priority">
          Low
        </h3>
        <p
          data-testid="priority-low-desc"
          aria-label="Low Priority Description"
        >
          Address during routine maintenance or the next scheduled feature work.
          These are often "nice to have" fixes or minor UI/UX adjustments that
          can be batched together to minimize deployment overhead. They do not
          disrupt the user's ability to complete high-value tasks.
        </p>
        <ul data-testid="priority-low-list" aria-label="Low Priority Examples">
          <li>Minor UI/UX inconsistencies bundled into a polishing release</li>
          <li>Non-blocking tooltip, spacing, or font issues</li>
          <li>Resolved when sprint team has spare capacity</li>
          <li>
            <strong>Resolution Target:</strong> Next Sprint or Maintenance
            Window (7–30 days)
          </li>
        </ul>

        <h3 data-testid="priority-medium-heading" aria-label="Medium Priority">
          Medium
        </h3>
        <p
          data-testid="priority-medium-desc"
          aria-label="Medium Priority Description"
        >
          Must be addressed quickly, ideally in the current sprint’s planned
          workload. These issues affect user experience or minor functionality
          and, while not critical, they erode customer confidence. Teams should
          reserve a small portion of sprint capacity for these fixes.
        </p>
        <ul
          data-testid="priority-medium-list"
          aria-label="Medium Priority Examples"
        >
          <li>UX confusion that increases drop-off in a checkout flow</li>
          <li>Functionality requires a simple workaround</li>
          <li>Visible errors that reduce user trust but do not block use</li>
          <li>
            <strong>Resolution Target:</strong> Current Sprint (3–7 days)
          </li>
        </ul>

        <h3 data-testid="priority-high-heading" aria-label="High Priority">
          High
        </h3>
        <p
          data-testid="priority-high-desc"
          aria-label="High Priority Description"
        >
          Requires immediate attention and dedicated resources. Development work
          on new features may be paused or scaled back to assign developers to
          the fix. These issues have a direct and measurable negative impact on
          the business or a large number of users. The goal is to deploy a fix
          as soon as humanly possible.
        </p>
        <ul
          data-testid="priority-high-list"
          aria-label="High Priority Examples"
        >
          <li>Production outage or revenue-impacting functional failure</li>
          <li>System instability for a large user segment</li>
          <li>Data corruption or compliance-critical miscalculation</li>
          <li>
            <strong>Resolution Target:</strong> Immediate (within 24 hours–3
            days)
          </li>
        </ul>
      </CourseContent>

      <PrsnUttar
        heading="Prasn-Uttar: Software Issue Prioritization"
        id="prasn-uttar-prioritization"
        data-testid="prasn-uttar-prioritization"
        aria-label="Prasn Uttar Software Issue Prioritization"
        qaPairs={[
          {
            question:
              "What is the purpose of the Software Issue Prioritization Guide?",
            answer:
              "It provides a structured framework to consistently decide issue priorities across development, QA, and product teams. By cross-referencing Issue Scope with Issue Severity, teams can triage effectively and focus resources on the issues with the highest user or business impact.",
          },
          {
            question:
              "Why is 'Issue Scope' important when prioritizing issues?",
            answer:
              "Scope defines which part of the system is affected. Core areas like Data, Function, and System usually carry higher risk than UI or UX because their failures undermine trust, accuracy, or stability.",
          },
          {
            question: "Give examples of UI vs UX issues.",
            answer:
              "UI issues include typos, spacing errors, or broken icons (cosmetic but not blocking). UX issues include confusing navigation or poor responsiveness that frustrate users even though the system still works.",
          },
          {
            question:
              "What distinguishes 'Data' issues from 'Function' issues?",
            answer:
              "Data issues affect correctness and integrity of information (e.g., corrupted records, wrong totals). Function issues affect the actual features or logic of the application (e.g., 'Submit Order' button failing).",
          },
          {
            question:
              "How does 'System' severity differ from functional severity?",
            answer:
              "System issues are infrastructure-level, often impacting all users (e.g., login failure, server crash). Functional severity affects one feature or workflow, but not necessarily the whole platform.",
          },
          {
            question: "What are examples of Minor vs Average severity?",
            answer:
              "Minor: typos, color mismatches, or redundant tooltips — cosmetic and ignorable. Average: trailing decimals in totals, or functions that require an extra refresh — minor annoyance but still usable.",
          },
          {
            question: "When does an issue escalate to 'Major' severity?",
            answer:
              "When significant but non-critical functionality is blocked, such as incorrect calculations, failed exports, or frequent form submission errors. Workarounds are possible but inconvenient.",
          },
          {
            question: "How do you know when an issue is 'Critical'?",
            answer:
              "When the core advertised functionality is unavailable, major data loss is possible, or performance is severely degraded for many users. These compromise the product’s primary value.",
          },
          {
            question: "What is a 'Blocker' issue?",
            answer:
              "An issue that makes the system unusable for all or many users, with no workaround. Example: global login failure or active exploitation of a critical vulnerability. Demands immediate attention.",
          },
          {
            question: "What does 'Trivial' prioritization mean?",
            answer:
              "Trivial issues are cosmetic, like placeholder text or minor alignment. They are low risk but fixing them helps maintain professionalism, polish, and brand credibility.",
          },
          {
            question: "What does 'Danger (Security)' prioritization mean?",
            answer:
              "These are security vulnerabilities or unsafe practices prioritized regardless of current impact, such as plain text passwords or unencrypted sensitive data. They require urgent attention.",
          },
          {
            question:
              "How do labels such as 'Compliance Breach' or 'Reputational Risk' help triage?",
            answer:
              "They give additional context. For example, even a Minor UI issue becomes higher priority if it’s tied to compliance (ADA 508) or brand reputation (public dashboards). Labels help ensure business-critical dimensions are not overlooked.",
          },
          {
            question: "What is the key principle when applying this guide?",
            answer:
              "Use the guide as guidance but always apply professional judgment, based on your understanding of the software, the users, and the business context.",
          },
          {
            question: "What does a Low priority issue mean?",
            answer:
              "Low priority issues are minor UI/UX adjustments or cosmetic fixes that do not disrupt high-value tasks. They are usually addressed during routine maintenance or bundled into the next scheduled release. Example: tooltip spacing or a missing favicon. Resolution Target: Next Sprint or Maintenance Window (7–30 days).",
          },
          {
            question: "When should an issue be considered Medium priority?",
            answer:
              "Medium priority issues affect user experience or minor functionality in a way that erodes customer confidence but does not fully block tasks. These should be resolved within the current sprint to maintain trust. Example: confusing navigation causing checkout drop-offs or minor functionality requiring a workaround. Resolution Target: Current Sprint (3–7 days).",
          },
          {
            question: "What defines a High priority issue?",
            answer:
              "High priority issues have a direct and measurable negative impact on business or a large user base. They demand immediate attention, often pausing feature work to allocate resources. Example: revenue-impacting failures, system instability for many users, or compliance-critical data corruption. Resolution Target: Immediate (within 24 hours–3 days).",
          },
        ]}
      />
    </>
  );
}

export default memo(FinalPriority);
