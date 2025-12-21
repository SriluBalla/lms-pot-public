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
const Introduction = lazy(() => import("./Introduction"));
const TraditionalVsProduct = lazy(() => import("./TraditionalVsProduct"));
const LifeCycle = lazy(() => import("./LifeCycle"));
const ActionSteps = lazy(() => import("./ActionSteps"));
const ExpectedResults = lazy(() => import("./ExpectedResults"));
const PilotSteps = lazy(() => import("./PilotSteps"));
const NamingAndOrganizing = lazy(() => import("./NamingAndOrganizing"));
const ExamplesExcel = lazy(() => import("./ExamplesExcel"));
const ExamplesLogin = lazy(() => import("./ExamplesLogin"));
const ExamplesSearch = lazy(() => import("./ExamplesSearch"));
const ExamplesAPI = lazy(() => import("./ExamplesAPI"));
const SupportingMaterials = lazy(() => import("./SupportingMaterials"));
const Conclusion = lazy(() => import("./Conclusion"));
// const  = lazy(() => import("./"));
// const  = lazy(() => import("./"));


export const AllFilesCheckCase = [
  wrap(Introduction), 
  wrap(TraditionalVsProduct), 
  wrap(LifeCycle), 
  wrap(ActionSteps), 
  wrap(ExpectedResults), 
  wrap(PilotSteps), 
  wrap(NamingAndOrganizing), 
  wrap(ExamplesExcel), 
  wrap(ExamplesLogin), 
  wrap(ExamplesSearch), 
  wrap(ExamplesAPI), 
  wrap(SupportingMaterials), 
  wrap(Conclusion), 
  // wrap(), 
  // wrap(), 
];
