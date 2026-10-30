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

const ActualResult = lazy(() => import("./ActualResult"));
const ExpectedResult = lazy(() => import("./ExpectedResult"));
const SuggestedResult = lazy(() => import("./SuggestedResult"));
const StepsCheatSheet = lazy(() => import("./ResultsCheatSheet"));
// const EmailNotification = lazy(() => import("./Template"));



export const ResultsAllFiles = [
  
  wrap(ActualResult), 
  wrap(ExpectedResult),
  wrap(SuggestedResult), 
  wrap(StepsCheatSheet), 
  // wrap(EmailNotification),
];
