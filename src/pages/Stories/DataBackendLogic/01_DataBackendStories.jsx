import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { DataBackendStoriesAllFiles } from "./01_DataBackendStoriesAllFiles";
import { Suspense } from "react";

const STICKY_OFFSET = 88;

const DataBackendStories = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Data, Databases & Backend Logic | POT Stories"
      description="Case studies exploring what happens when clean UI checkboxes mask database collation issues, pagination jumping, and backend memory exhaustion."
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Database Bugs",
        "SQL Collation",
        "Floating Point Precision",
        "Testing vs Checking",
      ]}
    >
      <div className="body__outline">
        <div
          className="lesson-top-heading"
          style={{ width: "100%", margin: "1.5rem auto" }}
        >
          <HeroHeading
            align="center"
            heading="💾 Data, Databases & Backend Logic"
            headingLevel="h1"
          />
        </div>

        <div className="course-content-toc">
          <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
            <TableOfContents
              title="Stories in this Section"
              containerSelector=".course-content"
              className="toc"
              stickyOffset={STICKY_OFFSET}
            />
          </aside>

          <main
            className="course-content"
            style={{ flex: "1 1 0%", minWidth: 0 }}
          >
            <Suspense fallback={<div className="loading-placeholder">Loading case studies...</div>}>
              {DataBackendStoriesAllFiles.map((StoryComponent, index) => (
                <StoryComponent key={index} />
              ))}
            </Suspense>
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default DataBackendStories;