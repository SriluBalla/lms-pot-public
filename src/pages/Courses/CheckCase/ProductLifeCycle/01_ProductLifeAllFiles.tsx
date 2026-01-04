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

const ProductIntro = lazy(() => import("./ProductIntro"));
const PhaseOneIntro = lazy(() => import("./PhaseOneIntro"));
const PhaseTwoGrowth = lazy(() => import("./PhaseTwoGrowth"));
const PhaseThreeMaturity = lazy(() => import("./PhaseThreeMaturity"));
const PhaseFourDecline = lazy(() => import("./PhaseFourDecline"));
const PLCheatSheet = lazy(() => import("./PLCheatSheet"));

export const ProductLifeAllFiles = [
  
  wrap(ProductIntro), 
  wrap(PhaseOneIntro),
  wrap(PhaseTwoGrowth),
  wrap(PhaseThreeMaturity),
  wrap(PhaseFourDecline),
  wrap(PLCheatSheet),
];
