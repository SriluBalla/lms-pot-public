import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { TestingVsCheckingAllFiles } from "./01_TestingVsCheckingAllFiles";

const STICKY_OFFSET = 88;

const TestingVsChecking = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Testing vs. Checking"
      description="Deconstructing the difference between human empirical exploration and deterministic machine checking, exposing why requirements compliance masks system failure, and reframing bugs as opportunities for structural improvement."
      keywords={[
        "Testing vs Checking",
        "Product Owner in Test",
        "Deterministic Checking",
        "Empirical Testing",
        "Check Cases",
        "Defect Evolution",
        "Software Quality",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <HeroHeading
            align="center"
            heading="📘 Testing vs. Checking"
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
            {TestingVsCheckingAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default TestingVsChecking;