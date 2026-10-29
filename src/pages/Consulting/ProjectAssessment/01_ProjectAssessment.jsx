// src/pages/Consulting/ProjectDetails/01_ProjectDetails.jsx
import Heading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { ProjectAssessmentAllFiles } from "./01_ProjectAssessmentAllFiles";

const STICKY_OFFSET = 88;

const ProjectDetails = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Project & Product Assessment"
      description="Interactive architectural intake to evaluate system footprint, assess engagement fit between Anveṣaṇa and Anupālana, and generate client briefs."
      keywords={[
        "Product Owner in Test",
        "POT Consulting",
        "Anveshana Audit",
        "Anupalana Retainer",
        "Product Diagnostics",
        "Project & Product Assessment",
        "Check Cases",
      ]}
    >
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div className="body__outline">
          <div className="main-body">
            <Heading
              colorClass=""
              heading="📋 Project &amp; Product Assessment Questionaire"
            />

            <div className="course-content-toc">
              <div style={{ width: "250px", marginLeft: "1rem" }}>
                <TableOfContents
                  title="📋 Project &amp; Product Assessment"
                  containerSelector=".body__outline"
                  className="toc"
                  stickyOffset={STICKY_OFFSET}
                />
              </div>

              <main className="course-content">
                {ProjectAssessmentAllFiles.map((Group, i) => (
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

export default ProjectDetails;