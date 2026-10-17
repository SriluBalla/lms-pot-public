import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading module…</div>}>
        <C />
      </Suspense>
    );
  };

const TestTheProduct = lazy(() => import("./TestTheProduct"));
const DocumentTheProduct = lazy(() => import("./DocumentTheProduct"));
const DocumentOpportunities = lazy(() => import("./DocumentOpportunities"));
const DemoTheProduct = lazy(() => import("./DemoTheProduct"));
const RecommendDelegate = lazy(() => import("./RecommendDelegate"));
const ProductResponsibilitiesCheatSheet = lazy(() => import("./ProductResponsibilitiesCheatSheet"));

export const ProductResponsibilitiesAllFiles = [
  wrap(TestTheProduct),
  wrap(DocumentTheProduct),
  wrap(DocumentOpportunities),
  wrap(DemoTheProduct),
  wrap(RecommendDelegate),
  wrap(ProductResponsibilitiesCheatSheet),
];

export default ProductResponsibilitiesAllFiles;