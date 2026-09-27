// src/pages/CheckCase/sections/Template.jsx
import HeroTable from "@/components/Course/HeroTable";

export default function CCTemplate() {
  return (
    <HeroTable
      heading="Check Case Template (Single Template for All)"
      id="template"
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
      ]}
    />
  );
}
