import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import { ManufacturingHistoryAllFiles } from "./01_ManufacturingHistoryAllFiles";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";

const STICKY_OFFSET = 88;

const ManufacturingHistory = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="The Manufacturing History"
      description="Tracing how physical assembly lines, civil construction, and automotive manufacturing shaped the SDLCand why treating software like stamped steel broke testing."
      keywords={[
        "Manufacturing History",
        "The Manufacturing Trap",
        "SDLC Lineage",
        "Waterfall History",
        "Lean and Scrum Roots",
        "Quality Control vs Testing",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline">
        {/* Full-width centered Lesson Banner */}
        <div
          className="lesson-top-heading"
          style={{ width: "100%", margin: "1.5rem auto" }}
        >
          <HeroHeading
            align="center"
            heading="📘 The Manufacturing History"
            headingLevel="h1"
          />
        </div>

        {/* 2-Column Sidebar + Reading Content */}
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
            {ManufacturingHistoryAllFiles.map((FileComponent, index) => (
              <FileComponent key={index} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default ManufacturingHistory;