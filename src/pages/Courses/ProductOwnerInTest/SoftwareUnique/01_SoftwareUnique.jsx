import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import "@styles/Course/Toc.css";
import { SoftwareUniqueAllFiles } from "./01_SoftwareUniqueAllFiles";

const STICKY_OFFSET = 88;

const SoftwareUnique = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Software Is Unique Every Time | Product Owner in Test"
      description="Why software can never be inspected like a manufactured widget, why reused components mutate across runtimes, and why empirical exploration is mandatory."
      keywords={[
        "Software Is Unique Every Time",
        "The Living Entity",
        "Manufacturing Hangover",
        "Creation vs Reproduction",
        "Reusability Fallacy",
        "Settled Threshold",
        "Product Owner in Test",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <HeroHeading
            align="center"
            heading="📘 Software Is Unique Every Time"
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
            {SoftwareUniqueAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default SoftwareUnique;