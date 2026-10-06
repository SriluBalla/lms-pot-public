import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const BrowserFrontDoor = lazy(() => import("./BrowserFrontDoor"));
const AnatomyZombiePass = lazy(() => import("./AnatomyZombiePass"));
const FourAuditLayers = lazy(() => import("./FourAuditLayers"));
const ZombiePassCheatSheet = lazy(() => import("./ZombiePassCheatSheet"));

export const ZombiePassAllFiles = [
  wrap(BrowserFrontDoor),
  wrap(AnatomyZombiePass),
  wrap(FourAuditLayers),
  wrap(ZombiePassCheatSheet),
];