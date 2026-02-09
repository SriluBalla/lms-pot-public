import HeroHeading from "@components/Hero/HeroHeading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { CCDataAllFiles } from "./01_CCDataAllFiles";

const STICKY_OFFSET = 88;

const CCData = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Check Case | Data in Check Case"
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
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div className="body__outline">
          <div className="main-body">
            <HeroHeading
              colorClass=""
              heading="📘 Data in Check Cases"
            />

            <div className="course-content-toc">
              <div style={{ width: "250px", marginLeft: "1rem" }}>
                <TableOfContents
                  containerSelector=".body__outline"
                  className="toc"
                  stickyOffset={STICKY_OFFSET}
                />
              </div>

              <main className="course-content">
                {CCDataAllFiles.map((Group, i) => (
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

export default CCData;
