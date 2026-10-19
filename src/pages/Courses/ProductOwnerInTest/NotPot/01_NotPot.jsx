import Layout from "@components/Layout/Layout";
import Heading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { NotPotAllFiles } from "./01_NotPotAllFiles";

const STICKY_OFFSET = 88;

const NotPot = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Not Responsibilities of a Product Owner in Test"
      description="Delineating operational boundaries: why the Product Owner in Test is not a bug finder, story validator, release gatekeeper, or QA manager."
      keywords={[
        "Product Owner in Test",
        "POT Boundaries",
        "Not a Bug Finder",
        "Release Gatekeeping",
        "Quality Ownership",
        "Check Cases",
      ]}
    >
      <div className="body__outline">
        <div
          className="lesson-top-heading"
          style={{ width: "100%", margin: "1.5rem auto" }}
        >
          <Heading
            align="center"
            heading="Not Responsibilities of a POT"
            headingLevel="h1"
            id="not-pot-title"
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

          <main
            className="course-content"
            style={{ flex: "1 1 0%", minWidth: 0 }}
          >
            {NotPotAllFiles.map((Component, i) => (
              <Component key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default NotPot;