import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (
  C: LazyExoticComponent<ComponentType>
) => function Wrapped(): React.ReactElement {
  return (
    <Suspense fallback={<div role="status">Loading…</div>}>
      <C />
    </Suspense>
  );
};

const SearchProductMap = lazy(() => import("./SearchProductMap"));
const SearchAutoSuggest = lazy(() => import("./SearchAutoSuggest"));
const SearchExactKeyword = lazy(() => import("./SearchExactKeyword"));
const SearchMultiFilter = lazy(() => import("./SearchMultiFilter"));
const SearchZeroResults = lazy(() => import("./SearchZeroResults"));
const SearchFilterCheatSheet = lazy(() => import("./SearchFilterCheatSheet"));

export const SearchFilterAllFiles = [
  
  wrap(SearchProductMap),
  wrap(SearchAutoSuggest),
  wrap(SearchExactKeyword),
  wrap(SearchMultiFilter),
  wrap(SearchZeroResults),
  wrap(SearchFilterCheatSheet),
];
