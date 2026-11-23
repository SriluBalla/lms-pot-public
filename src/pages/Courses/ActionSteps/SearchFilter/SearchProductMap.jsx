import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";

function SearchProductMap() {
  return (
    <>
      <Heading
        id="search-product-map-heading"
        heading="Search & Filtering Product Map"
        headingLevel="h2"
      />

      <CourseContent id="search-product-map-intro" colorClass="lite-blue">
        <p>
          Search interfaces hide silent data mismatches behind slick animations.
          A dropdown may render stale cached terms, or a filter badge may update
          visually without changing the underlying query predicate. The Check
          Cases below trace search execution sequentially from keystroke
          debounce to database row-count verification.
        </p>
      </CourseContent>

      <Table
        id="search-product-map-table"
        heading="Search & Filtering Check Case Coordinates"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={["Execution Order", "Check Case Address", "Primary Layer"]}
        accessors={["order", "address", "layer"]}
        rows={[
          {
            order: "01",
            address: (
              <a href="#cc-app-search-autosuggest">
                App: Search: Auto-Suggest: renders prefix matches within
                debounce threshold
              </a>
            ),
            layer: "UI + Debounced API",
          },
          {
            order: "02",
            address: (
              <a href="#cc-app-search-exact-keyword">
                App: Search: Exact Keyword: returns matching records aligned
                with database count
              </a>
            ),
            layer: "UI + API + SQL Count",
          },
          {
            order: "03",
            address: (
              <a href="#cc-app-search-multi-filter">
                App: Search: Multi-Facet Filter: narrows results and persists
                URL parameters
              </a>
            ),
            layer: "UI + URL State + SQL",
          },
          {
            order: "04",
            address: (
              <a href="#cc-app-search-zero-results">
                App: Search: Zero Results &amp; Special Characters: renders safe
                empty state without query failure
              </a>
            ),
            layer: "UI + Parameterized Query",
          },
        ]}
      />
    </>
  );
}

export default memo(SearchProductMap);