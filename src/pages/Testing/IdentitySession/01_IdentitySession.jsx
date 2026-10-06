import Heading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Hero.css";
import "@styles/Course/TOC.css";
import { IdentitySession4AllFiles } from "./01_IdentitySessionAllFiles";

const STICKY_OFFSET = 88;

const IdentitySession = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Identity, Auth & Session Seams | Testing 360°"
      description="Audit token lifecycles, cookie security flags, session destruction across browser tabs and back buttons, and verify RBAC enforcement at the API endpoint level."
      keywords={[
        "Testing 360",
        "Authentication Testing",
        "Session Integrity",
        "RBAC Verification",
        "Cookie Security",
        "Zombie Session",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <Heading
            align="center"
            heading="🔐 Identity, Auth & Session Seams"
            headingLevel="h1"
          />
        </div>

        <div className="course-content-toc">
          <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
            <TableOfContents
              title="Contents"
              containerSelector=".course-content"
              className="toc"
              stickyOffset={STICKY_OFFSET}
            />
          </aside>

          <main className="course-content" style={{ flex: "1 1 0%", minWidth: 0 }}>
            {IdentitySession4AllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default IdentitySession;