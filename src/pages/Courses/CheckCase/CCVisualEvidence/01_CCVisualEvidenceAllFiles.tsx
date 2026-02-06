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

const CCVisualEvidenceIntro = lazy(() => import("./CCVisualEvidenceIntro"));
const CCVisualTypes = lazy(() => import("./CCVisualTypes"));
const CCVisualWiki = lazy(() => import("./CCVisualWiki"));
const CCVisualStandards = lazy(() => import("./CCVisualStandards"));
const CCVisualSummary = lazy(() => import("./CCVisualSummary"));
const CCVisualEvidenceCheatSheet = lazy(() => import("./CCVisualEvidenceCheatSheet"));

export const CCVisualEvidenceAllFiles = [
  
  wrap(CCVisualEvidenceIntro), 
  wrap(CCVisualTypes), 
  wrap(CCVisualWiki), 
  wrap(CCVisualStandards), 
  wrap(CCVisualSummary), 
  wrap(CCVisualEvidenceCheatSheet), 
];
