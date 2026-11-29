import Heading from "@components/Course/Heading";
import TableOfContents from "@components/Course/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { BoundaryPayloadsAllFiles } from "./01_BoundaryPayloadsAllFiles";

const STICKY_OFFSET = 88;

const BoundaryPayloads = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Boundary, Fuzzing & Edge-Case Input Payloads"
      description="Copy-paste exact length markers, multi-byte UTF-8 Unicode strings, invisible whitespace probes, numeric edge values, and non-destructive XSS/SQLi sanitization canaries."
      keywords={[
        "Boundary Value Payloads",
        "Fuzzing Test Data",
        "Edge Case Strings",
        "XSS Canary Payloads",
        "Database Truncation Testing",
        "Product Owner in Test",
      ]}
    >
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div className="body__outline">
          <div className="main-body">
            <Heading
              colorClass=""
              heading="🧪 Boundary, Fuzzing & Edge-Case Input Payloads"
            />

            <div className="course-content-toc">
              <div style={{ width: "250px", marginLeft: "1rem" }}>
                <TableOfContents
                  title="🧪 Boundary Payloads"
                  containerSelector=".body__outline"
                  className="toc"
                  stickyOffset={STICKY_OFFSET}
                />
              </div>

              <main className="course-content">
                {BoundaryPayloadsAllFiles.map((Group, i) => (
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

export default BoundaryPayloads;