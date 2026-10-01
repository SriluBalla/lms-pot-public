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
const SdlcIntro = lazy(() => import("./SdlcIntro"));
const WaterSpiral = lazy(() => import("./WaterSpiral"));
const SDLCCheatsheet = lazy(() => import("./SDLCCheatSheet"));


export const SDLCAllFiles = [
  wrap(SdlcIntro), 
  wrap(WaterSpiral), 
  wrap(SDLCCheatsheet), 
  
];
