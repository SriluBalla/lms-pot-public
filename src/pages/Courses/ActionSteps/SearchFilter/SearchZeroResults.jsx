import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import CheckCaseTemplate from "@components/Course/CheckCaseTemplate";
import PrsnUttar from "@components/Course/PrsnUttar";

function SearchZeroResults() {
  return (
    <>
      <Heading
        id="search-zero-results-heading"
        heading="Zero-Result Boundaries & Special Character Sanitization"
        headingLevel="h2"
      />

      <CourseContent id="search-zero-results-context" colorClass="lite-blue">
        <p>
          Submitting non-matching strings or SQL metacharacters must return a
          clean HTTP 200 empty payload and a clear reset action—never an
          unhandled 500 server exception or broken layout.
        </p>
      </CourseContent>

      <CheckCaseTemplate
        id="cc-app-search-zero-results"
        heading="App: Search: Zero Results & Special Characters: renders safe empty state without query failure"
        rows={[
          {
            action: (
              <>
                Click <em>button</em> <strong>Clear All Filters</strong>, type{" "}
                <code>&quot;zxq99_nonexistent&apos; OR 1=1 --&quot;</code> into{" "}
                <em>field</em> <strong>Global Search</strong>, and click{" "}
                <em>button</em> <strong>Search</strong>
              </>
            ),
            expected: [
              <>
                Empty-state panel renders verbatim:{" "}
                <code>
                  &quot;No matching records found. Adjust keywords or clear
                  filters.&quot;
                </code>
              </>,
              <>
                <em>button</em> <strong>Reset Search</strong> is visible and
                enabled
              </>,
              <>
                Network: <code>GET /api/v1/search</code> returns{" "}
                <code>200 OK</code> with <code>items: []</code> and{" "}
                <code>meta.total: 0</code> (zero <code>500</code> status codes)
              </>,
            ],
            data: (
              <>
                Reference tab:{" "}
                <code>
                  [DataSheet:SearchKeywords &gt; Tab: BoundaryStrings]
                </code>
              </>
            ),
          },
        ]}
      />

      <PrsnUttar
        id="prsn-search-zero-results"
        heading="Zero-Result Boundaries & Special Character Sanitization"
        qaPairs={[
          {
            question:
              "Why embed a single quote and SQL boolean fragment inside the zero-results Check Case?",
            answer:
              "Raw string interpolation inside SQL LIKE or full-text search builders crashes immediately on unescaped single quotes with an HTTP 500 error. Testing a combined nonsense and metacharacter string proves parameterized query binding in one step.",
          },
        ]}
      />
    </>
  );
}

export default memo(SearchZeroResults);