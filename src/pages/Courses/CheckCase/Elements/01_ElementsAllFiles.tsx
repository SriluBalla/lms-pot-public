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
const ElementsCheatSheet = lazy(() => import("./ElementsCheatSheet"));
// const EmailNotification = lazy(() => import("./Template"));



export const ElementsAllFiles = [
  wrap(ElementsOfCheckCase), 
  wrap(CheckCaseName), 
  wrap(OrderOfExecution),
  wrap(ElementsCheatSheet), 
  // wrap(EmailNotification),
];
