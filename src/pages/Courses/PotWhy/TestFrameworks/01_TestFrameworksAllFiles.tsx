import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const ShiftLeft = lazy(() => import("./ShiftLeft"));
const TDDDelusion = lazy(() => import("./TDDDelusion"));
const QAandSDETCheatSheet = lazy(() => import("./TestFrameworksCheatSheet"));

export const TestFrameworksAllFiles = [
  wrap(ShiftLeft),
  wrap(TDDDelusion),
  wrap(QAandSDETCheatSheet),
];

export default TestFrameworksAllFiles;