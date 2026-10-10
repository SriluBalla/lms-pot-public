import { lazy, Suspense } from "react";

const DivisionOfLabor = lazy(() => import("./DivisionOfLabor"));
const TesterVsACChecker = lazy(() => import("./TesterVsACChecker"));
const OperationalSynergy = lazy(() => import("./OperationalSynergy"));
const RuleOfIndependence = lazy(() => import("./RuleOfIndependence"));
const QAvsSDETvsPOTCheatSheet = lazy(() => import("./QAvsSDETvsPOTCheatSheet"));

const wrap = (Component: React.ComponentType) => {
  return function WrappedComponent() {
    return (
      <Suspense fallback={<div className="course-loading">Loading module...</div>}>
        <Component />
      </Suspense>
    );
  };
};

export const QAvsSDETvsPOTAllFiles = [
  wrap(DivisionOfLabor),
  wrap(TesterVsACChecker),
  wrap(OperationalSynergy),
  wrap(RuleOfIndependence),
  wrap(QAvsSDETvsPOTCheatSheet),
];

export default QAvsSDETvsPOTAllFiles;