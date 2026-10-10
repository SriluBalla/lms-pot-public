import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const IndustrialRoots = lazy(() => import("./IndustrialRoots"));
const WaterfallConstruction = lazy(() => import("./WaterfallConstruction"));
const AgileScrumFactory = lazy(() => import("./AgileScrumFactory"));
const ScaledAgileAssembly = lazy(() => import("./ScaledAgileAssembly"));
const DevOpsRoboticLine = lazy(() => import("./DevOpsRoboticLine"));
const TheGreatMismatch = lazy(() => import("./TheGreatMismatch"));
const ManufacturingHistoryCheatSheet = lazy(() => import("./ManufacturingHistoryCheatSheet"));

export const ManufacturingHistoryAllFiles = [
  wrap(IndustrialRoots),
  wrap(WaterfallConstruction),
  wrap(AgileScrumFactory),
  wrap(ScaledAgileAssembly),
  wrap(DevOpsRoboticLine),
  wrap(TheGreatMismatch),
  wrap(ManufacturingHistoryCheatSheet),
];