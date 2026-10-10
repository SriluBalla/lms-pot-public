import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { TestFrameworksAllFiles } from "./01_TestFrameworksAllFiles";

const STICKY_OFFSET = 88;

const TestFrameworks = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Automated Test Frameworks"
      description="Deconstructing automated test frameworks without the hype: understanding the checking tax, why automation only checks and never tests, and how to build pragmatic Playwright and Vitest harnesses."
      keywords={[
        "Test Frameworks",
        "Deterministic Checking",
        "Checking Tax",
        "Playwright",
        "Vitest",
        "Test Harness Pattern",
        "Page Object Model",
        "360 Degree Assertions",
        "Component Factory",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <HeroHeading
            align="center"
            heading="⚙️ Automated Test Frameworks"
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
            {TestFrameworksAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default TestFrameworks;