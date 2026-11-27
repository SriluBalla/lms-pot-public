import TableOfContents from "@components/Course/TableOfContents";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { SSAdv2AllFiles } from "./01_SSAdv2AllFiles";

const STICKY_OFFSET = 88;

const SSAdv2 = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Issue Report | Screenshot Advanced"
      description="Learn how to create detailed, high-quality issue reports (also called bug reports or defect reports) that clearly communicate problems, help teams reproduce them, and support faster resolutions."
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Quality Control",
        "Check Case Documenting",
        "Test Case Management",
        "Software Testing",
      ]}
    >
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div className="body__outline">
          <div className="main-body">
            <HeroHeading
              colorClass=""
              heading="📸 ScreenShot for Issues - Visual Reference"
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
                {SSAdv2AllFiles.map((Group, i) => (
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

export default SSAdv2;
