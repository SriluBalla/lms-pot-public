import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/Course/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { AuthSessionAllFiles } from "./01_AuthSessionAllFiles";

const STICKY_OFFSET = 88;

const AuthSession = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Authentication & Session Contracts | Check Case Action Steps"
      description="Modular Check Case blueprints for login page load, blank field validation, invalid credentials audit logging, valid token issuance, and session termination."
      keywords={[
        "Check Cases",
        "Authentication Testing",
        "Login Action Steps",
        "Session Contracts",
        "Product Owner in Test",
        "Type-First Actions",
      ]}
    >
      <div className="body__outline">
        <div
          className="lesson-top-heading"
          style={{ width: "100%", margin: "1.5rem auto" }}
        >
          <HeroHeading
            align="center"
            heading="Authentication & Session Contracts"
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

          <main
            className="course-content"
            style={{ flex: "1 1 0%", minWidth: 0 }}
          >
            {AuthSessionAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default AuthSession;