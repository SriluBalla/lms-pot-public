// src/pages/CheckCase/sections/LifeCycle.jsx
import HeroTable from "@hero/HeroTable";

export default function LifeCycle() {
  return (
    <HeroTable
      heading="Check Case Life Cycle"
      id="lifecycle"
      colorClass="lite-blue-r"
      headers={["Phase", "What You Do"]}
      accessors={["col1", "col2"]}
      rows={[
        {
          col1: "Revise",
          col2:
            "Understand the product and constraints; decide what belongs to product docs vs. check cases.",
        },
        {
          col1: "Map",
          col2:
            "Pages, elements, roles, data paths, flows. Create a visual structure to guide exploration.",
        },
        {
          col1: "Explore",
          col2:
            "Exercise UI/APIs, roles, boundary/edge conditions; capture facts, behaviors, and failure modes.",
        },
        {
          col1: "Design",
          col2:
            "Write product-based Check Cases with precise Action Steps and verifiable Expected Results.",
        },
        {
          col1: "Integrate",
          col2:
            "Combine flows; add exact data, environment details, wiki links, and images for repeatability.",
        },
      ]}
    />
  );
}
