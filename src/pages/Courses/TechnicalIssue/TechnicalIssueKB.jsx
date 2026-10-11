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
      description="Stop logging disposable bug cards. Learn how to document reproducible technical issues backed by console logs, network payloads, database state, and clean visual evidence."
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

          <Callout variant="tip">
            <strong>The Practitioner Truth:</strong> A bug report is not an emotional complaint or a developer blame card. It is a forensic technical document. If an engineer has to leave their desk to ask you &quot;how do I reproduce this?&quot; or &quot;what data did you use?&quot;, the report failed before anyone touched the code. Document demonstrable reality across UI, API, and Database layers.
          </Callout>

          {/* Module 1: Test, Search, Report */}
          <HeroSimple
            imageSrc="images/lms/issue/kb/SearchIssue.png"
            imgAlt="Test Search and Backlog Investigation"
            colorClass="issue-course"
            heading="Test, Search, Report"
            imageHref="/issue-test-search"
            dataTestId="course-test-search"
            onClick={() => handleClick("/issue-test-search")}
          >
            <p>
              Before you rush to file a ticket, stop and search. Half of testing time gets burned creating duplicates of known issues or logging expected architectural limits. Learn how to investigate the existing backlog, isolate system noise, and report with absolute clarity so teams fix problems instead of triaging clutter.
            </p>
          </HeroSimple>

          {/* Module 2: Elements of an Issue */}
          <HeroSimple
            heading="Elements of an Issue"
            imageHref="/issue-technical-report"
            imageSrc="images/lms/issue/elements/IssueParts.png"
            dataTestId="course-elements-issue"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-technical-report")}
          >
            <p>
              An issue report is built on strict architectural anatomy: 3 Non-Negotiable Elements (The Address Name, Step Forensics, and Actual vs. Expected results) and 3 Supporting Anchors (Visual Evidence, Logs/Payloads, and Data Prerequisites). Master the structure that turns messy bug cards into undeniable engineering truth.
            </p>
          </HeroSimple>

          {/* Module 3: Screenshots */}
          <HeroSimple
            heading="Screenshots: Capturing the Crime Scene"
            imageHref="/issue-screen-shots"
            imageSrc="images/lms/issue/screenshot/M-Best.png"
            dataTestId="course-screenshots"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-screen-shots")}
          >
            <p>
              Just hitting Print Screen and pasting an uncropped desktop image is pure laziness. We capture targeted proof: highlighting the failure area without obscuring vital system breadcrumbs, viewports, or error messages. Make the defect instantly obvious in under three seconds of scanning.
            </p>
          </HeroSimple>

          {/* Module 4: Advanced Screenshots */}
          <HeroSimple
            heading="Screenshots Advanced: Annotated Forensics"
            imageHref="/issue-screen-shots-advanced"
            imageSrc="images/lms/issue/screenshot/SS-Annotated.png"
            dataTestId="course-screenshots-advanced"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-screen-shots-advanced")}
          >
            <p>
              Complex software failures require multi-layered evidence. Learn how to combine visual layout defects with DevTools console errors, network inspect panels, and side-by-side state comparisons in a single annotated image that leaves zero room for debate.
            </p>
          </HeroSimple>

          {/* Module 5: Videos */}
          <HeroSimple
            heading="Video Evidence: Capturing State & Timing"
            imageHref="/issue-videos"
            imageSrc="images/lms/issue/video/Video-Intro.png"
            dataTestId="course-videos"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-videos")}
          >
            <p>
              Some bugs only happen when things move: tricky microsecond race conditions, focus shifts, jumpy animations, or multi-step wizard state resets. When static pictures cannot tell the whole story, short, targeted video clips capture the exact user action and timing that broke the runtime.
            </p>
          </HeroSimple>

          {/* Module 6: Files and Logs */}
          <HeroSimple
            heading="Files & Logs: Hard Network Proof"
            imageHref="/issue-logs-files"
            imageSrc="images/lms/issue/kb/LogsFiles.png"
            dataTestId="course-files-logs"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-logs-files")}
          >
            <p>
              The front end might look fine while the backend is screaming. Discover when and how to extract raw HAR files, console stack traces, API response payloads, and server logs. Hand developers the exact stack trace and HTTP contract that failed rather than guessing what went wrong.
            </p>
          </HeroSimple>

          {/* Module 7: Data & Prerequisites */}
          <HeroSimple
            heading="Data & Prerequisites: Eliminating Vague Assumptions"
            imageHref="/issue-data-prereq"
            imageSrc="images/lms/issue/prereq/Prerequisites.png"
            dataTestId="course-data-prereq"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-data-prereq")}
          >
            <p>
              Never write &quot;Use existing account.&quot; That's a lazy dead end. A solid technical issue isolates the exact database state, specific customer profile criteria, and seed scripts needed to recreate the scenario. If someone cannot replicate your data setup instantly, they cannot fix your bug.
            </p>
          </HeroSimple>

          {/* Module 8: Re-Test & Report */}
          <HeroSimple
            heading="Re-Test & Report: Beyond the Happy Path"
            imageHref="/issue-retest-report"
            imageSrc="images/lms/issue/kb/ReTest.png"
            dataTestId="course-retest-report"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-retest-report")}
          >
            <p>
              A developer hits &quot;Fixed&quot; and reassigns the card. What could possibly go wrong? Everything. Learn how to verify the fix across the original failure point, explore regression ripple effects in adjacent features, check database persistence, and document the final sign-off evidence cleanly.
            </p>
          </HeroSimple>

          {/* Module 9: Issue Life Cycle */}
          <HeroSimple
            heading="Issue Life Cycle: From Discovery to Closure"
            imageHref="/issue-life-cycle"
            imageSrc="images/lms/issue/kb/IssueLifeCycle.png"
            dataTestId="course-lifecycle"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-life-cycle")}
          >
            <p>
              Bugs don’t just open and close in a vacuum. Understand the end-to-end journey of an issue: triage, developer handover, environment promotion, verification, and regression closure. Adapt the lifecycle to fit your product architecture, release tempo, and team structure without falling into administrative bureaucracy.
            </p>
          </HeroSimple>

          {/* Module 10: Software Issue Prioritization Guide */}
          <HeroSimple
            heading="Software Issue Prioritization: The Impact Matrix"
            imageHref="/issue-prioritization-guide"
            imageSrc="images/lms/issue/kb/IssuePrioritization.png"
            dataTestId="course-prioritization-guide"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-prioritization-guide")}
          >
            <p>
              The most broken part of defect management is prioritization: where everything is labeled &quot;Urgent&quot; and nothing gets fixed. Master the objective Severity vs. Priority matrix based on actual business risk, architectural blast radius, and workarounds—ensuring the team fixes what truly matters first.
            </p>
          </HeroSimple>
        </div>
      </div>
    </Layout>
  );
};

export default TechnicalIssueKB;