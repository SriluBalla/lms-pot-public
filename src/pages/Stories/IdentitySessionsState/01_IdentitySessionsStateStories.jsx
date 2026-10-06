import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { IdentitySessionsStateAllFiles } from "./01_IdentitySessionsStateAllFiles";

const STICKY_OFFSET = 88;

const IdentitySessionsStateStories = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Identity, Sessions & State | POT Stories"
      description="Case studies exploring multi-tab collisions, caching redirect loops, autofill state overwrites, and session persistence failures in modern distributed web applications."
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Session Management",
        "LocalStorage Leaks",
        "Route Guards",
        "HTTP Caching",
        "Testing vs Checking",
      ]}
    >
      <div className="body__outline">
        {/* Full-width centered Lesson Banner */}
        <div
          className="lesson-top-heading"
          style={{ width: "100%", margin: "1.5rem auto" }}
        >
          <HeroHeading
            align="center"
            heading="🔐 Identity, Sessions & State"
            headingLevel="h1"
          />
        </div>

        {/* 2-Column Sidebar + Reading Content */}
        <div className="course-content-toc">
          <aside className="toc-sidebar" style={{ flex: "0 0 260px" }}>
            <TableOfContents
              title="Stories in this Section"
              containerSelector=".course-content"
              className="toc"
              stickyOffset={STICKY_OFFSET}
            />
          </aside>

          <main
            className="course-content"
            style={{ flex: "1 1 0%", minWidth: 0 }}
          >
            {IdentitySessionsStateAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default IdentitySessionsStateStories;