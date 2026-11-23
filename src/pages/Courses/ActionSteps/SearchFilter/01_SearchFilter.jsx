import { memo } from "react";
import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/Course/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { SearchFilterAllFiles } from "./01_SearchFilterAllFiles";

const STICKY_OFFSET = 88;

function SearchFilter() {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Search, Filtering & Auto-Suggest | Product Owner in Test"
      description="360-degree Check Cases verifying typeahead debounce thresholds, exact keyword SQL parity, multi-facet URL state, and sanitized zero-result boundaries."
      keywords={[
        "Search Check Cases",
        "Auto-Suggest Testing",
        "Multi-Facet Filtering",
        "SQL Parity Verification",
        "Product Owner in Test",
        "Testing 360",
      ]}
    >
      <div className="body__outline">
        <div
          className="lesson-top-heading"
          style={{ width: "100%", margin: "1.5rem auto" }}
        >
          <HeroHeading
            align="center"
            heading="📘 Chapter 2: Search, Filtering & Auto-Suggest"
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
            {SearchFilterAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
}

export default memo(SearchFilter);