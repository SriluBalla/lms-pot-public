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

const IntroHistory = lazy(() => import("../TCvsCC/IntroHistory"));
const Manufacturing = lazy(() => import("../TCvsCC/Manufacturing"));
const Extra = lazy(() => import("./Extra"));

export const AllFilesHistory = [
  
  wrap(IntroHistory), 
  wrap(Manufacturing),
  // wrap(Extra),
];
