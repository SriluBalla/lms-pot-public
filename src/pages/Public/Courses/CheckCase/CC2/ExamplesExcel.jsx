// src/pages/CheckCase/sections/ExamplesExcel.jsx
import HeroTable from "@hero/HeroTable";

export default function ExamplesExcel() {
  return (
    <>
      <HeroTable
        heading="Example: Desktop (MS Excel) — Cut"
        id="examples-excel-cut"
        colorClass="lite-blue-r"
        headers={["Step No.", "Action Step", "Expected Result", "Data / Image"]}
        accessors={["step", "action", "expected", "data"]}
        rows={[
          {
            step: "1",
            action: "Select text in a cell. Click Home › Clipboard › Cut.",
            expected: "Selected text disappears from the source cell.",
            data: "Image: cut.png",
          },
        ]}
      />
      <HeroTable
        heading="Example: Desktop (MS Excel) — Paste (Formula)"
        id="examples-excel-paste-formula"
        colorClass="lite-blue-r"
        headers={["Step No.", "Action Step", "Expected Result", "Data / Image"]}
        accessors={["step", "action", "expected", "data"]}
        rows={[
          {
            step: "1",
            action:
              "Copy a cell with =SUM(A1:A10). Select target cell. Click Paste › Formula.",
            expected:
              "Target shows 0 until source cells are filled; then shows computed sum.",
            data: "Sheet: FormulasDemo.xlsx",
          },
        ]}
      />
    </>
  );
}
