import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/Toc.css";
import { CCStepsAllFiles } from "./01_CCStepsAllFiles";

const STICKY_OFFSET = 88;

const CCSteps = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Check Case | Steps & Expected Results"
      description="Learn how to create detailed, high-quality check cases that clearly communicate test scenarios, help teams reproduce them, and support faster resolutions."
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Quality Control",
        "Bug Reporting",
        "Defect Management",
        "Software Testing",
      ]}
    >
      <div className="body__outline">
        {/* Full-width centered Lesson Banner */}
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <HeroHeading
            align="center"
            heading="📘 Check Case Steps & Expected Results"
            headingLevel="h1"
          />
        </div>

        {/* 2-Column Sidebar + Reading Content */}
        <div className="course-content-toc">
          <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
            <TableOfContents
              title="Steps & Expected Results"
              containerSelector=".course-content"
              className="toc"
              stickyOffset={STICKY_OFFSET}
            />
          </aside>

          <main className="course-content" style={{ flex: "1 1 0%", minWidth: 0 }}>
            {CCStepsAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default CCSteps;