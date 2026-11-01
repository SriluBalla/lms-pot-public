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
            heading="🛠️ Technical Issue Reporting (Part 2) - Attachments"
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
              Pasting raw, uncropped desktop captures introduces noise and delays triage. Forensic reporting captures focused visual proof: isolating the failure zone while preserving essential breadcrumbs, environment banners, viewports, and system dialogs. Make runtime defects unmistakably obvious within three seconds of visual inspection.
            </p>
          </HeroSimple>

          {/* Module 5: Advanced Screenshots */}
          <HeroSimple
            heading="Screenshots Advanced 1"
            imageHref="/issue-screen-shots-advanced-1"
            imageSrc="images/lms/issue/screenshot/SS-Annotated.png"
            dataTestId="course-screenshots-advanced"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-screen-shots-advanced-1")}
          >
            <p>
              Multidimensional failures demand layered forensic evidence. Learn how to combine visual layout defects with DevTools console exceptions, network inspection panels, and side-by-side state comparisons in a unified, annotated capture that leaves zero room for debate.
            </p>
          </HeroSimple>

           <HeroSimple
            heading="Screenshots Advanced 2"
            imageHref="/issue-screen-shots-advanced-2"
            imageSrc="images/lms/issue/screenshot/SS-Annotated.png"
            dataTestId="course-screenshots-advanced"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-screen-shots-advanced-2")}
          >
            <p>
              Multidimensional failures demand layered forensic evidence. Learn how to combine visual layout defects with DevTools console exceptions, network inspection panels, and side-by-side state comparisons in a unified, annotated capture that leaves zero room for debate.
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
              Certain defects manifest only in motion: microsecond race conditions, focus shifts, layout recalculation jumps, or multi-step wizard state resets. When static captures cannot convey runtime progression, concise, targeted recordings preserve the exact sequence and timing that broke the execution path.
            </p>
          </HeroSimple>

          {/* Module 7: Files and Logs */}
          <HeroSimple
            heading="Files & Logs"
            imageHref="/issue-files-logs"
            imageSrc="images/lms/issue/kb/LogsFiles.png"
            dataTestId="course-files-logs"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-files-log")}
          >
            <p>
              A calm frontend interface often conceals backend service collapse. Forensic defect investigation extracts raw HAR files, unhandled console stack traces, API response bodies, and server execution logs—providing engineering with the exact broken HTTP contract instead of subjective speculation.
            </p>
          </HeroSimple>

           {/* Module 7: Files and Logs */}
          <HeroSimple
            heading="Files & Design Documents"
            imageHref="/issue-files-design"
            imageSrc="images/lms/issue/kb/LogsDesign.png"
            dataTestId="course-files-design"
            colorClass="issue-course"
            onClick={() => handleClick("/issue-logs-design")}
          >
            <p>
              A calm frontend interface often conceals backend service collapse. Forensic defect investigation extracts raw HAR files, unhandled console stack traces, API response bodies, and server execution logs—providing engineering with the exact broken HTTP contract instead of subjective speculation.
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
              Vague instructions like &quot;use existing account&quot; create dead-end reports. High-signal issue reporting isolates exact database states, customer account flags, and idempotent seed scripts required to recreate the failure. Without deterministic data conditions, defects cannot be reliably reproduced or resolved.
            </p>
          </HeroSimple>

        </div>
      </div>
    </Layout>
  );
};

export default KBIssueAttachments;