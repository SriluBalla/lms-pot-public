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

const IssueIntro = lazy(() => import("./IntroIssue"));
const CanRepro = lazy(() => import("./CanRepro"));
const SearchBacklog = lazy(() => import("./SearchBacklog"));
const ActiveInactive = lazy(() => import("./ActiveInactive"));
const Audience = lazy(() => import("./Audience"));
const SearchCheatSheet = lazy(() => import("./SearchCheatSheet"));


export const TestSearchAllFiles = [
  
  wrap(IssueIntro), 
  wrap(CanRepro), 
  wrap(SearchBacklog), 
  wrap(ActiveInactive), 
  wrap(Audience), 
  wrap(SearchCheatSheet),
];
