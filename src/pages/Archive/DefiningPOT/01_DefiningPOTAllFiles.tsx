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

const DefiningPot = lazy(() => import("./DefiningPot"));
const DayInTheLife = lazy(() => import("./DayInTheLife"));
const TerminologyEvolution = lazy(() => import("./TerminologyEvolution"));



export const PotAllFiles = [
  
  wrap(DefiningPot), 
  wrap(DayInTheLife), 
  wrap(TerminologyEvolution),
  
];
