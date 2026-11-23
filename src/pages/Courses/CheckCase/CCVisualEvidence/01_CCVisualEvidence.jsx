import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/Course/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { CCVisualEvidenceAllFiles } from "./01_CCVisualEvidenceAllFiles";

const STICKY_OFFSET = 88;

const CCVisualEvidence = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Check Case | Visual Evidence"
      description="Learn how to create detailed, high-quality Check Case that clearly communicates product truth, helps teams to execute them to understand the features."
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
          <div className="main-body">
            <HeroHeading
              heading="📘 Check Case Visual Evidences"
            />

            <div className="course-content-toc">
              <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
                <TableOfContents
                  containerSelector=".body__outline"
                  className="toc"
                  stickyOffset={STICKY_OFFSET}
                />
              </aside>

              <main className="course-content">
                {CCVisualEvidenceAllFiles.map((Group, i) => (
                  <Group key={i} />
                ))}
              </main>
            </div>
          </div>
        </div>
    
    </Layout>
  );
};

export default CCVisualEvidence;
