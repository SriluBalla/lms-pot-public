import HeroHeading from "@components/Course/Heading";
import TableOfContents from "@components/LMS/TableOfContents";
import Layout from "@components/Layout/Layout";
import { useScrollRestore } from "@hook/useScrollRestore";
import "@styles/main.css";
import { ProductResponsibilitiesAllFiles } from "./01_ProductResponsibilitiesAllFiles";

const STICKY_OFFSET = 88;

const ProductResponsibilities = () => {
  useScrollRestore(window.location.pathname);

  return (
    <Layout
      title="Product Responsibilities | Product Owner in Test"
      description="The product-level operational mandate of the Product Owner in Test: whole-product exploration, authoring living Check Cases, full-stack live demos, and strategic quality enablement."
      keywords={[
        "Product Responsibilities",
        "Product Owner in Test",
        "Whole-Product Exploration",
        "The Settled Threshold",
        "Living Check Cases",
        "Systemic Contradictions",
        "Dual-Track Product Demo",
        "Testing Pyramid Delegation",
      ]}
    >
      <div className="body__outline">
        <div className="lesson-top-heading" style={{ width: "100%", margin: "1.5rem auto" }}>
          <HeroHeading
            align="center"
            heading="📘 Product Responsibilities of the POT™"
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
            {ProductResponsibilitiesAllFiles.map((Group, i) => (
              <Group key={i} />
            ))}
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default ProductResponsibilities;