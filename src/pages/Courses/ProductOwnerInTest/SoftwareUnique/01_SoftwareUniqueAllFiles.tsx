import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const ManufacturingHangover = lazy(() => import("./ManufacturingHangover"));
const CreationVsReproduction = lazy(() => import("./CreationVsReproduction"));
const ReusabilityFallacy = lazy(() => import("./ReusabilityFallacy"));
const SettledThreshold = lazy(() => import("./SettledThreshold"));
const SoftwareUniqueCheatSheet = lazy(() => import("./SoftwareUniqueCheatSheet"));

export const SoftwareUniqueAllFiles = [
  wrap(ManufacturingHangover),
  wrap(CreationVsReproduction),
  wrap(ReusabilityFallacy),
  wrap(SettledThreshold),
  wrap(SoftwareUniqueCheatSheet),
];