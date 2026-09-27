import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { CCIntroAllFiles } from "./01_CCIntroAllFiles";

const STICKY_OFFSET = 88;

const CCIntro = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Check Case | Test Case vs Check Case"
      description="Learn how to create detailed, high-quality issue reports (also called bug reports or defect reports) that clearly communicate problems, help teams reproduce them, and support faster resolutions."
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Quality Control",
        "Check Case Documenting",
        "Test Case Management",
        "Software Testing",
      ]}
    >
      <div className="body__outline">
        {/* Full-width centered Lesson Banner */}
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <HeroHeading
            align="center"
            heading="📘 Introducing the Check Case"
            headingLevel="h1"
          />
        </div>

        {/* 2-Column Sidebar + Reading Content */}
        <div className="course-content-toc">
          <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
            <TableOfContents
              title="Test Case vs Check Case"
              containerSelector=".course-content"
              className="toc"
              stickyOffset={STICKY_OFFSET}
            />
          </aside>

          <main className="course-content" style={{ flex: "1 1 0%", minWidth: 0 }}>
            {CCIntroAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default CCIntro;