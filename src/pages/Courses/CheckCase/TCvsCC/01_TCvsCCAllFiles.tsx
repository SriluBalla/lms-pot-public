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

const ManufacturingLegacy = lazy(() => import("./ManufacturingLegacy"));
const RequirementVsProduct = lazy(() => import("./RequirementVsProduct"));
const CheckCaseDeepDive = lazy(() => import("./CheckCaseDeepDive"));
// const PhaseThreeMaturity = lazy(() => import("./PhaseThreeMaturity"));
// const PhaseFourDecline = lazy(() => import("./PhaseFourDecline"));
// const PLCheatSheet = lazy(() => import("./PLCheatSheet"));

export const TCvsCCAllFiles = [
  
  wrap(ManufacturingLegacy), 
  wrap(RequirementVsProduct),
  wrap(CheckCaseDeepDive),
  // wrap(PhaseThreeMaturity),
  // wrap(PhaseFourDecline),
  // wrap(PLCheatSheet),
];
