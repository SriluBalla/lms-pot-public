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
const ElementsOfIssue = lazy(() => import("./ElementsOfIssue"));
const IssueName = lazy(() => import("./IssueName"));
const IssueSteps = lazy(() => import("./IssueSteps"));
// const ActualResult = lazy(() => import("../StepsResults/ActualResult"));
// const ExpectedResult = lazy(() => import("../StepsResults/ExpectedResult"));
// const SuggestedResult = lazy(() => import("../StepsResults/SuggestedResult"));
const ElementsCheatSheet = lazy(() => import("./ElementsCheatSheet"));
// const EmailNotification = lazy(() => import("./Template"));



export const ElementsAllFiles = [
  wrap(ElementsOfIssue), 
  wrap(IssueName), 
  wrap(IssueSteps), 
  
  wrap(ElementsCheatSheet), 
  // wrap(EmailNotification),
];
