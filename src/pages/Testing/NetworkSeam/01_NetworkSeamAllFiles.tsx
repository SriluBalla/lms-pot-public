import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const InspectingRealPayloads = lazy(() => import("./InspectingRealPayloads"));
const ContractDriftMaskedErrors = lazy(() => import("./ContractDriftMaskedErrors"));
const AsyncEventsWebhooks = lazy(() => import("./AsyncEventsWebhooks"));
const NetworkSeamCheatSheet = lazy(() => import("./NetworkSeamCheatSheet"));

export const NetworkSeamAllFiles = [
  wrap(InspectingRealPayloads),
  wrap(ContractDriftMaskedErrors),
  wrap(AsyncEventsWebhooks),
  wrap(NetworkSeamCheatSheet),
];