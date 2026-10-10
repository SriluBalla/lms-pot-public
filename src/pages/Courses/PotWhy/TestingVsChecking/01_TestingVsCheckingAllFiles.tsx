import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const SoftwareEvolution = lazy(() => import("./SoftwareEvolution"));
const CheckingReality = lazy(() => import("./CheckingReality"));
const RequirementIllusion = lazy(() => import("./RequirementIllusion"));
const HumanTesting = lazy(() => import("./HumanTesting"));
const DefectEvolution = lazy(() => import("./DefectEvolution"));
const TestingVsCheckingCheatSheet = lazy(() => import("./TestingVsCheckingCheatSheet"));

export const TestingVsCheckingAllFiles = [
  wrap(SoftwareEvolution),
  wrap(RequirementIllusion),
  wrap(CheckingReality),
  wrap(HumanTesting),
  wrap(DefectEvolution),
  wrap(TestingVsCheckingCheatSheet),
];