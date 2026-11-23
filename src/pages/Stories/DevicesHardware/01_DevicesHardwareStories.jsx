import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/Course/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { DevicesHardwareAllFiles } from "./01_DevicesHardwareAllFiles";

const STICKY_OFFSET = 88;

const DevicesHardwareStories = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Devices, Hardware & Physical Runtimes | POT Stories"
      description="Case studies exploring what happens when clean software logic collides with physical hardware, clocks, viewports, and sensors."
      keywords={[
        "Quality Assurance",
        "Product Owner in Test",
        "Hardware Bugs",
        "Race Conditions",
        "Clock Drift",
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
            heading="🕹️ Devices, Hardware & Physical Runtimes"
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
            {DevicesHardwareAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default DevicesHardwareStories;