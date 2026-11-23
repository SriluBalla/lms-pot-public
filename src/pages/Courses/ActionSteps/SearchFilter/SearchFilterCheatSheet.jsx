import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function SearchFilterCheatSheet() {
  return (
    <>
      <PrintButton
        target="#cheat-search-filter"
        label="🖨 Print Chapter Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-search-filter">
        <Heading
          id="search-filter-cheatsheet-heading"
          heading="Search, Filtering & Auto-Suggest: Executive Reference"
          headingLevel="h2"
        />

        <Callout type="tip" id="search-cheatsheet-summary">
          <strong>Practitioner Reference:</strong> Check Case coordinates,
          Type-First triggers, and 360° verification anchors for typeahead,
          keyword search, multi-facet filtering, and boundary sanitization.
        </Callout>

        <Table
          id="search-cheatsheet-matrix"
          heading="Search & Filtering Check Case Blueprint Matrix"
          headingLevel="h3"
          colorClass="lite-blue-r"
          headers={[
            "Check Case Coordinate",
            "Primary Action Trigger",
            "360° Verification Anchor (UI / API / DB)",
          ]}
          accessors={["coordinate", "trigger", "anchor"]}
          rows={[
            {
              coordinate:
                "App: Search: Auto-Suggest: renders prefix matches within debounce threshold",
              trigger: "Type prefix string rapidly into field Global Search",
              anchor:
                "UI: Highlighted dropdown (<= 5) | API: Single debounced 200 OK | DB: Published ILIKE prefix",
            },
            {
              coordinate:
                "App: Search: Exact Keyword: returns matching records aligned with database count",
              trigger: "Type exact keyword and click button Search",
              anchor:
                "UI: Results summary count | API: meta.total parity | DB: SELECT COUNT(*) match",
            },
            {
              coordinate:
                "App: Search: Multi-Facet Filter: narrows results and persists URL parameters",
              trigger: "Select Category + Level filters, then reload browser",
              anchor:
                "UI: Chips & persisted selection | API: Serialized query params | DB: Compound WHERE AND",
            },
            {
              coordinate:
                "App: Search: Zero Results & Special Characters: renders safe empty state without query failure",
              trigger:
                "Submit non-matching string with SQL metacharacters",
              anchor:
                "UI: Verbatim empty state + Reset | API: 200 OK (items: []) | DB: Parameterized execution",
            },
          ]}
        />

        <PrsnUttar
          id="prsn-search-cheatsheet"
          heading="Search, Filtering & Auto-Suggest"
          qaPairs={[
            {
              question:
                "What is the single most common failure pattern across search and filter implementations?",
              answer:
                "Visual-only state updates where the UI renders filter chips or cached counts while the network query omits parameters or reads from a stale search index out of sync with the primary database.",
            },
          ]}
        />
      </article>
    </>
  );
}

export default memo(SearchFilterCheatSheet);