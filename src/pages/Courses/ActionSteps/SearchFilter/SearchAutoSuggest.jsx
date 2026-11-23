import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import CheckCaseTemplate from "@components/Course/CheckCaseTemplate";
import PrsnUttar from "@components/Course/PrsnUttar";

function SearchAutoSuggest() {
  return (
    <>
      <Heading
        id="search-autosuggest-heading"
        heading="Debounced Auto-Suggest & Prefix Matching"
        headingLevel="h2"
      />

      <CourseContent id="search-autosuggest-context" colorClass="lite-blue-r">
        <p>
          Typing into a global search bar must wait for the input debounce
          window before dispatching a suggestion request, cap rendered
          suggestions to the configured maximum, and highlight matching prefix
          tokens.
        </p>
      </CourseContent>

      <CheckCaseTemplate
        id="cc-app-search-autosuggest"
        heading="App: Search: Auto-Suggest: renders prefix matches within debounce threshold"
        rows={[
          {
            action: (
              <>
                Navigate to <code>[Master_Data:App_Catalog_URL]</code> and open
                Browser DevTools Network panel filtered to <code>Fetch/XHR</code>
              </>
            ),
            expected: (
              <>
                Global search input is visible, enabled, and empty; zero
                suggestion requests exist in the network log.
              </>
            ),
            data: (
              <>
                Reference tab:{" "}
                <code>[DataSheet:SearchKeywords &gt; Tab: AutoSuggest]</code>
              </>
            ),
          },
          {
            action: (
              <>
                Type <code>&quot;arch&quot;</code> rapidly into <em>field</em>{" "}
                <strong>Global Search</strong>
              </>
            ),
            expected: [
              <>
                Network: Exactly one request{" "}
                <code>GET /api/v1/search/suggest?q=arch</code> is dispatched
                after the debounce interval (no per-keystroke flood)
              </>,
              <>
                Response returns HTTP <code>200 OK</code> with{" "}
                <code>suggestions.length &lt;= 5</code>
              </>,
              <>
                Dropdown popover renders beneath the search input with{" "}
                <code>&quot;arch&quot;</code> highlighted in each option
              </>,
            ],
            data: (
              <code>
                SELECT title FROM catalog_items WHERE status =
                &apos;PUBLISHED&apos; AND title ILIKE &apos;arch%&apos; ORDER BY
                popularity_score DESC LIMIT 5;
              </code>
            ),
          },
        ]}
      />

      <PrsnUttar
        id="prsn-search-autosuggest"
        heading="Debounced Auto-Suggest & Prefix Matching"
        qaPairs={[
          {
            question:
              "Why inspect the Network tab for a single debounced call instead of only checking that the dropdown opens?",
            answer:
              "Without debounce verification, a search bar can fire four separate API calls for a four-character word. Under concurrent load, out-of-order responses overwrite the final suggestion list with stale partial matches.",
          },
          {
            question:
              "Why verify the suggestion list against a SQL LIMIT 5 query?",
            answer:
              "Confirming the SQL ordering and cap ensures the dropdown surfaces high-priority published items rather than unbounded payloads or unpublished draft records.",
          },
        ]}
      />
    </>
  );
}

export default memo(SearchAutoSuggest);