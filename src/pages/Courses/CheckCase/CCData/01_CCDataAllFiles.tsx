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

const CCPrereq = lazy(() => import("./CCPrereq"));
const QAPrereqData = lazy(() => import("./QAPrereqData"));
const CCData = lazy(() => import("./CCData"));
const CCDataSheets = lazy(() => import("./CCDataSheets"));
const ProductDataSheet = lazy(() => import("./ProductDataSheet"));
const CCDataCheatsheet = lazy(() => import("./CCDataCheatSheet"));

export const CCDataAllFiles = [
  
  wrap(QAPrereqData), 
  wrap(CCPrereq), 
  wrap(CCData), 
  wrap(CCDataSheets), 
  wrap(ProductDataSheet), 
  wrap(CCDataCheatsheet), 
];
