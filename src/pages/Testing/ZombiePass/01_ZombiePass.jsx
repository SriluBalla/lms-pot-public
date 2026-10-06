import Heading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { ZombiePassAllFiles } from "./01_ZombiePassAllFiles";

const STICKY_OFFSET = 88;

const ZombiePass = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="The 360° Philosophy & The Zombie Pass"
      description="Learn why verifying the browser window alone creates the Zombie Pass illusion, and how to audit systems across the UI, Network, Persistence, and Code layers."
      keywords={[
        "Testing 360",
        "Zombie Pass",
        "The Browser is the Front Door",
        "Audit Layers",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <Heading
            align="center"
            heading="🧟 The 360° Philosophy & The Zombie Pass"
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
            {ZombiePassAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default ZombiePass;