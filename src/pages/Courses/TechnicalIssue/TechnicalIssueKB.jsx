import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import Heading from "@/components/Course/Heading";
import Callout from "@components/Course/Callout";
import { useNavigate } from "react-router-dom";

const TechnicalIssueKB = () => {
  const navigate = useNavigate();

  const handleClick = (path, disabled) => {
    if (!disabled && path) {
      navigate(path);
    }
  };

  return (
    <Layout
      title="Technical Issue Reporting | POT™ Academy"
      heading="Technical Issue Reporting"
      description="Move beyond disposable bug cards. Document reproducible, high-signal technical defects backed by browser console telemetry, API network contracts, database mutation states, and forensic visual evidence."
      keywords={[
        "Technical Issue Reporting",
        "Bug Reports",
        "Product Owner in Test",
        "DevTools Forensics",
        "Network Payloads",
        "Screenshot Standards",
        "Issue Prioritization",
      ]}
      image={`${import.meta.env.BASE_URL}images/auth/register-banner.png`}
    >
      <div
        className="body__outline"
        id="courses-home"
        aria-label="Courses Home"
        data-testid="courses-home"
      >
        <div
          className="main-body"
          role="main"
          aria-labelledby="knowledge-paths"
        >
          <Heading
            heading="🛠️ Technical Issue Reporting"
            id="technical-issue-heading"
            dataTestId="heading-technical-issue"
          />

          <Callout type="tip">
            <strong>The Practitioner Truth:</strong> An issue report is never an emotional complaint or an editorial blame card. It is an empirical forensic document. When an engineer must leave their terminal to inquire about reproduction steps or prerequisite data, the report failed before code investigation began. Report demonstrable reality across UI, API, and database layers.
          </Callout>

          {/* Module 1: Test, Search, Report */}
          <HeroSimple
            imageSrc="images/lms/issue/kb/KB-Issue.png"
            imgAlt="Test Search and Backlog Investigation"
            colorClass="issue-course"
            heading="Test, Search, Report"
            imageHref="/issue-test-search"
            dataTestId="course-test-search"
            onClick={() => handleClick("/issue-test-search")}
          >
            <p>
              Before filing an issue report, disciplined practitioners pause to interrogate the backlog. Substantial engineering capacity is lost to duplicating established defects or logging intentional architectural boundaries. Interrogating ticket history, filtering out environmental noise, and documenting findings with empirical precision ensures teams remediate actual code failures rather than triaging administrative clutter.
            </p>
          </HeroSimple>

          {/* Module 2: Elements of an Issue, Name and Steps */}
          <HeroSimple
            heading="Elements of an Issue: Name and Steps"
            imageHref="/issue-elements-name"
            imageSrc="images/lms/issue/elements/IssueParts.png"
            dataTestId="course-elements-issue"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-elements-name")}
          >
            <p>
              Defect reporting requires strict architectural anatomy: a structured address name that instantly isolates component boundaries, and atomic, numbered reproduction steps with inline checkpoints. Master the foundational structure that converts vague issue descriptions into deterministic, repeatable engineering truth.
            </p>
          </HeroSimple>

          {/* Module 3: Actual Result, Expected Result and More */}
          <HeroSimple
            heading="Actual Result, Expected Result and More"
            imageHref="/issue-steps-results"
            imageSrc="images/lms/issue/kb/KB-IssueResults.png"
            dataTestId="course-steps-results"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-steps-results")}
          >
            <p>
              An issue report is anchored by a strict empirical contract: 3 Pillars of Truth (The Verbatim Actual, The Contractual Expected, and The Bridge of Suggested Solutions). Master the discipline that pairs observable runtime telemetry with unambiguous success criteria to eliminate triage debates and convert software defects into engineering facts.
            </p>
          </HeroSimple>

          {/* Module 4: Screenshots */}
          <HeroSimple
            heading="Screenshots: Capturing the Crime Scene"
            imageHref="/issue-screen-shots"
            imageSrc="images/lms/issue/screenshot/M-Best.png"
            dataTestId="course-screenshots"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-screen-shots")}
          >
            <p>
              Pasting raw, uncropped desktop captures introduces noise and delays triage. Forensic reporting captures focused visual proof: isolating the failure zone while preserving essential breadcrumbs, environment banners, viewports, and system dialogs. Make runtime defects unmistakably obvious within three seconds of visual inspection.
            </p>
          </HeroSimple>

          {/* Module 5: Advanced Screenshots */}
          <HeroSimple
            heading="Screenshots Advanced: Annotated Forensics"
            imageHref="/issue-screen-shots-advanced"
            imageSrc="images/lms/issue/screenshot/SS-Annotated.png"
            dataTestId="course-screenshots-advanced"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-screen-shots-advanced")}
          >
            <p>
              Multidimensional failures demand layered forensic evidence. Learn how to combine visual layout defects with DevTools console exceptions, network inspection panels, and side-by-side state comparisons in a unified, annotated capture that leaves zero room for debate.
            </p>
          </HeroSimple>

          {/* Module 6: Videos */}
          <HeroSimple
            heading="Video Evidence: Capturing State & Timing"
            imageHref="/issue-videos"
            imageSrc="images/lms/issue/video/Video-Intro.png"
            dataTestId="course-videos"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-videos")}
          >
            <p>
              Certain defects manifest only in motion: microsecond race conditions, focus shifts, layout recalculation jumps, or multi-step wizard state resets. When static captures cannot convey runtime progression, concise, targeted recordings preserve the exact sequence and timing that broke the execution path.
            </p>
          </HeroSimple>

          {/* Module 7: Files and Logs */}
          <HeroSimple
            heading="Files & Logs: Hard Network Proof"
            imageHref="/issue-logs-files"
            imageSrc="images/lms/issue/kb/LogsFiles.png"
            dataTestId="course-files-logs"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-logs-files")}
          >
            <p>
              A calm frontend interface often conceals backend service collapse. Forensic defect investigation extracts raw HAR files, unhandled console stack traces, API response bodies, and server execution logs—providing engineering with the exact broken HTTP contract instead of subjective speculation.
            </p>
          </HeroSimple>

          {/* Module 8: Data & Prerequisites */}
          <HeroSimple
            heading="Data & Prerequisites: Eliminating Vague Assumptions"
            imageHref="/issue-data-prereq"
            imageSrc="images/lms/issue/prereq/Prerequisites.png"
            dataTestId="course-data-prereq"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-data-prereq")}
          >
            <p>
              Vague instructions like &quot;use existing account&quot; create dead-end reports. High-signal issue reporting isolates exact database states, customer account flags, and idempotent seed scripts required to recreate the failure. Without deterministic data conditions, defects cannot be reliably reproduced or resolved.
            </p>
          </HeroSimple>

          {/* Module 9: Re-Test & Report */}
          <HeroSimple
            heading="Re-Test & Report: Beyond the Happy Path"
            imageHref="/issue-retest-report"
            imageSrc="images/lms/issue/kb/ReTest.png"
            dataTestId="course-retest-report"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-retest-report")}
          >
            <p>
              Marking an issue &quot;Fixed&quot; in a tracker represents developer intent, not proven system stability. Thorough verification tests the original failure vector, evaluates regression ripple effects across adjacent features, inspects database persistence, and produces definitive sign-off documentation.
            </p>
          </HeroSimple>

          {/* Module 10: Issue Life Cycle */}
          <HeroSimple
            heading="Issue Life Cycle: From Discovery to Closure"
            imageHref="/issue-life-cycle"
            imageSrc="images/lms/issue/kb/IssueLifeCycle.png"
            dataTestId="course-lifecycle"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-life-cycle")}
          >
            <p>
              Defects do not open and close in isolation. Follow the complete lifecycle of an issue: triage, engineering handover, environment promotion, verification, and regression suite consolidation. Adapt lifecycle states to support architecture, release cadence, and team workflow without administrative bloat.
            </p>
          </HeroSimple>

          {/* Module 11: Software Issue Prioritization Guide */}
          <HeroSimple
            heading="Software Issue Prioritization: The Impact Matrix"
            imageHref="/issue-prioritization-guide"
            imageSrc="images/lms/issue/kb/IssuePrioritization.png"
            dataTestId="course-prioritization-guide"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-prioritization-guide")}
          >
            <p>
              Defect management stalls when every ticket is inflated to &quot;Urgent.&quot; Implement an objective Severity versus Priority matrix based on actual business risk, architectural blast radius, and available workarounds—ensuring engineering capacity is directed toward what matters most.
            </p>
          </HeroSimple>
        </div>
      </div>
    </Layout>
  );
};

export default TechnicalIssueKB;