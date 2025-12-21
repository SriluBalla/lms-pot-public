import CourseContent from "@hero/CourseContent";
import HeroTable from "@hero/HeroTable";

import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function IPGuide() {
  return (
    <>
      <HeroTable
        id="priority-guide-table"
        data-testid="priority-guide-table"
        aria-label="Scope by Severity priority table"
        headers={[" ", "Minor", "Average", "Major", "Critical", "Blocker"]}
        accessors={[
          "scope",
          "minor",
          "average",
          "major",
          "critical",
          "blocker",
        ]}
        rows={[
          {
            scope: <strong data-testid="row-scope-ui">UI</strong>,
            minor: <span data-testid="pm-ui-minor">Low</span>,
            average: <span data-testid="pm-ui-average">Low</span>,
            major: <span data-testid="pm-ui-major">Medium</span>,
            critical: <span data-testid="pm-ui-critical">High</span>,
            blocker: <span data-testid="pm-ui-blocker">High</span>,
          },
          {
            scope: <strong data-testid="row-scope-ux">UX</strong>,
            minor: <span data-testid="pm-ux-minor">Low</span>,
            average: <span data-testid="pm-ux-average">Medium</span>,
            major: <span data-testid="pm-ux-major">Medium</span>,
            critical: <span data-testid="pm-ux-critical">High</span>,
            blocker: <span data-testid="pm-ux-blocker">High</span>,
          },
          {
            scope: <strong data-testid="row-scope-data">Data</strong>,
            minor: <span data-testid="pm-data-minor">Medium</span>,
            average: <span data-testid="pm-data-average">Medium</span>,
            major: <span data-testid="pm-data-major">High</span>,
            critical: <span data-testid="pm-data-critical">High</span>,
            blocker: <span data-testid="pm-data-blocker">High</span>,
          },
          {
            scope: <strong data-testid="row-scope-function">Function</strong>,
            minor: <span data-testid="pm-func-minor">Medium</span>,
            average: <span data-testid="pm-func-average">Medium</span>,
            major: <span data-testid="pm-func-major">High</span>,
            critical: <span data-testid="pm-func-critical">High</span>,
            blocker: <span data-testid="pm-func-blocker">High</span>,
          },
          {
            scope: <strong data-testid="row-scope-system">System</strong>,
            minor: <span data-testid="pm-sys-minor">Medium</span>,
            average: <span data-testid="pm-sys-average">High</span>,
            major: <span data-testid="pm-sys-major">High</span>,
            critical: <span data-testid="pm-sys-critical">High</span>,
            blocker: <span data-testid="pm-sys-blocker">High</span>,
          },
        ]}
      />

      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/ipg/Issue-Priority-Guide.png`}
        imageAlt="Software Issue Prioritization Guide"
      >
        <p>
          The Software Issue Prioritization Guide is intended as a{" "}
          <strong> suggested framework</strong> only, particularly if your team
          doesn't yet have a formalized system in place. When applying this
          guide, always exercise
          <strong> informed judgment</strong> based on your deep understanding
          of the software and the specific application under test. By
          consistently applying this guide while factoring in your experience,
          teams can effectively triage the backlog and ensure resources are
          focused on problems that pose the greatest risk to users or the
          business." By consistently applying this guide, teams can effectively
          triage the backlog and focus resources on problems that pose the
          greatest risk to <strong> users or the business.</strong>
        </p>
        <hr />
        <p>
          This guide defines the categories used in the Software Issue
          Prioritization guide to ensure consistent decision-making across
          development, QA, and product teams. The final priority (
          <strong>Low, Medium, High</strong>) is determined by cross-referencing
          the <strong>Issue Scope</strong> (the area of the application
          affected) against the <strong>Issue Severity</strong> (the technical
          impact of the problem).
        </p>
      </CourseContent>

      <CourseContent
        heading="1. Issue Scope (What is Affected?)"
        id="issue-scope"
        data-testid="issue-scope"
        aria-label="Issue Scope"
      >
        <p>
          This axis defines the <strong>component or area of the system</strong>{" "}
          experiencing the issue. Issues in core functional or data layers
          generally receive higher priority because their failure can undermine
          the core value proposition of the software.
        </p>

        <h3>UI (User Interface)</h3>
        <p>
          UI issues are cosmetic or surface-level errors that affect the{" "}
          <strong>look and feel</strong> of the product but typically do not
          block functionality. While these do not stop users from completing
          their tasks, they impact the professionalism and polish of the
          software.
        </p>
        <ul>
          <li>Visual errors, spacing, or alignment issues</li>
          <li>Broken links or missing favicon</li>
          <li>Typos or inconsistent fonts</li>
          <li>Images or icons not loading correctly</li>
          <li>
            Example: An unaligned button or missing logo — cosmetic but not
            blocking
          </li>
        </ul>

        <h3>UX (User Experience)</h3>
        <p>
          UX issues affect the <strong>ease and efficiency</strong> of using the
          product. The functionality may technically work, but poor interaction
          design or confusing flows create friction that frustrates users and
          may drive abandonment.
        </p>
        <ul>
          <li>Confusing flow or unintuitive navigation paths</li>
          <li>Poor responsiveness on different devices</li>
          <li>Excessively slow loading of modals or pages</li>
          <li>Ambiguous or unhelpful error messages</li>
          <li>
            Example: A checkout process that works but is so confusing that
            users give up midway
          </li>
        </ul>

        <h3>Data</h3>
        <p>
          Data issues compromise the{" "}
          <strong>accuracy, trustworthiness, or integrity</strong> of the
          information shown or stored by the system. These are critical because
          they can lead to compliance violations, financial loss, or serious
          user mistrust.
        </p>
        <ul>
          <li>Incorrect values displayed to the user</li>
          <li>Faulty calculations (e.g., financial totals, grades)</li>
          <li>Corrupted or missing data records</li>
          <li>Failures when saving or loading user data</li>
          <li>
            Example: Account balances displaying incorrectly — immediate
            compliance and trust concerns
          </li>
        </ul>

        <h3>Function</h3>
        <p>
          Functional issues impact the <strong>core features</strong> that
          deliver the software’s value. These are failures in the intended
          behavior of application logic and usually affect a user’s ability to
          complete their primary tasks.
        </p>
        <ul>
          <li>Critical form submissions that fail to process</li>
          <li>Document generation producing empty or corrupted files</li>
          <li>Search filters returning irrelevant or no results</li>
          <li>Feature logic behaving inconsistently</li>
          <li>
            Example: “Submit Order” button not working — prevents
            revenue-critical task completion
          </li>
        </ul>

        <h3>System</h3>
        <p>
          System issues affect the{" "}
          <strong>infrastructure, stability, or security</strong> of the
          application. These failures tend to be widespread and urgent, often
          impacting all users. They usually require immediate engineering
          attention.
        </p>
        <ul>
          <li>Performance degradation across modules</li>
          <li>Database or API connection failures</li>
          <li>Server crashes or outages</li>
          <li>Widespread login/authentication failures</li>
          <li>High-severity security vulnerabilities</li>
          <li>
            Example: Entire application down or accounts exposed — demands
            immediate engineering response
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="2. Issue Severity (How Bad is it?)"
        id="issue-severity-guide"
        data-testid="issue-severity-guide"
        aria-label="Issue Severity Guide"
      >
        <p data-testid="severity-intro" aria-label="Severity Introduction">
          This axis defines the <strong>technical seriousness or impact</strong>{" "}
          of the issue, regardless of which area of the application it occurs
          in. It quantifies the level of disruption caused to users, business,
          or both.
        </p>

        <h3 data-testid="severity-minor-heading" aria-label="Minor Severity">
          Minor
        </h3>
        <p
          data-testid="severity-minor-desc"
          aria-label="Minor Severity Description"
        >
          Aesthetic issues or negligible glitches that do not meaningfully
          impact function or progress. Workarounds are always easy, obvious, or
          unnecessary, and end-users may ignore them entirely.
        </p>
        <ul
          data-testid="severity-minor-list"
          aria-label="Minor Severity Examples"
        >
          <li>Minor typos or text alignment issues</li>
          <li>Redundant or misplaced tooltip</li>
          <li>Slight color mismatch in theme</li>
          <li>Negligible performance lag on non-critical pages</li>
          <li>
            Example: A help icon using the wrong shade of blue — noticeable but
            harmless
          </li>
        </ul>

        <h3
          data-testid="severity-average-heading"
          aria-label="Average Severity"
        >
          Average
        </h3>
        <p
          data-testid="severity-average-desc"
          aria-label="Average Severity Description"
        >
          Small inconsistencies or light functional defects that cause minor
          annoyance but do not block progress. Workarounds exist and are
          relatively simple, such as refreshing a page or adding an extra step.
        </p>
        <ul
          data-testid="severity-average-list"
          aria-label="Average Severity Examples"
        >
          <li>Trailing decimal points in financial values</li>
          <li>Minor data display issues that don’t affect totals</li>
          <li>Functionality works but requires an extra click/refresh</li>
          <li>Localized performance slowness without business impact</li>
          <li>
            Example: Pagination resets unexpectedly but reloading resolves it
          </li>
        </ul>

        <h3 data-testid="severity-major-heading" aria-label="Major Severity">
          Major
        </h3>
        <p
          data-testid="severity-major-desc"
          aria-label="Major Severity Description"
        >
          Significant but non-critical functionality is broken, or important
          data operations fail. Users are forced into customer service
          interactions or non-trivial workarounds. The business impact starts to
          become measurable.
        </p>
        <ul
          data-testid="severity-major-list"
          aria-label="Major Severity Examples"
        >
          <li>Exporting reports produces incomplete data sets</li>
          <li>Critical form submissions intermittently failing</li>
          <li>Important calculation errors (e.g., wrong tax totals)</li>
          <li>Workarounds require switching tools or browsers</li>
          <li>
            Example: Payment succeeds but confirmation receipts do not generate
          </li>
        </ul>

        <h3
          data-testid="severity-critical-heading"
          aria-label="Critical Severity"
        >
          Critical
        </h3>
        <p
          data-testid="severity-critical-desc"
          aria-label="Critical Severity Description"
        >
          Core, advertised functionality is unavailable, or performance/data
          degradation substantially compromises primary value delivery. This
          requires escalated engineering and clear user communication.
        </p>
        <ul
          data-testid="severity-critical-list"
          aria-label="Critical Severity Examples"
        >
          <li>Major data loss or corruption risk</li>
          <li>Search or checkout process completely failing</li>
          <li>Severe performance degradation across key modules</li>
          <li>Multi-user feature unavailable to most users</li>
          <li>Example: Order processing stops working for all customers</li>
        </ul>

        <h3
          data-testid="severity-blocker-heading"
          aria-label="Blocker Severity"
        >
          Blocker
        </h3>
        <p
          data-testid="severity-blocker-desc"
          aria-label="Blocker Severity Description"
        >
          The system is effectively <strong>down</strong>. The application or a
          mission-critical feature is completely unusable with no workaround.
          This demands immediate team-wide attention until resolution.
        </p>
        <ul
          data-testid="severity-blocker-list"
          aria-label="Blocker Severity Examples"
        >
          <li>System-wide crash on login or startup</li>
          <li>Database completely offline</li>
          <li>Authentication failures for all users</li>
          <li>Critical security vulnerability actively exploited</li>
          <li>
            Example: SaaS platform is inaccessible for all customers worldwide
          </li>
        </ul>
      </CourseContent>

      <CourseContent
        heading="Extended Prioritizations"
        id="extended-prioritizations"
        headingLevel="h3"
        data-testid="extended-prioritizations"
        aria-label="Extended Prioritization Categories"
      >
        <p
          data-testid="extended-prioritizations-intro"
          aria-label="Extended Prioritizations Introduction"
        >
          In addition to the standard Low, Medium, and High categories, some
          teams apply two extra prioritizations to capture edge cases:{" "}
          <strong>Trivial</strong> for very minor cosmetic items, and{" "}
          <strong>Danger (Security)</strong> for vulnerabilities that may not
          block users immediately but pose significant long-term risk.
        </p>

        <h3
          data-testid="priority-trivial-heading"
          aria-label="Trivial Priority"
        >
          Trivial
        </h3>
        <p
          data-testid="priority-trivial-desc"
          aria-label="Trivial Priority Description"
        >
          Cosmetic or very minor inconsistencies that do not affect usability or
          function but reflect poorly on professionalism and brand standards.
          These issues are low risk but should still be addressed for polish and
          credibility.
        </p>
        <ul
          data-testid="priority-trivial-list"
          aria-label="Trivial Priority Examples"
        >
          <li>Organization's name misspelled</li>
          <li>Misalignment of crucial UI components</li>
          <li>Missing favicon or low-resolution logo</li>
          <li>
            Example: A Older organization's logo showing after the organization
            is acquired and renamed
          </li>
        </ul>

        <h3
          data-testid="priority-danger-heading"
          aria-label="Danger Security Priority"
        >
          Danger (Security)
        </h3>
        <p
          data-testid="priority-danger-desc"
          aria-label="Danger Security Priority Description"
        >
          Security vulnerabilities or unsafe practices must be prioritized
          regardless of current user impact. Even if functionality appears
          unaffected, the risk of data exposure, credential leaks, or
          exploitation demands immediate triage and a proactive fix.
        </p>
        <ul
          data-testid="priority-danger-list"
          aria-label="Danger Security Priority Examples"
        >
          <li>Passwords or API keys stored in plain text</li>
          <li>Unencrypted sensitive data in transit or at rest</li>
          <li>Publicly accessible debug endpoints or admin tools</li>
          <li>Cross-site scripting (XSS) or SQL injection risks</li>
          <li>
            Example: Error logs exposing stack traces with database credentials
            — urgent security patch required
          </li>
        </ul>
      </CourseContent>
    </>
  );
}

export default memo(IPGuide);
