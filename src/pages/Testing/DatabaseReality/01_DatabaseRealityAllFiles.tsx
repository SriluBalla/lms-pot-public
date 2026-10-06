import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const DatabaseNeverLies = lazy(() => import("./DatabaseNeverLies"));
const SchemaCascadesTruncation = lazy(() => import("./SchemaCascadesTruncation"));
const FastStateManipulation = lazy(() => import("./FastStateManipulation"));
const DatabaseRealityCheatSheet = lazy(() => import("./DatabaseRealityCheatSheet"));

export const DatabaseRealityAllFiles = [
  wrap(DatabaseNeverLies),
  wrap(SchemaCascadesTruncation),
  wrap(FastStateManipulation),
  wrap(DatabaseRealityCheatSheet),
];