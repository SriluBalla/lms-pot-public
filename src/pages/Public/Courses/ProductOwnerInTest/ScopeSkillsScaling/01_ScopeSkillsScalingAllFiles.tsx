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

const QualificationsAndSkills = lazy(() => import("./QualificationsAndSkills"));
const WhatPOTisNOT = lazy(() => import("./WhatPOTisNOT"));
const ScalingPOT = lazy(() => import("./ScalingPOT"));
const CPOTFramework = lazy(() => import("./CPOTFramework"));
// const QualificationsAndSkills = lazy(() => import("./QualificationsAndSkills"));



export const ScopeSkillsScalingAllFiles = [
  
  wrap(QualificationsAndSkills), 
  wrap(WhatPOTisNOT), 
  wrap(ScalingPOT), 
  wrap(CPOTFramework), 
  // wrap(QualificationsAndSkills), 
  
];
