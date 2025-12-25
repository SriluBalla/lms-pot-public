import { lazy } from "react";
import { Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (
  C: LazyExoticComponent<ComponentType>
) => function Wrapped(): React.ReactElement {
  return (
    <Suspense fallback={<div role="status">Loading…</div>}>
      <C />
    </Suspense>
  );
};

const IntroHistory = lazy(() => import("./IntroHistory"));
const Manufacturing = lazy(() => import("./Manufacturing"));
// const  = lazy(() => import("./"));
// const  = lazy(() => import("./"));
// const  = lazy(() => import("./"));
// const  = lazy(() => import("./"));

export const AllFilesHistory = [
  
  wrap(IntroHistory), 
  wrap(Manufacturing), 
  // wrap(), 
  // wrap(), 
  // wrap(), 
  // wrap(), 
];
