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

const Standardization = lazy(() => import("./Standardization"));
const DataIntegrity = lazy(() => import("./DataIntegrity"));
const ComprehensiveTesting = lazy(() => import("./ComprehensiveTesting"));
const DocumentationKnowledge = lazy(() => import("./DocumentationKnowledge"));
const ProductDemonstration = lazy(() => import("./ProductDemonstration"));
const DelegationRecommendations = lazy(() => import("./DelegationRecommendations"));
const ToolsAccessResources = lazy(() => import("./ToolsAccessResources"));
const ProductRelease = lazy(() => import("./ProductRelease"));


export const CoreResponsibilitiesAllFiles = [
  
  wrap(Standardization), 
  wrap(DataIntegrity), 
  wrap(ComprehensiveTesting), 
  wrap(DocumentationKnowledge), 
  wrap(ProductDemonstration), 
  wrap(DelegationRecommendations), 
  wrap(ToolsAccessResources), 
    wrap(ProductRelease), 

  
];
