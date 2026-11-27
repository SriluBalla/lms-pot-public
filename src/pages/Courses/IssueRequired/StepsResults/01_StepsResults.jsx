import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/Course/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { ResultsAllFiles } from "./01_ResultsAllFiles";

const STICKY_OFFSET = 88;

const StepsResults = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Issue Report | Expected, Actual & Suggested Results"
      description="Master the contract of truth in defect reporting: recording actual results verbatim, establishing testable expected criteria, and handling requirements ambiguity with suggested outcomes."
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Expected Result",
        "Actual Result",
        "Suggested Result",
        "Defect Verification",
        "Software Testing",
      ]}
    >
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div className="body__outline">
          <div className="main-body">
            <HeroHeading colorClass="" heading="📘  Expected, Actual & Suggested Results" />

            <div className="course-content-toc">
              <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
                <TableOfContents
                  title="📘 Issue Results"
                  containerSelector=".body__outline"
                  className="toc"
                  stickyOffset={STICKY_OFFSET}
                />
              </aside>

              <main className="course-content">
                {ResultsAllFiles.map((Group, i) => (
                  <Group key={i} />
                ))}
              </main>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StepsResults;