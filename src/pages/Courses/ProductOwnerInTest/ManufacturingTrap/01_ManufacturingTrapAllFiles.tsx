import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const ManufacturingHeritage = lazy(() => import("./ManufacturingHeritage"));
const CreationVsReproduction = lazy(() => import("./CreationVsReproduction"));
const RequirementMyth = lazy(() => import("./RequirementMyth"));
const AcceptanceCriteriaFallacy = lazy(() => import("./AcceptanceCriteriaFallacy"));
const SDLCModelTraps = lazy(() => import("./SDLCModelTraps"));
const QAvsPOTForensic = lazy(() => import("./QAvsPOTForensic"));
const ManufacturingCheatSheet = lazy(() => import("./ManufacturingCheatSheet"));

export const ManufacturingTrapAllFiles = [
  wrap(ManufacturingHeritage),
  wrap(CreationVsReproduction),
  wrap(RequirementMyth),
  wrap(AcceptanceCriteriaFallacy),
  wrap(SDLCModelTraps),
  wrap(QAvsPOTForensic),
  wrap(ManufacturingCheatSheet),
];