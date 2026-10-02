import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const TheNewRole = lazy(() => import("./TheNewRole"));
const DayInTheLife = lazy(() => import("./DayInTheLife"));
const The360IntegrityMap = lazy(() => import("./The360IntegrityMap"));
const TheAdvisoryModel = lazy(() => import("./TheAdvisoryModel"));
const POTIdentityCheatSheet = lazy(() => import("./POTIdentityCheatSheet"));

export const PotIdentityAllFiles = [
  wrap(TheNewRole),
  wrap(DayInTheLife),
  wrap(The360IntegrityMap),
  wrap(TheAdvisoryModel),
  wrap(POTIdentityCheatSheet),
];