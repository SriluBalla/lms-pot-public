import Heading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { DatabaseRealityAllFiles } from "./01_DatabaseRealityAllFiles";

const STICKY_OFFSET = 88;

const DatabaseReality = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Database Reality & Data Persistence | Testing 360°"
      description="Verify persistent system state using direct SQL queries, uncover silent schema truncation, prevent orphan records via cascade checks, and bypass repetitive UI forms."
      keywords={[
        "Testing 360",
        "Database Testing",
        "SQL Audits",
        "Data Persistence",
        "Schema Truncation",
        "State Manipulation",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <Heading
            align="center"
            heading="💾 Database Reality & Data Persistence"
            headingLevel="h1"
          />
        </div>

        <div className="course-content-toc">
          <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
            <TableOfContents
              title="Module 3 Contents"
              containerSelector=".course-content"
              className="toc"
              stickyOffset={STICKY_OFFSET}
            />
          </aside>

          <main className="course-content" style={{ flex: "1 1 0%", minWidth: 0 }}>
            {DatabaseRealityAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default DatabaseReality;