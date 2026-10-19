import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { ToolsAccessDeliverablesAllFiles } from "./01_ToolsAccessDeliverablesAllFiles";

const STICKY_OFFSET = 88;

const ToolsAccessDeliverables = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Tools, Access & Deliverables | Product Owner in Test"
      description="The essential organizational enablement required for POT success environment, database, codebase, and walkthrough and the concrete artifacts produced: data wikis, living check cases, and diagnostic issue telemetry."
      keywords={[
        "Product Owner in Test",
        "POT Enablement",
        "Database Access",
        "Codebase Inspection",
        "Test Data Architecture",
        "Check Cases",
        "Diagnostic Issue Logging",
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
            heading="📘 Tools, Access & Deliverables"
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
            {ToolsAccessDeliverablesAllFiles.map((Component, i) => (
              <Component key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default ToolsAccessDeliverables;