import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const CheckingReality = lazy(() => import("./CheckingReality"));
const RequirementIllusion = lazy(() => import("./RequirementIllusion"));
const HumanEmpiricalTesting = lazy(() => import("./HumanEmpiricalTesting"));
const DefectEvolution = lazy(() => import("./DefectEvolution"));
const TestingVsCheckingCheatSheet = lazy(() => import("./TestingVsCheckingCheatSheet"));

export const TestingVsCheckingAllFiles = [
  wrap(CheckingReality),
  wrap(RequirementIllusion),
  wrap(HumanEmpiricalTesting),
  wrap(DefectEvolution),
  wrap(TestingVsCheckingCheatSheet),
];