import React, { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType<any>>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading module…</div>}>
        <C />
      </Suspense>
    );
  };

const QAvsPOT = lazy(() => import("./QAvsPOT"));
const TestingVsChecking = lazy(() => import("./TestingVsChecking"));
const TheBornThreshold = lazy(() => import("./TheBornThreshold"));
const FullStackScope = lazy(() => import("./FullStackScope"));
const ArtifactsAndData = lazy(() => import("./ArtifactsAndData"));
const RoleBoundaries = lazy(() => import("./RoleBoundaries"));
const IntroPOTCheatSheet = lazy(() => import("./IntroPOTCheatSheet"));

export const PotIntroAllFiles = [
  wrap(QAvsPOT),
  wrap(TestingVsChecking),
  wrap(TheBornThreshold),
  wrap(FullStackScope),
  wrap(ArtifactsAndData),
  wrap(RoleBoundaries),
  wrap(IntroPOTCheatSheet),
];

export default PotIntroAllFiles;