import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading module…</div>}>
        <C />
      </Suspense>
    );
  };

const NotBugFinder = lazy(() => import("./NotBugFinder"));
const NotAcceptanceChecker = lazy(() => import("./NotAcceptanceChecker"));
const NotSoleQualityOwner = lazy(() => import("./NotSoleQualityOwner"));
const NotDecisionMaker = lazy(() => import("./NotDecisionMaker"));
const NotReleaseGatekeeper = lazy(() => import("./NotReleaseGatekeeper"));
const NotDomainExpert = lazy(() => import("./NotDomainExpert"));
const NotQAManager = lazy(() => import("./NotQAManager"));
const NotPotCheatSheet = lazy(() => import("./NotPotCheatSheet"));

export const NotPotAllFiles = [
  wrap(NotBugFinder),
  wrap(NotAcceptanceChecker),
  wrap(NotSoleQualityOwner),
  wrap(NotDecisionMaker),
  wrap(NotReleaseGatekeeper),
  wrap(NotDomainExpert),
  wrap(NotQAManager),
  wrap(NotPotCheatSheet),
];

export default NotPotAllFiles;