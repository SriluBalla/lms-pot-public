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

const AttachFiles = lazy(() => import("./AttachFiles"));
const ExportedData = lazy(() => import("./ExportedData"));
const ConfigEnvFiles = lazy(() => import("./ConfigEnvFiles"));
const DBSnapshots = lazy(() => import("./DBSnapshots"));
const APIReqResp = lazy(() => import("./APIReqResp"));
const CrashDumps = lazy(() => import("./CrashDump"));
const DesignReferences = lazy(() => import("./DesignReferences"));
const OtherArtifacts = lazy(() => import("./OtherArtifacts"));
const LogCheatSheet = lazy(() => import("./LogCheatSheet"));


export const LogFilesAllFiles = [
  
  wrap(AttachFiles), 
  wrap(ExportedData), 
  wrap(ConfigEnvFiles), 
  wrap(DBSnapshots), 
  wrap(APIReqResp),
  wrap(CrashDumps),
  wrap(DesignReferences),
  wrap(OtherArtifacts), 
  wrap(LogCheatSheet), 
];
