import HeroColumn from "@/components/Course/Columns";
import HeroTable from "@/components/Course/HeroTable";
const BASE = import.meta.env.BASE_URL;

export default function Manufacture() {
  return (
    <>
      <HeroTable
        heading="Benefits of Quality Control"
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
        ]}
      />
      <HeroColumn
        colorClass="blue"
        heading="Manufacturing R&amp;D Life Cycle vs Software Development Life Cycle"
        qa={
          <>
            <b>Manufacturing R&amp;D Life Cycle:</b>
            In traditional manufacturing, the{" "}
            <strong>Research &amp; Development phase</strong> is fully completed
            before production begins. This ensures that the final product
            design, materials, and processes are validated and locked in before
            mass manufacturing.
            <ul>
              <li>
                <strong>Extensive Prototyping:</strong> Physical prototypes are
                built, tested, and refined until they meet performance, safety,
                and regulatory requirements.
              </li>
            </ul>
          </>
        }
        pot={
          <>
            <b>Software Development Life Cycle:</b>
            In software, development and refinement happen continuously, often
            without a fully “finished” R&amp;D stage before coding begins. This
            creates a dynamic environment where QA must adapt to constant
            change.
            <ul>
              <li>
                <strong>Overlapping Phases:</strong> Requirements gathering,
                design, coding, and testing often occur in parallel — especially
                in Agile and Scrum.
              </li>
            </ul>
          </>
        }
      />
    </>
  );
}
