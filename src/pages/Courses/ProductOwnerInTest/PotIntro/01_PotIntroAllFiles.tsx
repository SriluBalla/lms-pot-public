import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

import TheSystemCustodian from "./SystemCustodian";
import FullStackScope from "./FullStackScope";
import ArtifactsAndData from "./ArtifactsAndData";
import TheAdvisoryModel from "./TheAdvisoryModel";

export const PotIntroAllFiles = [
  TheSystemCustodian,
  FullStackScope,
  ArtifactsAndData,
  TheAdvisoryModel,

];