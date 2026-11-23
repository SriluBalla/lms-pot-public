import { memo } from "react";
import Layout from "@components/Layout/Layout";
import Heading from "@components/Course/Heading";
import TableOfContents from "@components/Course/TableOfContents";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { PotIntroAllFiles } from "./01_PotIntroAllFiles";

const STICKY_OFFSET = 88;

function PotIntro() {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Introduction of Product Owner in Test"
      description="Understanding why the Product Owner in Test is needed, what the role does, why it operates at the Settled Threshold, and how it revitalizes software integrity."
      keywords={[
        "Product Owner in Test",
        "Introduction to POT",
        "Testing vs Checking",
        "The Settled Threshold",
        "Check Cases",
        "Software Integrity",
      ]}
    >
      <div className="body__outline">
        <div
          className="lesson-top-heading"
          style={{ width: "100%", margin: "1.5rem auto" }}
        >
          <Heading
            align="center"
            heading="Introduction of Product Owner in Test"
            headingLevel="h1"
            id="intro-pot-title"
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
            {PotIntroAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
}

export default memo(PotIntro);