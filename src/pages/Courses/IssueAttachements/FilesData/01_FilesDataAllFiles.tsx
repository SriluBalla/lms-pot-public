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

const DBSnapshots = lazy(() => import("./DBSnapshots"));
const APIReqResp = lazy(() => import("./APIReqResp"));
const CrashDumps = lazy(() => import("./CrashDump"));
const FilesDataCheatSheet = lazy(() => import("./01_FilesDataCheatSheet"));


export const FilesDataAllFiles = [
  
  wrap(AttachFiles), 
  wrap(DBSnapshots), 
  wrap(APIReqResp),
  wrap(CrashDumps),
  wrap(FilesDataCheatSheet), 
];
