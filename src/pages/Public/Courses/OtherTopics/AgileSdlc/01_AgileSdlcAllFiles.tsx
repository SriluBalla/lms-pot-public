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
const AgileIntro = lazy(() => import("./AgileIntro"));
const ScaledAgile = lazy(() => import("./ScaledAgile"));
const SafeVsNexus = lazy(() => import("./SafeVsNexus"));
const AgileCheatsheet = lazy(() => import("./AgileCheatSheet"));


export const AgileSdlcAllFiles = [
  wrap(AgileIntro), 
  wrap(ScaledAgile),
  wrap(SafeVsNexus), 
  wrap(AgileCheatsheet), 
  
];
