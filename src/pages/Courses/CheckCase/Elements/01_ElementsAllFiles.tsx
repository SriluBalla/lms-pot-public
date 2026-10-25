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
const ElementsOfCheckCase = lazy(() => import("./ElementsOfCheckCase"));
const CheckCaseName = lazy(() => import("./CheckCaseName"));
const OrderOfExecution = lazy(() => import("./OrderOfExecution"));
// const Extra = lazy(() => import("./Extra"));
const CCNamingWorkshop = lazy(() => import("./CCNamingWorkshop"));
const ElementsCheatSheet = lazy(() => import("./ElementsCheatSheet"));


export const ElementsAllFiles = [
  wrap(ElementsOfCheckCase),
  wrap(CheckCaseName),
  wrap(OrderOfExecution),
  wrap(CCNamingWorkshop),
  wrap(ElementsCheatSheet),
  // wrap(Extra),
];
