import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading module…</div>}>
        <C />
      </Suspense>
    );
  };

const FiveYears = lazy(() => import("./FiveYears"));
const ProductDemoCapability = lazy(() => import("./ProductDemoCapability"));
const TechnicalKnowHow = lazy(() => import("./TechnicalKnowHow"));
const LeverageAI = lazy(() => import("./LeverageAI"));
const QualificationsCheatSheet = lazy(() => import("./QualificationsCheatSheet"));

export const QualificationsAllFiles = [
  wrap(FiveYears),
  wrap(ProductDemoCapability),
  wrap(TechnicalKnowHow),
  wrap(LeverageAI),
  wrap(QualificationsCheatSheet),
];

export default QualificationsAllFiles;