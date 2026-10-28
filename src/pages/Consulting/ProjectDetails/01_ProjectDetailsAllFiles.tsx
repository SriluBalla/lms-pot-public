// src/pages/Consulting/ProjectDetails/01_ProjectDetailsAllFiles.tsx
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

const ProductContext = lazy(() => import("./ProductContext"));
const PrintProject = lazy(() => import("./PrintProject"));
const ClientDetails = lazy(() => import("./ClientDetails"));

export const ProjectDetailsAllFiles = [
  wrap(ProductContext),
  wrap(PrintProject),
  wrap(ClientDetails),
];