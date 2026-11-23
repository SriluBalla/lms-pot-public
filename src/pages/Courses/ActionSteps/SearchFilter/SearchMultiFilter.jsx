import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import CheckCaseTemplate from "@components/Course/CheckCaseTemplate";
import PrsnUttar from "@components/Course/PrsnUttar";

function SearchMultiFilter() {
  return (
    <>
      <Heading
        id="search-multi-filter-heading"
        heading="Multi-Facet Filtering & URL State Persistence"
        headingLevel="h2"
      />

      <CourseContent id="search-multi-filter-context" colorClass="lite-blue-r">
        <p>
          Continuing from an active keyword query, applying multiple facet
          filters must narrow the dataset using logical AND intersection,
          serialize filter parameters into the browser URL, and survive a full
          page reload.
        </p>
      </CourseContent>

      <CheckCaseTemplate
        id="cc-app-search-multi-filter"
        heading="App: Search: Multi-Facet Filter: narrows results and persists URL parameters"
        rows={[
          {
            action: (
              <>
                Select <em>checkbox</em> <strong>Category: Architecture</strong>{" "}
                and select <em>dropdown</em> <strong>Level: Advanced</strong>{" "}
                in the filter sidebar
              </>
            ),
            expected: [
              <>
                Active filter chips display <strong>Architecture</strong> and{" "}
                <strong>Advanced</strong>
              </>,
              <>
                Browser URL updates to{" "}
                <code>?q=Architecture&amp;category=architecture&amp;level=advanced</code>
              </>,
              <>
                Network: <code>GET /api/v1/search</code> transmits both{" "}
                <code>category</code> and <code>level</code> query parameters
                and returns <code>200 OK</code>
              </>,
            ],
            data: (
              <code>
                SELECT COUNT(*) FROM catalog_items WHERE status =
                &apos;PUBLISHED&apos; AND title ILIKE
                &apos;%Architecture%&apos; AND category =
                &apos;architecture&apos; AND difficulty_level =
                &apos;advanced&apos;;
              </code>
            ),
          },
          {
            action: <>Reload the browser page</>,
            expected: (
              <>
                Filter checkboxes, active filter chips, and filtered result
                count remain identical to pre-reload state.
              </>
            ),
            data: <>Verifies URL-driven state hydration on initial mount</>,
          },
        ]}
      />

      <PrsnUttar
        id="prsn-search-multi-filter"
        heading="Multi-Facet Filtering & URL State Persistence"
        qaPairs={[
          {
            question:
              "Why is reloading the page part of a multi-facet filter Check Case?",
            answer:
              "If filter selections live only in local component state rather than URL query parameters, sharing a filtered link or refreshing the browser wipes the user's criteria and resets the view.",
          },
          {
            question:
              "What defect hides behind multi-facet UI updates?",
            answer:
              "UI filter chips often render optimistically while the API serializer drops secondary parameters or combines predicates with OR instead of AND, returning inflated record counts.",
          },
        ]}
      />
    </>
  );
}

export default memo(SearchMultiFilter);