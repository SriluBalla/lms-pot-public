import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { QAvsSDETvsPOTAllFiles } from "./01_QAvsSDETvsPOTAllFiles";

const STICKY_OFFSET = 88;

const QAvsSDETvsPOT = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="QA vs. SDET vs. POT | Product Owner in Test"
      description="Deconstructing the Quality Triad: Quality Assistant, SDET, and Product Owner in Test. Breaking down why one role cannot do all three, why checking acceptance criteria is not testing, and why structural independence is non-negotiable."
      keywords={[
        "QA vs SDET vs POT",
        "Product Owner in Test",
        "Quality Assistant",
        "SDET",
        "Rule of Independence",
        "Acceptance Criteria Checker",
        "Quality Triad",
        "Software Integrity",
      ]}
    >
      <div className="body__outline">
        <div
          className="lesson-top-heading"
          style={{ width: "100%", margin: "1.5rem auto" }}
        >
          <HeroHeading
            align="center"
            heading="📘 QA vs. SDET vs. POT"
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

          <main
            className="course-content"
            style={{ flex: "1 1 0%", minWidth: 0 }}
          >
            {QAvsSDETvsPOTAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default QAvsSDETvsPOT;