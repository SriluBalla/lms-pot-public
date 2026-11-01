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

const IssueLifeCycle = lazy(() => import("./IssueCycle"));
const IssueTriageStage = lazy(() => import("./IssueTriageStage"));
const IssueAssignStage = lazy(() => import("./IssueAssign"));
const IssueVerifiedReady = lazy(() => import("./IssueVerified"));
const IssueLifeCycleCheatSheet = lazy(() => import("./01_CycleCheatSheet"));


export const LifeCycleFiles = [
  
  wrap(IssueLifeCycle),
  wrap(IssueTriageStage),
  wrap(IssueAssignStage),
  wrap(IssueVerifiedReady),
  wrap(IssueLifeCycleCheatSheet),
];


