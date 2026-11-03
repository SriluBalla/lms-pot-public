import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import Heading from "@/components/Course/Heading";
import Callout from "@components/Course/Callout";
import { useNavigate } from "react-router-dom";

const KBIssueAttachments = () => {
  const navigate = useNavigate();

  const handleClick = (path, disabled) => {
    if (!disabled && path) {
      navigate(path);
    }
  };

  return (
    <Layout
      title="Technical Issue Attachments"
      heading="Technical Issue Attachments"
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
            heading="🐞 Certified Issue Reporting Professional Attachments (CIRP-A)"
            id="technical-issue-heading"
            dataTestId="heading-technical-issue"
          />

          <Callout type="tip">
            <strong>The Practitioner Truth:</strong> An issue report is never an emotional complaint or an editorial blame card. It is an empirical forensic document. When an engineer must leave their terminal to inquire about reproduction steps or prerequisite data, the report failed before code investigation began. Report demonstrable reality across UI, API, and database layers.
          </Callout>

          {/* Module 4: Screenshots */}
          <HeroSimple
            heading="Screenshots"
            imageHref="/issue-screen-shots"
            imageSrc="images/lms/issue/screenshot/M-Best.png"
            dataTestId="course-screenshots"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-screen-shots")}
          >
            <p>
              Pasting uncropped desktop captures introduces noise and delays triage. Learn to capture disciplined visual evidence: isolating the defect area while preserving critical environment headers, browser address bars, viewport geometry, and canonical file naming conventions that make runtime defects obvious within seconds.
            </p>
          </HeroSimple>

          {/* Module 5: Advanced Screenshots 1 */}
          <HeroSimple
            heading="Screenshots Advanced 1"
            imageHref="/issue-screen-shots-advanced-1"
            imageSrc="images/lms/issue/screenshot/SS-Annotated.png"
            dataTestId="course-screenshots-advanced"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-screen-shots-advanced-1")}
          >
            <p>
              Surface rendering flaws often stem from deeper runtime exceptions. Connect visual UI failures directly with low-level telemetry by docking DevTools console exceptions, network response panels, and structured bounding annotations into a single high-signal capture that eliminates triage debate.
            </p>
          </HeroSimple>

          {/* Module 5: Advanced Screenshots 2 */}
          <HeroSimple
            heading="Screenshots Advanced 2"
            imageHref="/issue-screen-shots-advanced-2"
            imageSrc="images/lms/issue/screenshot/MB-Examples.png"
            imageAlt="Examples of issues across multiple browsers"
            dataTestId="course-screenshots-advanced-2"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-screen-shots-advanced-2")}
          >
            <p>
              Cross-platform rendering defects require rigorous parity evidence. Master side-by-side comparative framing across browser rendering engines and mobile operating systems, locking viewport dimensions, device pixel ratios, and browser shell versions to isolate CSS engine and OS inset divergences.
            </p>
          </HeroSimple>

          {/* Module 6: Videos */}
          <HeroSimple
            heading="Video Evidence"
            imageHref="/issue-videos"
            imageSrc="images/lms/issue/video/Video-Intro.png"
            dataTestId="course-videos"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-videos")}
          >
            <p>
              Certain defects exist only in motion: microsecond race conditions, focus loops, CSS keyframe stutter, or transient toast dismissals. Learn the 30-second bounded recording standard, combining input cues, pre-roll/post-roll buffers, and system clocks to capture the deterministic interaction chain.
            </p>
          </HeroSimple>

          {/* Module 7: Files and Logs */}
          <HeroSimple
            heading="Files & Logs"
            imageHref="/issue-files-data"
            imageSrc="images/lms/issue/fileslogs/SS-Attach.png"
            dataTestId="issue-files-data"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-files-data")}
          >
            <p>
              A calm frontend interface often conceals backend service collapse. Extract raw HAR archives, unhandled JavaScript console stack traces, API response payloads, and server logs—arming engineering with the exact broken HTTP status codes and backend stack traces instead of subjective speculation.
            </p>
          </HeroSimple>

          {/* Module 7: Files and Design Documents */}
          <HeroSimple
            heading="Files & Design Documents"
            imageHref="/issue-files-design"
            imageSrc="images/lms/issue/fileslogs/Exported-Data.png"
            dataTestId="course-files-design"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-files-design")}
          >
            <p>
              Prove calculation regressions and UI contract violations at the source. Master the delivery of machine-readable export files (CSV, XLSX, JSON) to expose raw data discrepancies, paired with precise design spec links, configuration diffs, and database query results that verify persistence.
            </p>
          </HeroSimple>

          {/* Module 8: Data & Prerequisites */}
          <HeroSimple
            heading="Data & Prerequisites"
            imageHref="/issue-data-prereq"
            imageSrc="images/lms/issue/prereq/Prerequisites.png"
            dataTestId="course-data-prereq"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-data-prereq")}
          >
            <p>
              Vague placeholders like &quot;valid account&quot; create dead-end reports. Eliminate reproduction friction by isolating exact starting states, SQL query locators, environment-specific feature flags, and centralized Product Data Sheet seeds required to reconstruct the exact failure deterministically.
            </p>
          </HeroSimple>

        </div>
      </div>
    </Layout>
  );
};

export default KBIssueAttachments;