import Heading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { NetworkSeamAllFiles } from "./01_NetworkSeamAllFiles";

const STICKY_OFFSET = 88;

const NetworkSeam = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="The Network & API Seam"
      description="Inspect real HTTP request and response payloads, bypass client-side validation using cURL, identify contract drift, and audit asynchronous background webhooks."
      keywords={[
        "Testing 360",
        "API Testing",
        "cURL Testing",
        "Contract Drift",
        "Webhooks Audit",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <Heading
            align="center"
            heading="📶 The Network & API Seam"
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
            {NetworkSeamAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default NetworkSeam;