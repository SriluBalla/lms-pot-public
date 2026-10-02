import Heading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { PotIdentityAllFiles } from "./01_POTIdentityAllFiles";

const STICKY_OFFSET = 88;

const PotIdentity = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Module 2: The POT Identity: Independent Systems Interpreter | Product Owner in Test"
      description="Establishing the operational identity, boundaries, daily routine, full-stack exploration scope, and release advisory model of the Product Owner in Test (POT)."
      keywords={[
        "Product Owner in Test",
        "POT Identity",
        "Quality Assistant vs POT",
        "Full-Stack Software Exploration",
        "Advisory Release Model",
        "Software Integrity",
        "Check Cases",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <Heading
            align="center"
            heading="Module 2: The POT Identity: Independent Systems Interpreter"
            headingLevel="h1"
          />
        </div>

        <div className="course-content-toc">
          <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
            <TableOfContents
              title="Module 2 Contents"
              containerSelector=".course-content"
              className="toc"
              stickyOffset={STICKY_OFFSET}
            />
          </aside>

          <main className="course-content" style={{ flex: "1 1 0%", minWidth: 0 }}>
            {PotIdentityAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default PotIdentity;