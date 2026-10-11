import Layout from "@components/Layout/Layout";
import Heading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { PotIntroAllFiles } from "./01_PotIntroAllFiles";

const STICKY_OFFSET = 88;

const PotIntro = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Introducing Product Owner in Test | Academy"
      description="Establishing the operational identity, boundaries, full-stack exploration scope, and release advisory model of the Product Owner in Test (POT)."
      keywords={[
        "Product Owner in Test",
        "POT Identity",
        "Introducing POT",
        "Quality Assistant vs POT",
        "Full-Stack Software Exploration",
        "Advisory Release Model",
        "Software Integrity",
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
            heading="Introducing Product Owner in Test"
            headingLevel="h1"
            id="introducing-product-owner-in-test-title"
          />
        </div>

        <div className="course-content-toc">
          <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
            <TableOfContents
              title="Module Contents"
              containerSelector=".course-content"
              className="toc"
              stickyOffset={STICKY_OFFSET}
            />
          </aside>

          <main
            className="course-content"
            style={{ flex: "1 1 0%", minWidth: 0 }}
          >
            {PotIntroAllFiles.map((Component, i) => (
              <Component key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default PotIntro;