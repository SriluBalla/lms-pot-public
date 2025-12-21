// src/pages/CheckCase/sections/WritingExpectedResults.jsx
import HeroTable from "@hero/HeroTable";

export default function WritingExpectedResults() {
  return (
    <HeroTable
      heading="Expected Results: Tangible, Verifiable Outcomes"
      id="expected-results"
      colorClass="lite-blue-r"
      headers={["Do", "Don’t"]}
      accessors={["col1", "col2"]}
      rows={[
        {
          col1:
            "State visible UI changes verbatim (titles, labels, messages, counts).",
          col2:
            "Don’t say “successful” or “no errors” without defining what appears.",
        },
        {
          col1:
            "Include data assertions (SQL/JSON) and WHEN/IF branches where behavior changes.",
          col2:
            "Don’t assume implied behavior; avoid subjective language.",
        },
      ]}
    />
  );
}
