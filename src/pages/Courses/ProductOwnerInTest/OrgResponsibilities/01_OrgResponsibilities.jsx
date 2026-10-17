import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { OrgResponsibilitiesAllFiles } from "./01_OrgResponsibilitiesAllFiles";

const STICKY_OFFSET = 88;

const OrgResponsibilities = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Organizational Responsibilities | Product Owner in Test"
      description="How the Product Owner in Test establishes non-negotiable architectural standards across teams: Production Data Sanctity, common feature patterns, environment topologies, release cadence, and MVP-1 foundational utilities."
      keywords={[
        "Organizational Responsibilities",
        "Production Data Sanctity",
        "Standardizing Common Features",
        "Environment Topologies",
        "Release Cadence",
        "Code Freeze Protocols",
        "MVP-1 Requirements",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <HeroHeading
            align="center"
            heading="📘 Organizational Responsibilities of the POT™"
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

          <main className="course-content" style={{ flex: "1 1 0%", minWidth: 0 }}>
            {OrgResponsibilitiesAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default OrgResponsibilities;