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

const BoundaryPayloadsModule = lazy(() => import("./BoundaryPayloads"));

export const BoundaryPayloadsAllFiles = [
  wrap(BoundaryPayloadsModule),
];