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


const QATestCase = lazy(() => import("./QATestCase"));
const CheckCaseIntro = lazy(() => import("./CheckCaseIntro"));
const CheckCaseLifeCycle = lazy(() => import("./CheckCaseLifeCycle"));
const PillarProductBelonging = lazy(() => import("./Pillar_ProductBelonging"));
const PillarAutonomous = lazy(() => import("./Pillar_Autonomous"));
const PillarMap = lazy(() => import("./Pillar_Map"));
const DiagnosticMissionControl = lazy(() => import("./DiagnosticMissionControl"));
const CCCheatSheet = lazy(() => import("./CCCheatSheet"));

export const CCIntroAllFiles = [
  
  wrap(QATestCase), 
  wrap(CheckCaseIntro), 
  wrap(CheckCaseLifeCycle),
  wrap(PillarProductBelonging),
  wrap(PillarAutonomous),
  wrap(PillarMap),
  wrap(DiagnosticMissionControl),
  wrap(CCCheatSheet),
];
