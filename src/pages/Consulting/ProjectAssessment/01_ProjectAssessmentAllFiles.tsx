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

const QuestDelivery = lazy(() => import("./QuestDelivery"));
const QuestProduct = lazy(() => import("./QuestProduct"));
const QuestProject = lazy(() => import("./QuestProject"));

const PrintProject = lazy(() => import("./PrintProject"));
const ClientDetails = lazy(() => import("./ClientDetails"));

export const ProjectAssessmentAllFiles = [
  wrap(QuestProduct),
  wrap(QuestProject),
  wrap(QuestDelivery),

  wrap(PrintProject),
  wrap(ClientDetails),
];