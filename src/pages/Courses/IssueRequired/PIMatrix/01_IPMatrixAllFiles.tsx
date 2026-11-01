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

const IPGuide = lazy(() => import("./IPGuide"));
const FinalPriority = lazy(() => import("./FinalPriority"));
const IPCheatSheet = lazy(() => import("./01_IPCheatSheet"));


export const IPMatrixAllFiles = [
  
  wrap(IPGuide),
  wrap(FinalPriority), 
    wrap(IPCheatSheet), 

];
