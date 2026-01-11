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
const ActionSteps = lazy(() => import("./ActionSteps"));
const ACExpectedResult = lazy(() => import("./ACExpectedResult"));
const ACExpCombined = lazy(() => import("./ACExpCombined"));
const NavigationSteps = lazy(() => import("./NavigationSteps"));
const NCExpCombined = lazy(() => import("./NCExpCombined"));
const StepsCheatSheet = lazy(() => import("./StepsCheatSheet"));


export const CCStepsAllFiles = [
  wrap(ActionSteps),
  wrap(ACExpectedResult),
  wrap(ACExpCombined),
  wrap(NavigationSteps),
  wrap(NCExpCombined),
  wrap(StepsCheatSheet),
];
