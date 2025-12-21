import CourseContent from "@hero/CourseContent";
import HeroTable from "@hero/HeroTable";
const BASE = import.meta.env.BASE_URL;

export default function Introduction() {
  return (
    <>
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/qc-history/Pharmacy.png`}
        colorClass="lite-blue-r"
        imageAlt="Manufacturing Quality Control"
        heading="Quality Control (QC) in Manufacturing"
        headingLevel="h1"
        id="manufacturing-qc"
      >
        <p>
          Quality control (QC) in manufacturing is the systematic process of
          ensuring products meet pre-defined quality standards and
          specifications through inspection, testing, and continuous monitoring.
          It is a structured, repeatable approach designed to prevent defects
          from reaching customers and to maintain trust in the brand.
        </p>
        <p>
          QC procedures have been perfected over decades in industries like
          automotive, aerospace, electronics, and pharmaceuticals, where
          reliability and safety are paramount. The same foundational
          principles—inspection, standardization, defect prevention, and
          continuous improvement—are now mirrored in software quality practices.
        </p>
      </CourseContent>

      <CourseContent
        colorClass="lite-blue-r"
        heading="The Origin of Quality Control"
        headingLevel="h1"
        id="origin-of-qc"
      >
        <p>
          {" "}
          Quality Assurance (QA) in software may feel like a purely modern
          discipline, but its roots stretch back to the manufacturing floors and
          pharmaceutical laboratories of the last century. Much like Scrum and
          Agile borrowed concepts from lean production, today’s QA processes
          evolved directly from the quality control methodologies developed for
          physical goods.{" "}
        </p>{" "}
        <h3>From Factory Floors to Checklists</h3>{" "}
        <p>
          {" "}
          In manufacturing, the process begins only after clear needs and
          requirements are identified. Following research and development,
          prototypes are created and tested—sometimes by internal teams,
          sometimes by beta customers. Once the product is ready for mass
          production, the Quality Control (QC) team takes over, working from a
          predefined set of inspection criteria.{" "}
        </p>{" "}
        <p>
          {" "}
          These criteria were often documented as <strong>checklists</strong>,
          designed to ensure every unit met the same exacting standards before
          reaching customers. Whether inspecting a car’s braking system,
          verifying the stitching on a garment, or confirming the purity of a
          pharmaceutical compound, QC inspectors relied on these structured
          lists to guide their evaluations. The goal was consistency—ensuring
          that the hundredth item off the line was as reliable as the first.{" "}
        </p>{" "}
        <h3>Pharmaceutical Influence</h3>{" "}
        <p>
          {" "}
          The pharmaceutical industry took this concept even further. Regulatory
          agencies such as the FDA in the United States required that every
          batch be tested against documented standards—dosage accuracy, purity
          levels, expiration stability. These requirements gave rise to{" "}
          <strong>Good Manufacturing Practices (GMP)</strong> and{" "}
          <strong>Standard Operating Procedures (SOPs)</strong>. Each SOP was
          essentially a “test case” in disguise: a structured sequence of steps,
          expected outcomes, and pass/fail criteria. Deviations had to be
          documented, investigated, and resolved before release.{" "}
        </p>{" "}
        <p>
          {" "}
          This meticulous, documentation-driven approach ensured not just
          quality, but also traceability—something software QA teams would later
          adopt for defect tracking and audit trails.{" "}
        </p>{" "}
        <h3>The Shift to Software</h3>{" "}
        <p>
          {" "}
          When software development emerged as a discipline in the mid-20th
          century, early QA efforts borrowed heavily from manufacturing logic.
          The thinking was: if checklists ensure consistent quality in physical
          goods, they should work for code too. This gave rise to{" "}
          <strong>software test cases</strong> —structured, repeatable scripts
          designed to verify specific functionality.{" "}
        </p>{" "}
        <p>
          {" "}
          But software development was inherently different. In manufacturing,
          products are often mass-produced in batches with proven requirements.
          Once a formula or blueprint is perfected, it may remain unchanged for
          years. In contrast, software features, integrations, and schemas are
          often <strong>one-of-a-kind builds</strong> —assembled once, deployed
          once, and then replaced or upgraded in subsequent releases. There is
          no physical batch to sample from; each release is its own “batch of
          one.”{" "}
        </p>{" "}
        <h3>Why Manufacturing Processes Fall Short for Software</h3>{" "}
        <p>
          {" "}
          Traditional manufacturing QA assumes stability—unchanging designs,
          fixed processes, and predictable failure modes. Software QA operates
          in a world of constant change: requirements evolve, integrations
          shift, third-party APIs update without notice, and environments differ
          from user to user. As a result, early attempts to apply
          manufacturing-style QC directly to software often produced brittle,
          outdated test scripts that couldn’t keep pace with development.{" "}
        </p>{" "}
      </CourseContent>

      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/qc-history/QC-Manufacturing.png`}
        imageAlt="Quality Control in Manufacturing"
        colorClass="lite-blue-r"
        heading="Key Aspects of Quality Control in Manufacturing"
        headingLevel="h3"
        id="manufacturing-qc-key-aspects"
      >
        <h4>Key Aspects of Quality Control</h4>
        <ul>
          <li>
            <b>Checking:</b> Products are examined at multiple points along the
            production line—via visual inspection, mechanical testing, or
            chemical/material analysis—to ensure compliance with requirements.
            <i>Example:</i> In electronics, solder joints are inspected under
            microscopes; in pharmaceuticals, chemical composition is tested to
            meet FDA standards.
          </li>
          <li>
            <b>Standardization:</b> Clear and documented procedures, tolerances,
            and acceptance criteria are established early. This ensures
            consistency across every production run, even when different
            operators are involved.
          </li>
          <li>
            <b>Defect Prevention:</b> QC doesn’t just catch problems—it aims to
            stop them from happening. This might involve fine-tuning machinery
            or adjusting raw material sourcing before defects appear.
          </li>
          <li>
            <b>Continuous Improvement:</b> QC processes are iterative. Data from
            inspections feed into long-term process improvements—reducing cycle
            times, minimizing waste, and enhancing product reliability.
          </li>
          <li>
            <b>Data Collection &amp; Analysis:</b> Metrics like defect rate,
            yield percentage, and mean time between failures (MTBF) are
            monitored to track performance over time.
          </li>
          <li>
            <b>Calibration:</b> Measurement tools—from torque wrenches to
            spectrometers—are regularly calibrated to ensure results remain
            accurate and repeatable.
          </li>
        </ul>

        <h4>Real-World Examples</h4>
        <ul>
          <li>
            <b>Automotive:</b> Toyota’s production system integrates in-line QC
            checks so that a defect is caught at the source before it moves down
            the line.
          </li>
          <li>
            <b>Pharmaceutical:</b> Every pill in a batch undergoes dissolution
            and potency testing before it is released to the market.
          </li>
          <li>
            <b>Food Processing:</b> HACCP (Hazard Analysis and Critical Control
            Points) ensures contamination is prevented through strict
            temperature, hygiene, and handling controls.
          </li>
          <li>
            <b>Electronics:</b> PCB boards undergo Automated Optical Inspection
            (AOI) to detect missing or misaligned components before soldering.
          </li>
        </ul>
      </CourseContent>
      <HeroTable
        heading="QC in Manufacturing"
        id="qc-benefits"
        colorClass="lite-blue-r"
        headers={["Benefit", "Why It Matters", "Example in Manufacturing"]}
        accessors={["col1", "col2", "col3"]}
        rows={[
          {
            col1: "Improved Product Quality",
            col2: "Ensures products meet customer expectations and function as intended.",
            col3: "Aerospace components pass stringent stress tests before approval.",
          },
          {
            col1: "Reduced Waste",
            col2: "Detecting issues early minimizes material, time, and labor waste.",
            col3: "Rejecting faulty car door panels before they are painted saves costs.",
          },
          {
            col1: "Cost Savings",
            col2: "Preventing defects lowers rework and warranty expenses.",
            col3: "Electronics assembly lines avoid costly recalls by catching soldering issues early.",
          },
          {
            col1: "Enhanced Customer Satisfaction",
            col2: "High-quality products build trust and long-term loyalty.",
            col3: "Luxury watch brands maintain reputation through flawless finishing.",
          },
          {
            col1: "Reduced Risk",
            col2: "Minimizes liability from defective products and potential recalls.",
            col3: "Pharma QC prevents contaminated medication from entering the market.",
          },
          {
            col1: "Compliance with Standards",
            col2: "Ensures adherence to industry regulations and certifications.",
            col3: "Medical devices meet ISO 13485 quality management requirements.",
          },
        ]}
      />
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/qc-history/IceCream.png`}
        imageAlt="Quality Control in Manufacturing"
        colorClass="lite-blue-r"
        heading="Manufacturing R&amp;D and the Role of QC Checklists"
        id="manufacturing-rd-qc"
      >
        <p>
          In traditional manufacturing, large-scale production begins only after
          research and development (R&amp;D) has finalized a stable design or
          formula. Prototypes are iterated, stress-tested, and costed; tooling
          is prepared; then the approved design is handed to the factory. From
          that point forward, production is a repetitive process of making
          identical units to an agreed standard.
        </p>

        <p>
          Quality Control (QC) checklists are created once the design is locked.
          Their purpose is to verify the same set of requirements on every batch
          and unit, over and over, to prevent quality drift. Even as materials,
          suppliers, or processes evolve (e.g., switching alloys, upgrading
          adhesives, changing a raw-material source), the QC checklist remains a
          constant safeguard: if inputs change, the output must still meet the
          original bar.
        </p>
      </CourseContent>
    </>
  );
}
