import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import CheckCaseTemplate from "@components/Course/CheckCaseTemplate";
import PrsnUttar from "@components/Course/PrsnUttar";

function SearchExactKeyword() {
  return (
    <>
      <Heading
        id="search-exact-keyword-heading"
        heading="Exact Keyword Submission & Database Count Parity"
        headingLevel="h2"
      />

      <CourseContent id="search-exact-keyword-context" colorClass="lite-blue">
        <p>
          Submitting an exact search term must synchronize the displayed result
          counter, the rendered item cards, the JSON pagination metadata, and
          the actual count of matching published rows in the database.
        </p>
      </CourseContent>

      <CheckCaseTemplate
        id="cc-app-search-exact-keyword"
        heading="App: Search: Exact Keyword: returns matching records aligned with database count"
        rows={[
          {
            action: (
              <>
                Execute the baseline count query for the target keyword{" "}
                <code>&quot;Architecture&quot;</code>
              </>
            ),
            expected: (
              <>
                Database returns exact integer{" "}
                <code>[Expected_Keyword_Count]</code> greater than 0.
              </>
            ),
            data: (
              <code>
                SELECT COUNT(*) AS total_matches FROM catalog_items WHERE status
                = &apos;PUBLISHED&apos; AND (title ILIKE
                &apos;%Architecture%&apos; OR summary ILIKE
                &apos;%Architecture%&apos;);
              </code>
            ),
          },
          {
            action: (
              <>
                Type <code>&quot;Architecture&quot;</code> into <em>field</em>{" "}
                <strong>Global Search</strong> and click <em>button</em>{" "}
                <strong>Search</strong>
              </>
            ),
            expected: [
              <>
                URL updates to include <code>?q=Architecture</code>
              </>,
              <>
                Results summary banner displays verbatim:{" "}
                <code>
                  &quot;Showing [Page_Count] of [Expected_Keyword_Count]
                  results&quot;
                </code>
              </>,
              <>
                Network: <code>GET /api/v1/search?q=Architecture</code> returns{" "}
                <code>200 OK</code> with{" "}
                <code>meta.total === [Expected_Keyword_Count]</code>
              </>,
            ],
            data: (
              <>
                Reference tab:{" "}
                <code>[DataSheet:SearchKeywords &gt; Tab: ExactMatch]</code>
              </>
            ),
          },
        ]}
      />

      <PrsnUttar
        id="prsn-search-exact-keyword"
        heading="Exact Keyword Submission & Database Count Parity"
        qaPairs={[
          {
            question:
              "How does comparing meta.total against SELECT COUNT(*) catch search index drift?",
            answer:
              "When search relies on an asynchronous search index or materialized view, deleted or unpublished items often linger in search results. Comparing API totals directly against the primary table exposes stale index pipelines immediately.",
          },
        ]}
      />
    </>
  );
}

export default memo(SearchExactKeyword);