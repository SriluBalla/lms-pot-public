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

const IntroData = lazy(() => import("./IntroData"));
const DataInIssue = lazy(() => import("./DataInIssue"));
const SQLWikis = lazy(() => import("./SQLWikis"));
const IntroPreReq = lazy(() => import("./IntroPrereq"));
const DataCheatsheet = lazy(() => import("./DataCheatsheet"));

export const LogFilesAllFiles = [
  
    wrap(IntroData), 
  wrap(DataInIssue), 
  wrap(SQLWikis), 
  wrap(IntroPreReq), 
  wrap(DataCheatsheet), 
];
