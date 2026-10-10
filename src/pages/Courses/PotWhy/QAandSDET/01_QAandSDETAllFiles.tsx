import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const StaffingRatios = lazy(() => import("./StaffingRatios"));
const LimitedToTicket = lazy(() => import("./LimitedToTicket"));
const QACannotAssure = lazy(() => import("./QACannotAssure"));
const SDETMisuse = lazy(() => import("./SDETMisuse"));
const QAandSDETCheatSheet = lazy(() => import("./QAandSDETCheatSheet"));

export const QAandSDETAllFiles = [
  wrap(QACannotAssure),
  wrap(SDETMisuse),
  wrap(StaffingRatios),
  wrap(LimitedToTicket),
  wrap(QAandSDETCheatSheet),
];

export default QAandSDETAllFiles;