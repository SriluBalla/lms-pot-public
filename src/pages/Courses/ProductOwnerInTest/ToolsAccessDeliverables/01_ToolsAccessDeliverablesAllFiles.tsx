import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading module…</div>}>
        <C />
      </Suspense>
    );
  };

const FoundationalAccess = lazy(() => import("./FoundationalAccess"));
const ProductWalkthrough = lazy(() => import("./ProductWalkthrough"));
const TestDataArchitecture = lazy(() => import("./TestDataArchitecture"));
const LivingCheckCases = lazy(() => import("./LivingCheckCases"));
const DiagnosticIssues = lazy(() => import("./DiagnosticIssues"));
const ToolsAccessDeliverablesCheatSheet = lazy(() => import("./ToolsAccessDeliverablesCheatSheet"));

export const ToolsAccessDeliverablesAllFiles = [
  wrap(FoundationalAccess),
  wrap(ProductWalkthrough),
  wrap(TestDataArchitecture),
  wrap(LivingCheckCases),
  wrap(DiagnosticIssues),
  wrap(ToolsAccessDeliverablesCheatSheet),
];

export default ToolsAccessDeliverablesAllFiles;