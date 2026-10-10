import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { QAandSDETAllFiles } from "./01_QAandSDETAllFiles";

const STICKY_OFFSET = 88;

const QAandSDET = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="QA and SDET | Product Owner in Test"
      description="Deconstructing why traditional Quality Assurance and SDET models cannot keep pace with modern engineering delivery, from staffing ratio traps to the automation illusion."
      keywords={[
        "QA vs SDET",
        "Staffing Ratios",
        "Ticket Trap",
        "Acceptance Criteria Fallacy",
        "SDET Misuse",
        "Automation Illusion",
        "Testing Pyramid",
        "Checking Tax",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <HeroHeading
            align="center"
            heading="📘 Quality Assurance | Software Developer in Test"
            headingLevel="h1"
          />
        </div>

        <div className="course-content-toc">
          <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
            <TableOfContents
              title="Chapter Contents"
              containerSelector=".course-content"
              className="toc"
              stickyOffset={STICKY_OFFSET}
            />
          </aside>

          <main className="course-content" style={{ flex: "1 1 0%", minWidth: 0 }}>
            {QAandSDETAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default QAandSDET;