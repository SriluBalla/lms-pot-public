import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { ManufacturingTrapAllFiles } from "./01_ManufacturingTrapAllFiles";

const STICKY_OFFSET = 88;

const ManufacturingTrap = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Module 1: The Manufacturing Trap & The Broken QA Landscape"
      description="Exposing how borrowed factory methodologies, ticket obsession, and the illusion of automation undermine software quality — and establishing the Product Owner in Test (POT) paradigm."
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Manufacturing Trap",
        "Broken QA Landscape",
        "Checking vs Testing",
        "Acceptance Criteria Fallacy",
        "SDLC Models",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <HeroHeading
            align="center"
            heading="📘 Module 1: The Manufacturing Trap & The Broken QA Landscape"
            headingLevel="h1"
          />
        </div>

        <div className="course-content-toc">
          <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
            <TableOfContents
              title="Module 1 Contents"
              containerSelector=".course-content"
              className="toc"
              stickyOffset={STICKY_OFFSET}
            />
          </aside>

          <main className="course-content" style={{ flex: "1 1 0%", minWidth: 0 }}>
            {ManufacturingTrapAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default ManufacturingTrap;