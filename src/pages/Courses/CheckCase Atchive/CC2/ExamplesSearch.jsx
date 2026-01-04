// src/pages/CheckCase/sections/ExamplesSearch.jsx
import HeroTable from "@hero/HeroTable";

export default function ExamplesSearch() {
  return (
    <>
      <HeroTable
        heading="Example: Web (Search) — Auto-complete"
        id="examples-search-autocomplete"
        colorClass="lite-blue-r"
        headers={["Step No.", "Action Step", "Expected Result", "Data / Image"]}
        accessors={["step", "action", "expected", "data"]}
        rows={[
          {
            step: "1",
            action: "Type “san” in Search field.",
            expected: "Auto-complete shows ≤ 5 suggestions containing “san”.",
            data: "SQL: SELECT TOP 5 … WHERE term LIKE 'san%'",
          },
          {
            step: "2",
            action: "Click first suggestion.",
            expected: "Field shows clicked text; dropdown closes.",
            data: "Image: autocomplete.png",
          },
        ]}
      />
    </>
  );
}
