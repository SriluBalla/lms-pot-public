import { lazy } from "react";
import { Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (
  C: LazyExoticComponent<ComponentType>
) => function Wrapped(): React.ReactElement {
  return (
    <Suspense fallback={<div role="status">Loading…</div>}>
      <C />
    </Suspense>
  );
};


const ExportedData = lazy(() => import("./ExportedData"));
const ConfigEnvFiles = lazy(() => import("./ConfigEnvFiles"));
const DesignReferences = lazy(() => import("./DesignReferences"));
const OtherArtifacts = lazy(() => import("./OtherArtifacts"));
const FileDesignCheatSheet = lazy(() => import("./01_FileDesignCheatSheet"));


export const FileDesignAllFiles = [
  
  wrap(ExportedData), 
  wrap(ConfigEnvFiles), 
  wrap(DesignReferences),
  wrap(OtherArtifacts), 
  wrap(FileDesignCheatSheet), 
];
