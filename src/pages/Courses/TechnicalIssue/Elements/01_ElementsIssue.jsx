import HeroHeading from "@components/Hero/HeroHeading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { ElementsAllFiles } from "./01_ElementsAllFiles";

const STICKY_OFFSET = 88;
const IssueReport = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Bug - Issue | Elements of an Issue"
      description="Learn how to create detailed, high-quality issue reports (also called bug reports or defect reports) that clearly communicate problems, help teams reproduce them, and support faster resolutions."
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Quality Control",
        "Bug Reporting",
        "Defect Management",
        "Software Testing",
      ]}
    >
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div className="body__outline">
          <div className="main-body">
            <HeroHeading colorClass="" heading="📘 Elements of an Issue" />

            <div className="course-content-toc">
              <div style={{ width: "250px", marginLeft: "1rem" }}>
                <TableOfContents
                  title="📘 Elements of an Issue"
                  containerSelector=".body__outline"
                  className="toc"
                  stickyOffset={STICKY_OFFSET}
                />
              </div>

              <main className="course-content">
                {ElementsAllFiles.map((Group, i) => (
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

export default IssueReport;
