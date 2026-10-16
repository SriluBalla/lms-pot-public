import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { QualificationsAllFiles } from "./01_QualificationsAllFiles";

const STICKY_OFFSET = 88;

const Qualifications = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Qualifications & Core Competencies | Product Owner in Test™"
      description="The professional standards, technical literacy, living check cases, and AI co-pilot guardrails required to lead product integrity."
      keywords={[
        "Product Owner in Test",
        "POT Qualifications",
        "Software Architecture",
        "Check Cases",
        "AI Testing",
        "Data Setup Wikis",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <HeroHeading
            align="center"
            heading="📘 Qualifications & Required Competencies"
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
            {QualificationsAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default Qualifications;